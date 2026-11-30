"""Queue a bounded batch of published entities without spending API credits immediately."""

from argparse import ArgumentParser

from sqlalchemy import select

from database import Session
from entity_research import CHANNEL, enqueue
from entity_research_providers import configured, provider_config
from models import Entity, EnrichmentSnapshot, Role


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--kind", choices=("person", "founder", "startup", "organisation", "event"))
    parser.add_argument("--limit", type=int, default=10, help="Batch size")
    parser.add_argument("--all", action="store_true", help="Queue all eligible profiles in batches")
    parser.add_argument("ids", nargs="*")
    args = parser.parse_args()
    if not 1 <= args.limit <= 100:
        parser.error("--limit must be between 1 and 100")
    if not configured(provider_config()):
        parser.error("Configure Gemini or OpenRouter, plus a supported search provider, before queueing.")
    cursor = ""
    while True:
        with Session() as db:
            query = select(Entity.id).where(Entity.published.is_(True), Entity.id > cursor)
            if args.kind == "founder":
                query = query.where(select(Role.entity_id).where(Entity.id == Role.entity_id, Role.role == "founder").exists())
            elif args.kind:
                query = query.where(Entity.kind == args.kind)
            if args.ids:
                query = query.where(Entity.id.in_(args.ids))
            else:
                query = query.where(~select(EnrichmentSnapshot.entity_id).where(
                    EnrichmentSnapshot.entity_id == Entity.id, EnrichmentSnapshot.channel == CHANNEL,
                ).exists())
            ids = db.scalars(query.order_by(Entity.id).limit(args.limit)).all()
        if not ids:
            break
        for entity_id in ids:
            print(entity_id, enqueue(entity_id)["status"])
        cursor = ids[-1]
        if not args.all:
            break


if __name__ == "__main__":
    main()
