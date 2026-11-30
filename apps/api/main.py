from enum import StrEnum

from fastapi import FastAPI, Query
from pydantic import BaseModel


class EntityKind(StrEnum):
    person = "person"
    startup = "startup"
    organisation = "organisation"
    event = "event"


class DiscoveryKind(StrEnum):
    person = "person"
    startup = "startup"
    investor = "investor"
    organisation = "organisation"
    event = "event"


class Entity(BaseModel):
    id: str
    name: str
    kind: EntityKind
    location: str = "Jaipur"
    summary: str
    roles: tuple[str, ...] = ()


class EntityList(BaseModel):
    items: list[Entity]
    total: int


ENTITIES = (
    Entity(id="demo-person", name="Sample Founder", kind="person",
           summary="Builds AI tooling for student teams.", roles=("founder", "mentor")),
    Entity(id="demo-startup", name="Sample Ledger", kind="startup",
           summary="Develops inventory software for small businesses."),
    Entity(id="demo-investor", name="Sample Seed Collective", kind="organisation",
           summary="Invests in early-stage software companies.", roles=("investor",)),
    Entity(id="demo-organisation", name="Sample Campus Incubator", kind="organisation",
           summary="Runs entrepreneurship workshops and mentoring programmes."),
    Entity(id="demo-event", name="Sample Jaipur AI Meetup", kind="event",
           summary="A meetup for founders and students building with AI."),
)

app = FastAPI(title="NODE0 API", version="0.1.0")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/v1/entities")
def list_entities(
    q: str = Query(default="", max_length=120),
    kind: DiscoveryKind | None = None,
) -> EntityList:
    terms = q.casefold().split()
    items = []
    for entity in ENTITIES:
        if kind == DiscoveryKind.investor:
            if "investor" not in entity.roles:
                continue
        elif kind is not None and entity.kind != kind:
            continue

        searchable = " ".join(
            (entity.name, entity.summary, entity.location, *entity.roles)
        ).casefold()
        if all(term in searchable for term in terms):
            items.append(entity)

    return EntityList(items=items, total=len(items))
