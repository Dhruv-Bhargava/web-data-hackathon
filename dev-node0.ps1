[CmdletBinding()]
param([switch] $SmokeTest)

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$python = Join-Path $root '.venv/Scripts/python.exe'

function Invoke-Step([string] $Message, [scriptblock] $Command) {
    Write-Host $Message
    & $Command
    if ($LASTEXITCODE -ne 0) { throw "$Message failed (exit $LASTEXITCODE)." }
}

foreach ($name in 'python.exe', 'node.exe', 'npm.cmd', 'docker.exe') {
    if (-not (Get-Command $name -ErrorAction SilentlyContinue)) {
        throw "Install Python 3.12+, Node.js 24+ and Docker Desktop before starting. Missing $name."
    }
}

Push-Location $root
try {
    if (-not (Test-Path -LiteralPath $python)) {
        Invoke-Step 'Creating Python environment' { python -m venv .venv }
    }
    Invoke-Step 'Installing Python dependencies' {
        & $python -m pip install --disable-pip-version-check -r apps/api/requirements.txt -r scripts/dev-requirements.txt
    }
    $logs = New-Item -ItemType Directory -Force .startup-logs
    $stamp = Join-Path $logs.FullName 'npm-lock.sha256'
    $lockHash = (Get-FileHash apps/web/package-lock.json).Hash
    if (-not (Test-Path apps/web/node_modules/next/dist/bin/next) -or
        -not (Test-Path $stamp) -or (Get-Content $stamp -Raw).Trim() -ne $lockHash) {
        Invoke-Step 'Installing web dependencies from the lockfile' { npm.cmd --prefix apps/web ci }
        Set-Content -LiteralPath $stamp -Value $lockHash -Encoding ascii
    }
    if ($env:NODE0_CHROMIUM_EXECUTABLE) {
        if (-not (Test-Path -LiteralPath $env:NODE0_CHROMIUM_EXECUTABLE -PathType Leaf)) {
            throw 'NODE0_CHROMIUM_EXECUTABLE must point to an installed Chromium executable.'
        }
    } else {
        Invoke-Step 'Installing Chromium for browser logging' { & $python -m playwright install chromium }
    }
    ./start-node0.ps1 -PrepareOnly
    if ($SmokeTest) {
        & $python scripts/dev_dashboard.py --smoke
    } else {
        & $python scripts/dev_dashboard.py
    }
    if ($LASTEXITCODE -ne 0) { throw 'NODE0 dashboard exited with an error.' }
} finally {
    Pop-Location
}
