from urllib.parse import urlsplit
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

    sources = {}
    for record in records:
        sources.setdefault(record["url"], {"url": record["url"], "title": record["title"]})
    if not sources:
        return
    db.execute(insert(Source).values(list(sources.values())).on_conflict_do_nothing())
    source_ids = dict(db.execute(select(Source.url, Source.id).where(Source.url.in_(sources))).tuples().all())
    existing_sources = set(db.execute(select(Claim.entity_id, Claim.source_id)
                                     .where(Claim.source_id.in_(source_ids.values()))).tuples().all())
    affiliations = set(db.execute(select(Relationship.origin_id, Relationship.target_id)).tuples().all())
    entities, claims, roles, links = [], [], {}, {}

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
            same_affiliation = bool(len(related) == 1 and (candidate, related[0]) in affiliations)
            same_source = (candidate, source_ids[record["url"]]) in existing_sources
            if not same_affiliation and not same_source:
                continue
        entity_id = matches[0] if matches else "rj-" + sha256(":".join(key).encode()).hexdigest()[:24]
        if not matches:
            entities.append(dict(id=entity_id, kind=kind, name=name[:255],
                location=record["location"][:100], sector=record["sector"][:100], summary=record["summary"],
                published=True))
            existing[key] = [entity_id]
        source_id = source_ids[record["url"]]
        for field, value in {"summary": record["summary"], **record["facts"]}.items():
            if value:
                existing_sources.add((entity_id, source_id))
                claims.append(dict(entity_id=entity_id, source_id=source_id, field=field, value=value,
                                   status="source_checked", checked_on=date(2026, 11, 30)))
        if kind == "person":
            roles[entity_id] = dict(entity_id=entity_id, role="founder")
            if len(related) == 1 and record["url"] == "https://www.aicmuj.com/our-startups":
                key = (entity_id, related[0])
                affiliations.add(key)
                links[key] = dict(origin_id=entity_id, target_id=related[0], kind="founded")

    for model, rows in ((Entity, entities), (Claim, claims), (Role, list(roles.values())),
                        (Relationship, list(links.values()))):
        for offset in range(0, len(rows), 250):
            db.execute(insert(model).values(rows[offset:offset + 250]).on_conflict_do_nothing())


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
        host = urlsplit(url).hostname or ""
        domain = host.removeprefix("www.").split(".")
        if len(domain) == 2 and domain[0] == key:
            website = f"https://{host}"
            db.execute(insert(Claim).values(entity_id=entity_id, source_id=source_id, field="website",
                value=website, status="source_checked", checked_on=date(2026, 11, 30)).on_conflict_do_nothing())
        value = json.dumps([dict(date=when, metric=metric, description=description, amount=amount, unit=unit)
                            | (metadata[0] if metadata else {})
                            for when, metric, description, amount, unit, *metadata in events])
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
