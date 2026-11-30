from datetime import date, datetime
import re
import json
from enum import StrEnum
from typing import Literal
from zoneinfo import ZoneInfo

from fastapi import FastAPI, HTTPException, Query
from pydantic import BaseModel, ConfigDict
from sqlalchemy import func, literal_column, or_, select, text
from sqlalchemy.exc import SQLAlchemyError

from accounts import setup_accounts
from company_analytics import ATTEMPT as ANALYTICS_ATTEMPT, CHANNEL as ANALYTICS_CHANNEL, JOB as ANALYTICS_JOB, router as analytics_router
from password_auth import router as password_router
from research import router as research_router
from projects import router as projects_router
from workspace import router as workspace_router
from profile_enrichment import CHANNEL, profile_state, router as enrichment_router, view_state
from entity_research import CHANNEL as DEEP_RESEARCH_CHANNEL, router as deep_research_router
from company_news import CHANNEL as NEWS_CHANNEL, JOB as NEWS_JOB, router as news_router
from database import Session
from models import Claim, EnrichmentSnapshot, Entity, Relationship, Role, Source


class DiscoveryKind(StrEnum):
    person = "person"
    founder = "founder"
    startup = "startup"
    investor = "investor"
    organisation = "organisation"
    event = "event"
    alumnus = "alumnus"


