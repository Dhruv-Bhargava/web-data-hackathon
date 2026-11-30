"""Load the checked-in, source-attributed Rajasthan directory snapshot."""
import json
import re
import unicodedata
from datetime import date
from hashlib import sha256
from pathlib import Path

from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert

from models import Claim, Entity, Relationship, Role, Source

DATA = Path(__file__).with_name("rajasthan_directory.json")


def identity(name, kind):
    name = unicodedata.normalize("NFKC", name).casefold()
    if kind == "startup":
        name = re.sub(r"\b(?:private limited|pvt\.? ltd\.?|llp|limited)\s*$", "", name).strip()
    return "".join(char for char in name if char.isalnum())


def import_directory(db):
    if not DATA.exists():
        return
    records = json.loads(DATA.read_text(encoding="utf-8"))
    existing = {}
    for entity_id, name, kind in db.execute(select(Entity.id, Entity.name, Entity.kind).where(Entity.published.is_(True))):
        existing.setdefault((kind, identity(name, kind)), []).append(entity_id)

    def source_data(entity_id, record):
        url, title = record["url"], record["title"]
        db.execute(insert(Source).values(url=url, title=title).on_conflict_do_nothing())
        source_id = db.scalar(select(Source.id).where(Source.url == url))
        for field, value in {"summary": record["summary"], **record["facts"]}.items():
            if value:
                db.execute(insert(Claim).values(entity_id=entity_id, source_id=source_id, field=field,
                    value=value, status="source_checked", checked_on=date(2026, 11, 30)).on_conflict_do_nothing())

    for record in sorted(records, key=lambda row: row["kind"] != "startup"):
        kind, name = record["kind"], record["name"]
        key = (kind, identity(name, kind))
        if not key[1] or len(existing.get(key, [])) > 1:
            continue
        company = record.get("company")
        related = existing.get(("startup", identity(company, "startup")), []) if company else []
        matches = existing.get(key, [])
        if matches and kind == "person":
            candidate = matches[0]
            # A shared name is insufficient to join two professional identities.
            same_affiliation = bool(len(related) == 1 and db.scalar(select(Relationship.origin_id).where(
                Relationship.origin_id == candidate, Relationship.target_id == related[0]).limit(1)))
            same_source = db.scalar(select(Source.id).join(Claim, Claim.source_id == Source.id)
                                    .where(Claim.entity_id == candidate, Source.url == record["url"]).limit(1))
            if not same_affiliation and not same_source:
                continue
        entity_id = matches[0] if matches else "rj-" + sha256(":".join(key).encode()).hexdigest()[:24]
        if not matches:
            db.execute(insert(Entity).values(id=entity_id, kind=kind, name=name[:255],
                location=record["location"][:100], sector=record["sector"][:100], summary=record["summary"],
                published=True).on_conflict_do_nothing())
            existing[key] = [entity_id]
        source_data(entity_id, record)
        if kind == "person":
            db.execute(insert(Role).values(entity_id=entity_id, role="founder").on_conflict_do_nothing())
            if len(related) == 1 and record["url"] == "https://www.aicmuj.com/our-startups":
                db.execute(insert(Relationship).values(origin_id=entity_id, target_id=related[0],
                    kind="founded").on_conflict_do_nothing())

def import_growth(db):
    from growth_data import GROWTH, GROWTH_FOUNDERS

    aliases = {
        "woodenstreet": {"woodenstreet", "woodenstreetfurnitures"},
        "minimalist": {"minimalist", "uprisingscience"},
        "cardekho": {"cardekho", "girnarsoftware"},
        "wijungle": {"wijungle", "httpcarttechnologies"},
        "getepay": {"getepay", "futuretekcommerce"},
    }
    startups = {identity(name, "startup"): entity_id for entity_id, name in db.execute(
        select(Entity.id, Entity.name).where(Entity.kind == "startup", Entity.published.is_(True))
    )}
    for name, location, sector, url, title, events in GROWTH:
        key = identity(name, "startup")
        matches = {startups[item] for item in aliases.get(key, {key}) if item in startups}
        if len(matches) > 1:
            continue
        entity_id = next(iter(matches), key)
        db.execute(insert(Entity).values(id=entity_id, kind="startup", name=name,
            location=location, sector=sector, summary=f"{name} operates in {sector.lower()}.", published=True).on_conflict_do_nothing())
        startups.setdefault(key, entity_id)
        db.execute(insert(Source).values(url=url, title=title).on_conflict_do_nothing())
        source_id = db.scalar(select(Source.id).where(Source.url == url))
        db.execute(insert(Claim).values(entity_id=entity_id, source_id=source_id, field="company_name",
            value=name, status="source_checked", checked_on=date(2026, 11, 30)).on_conflict_do_nothing())
        value = json.dumps([dict(date=when, metric=metric, description=description, amount=amount, unit=unit)
                            for when, metric, description, amount, unit in events])
        statement = insert(Claim).values(entity_id=entity_id, source_id=source_id, field="growth_history",
                                         value=value, status="source_checked", checked_on=date(2026, 11, 30))
        db.execute(statement.on_conflict_do_update(index_elements=[Claim.entity_id, Claim.field, Claim.source_id],
            set_={"value": value, "checked_on": date(2026, 11, 30)}))
        for person in GROWTH_FOUNDERS.get(name, ()):
            candidate = "rj-" + sha256(f"person:{identity(person, 'person')}".encode()).hexdigest()[:24]
            other = db.scalar(select(Entity.id).where(Entity.kind == "person", Entity.name.ilike(person),
                Entity.id != candidate).limit(1))
            if other:
                continue
            summary = f"Co-founder of {name}."
            db.execute(insert(Entity).values(id=candidate, kind="person", name=person, location="",
                sector=sector, summary=summary, published=True).on_conflict_do_nothing())
            db.execute(insert(Role).values(entity_id=candidate, role="founder").on_conflict_do_nothing())
            db.execute(insert(Relationship).values(origin_id=candidate, target_id=entity_id,
                kind="cofounder_of").on_conflict_do_nothing())
            db.execute(insert(Claim).values(entity_id=candidate, source_id=source_id, field="summary",
                value=summary, status="source_checked", checked_on=date(2026, 11, 30)).on_conflict_do_nothing())
