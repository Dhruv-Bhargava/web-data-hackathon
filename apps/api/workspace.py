import os
import re
from datetime import datetime, timezone
from uuid import uuid4

from fastapi import APIRouter, HTTPException, Request
from sqlalchemy import delete, func, select, update
from sqlalchemy.dialects.postgresql import insert
from starlette.concurrency import run_in_threadpool

from accounts import authorized_form, redirect, require_account
from database import Session
from models import Bookmark, Claim, Entity, FounderClaim, ResearchJob, ReviewLog, Source

router = APIRouter()


def require_admin(account):
    # Grant moderation by account ID, never by an unverified signup email.
    if account.id not in {value.strip() for value in os.getenv("NODE0_ADMIN_ACCOUNT_IDS", "").split(",") if value.strip()}:
        raise HTTPException(403, "Moderation access is required.")


@router.get("/account-api/bookmarks")
def bookmarks(request: Request):
    account = require_account(request)
    with Session() as db:
        rows = db.execute(select(Entity.id, Entity.name, Entity.kind, Entity.location)
                          .join(Bookmark, Bookmark.entity_id == Entity.id)
                          .where(Bookmark.account_id == account.id, Entity.published.is_(True))
                          .order_by(Entity.name, Entity.id))
        return [row._asdict() for row in rows]


@router.post("/account-api/bookmarks")
async def change_bookmark(request: Request):
    account, form = await authorized_form(request)
    entity_id = str(form.get("entity_id", ""))
    action = form.get("operation")
    if action not in {"save", "remove"} or not re.fullmatch(r"[a-zA-Z0-9_-]{1,128}", entity_id):
        raise HTTPException(422, "Invalid bookmark.")
    await run_in_threadpool(save_bookmark, account.id, entity_id, action)
    return redirect("/bookmarks" if action == "remove" else f"/entities/{entity_id}")


def save_bookmark(account_id, entity_id, action):
    with Session.begin() as db:
        if action == "remove":
            db.execute(delete(Bookmark).where(Bookmark.account_id == account_id, Bookmark.entity_id == entity_id))
        else:
            if not db.scalar(select(Entity.id).where(Entity.id == entity_id, Entity.published.is_(True))):
                raise HTTPException(404, "Profile not found.")
            db.execute(insert(Bookmark).values(account_id=account_id, entity_id=entity_id).on_conflict_do_nothing())


@router.get("/api/v1/analytics")
def analytics():
    with Session() as db:
        sectors = db.execute(select(Entity.sector, func.count().label("count"))
                             .where(Entity.published.is_(True), Entity.kind == "startup")
                             .group_by(Entity.sector).order_by(func.count().desc(), Entity.sector)).all()
        categories = db.execute(select(Entity.kind, func.count().label("count"))
                                 .where(Entity.published.is_(True)).group_by(Entity.kind)).all()
        checked = db.scalar(select(func.count(func.distinct(Claim.entity_id))).join(Entity, Entity.id == Claim.entity_id)
                            .where(Entity.published.is_(True), Claim.status == "source_checked"))
        latest = db.scalar(select(func.max(Claim.checked_on)).join(Entity, Entity.id == Claim.entity_id)
                           .where(Entity.published.is_(True), Claim.status == "source_checked"))
        return {"sectors": [row._asdict() for row in sectors], "categories": [row._asdict() for row in categories],
                "checked_profiles": checked, "last_source_check": latest}


@router.get("/account-api/moderation")
def moderation(request: Request):
    require_admin(require_account(request))
    with Session() as db:
        claims = db.execute(select(FounderClaim.id, FounderClaim.company, FounderClaim.evidence_url, FounderClaim.status)
                            .order_by((FounderClaim.status == "pending_review").desc(), FounderClaim.company).limit(100))
        evidence = db.execute(select(Claim.id, Entity.name, Claim.field, Claim.value, Source.url)
                              .join(Entity, Entity.id == Claim.entity_id).join(Source, Source.id == Claim.source_id)
                              .where(Claim.status == "unverified").order_by(Claim.id.desc()).limit(60))
        logs = db.execute(select(ReviewLog.target, ReviewLog.decision, ReviewLog.recorded_at)
                          .order_by(ReviewLog.recorded_at.desc()).limit(20))
        jobs = db.execute(select(ResearchJob.status, func.count().label("count")).group_by(ResearchJob.status))
        return {"claims": [row._asdict() for row in claims], "evidence": [row._asdict() for row in evidence],
                "audit": [row._asdict() for row in logs], "jobs": [row._asdict() for row in jobs]}


@router.post("/account-api/moderation")
async def moderate(request: Request):
    account, form = await authorized_form(request)
    require_admin(account)
    target = str(form.get("target", ""))
    decision = str(form.get("decision", ""))
    kind = form.get("kind")
    if decision not in {"approved", "rejected"} or not (
        kind == "founder" and re.fullmatch(r"[0-9a-f-]{36}", target)
        or kind == "evidence" and re.fullmatch(r"[0-9]{1,9}", target) and decision == "approved"
    ):
        raise HTTPException(422, "Invalid review decision.")
    await run_in_threadpool(record_review, account.id, kind, target, decision)
    return redirect("/admin")


def record_review(reviewer_id, kind, target, decision):
    if kind == "founder":
        statement = update(FounderClaim).where(FounderClaim.id == target, FounderClaim.status == "pending_review",
                                              FounderClaim.account_id != reviewer_id).values(status=decision)
    else:
        statement = update(Claim).where(Claim.id == int(target), Claim.status == "unverified").values(
            status="source_checked", checked_on=datetime.now(timezone.utc).date())
    with Session.begin() as db:
        if not db.execute(statement).rowcount:
            raise HTTPException(409, "The record is unavailable, already reviewed, or owned by you.")
        db.add(ReviewLog(id=str(uuid4()), reviewer_id=reviewer_id, target=f"{kind}:{target}",
                         decision=decision, recorded_at=datetime.now(timezone.utc)))