class DirectoryEntry(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    kind: str
    location: str
    sector: str
    summary: str
    event_starts_on: date | None = None
    event_ends_on: date | None = None
    source_count: int = 0


class EntityList(BaseModel):
    items: list[DirectoryEntry]
    total: int
    limit: int
    offset: int


class Evidence(BaseModel):
    field: str
    value: str
    status: str
    checked_on: date | None
    url: str
    title: str


class RelatedProfile(BaseModel):
    id: str
    name: str
    relationship: str


class VerifiedSocialProfile(BaseModel):
    channel: str
    url: str
    title: str
    excerpt: str
    fetched_at: datetime


class GrowthPoint(BaseModel):
    date: str
    metric: str
    description: str
    amount: float | None
    unit: str | None
    url: str
    source: str


class Profile(DirectoryEntry):
    roles: list[str]
    evidence: list[Evidence]
    founders: list[RelatedProfile]
    related: list[RelatedProfile]
    social_profiles: list[VerifiedSocialProfile]
    enrichment: dict | None = None
    growth: list[GrowthPoint] = []


app = FastAPI(title="NODE0 API", version="0.2.0")
setup_accounts(app)
app.include_router(password_router)
app.include_router(research_router)
app.include_router(projects_router)
app.include_router(workspace_router)
app.include_router(enrichment_router)
app.include_router(analytics_router)
app.include_router(news_router)
app.include_router(deep_research_router)

FOUNDING_RELATIONSHIPS = ("founder_of", "cofounder_of", "cofounder_cto_of", "founded")
SEARCH_CONCEPTS = {
    "edtech": ("education", "coaching", "learning"),
    "fintech": ("payments", "financial technology", "lending"),
    "cybersecurity": ("cyber security", "network security"),
    "saas": ("software as a service", "software subscriptions"),
    "cleantech": ("green technology", "clean energy", "sustainability"),
    "web scraping": ("web data extraction", "scraper"),
    "agritech": ("agriculture technology", "farming", "agricultural technology"),
    "healthtech": ("healthcare technology", "digital health", "medical technology"),
    "mobility": ("automotive technology", "transportation", "vehicle technology"),
    "artificial intelligence": ("ai", "machine learning", "generative ai"),
}


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/ready")
def ready() -> dict[str, str]:
    try:
        with Session() as session:
            session.execute(text("SELECT 1 FROM entities LIMIT 1"))
    except SQLAlchemyError:
        raise HTTPException(503, "Directory database unavailable") from None
    return {"status": "ready"}


@app.get("/api/v1/entities")
def list_entities(
    q: str = Query(default="", max_length=120),
    search_mode: Literal["keyword", "concept"] = "keyword",
    kind: DiscoveryKind | None = None,
    timing: Literal["all", "active", "past"] = "all",
    location: str = Query(default="", max_length=100),
    sector: str = Query(default="", max_length=100),
    sources: Literal["any", "checked"] = "any",
    contact: bool = False,
    stage: str = Query(default="", max_length=100),
    sort: Literal["name", "name_desc", "sources"] = "name",
    limit: int = Query(default=24, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
) -> EntityList:
    filters = [Entity.published.is_(True)]
    checked = select(Claim).where(Claim.entity_id == Entity.id, Claim.status == "source_checked")
    source_count = checked.with_only_columns(func.count(func.distinct(Claim.source_id))).scalar_subquery()
    if sources == "checked":
        filters.append(checked.exists())
    if contact:
        filters.append(checked.where(Claim.field == "professional_contact").exists())
    if kind == DiscoveryKind.investor and stage.strip():
        filters.append(checked.where(Claim.field == "stage", func.lower(Claim.value).contains(stage.strip().lower(), autoescape=True)).exists())
    if kind in (DiscoveryKind.investor, DiscoveryKind.alumnus, DiscoveryKind.founder):
        filters.append(select(Role.entity_id).where(Role.entity_id == Entity.id, Role.role == kind).exists())
    elif kind:
        filters.append(Entity.kind == kind)

    if kind == DiscoveryKind.event and timing == "active":
        filters.append(Entity.event_ends_on >= datetime.now(ZoneInfo("Asia/Kolkata")).date())
    elif kind == DiscoveryKind.event and timing == "past":
        filters.append(Entity.event_ends_on < datetime.now(ZoneInfo("Asia/Kolkata")).date())

    if location.strip():
        location_key = location.strip().lower()
        filters.append(or_(func.lower(Entity.location) == location_key,
                           func.lower(Entity.location).startswith(location_key + ",", autoescape=True)))
    if sector.strip():
        filters.append(func.lower(Entity.sector) == sector.strip().lower())
    config = literal_column("'simple'::regconfig")
    document = literal_column("to_tsvector('simple', name || ' ' || summary || ' ' || sector || ' ' || location)")
    normalized = " ".join(q.casefold().split())
    if search_mode == "concept":
        meanings = {value: concept for concept, synonyms in SEARCH_CONCEPTS.items() for value in (concept, *synonyms)}
        terms = "|".join(re.escape(value) for value in sorted(meanings, key=len, reverse=True))
        normalized = re.sub(r"(?<!\w)(?:" + terms + r")(?!\w)", lambda match: meanings[match[0]].replace(" ", "_"), normalized)
    for term in normalized.split():
        concept = term.replace("_", " ")
        alternatives = (concept, *SEARCH_CONCEPTS.get(concept, ())) if search_mode == "concept" else (term,)
        matches = []
        for alternative in alternatives:
            lexemes = func.plainto_tsquery(config, alternative)
            matches.extend((
                document.op("@@")(lexemes),
                func.lower(Entity.name).contains(alternative, autoescape=True),
                checked.where(Claim.field.not_in(("professional_contact", "growth_history")),
                              func.to_tsvector(config, Claim.value).op("@@")(lexemes)).exists(),
                select(Role.entity_id).where(Role.entity_id == Entity.id, Role.role == alternative).exists(),
            ))
        filters.append(or_(*matches))

    with Session() as session:
        total = session.scalar(select(func.count()).select_from(Entity).where(*filters))
        order = Entity.name.desc() if sort == "name_desc" else Entity.name
        ordering = (source_count.desc(), order, Entity.id) if sort == "sources" else (order, Entity.id)
        entities = session.execute(
            select(Entity, source_count).where(*filters).order_by(*ordering).offset(offset).limit(limit)
        )
        return EntityList(
            total=total,
            limit=limit,
            offset=offset,
            items=[DirectoryEntry.model_validate(entity).model_copy(update={"source_count": count}) for entity, count in entities],
        )


@app.get("/api/v1/sitemap/entities")
def sitemap_entities() -> list[str]:
    with Session() as session:
        return list(session.scalars(select(Entity.id).where(Entity.published.is_(True)).order_by(Entity.id)))


@app.get("/api/v1/entities/{entity_id}")
def entity_profile(entity_id: str) -> Profile:
    with Session() as session:
        entity = session.scalar(select(Entity).where(Entity.id == entity_id, Entity.published.is_(True)))
        if entity is None:
            raise HTTPException(404, "Entity not found")
        roles = session.scalars(select(Role.role).where(Role.entity_id == entity_id).order_by(Role.role))
        evidence = session.execute(
            select(Claim.field, Claim.value, Claim.status, Claim.checked_on, Source.url, Source.title)
            .join(Source, Source.id == Claim.source_id)
            .where(Claim.entity_id == entity_id, Claim.status == "source_checked")
            .order_by(Claim.field, Source.url)
        )
        founders = db_founders(session, entity_id)
        claims = [Evidence.model_validate(row._mapping) for row in evidence]
        growth = [dict(event, url=claim.url, source=claim.title)
                  for claim in claims if claim.field == "growth_history" for event in json.loads(claim.value)]
        return Profile(
            **DirectoryEntry.model_validate(entity).model_dump(exclude={"source_count"}),
            source_count=len({claim.url for claim in claims}),
            roles=list(roles),
            evidence=[claim for claim in claims if claim.field != "growth_history"],
            growth=sorted(growth, key=lambda item: item["date"]),
            founders=founders,
            related=related_profiles(session, entity_id),
            social_profiles=official_social_profiles(session, entity_id),
            enrichment=view_state(profile_state(session, entity)),
        )


def db_founders(session, entity_id):
    rows = session.execute(
        select(Entity.id, Entity.name, Relationship.kind)
        .join(Relationship, Relationship.origin_id == Entity.id)
        .where(Relationship.target_id == entity_id, Entity.published.is_(True),
               Relationship.kind.in_(FOUNDING_RELATIONSHIPS))
        .order_by(Entity.name, Relationship.kind)
    )
    return [RelatedProfile(id=id, name=name, relationship=kind) for id, name, kind in rows]


def official_social_profiles(session, entity_id):
    rows = session.scalars(select(EnrichmentSnapshot)
                           .where(EnrichmentSnapshot.entity_id == entity_id,
                                  EnrichmentSnapshot.channel.not_in((CHANNEL, ANALYTICS_CHANNEL, ANALYTICS_ATTEMPT, ANALYTICS_JOB, NEWS_CHANNEL, NEWS_JOB, DEEP_RESEARCH_CHANNEL)))
                           .order_by(EnrichmentSnapshot.channel))
    return [
        VerifiedSocialProfile(channel=row.channel, url=result["url"], title=result["title"],
                              excerpt=result["excerpt"], fetched_at=row.fetched_at)
        for row in rows for result in row.results if result.get("verification") == "official_link"
    ]


def related_profiles(session, entity_id):
    rows = session.execute(
        select(Entity.id, Entity.name, Relationship.kind)
        .join(Relationship, Relationship.target_id == Entity.id)
        .where(Relationship.origin_id == entity_id, Entity.published.is_(True))
        .order_by(Entity.name)
    )
    return [RelatedProfile(id=id, name=name, relationship=kind) for id, name, kind in rows]
