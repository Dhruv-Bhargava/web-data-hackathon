from datetime import date, datetime
from enum import StrEnum
from typing import Literal
from zoneinfo import ZoneInfo

from fastapi import FastAPI, HTTPException, Query
from pydantic import BaseModel, ConfigDict
from sqlalchemy import func, or_, select, text
from sqlalchemy.exc import SQLAlchemyError

from accounts import setup_accounts
from password_auth import router as password_router
from research import router as research_router
from projects import router as projects_router
from workspace import router as workspace_router
from profile_enrichment import CHANNEL, profile_state, router as enrichment_router, view_state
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


class Profile(DirectoryEntry):
    roles: list[str]
    evidence: list[Evidence]
    founders: list[RelatedProfile]
    related: list[RelatedProfile]
    social_profiles: list[VerifiedSocialProfile]
    enrichment: dict | None = None


app = FastAPI(title="NODE0 API", version="0.2.0")
setup_accounts(app)
app.include_router(password_router)
app.include_router(research_router)
app.include_router(projects_router)
app.include_router(workspace_router)
app.include_router(enrichment_router)

FOUNDING_RELATIONSHIPS = ("founder_of", "cofounder_of", "cofounder_cto_of", "founded")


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
        filters.append(func.lower(Entity.location) == location.strip().lower())
    if sector.strip():
        filters.append(func.lower(Entity.sector) == sector.strip().lower())
    for term in q.lower().split():
        filters.append(or_(*(
            func.lower(column).contains(term, autoescape=True)
            for column in (Entity.name, Entity.summary, Entity.sector, Entity.location)
        ), select(Role.entity_id).where(
            Role.entity_id == Entity.id, func.lower(Role.role).contains(term, autoescape=True),
        ).exists()))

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
        return Profile(
            **DirectoryEntry.model_validate(entity).model_dump(exclude={"source_count"}),
            source_count=len({claim.url for claim in claims}),
            roles=list(roles),
            evidence=claims,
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
                           .where(EnrichmentSnapshot.entity_id == entity_id, EnrichmentSnapshot.channel != CHANNEL)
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
