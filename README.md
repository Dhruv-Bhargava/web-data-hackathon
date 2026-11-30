# NODE0

NODE0 helps Jaipur startup ecosystem participants discover people and organisations, verify claims, organise research and prepare outreach. [CONTEXT.md](CONTEXT.md) is the full product specification.

- [Hackathon scope and acceptance criteria](docs/mvp.md)
- [Architecture and data model](docs/architecture.md)

## Local development

Use Node.js 24 or newer and Python 3.12 or newer. Run these in two PowerShell terminals from the repository root.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r apps/api/requirements.txt
.\.venv\Scripts\python.exe -m uvicorn main:app --app-dir apps/api --port 8000
```

```powershell
Set-Location apps/web
npm.cmd ci
npm.cmd run dev
```

Open [the directory](http://localhost:3000/discover) or [the interactive API docs](http://127.0.0.1:8000/docs). The web server uses `API_BASE_URL` from `apps/web/.env.local` if configured and defaults to `http://127.0.0.1:8000`. The directory contains fictional fixtures.

Run `npm.cmd run build` in `apps/web` for the production build. The scaffold runs without database credentials.

If port 8000 is in use, start Uvicorn with `--port 8016` and set `API_BASE_URL=http://127.0.0.1:8016` in `apps/web/.env.local` before starting Next.js.

## Credentials and release plan

Use the ignored root .env for server-side credentials. The tracked .env.example lists the same keys with blank credentials for team setup. Keep real keys out of the repository and out of client-facing environment variables. The current scaffold uses only API_BASE_URL through apps/web/.env.local. Root .env loading and the remaining server integrations are implementation tasks in the release plan.

See the [one-day release plan](docs/one-day-release-plan.md) for the hourly schedule, provider dependencies and release gate.
