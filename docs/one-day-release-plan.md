# NODE0 one-day release plan

The clock starts when implementation begins. Times are elapsed hours and include deployment and verification. The current scaffold has a fixture-backed directory and a typed API. Budget the day for a public, hosted release of the essential scope in [the MVP criteria](mvp.md), with real accounts, persistent data, live Scrapingdog and the complete organiser-to-student workflow.

Before hour 2, confirm the target host, HTTPS URLs, deployment permissions, provider quotas, and credentials for PostgreSQL, Redis, managed OIDC, Scrapingdog and an OpenAI-compatible research provider. Keep keys in the ignored root .env or the hosting secret store. Verify access with minimal requests once the adapters are in place. Provisioning and schema review can proceed while credentials are being supplied.

| Elapsed | Phase | Work and exit check |
| --- | --- | --- |
| 00:00–02:00 | Scope, data and infrastructure | Set up staging and secret injection. Inspect the seven legacy workbooks and write a field and provenance mapping. Identify real seed sources for Jaipur events, alumni and investors. Record fixtures' separation from release data. Exit with a migration plan, provider access status and a repeatable local startup. |
| 02:00–06:00 | Persistent discovery | Implement migrations and indexes for entities, roles, relationships, sources and claims. Build an idempotent import with a quarantine report for ambiguous rows. Add paginated keyword and structured filters, entity pages and source links. Exit when a rerun yields stable entity counts and a public viewer can find a real Jaipur entity and inspect its evidence. |
| 06:00–09:00 | Identity and accounts | Wire managed OIDC, onboarding and user roles. Store sessions securely and validate identity on the API. Enforce owner checks on private resources. Add navigation and mobile layouts for guest and signed-in states. Exit when two independent users can sign in and cross-account reads and writes fail. |
| 09:00–13:00 | Live intelligence | Add credential-backed Scrapingdog search and page retrieval in a Redis-backed worker. Bound query volume, timeouts and retries. Persist candidates with source URLs and retrieval timestamps, resolve strong identities and hold ambiguous matches for review. Add a research agent that searches stored evidence, invokes live discovery when appropriate and shows citations. Exit when a live query persists a source-backed candidate and provider errors produce an actionable job status. |
| 13:00–17:00 | Research and networking | Implement private projects, shortlists, selected-column CSV exports, startup comparisons and searchable investor, partner, event and alumni views. Add event invitation drafts and manual response tracking. Escape spreadsheet formulas in exported user-controlled fields. Exit when an organiser completes the research-to-invitation flow and a student independently finds an event and relevant alumni. |
| 17:00–20:00 | Staging and hardening | Deploy web, API and worker with HTTPS, health checks and shared persistence. Run role and ownership checks, test mobile and keyboard use, review published contacts and provenance, exercise failed jobs and quota handling, and check logs and client bundles for secrets. Back up the database and rehearse rollback with migration compatibility in mind. |
| 20:00–24:00 | Release and verification | Fix blockers, run build and integration checks again, deploy the release candidate and replay the essential workflow against the hosted URL with two accounts. Confirm data survives a restart and verify production logs and worker health. Publish the URL, setup and operations instructions, and release notes with the exact verified revision. Reserve the final two hours for release fixes or rollback. |

## Release gate

- Public discovery uses persistent, source-backed Jaipur data. Unknown claims and unavailable professional contacts have explicit states.
- Managed sign-in, onboarding, account isolation and authenticated projects work on the hosted build.
- A real Scrapingdog request completes through the worker, and the research response cites evidence. Timeouts, quota errors and retries are visible and bounded.
- A user can compare startups, shortlist people, download a valid CSV, and prepare and track an invitation draft. Investor, event and alumni discovery have usable records.
- The deployed build passes account isolation, keyboard and mobile checks. Deployment, migration, backup and rollback instructions are reproducible. No release-blocking defects remain.

Invitation drafts and manual response tracking are release features. Email delivery, profile claiming, automated activity monitoring, full messaging and advanced analytics are outside this one-day scope. If credentials, data quality or any release gate block launch, report the exact failed check and keep the release at staging. The 24-hour estimate depends on working provider access and usable source data.
