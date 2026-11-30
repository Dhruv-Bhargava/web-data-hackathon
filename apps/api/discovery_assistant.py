import re

from sqlalchemy import select

from database import Session
from models import Claim, Entity, Role, Source

MODES = {
    "startups": "Find startups",
    "investors": "Find potential investors",
    "partners": "Find business partners",
    "founders": "Find founders",
    "events": "Find events",
    "hiring": "Find hiring signals",
    "locations": "Find physical locations",
    "trends": "Explore search trends",
    "leads": "Find additional web leads",
}
STOP_WORDS = set("find potential startups startup investor investors seeking businesses business partners partner company companies founders founder jaipur looking would could should about help need want with from that this into for and the are who can based".split())
ALIASES = {
    "early": {"seed", "series a", "early stage"},
    "b2b": {"business buyers", "businesses"},
    "edtech": {"education", "coaching"},
    "saas": {"software", "subscriptions"},
    "fintech": {"financial technology", "payments"},
    "ai": {"artificial intelligence", "machine learning", "generative ai"},
    "judges": {"judge", "juror", "jury", "hackathon mentor"},
}


def discovery_mode(question):
    prefix, separator, rest = question.partition(": ")
    if separator and prefix in MODES.values():
        return next(key for key, label in MODES.items() if label == prefix), rest
    if re.search(r"\b(hiring|jobs?|vacanc(?:y|ies)|careers)\b", question, re.I):
        return "hiring", question
    if re.search(r"\b(investors?|fundraise|venture capital)\b", question, re.I):
        return "investors", question
    if re.search(r"\b(partners?|collaborat\w*)\b", question, re.I):
        return "partners", question
    if re.search(r"\b(founders?|judges?|alumni)\b", question, re.I):
        return "founders", question
    if re.search(r"\b(events?|meetups?|conference|hackathons?)\b", question, re.I):
        return "events", question
    return "startups", question


def directory_candidates(question):
    mode, query = discovery_mode(question)
    terms = sorted(set(re.findall(r"[a-z0-9]{2,}", query.lower())) - STOP_WORDS)[:20]
    query = select(Entity.id, Entity.name, Entity.kind, Entity.sector, Entity.summary,
                   Claim.value, Source.url).select_from(Entity).join(Claim, Claim.entity_id == Entity.id)
    query = query.join(Source, Source.id == Claim.source_id).where(
        Entity.published.is_(True), Claim.status == "source_checked",
        Claim.field.not_in(("professional_contact", "official_profile", "growth_history")),
    )
    if mode == "investors":
        query = query.where(select(Role.entity_id).where(Role.entity_id == Entity.id, Role.role == "investor").exists())
    elif mode == "founders":
        query = query.where(select(Role.entity_id).where(Role.entity_id == Entity.id, Role.role == "founder").exists())
    elif mode == "events":
        query = query.where(Entity.kind == "event")
    else:
        query = query.where(Entity.kind.in_(("startup",) if mode == "startups" else ("startup", "organisation")))
    grouped = {}
    with Session() as db:
        for row in db.execute(query.order_by(Entity.id, Claim.id).limit(2000)):
            group = grouped.setdefault(row.id, [row.name, row.sector, row.summary, {}])
            values = group[3].setdefault(row.url, [])
            if row.value not in values:
                values.append(row.value)

    ranked = []
    for id, (name, sector, summary, sources) in grouped.items():
        text = " ".join([name, sector, summary, *(fact for facts in sources.values() for fact in facts)]).lower()
        matched = [term for term in terms if any(
            re.search(r"\b" + re.escape(option) + r"\b", text)
            for option in ({term} | ALIASES.get(term, set()))
        )]
        if terms and not matched:
            continue
        ranked.append((len(matched), name, id, matched, sources))
    result = []
    for _, name, id, matched, sources in sorted(ranked, key=lambda row: (-row[0], row[1]))[:6]:
        for url, facts in list(sources.items())[:2]:
            result.append(dict(entity_id=id, title=name, url=url, excerpt=" ".join(facts)[:950],
                               origin="directory", matched_terms=matched))
    return result
