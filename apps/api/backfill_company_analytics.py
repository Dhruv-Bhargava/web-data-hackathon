"""Queue a bounded backfill of published company profiles for the research worker."""

from argparse import ArgumentParser

from sqlalchemy import select

from company_analytics import enqueue, provider_keys
from database import Session
from models import Entity


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("ids", nargs="*", help="Published company profile IDs")
    parser.add_argument("--limit", type=int, default=8, help="Maximum profiles to enqueue")
    args = parser.parse_args()
    if not 1 <= args.limit <= 100:
        parser.error("--limit must be between 1 and 100")
    if not all(provider_keys()):
        parser.error("SCRAPINGDOG_API_KEY and GEMINI_API_KEY must be configured on the backend")
    with Session() as db:
        query = select(Entity.id).where(Entity.kind == "startup", Entity.published.is_(True))
        if args.ids:
            query = query.where(Entity.id.in_(args.ids))
        ids = db.scalars(query.order_by(Entity.id).limit(args.limit)).all()
    for entity_id in ids:
        state = enqueue(entity_id)
        print(entity_id, state["job_status"] or "cached")


if __name__ == "__main__":
    main()
