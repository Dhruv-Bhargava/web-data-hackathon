# NODE0

NODE0 helps Jaipur startup ecosystem participants discover people and organisations, verify claims, organise research and prepare outreach. [CONTEXT.md](CONTEXT.md) is the full product specification.

- [One-day release plan](docs/one-day-release-plan.md)
- [Hackathon scope and acceptance criteria](docs/mvp.md)
- [Architecture and data model](docs/architecture.md)
- [Legacy workbook mapping](docs/legacy-import.md)

## Local development

Use Docker with Compose, Node.js 24 or newer, and Python 3.12 or newer. Run these commands from the repository root in the API terminal.

```powershell
docker compose up -d --wait
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r apps/api/requirements.txt
.\.venv\Scripts\python.exe -m alembic -c apps/api/alembic.ini upgrade head
.\.venv\Scripts\python.exe apps/api/import_discovery.py --seed
.\.venv\Scripts\python.exe -m uvicorn main:app --app-dir apps/api --port 8016
```

In the web terminal, run:

```powershell
Set-Location apps/web
npm.cmd ci
npm.cmd run dev
```

Open [the directory](http://localhost:3000/discover) or [the interactive API docs](http://127.0.0.1:8016/docs). Run `npm.cmd run build` from apps/web for a production build.

The API reads the ignored root .env and uses the Compose database when DATABASE_URL is blank in development. Set APP_ENV and DATABASE_URL through the host's secret store in deployment. The web server defaults to the local API above. To use another API URL, set API_BASE_URL in apps/web/.env.local or in the web process environment. The root .env.example lists planned provider credentials.

To stage the legacy workbooks for review, run the import command with `--workbooks <directory>`. The resulting local review report tracks source rows and publication blockers. The public directory serves only published records, including the source-checked seed set.

### Windows launcher

After installing the Python and web dependencies, run `./start-node0.ps1` from PowerShell. It starts the local Compose database, applies migrations, loads the discovery seeds, and starts the API and Next.js on available loopback ports. It opens Discovery and the API docs after they are ready. Use `./start-node0.ps1 -NoBrowser` for terminal-only startup.

The launcher reuses healthy processes it started in this checkout. Logs and process IDs are under .startup-logs. For a separately configured database, use the manual startup steps above.
