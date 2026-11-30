# Hackathon MVP

The demo follows a Jaipur AI hackathon organiser from discovering judges through reviewing evidence, shortlisting candidates, exporting research and preparing invitation drafts. It closes with a student exploring events and alumni.

| Problem | Demo acceptance criterion |
| --- | --- |
| P01 Find judges and mentors | Filter Jaipur people by relevant expertise, review sources, shortlist candidates and draft invitations for manual tracking. |
| P02 Find investors and partners | Filter investor and partner candidates by sector and stage and show why each result matches. |
| P03 Discover events and alumni | Browse relevant events and discover alumni by institution and interest. |
| P04 Analyse companies | Compare two startup profiles and export selected project records with source URLs. |
| P05 Find reliable contacts | Show a public professional contact alongside its source and verification state, or show that no contact is available. |
| P06 Discover emerging startups | Run a live Scrapingdog search and surface deduplicated candidates with evidence for review. |

## Build order

1. Scaffold the web application and typed API with a fictional directory. Verify keyword search and category filtering.
2. Add PostgreSQL migrations, managed authentication, onboarding, role checks, profiles, source evidence and an idempotent legacy import. Inspect the source schema before mapping fields. The related legacy checkout currently contains seven research workbooks in its data directory.
3. Connect Scrapingdog discovery through a worker. Extract candidate claims with sources, resolve strong identities and queue ambiguous matches for review.
4. Add projects, CSV exports, startup comparison, event and alumni discovery and invitation drafts. Add a research agent that ranks source-backed results and can request live discovery. Rehearse the organiser-to-student demo.

Bookmarks, profile claiming and automated activity monitoring are secondary. Full messaging, advanced analytics and learned recommendations follow the hackathon.
