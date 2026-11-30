# Free staging and release runbook

## Local staging

With Docker running, use `docker compose -f compose.staging.yaml up --build -d --wait`. This builds the Linux release image and starts a separate PostgreSQL volume. It exposes the site at http://127.0.0.1:3080 and checks /healthz through the web server and API. This stack uses local-only database credentials and keeps the root .env outside the image. The image starts the research worker in directory-only mode until SCRAPINGDOG_API_KEY is configured.

Confirm the directory, active events, alumni, both profile sources in Compare, and the guest sign-in gate. To exercise real sign-in, use a configured staging origin and matching provider callback. Verify with two accounts, including an organizer and a student, and confirm each account sees only its own projects and research jobs.

## Free hosted staging

The Render Blueprint contains one Free Docker web service, with the API and worker in the same container. The platform supplies HTTPS and RENDER_EXTERNAL_URL. A separate free PostgreSQL database is required. Use a dedicated Neon free project or a dedicated Supabase free project with the Data API disabled for these tables. Use the session-mode pooler connection string for an IPv4-only network, and require TLS in the connection string. For Supabase, use sslmode=verify-full and sslrootcert=/app/api/certs/supabase-prod-ca.crt. The bundled public CA is published by Supabase at https://supabase-downloads.s3.amazonaws.com/prod/ssl/prod-ca-2021.crt. Render's own Free PostgreSQL databases expire, so this Blueprint leaves the PostgreSQL resource external.

Set DATABASE_URL, provider client credentials, and research keys in Render. The service uses the Render HTTPS URL as APP_BASE_URL unless explicitly overridden. Register /account-api/callback at that exact origin in Google and GitHub. Confirm the Scrapingdog key is limited to free credits before adding it. OpenRouter defaults to openrouter/free, and the research queue defaults to eight jobs globally per day and three per account. These limits do not replace provider-side quotas.

Render Free instances sleep when idle. A research job can be delayed until the service wakes. Job records and verification evidence live in PostgreSQL. The worker recovers abandoned jobs through a bounded lease. This release configuration is designed for free-tier staging and demonstrations.

## Backup and rollback

Take a PostgreSQL backup before applying a new release. For local staging, run the following commands in a binary-safe shell. The container temporary directory stores the archive until you copy it out.

```powershell
docker compose -f compose.staging.yaml exec -T postgres pg_dump -U node0 -d node0 -Fc -f /tmp/node0.dump
docker compose -f compose.staging.yaml cp postgres:/tmp/node0.dump .startup-logs/node0-stage.dump
```

Test the archive by restoring it into a new database, checking the entity count and exercising a representative private record query. For hosted staging, use pg_dump against the database's TLS connection string and save the archive in a private location. Roll back the web service to an earlier verified image or Render deploy. Check compatibility with the current schema before rolling back code. Restore data to a separate database first if a migration requires rollback, then redirect staging to that verified copy.

## Hosted release gate

Check /healthz on the HTTPS URL, then complete sign-in, source-backed research, company comparison, project shortlisting, CSV export, invitation tracking and alumni discovery. Check project isolation with two accounts and confirm records survive a service restart. Record the deployed Git SHA and check the provider dashboards for consumption.
