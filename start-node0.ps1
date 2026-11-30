[CmdletBinding()]
param(
    [switch] $NoBrowser,
    [switch] $PrepareOnly,
    [ValidateRange(1024, 65436)] [int] $ApiPort = 8016,
    [ValidateRange(1024, 65436)] [int] $WebPort = 3000
)

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$logs = Join-Path $root '.startup-logs'
$api = Join-Path $root 'apps/api'
$web = Join-Path $root 'apps/web'
$python = Join-Path $root '.venv/Scripts/python.exe'
$next = 'node_modules/next/dist/bin/next'
$node = Get-Command node.exe -ErrorAction SilentlyContinue
$docker = Get-Command docker.exe -ErrorAction SilentlyContinue

if (-not (Test-Path -LiteralPath $python -PathType Leaf)) {
    throw 'Python environment missing. Create .venv and install apps/api/requirements.txt.'
}
if (-not $node -or -not (Test-Path -LiteralPath (Join-Path $web $next) -PathType Leaf)) {
    throw 'Install Node.js 24+ and run npm.cmd ci in apps/web.'
}
if (-not $docker) { throw 'Install and start Docker Desktop before launching NODE0.' }

function Invoke-Checked([string] $Executable, [string[]] $Arguments, [string] $Message) {
    & $Executable @Arguments
    if ($LASTEXITCODE -ne 0) { throw $Message }
}

function Select-FreePort([int] $Preferred) {
    for ($port = $Preferred; $port -lt ($Preferred + 100); $port++) {
        $listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, $port)
        try {
            $listener.Server.ExclusiveAddressUse = $true
            $listener.Start()
            return $port
        } catch [Net.Sockets.SocketException] {
            continue
        } finally {
            $listener.Stop()
        }
    }
    throw "No available loopback port in the range starting at $Preferred."
}

function Test-Endpoint([string] $Uri, [string] $Expected, [string] $Rejected) {
    try {
        $response = Invoke-WebRequest -Uri $Uri -UseBasicParsing -TimeoutSec 5
        return $response.Content.Contains($Expected) -and
            (-not $Rejected -or -not $response.Content.Contains($Rejected))
    } catch {
        return $false
    }
}

function Start-Node0Service {
    param(
        [string] $Name,
        [int] $PreferredPort,
        [string] $Executable,
        [string] $Directory,
        [string[]] $Arguments,
        [string] $ProbePath,
        [string] $Expected,
        [string] $Rejected = '',
        [string] $Dependency = ''
    )

    $statePath = Join-Path $logs "$Name.json"
    if (Test-Path -LiteralPath $statePath) {
        $state = Get-Content -LiteralPath $statePath -Raw | ConvertFrom-Json
        $running = Get-Process -Id $state.Pid -ErrorAction SilentlyContinue
        if ($running -and $running.StartTime.ToUniversalTime().Ticks.ToString() -eq $state.Started) {
            $savedBase = "http://127.0.0.1:$($state.Port)"
            if ($state.Dependency -eq $Dependency -and (Test-Endpoint "$savedBase$ProbePath" $Expected $Rejected)) {
                Write-Host "$Name is already ready at $savedBase"
                return $savedBase
            }
            throw "$Name is tracked as running but its health check or API address changed. See $logs. Stop the tracked process before relaunching."
        }
    }

    $port = Select-FreePort $PreferredPort
    $base = "http://127.0.0.1:$port"
    $process = Start-Process -FilePath $Executable -WorkingDirectory $Directory -WindowStyle Hidden -PassThru `
        -ArgumentList ($Arguments + @('--port', "$port")) `
        -RedirectStandardOutput (Join-Path $logs "$Name.out.log") `
        -RedirectStandardError (Join-Path $logs "$Name.err.log")

    try {
        @{
            Pid = $process.Id
            Started = $process.StartTime.ToUniversalTime().Ticks.ToString()
            Port = $port
            Dependency = $Dependency
        } | ConvertTo-Json | Set-Content -LiteralPath $statePath -Encoding ascii

        $deadline = [DateTime]::UtcNow.AddSeconds(90)
        do {
            if ($process.HasExited) { break }
            if (Test-Endpoint "$base$ProbePath" $Expected $Rejected) {
                Write-Host "$Name is ready at $base"
                return $base
            }
            Start-Sleep -Milliseconds 500
        } while ([DateTime]::UtcNow -lt $deadline)
        throw "$Name did not become ready at $base. See $Name.out.log and $Name.err.log under $logs."
    } catch {
        if (-not $process.HasExited) { & taskkill.exe /PID $process.Id /T /F | Out-Null }
        throw
    }
}

New-Item -ItemType Directory -Path $logs -Force | Out-Null
$lock = [IO.File]::Open((Join-Path $logs 'startup.lock'), 'OpenOrCreate', 'ReadWrite', 'None')
try {
    Push-Location $api
    try {
        # Inspect the effective database without printing its URL or credentials.
        $check = "import os; from database import engine; url = engine.url; target = (url.username, url.password, url.host, url.port, url.database); raise SystemExit(0 if os.getenv('APP_ENV', 'development') == 'development' and target == ('node0', 'node0-local', '127.0.0.1', 55432, 'node0') and not url.query else 1)"
        Invoke-Checked $python @('-c', $check) 'Startup requires the local Compose database and installed Python dependencies. For a configured database, use README.md.'
    } finally {
        Pop-Location
    }

    Write-Host 'Starting PostgreSQL...'
    Invoke-Checked $docker.Source @('compose', '--project-directory', $root, 'up', '-d', '--wait', '--wait-timeout', '90', 'postgres') 'PostgreSQL startup failed. Check Docker Desktop and port 55432.'

    Push-Location $root
    try {
        Write-Host 'Applying migrations and loading discovery seeds...'
        Invoke-Checked $python @('-m', 'alembic', '-c', 'apps/api/alembic.ini', 'upgrade', 'head') 'Database migrations failed.'
        Invoke-Checked $python @('apps/api/import_discovery.py', '--seed') 'Discovery seed failed.'
    } finally {
        Pop-Location
    }

    if ($PrepareOnly) { return }

    $apiBase = Start-Node0Service -Name 'api' -PreferredPort $ApiPort -Executable $python -Directory $api `
        -Arguments @('-m', 'uvicorn', 'main:app', '--host', '127.0.0.1') -ProbePath '/ready' -Expected '"ready"'

    $previousApi = [Environment]::GetEnvironmentVariable('API_BASE_URL', 'Process')
    try {
        $env:API_BASE_URL = $apiBase
        $webBase = Start-Node0Service -Name 'web' -PreferredPort $WebPort -Executable $node.Source -Directory $web `
            -Arguments @($next, 'dev', '--hostname', '127.0.0.1') -ProbePath '/discover' -Expected 'Discover Jaipur' `
            -Rejected 'The directory is temporarily unavailable' -Dependency $apiBase
    } finally {
        [Environment]::SetEnvironmentVariable('API_BASE_URL', $previousApi, 'Process')
    }
} finally {
    $lock.Dispose()
}

$tabs = [ordered]@{
    'Discovery' = "$webBase/discover"
    'API docs' = "$apiBase/docs"
}
foreach ($tab in $tabs.GetEnumerator()) {
    Write-Host "$($tab.Key) - $($tab.Value)"
    if (-not $NoBrowser) { Start-Process $tab.Value }
}
Write-Host "Service logs - $logs"
