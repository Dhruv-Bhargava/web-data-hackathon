# Architecture

The monorepo contains a Next.js and TypeScript web app in `apps/web` and a FastAPI service in `apps/api`. The web server calls the typed JSON API. Initial public endpoints are `GET /health` and `GET /api/v1/entities`. The public list endpoint supports keyword, category, location and sector filters, with offset pagination and a matching count. The profile endpoint returns published entities and checked claims. The readiness endpoint checks database access. Investor discovery filters roles on people and organisations so that a founder who also invests retains a single identity.

## Persistence and ownership

Persistent discovery uses PostgreSQL, SQLAlchemy and Alembic. A common entity identifier anchors people, startups, organisations and events. Roles such as founder, investor and alumnus describe identities and relationships. Claims link to one or more sources with retrieval timestamps and verification states. Domain or canonical profile matches can support resolution. Same-name people require corroboration.

Public discovery permits read-only browsing. Managed OIDC authentication gates private projects, exports, invitations and ownership requests. API permission checks enforce user and organisation ownership. Imports preserve original rows and provenance. Publish only public or consented professional channels with evidence.

## Live research

Next.js submits research requests to FastAPI. FastAPI will enqueue long-running jobs through Celery and Redis. Workers use Scrapingdog for public search and page retrieval, normalise candidates, retain source evidence and flag conflicts or ambiguous identities for review. Keep credentials server-side and bound retries, concurrency and provider spend. The research agent should consult stored evidence first and cite supporting sources for material factual claims. Profile ownership requires verified evidence and administrative approval.

Public discovery uses the PostgreSQL seed set. The workbook import stages unpublished candidates for review. Managed OIDC, account-scoped ecosystem creation and founder claim submission are implemented. Claim review, Scrapingdog, workers and the research agent are subsequent milestones.
