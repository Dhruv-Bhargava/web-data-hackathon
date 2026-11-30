import os
from datetime import datetime, timedelta, timezone
from uuid import uuid4

from fastapi import APIRouter, HTTPException, Request
from sqlalchemy import func, select, update
from starlette.concurrency import run_in_threadpool

from accounts import authorized_form, redirect, require_account
from database import Session
from discovery_assistant import MODES
from identity import DEVELOPMENT
from models import ResearchJob

router = APIRouter(prefix="/account-api")
SCRAPINGDOG_KEY = os.getenv("SCRAPINGDOG_API_KEY", "")
AI_KEY = os.getenv("OPENROUTER_API_KEY") or os.getenv("AI_API_KEY", "")
AI_MODEL = os.getenv("AI_MODEL") or "openrouter/free"
DAILY_LIMIT = max(0, int(os.getenv("RESEARCH_DAILY_LIMIT", "8")))


def queue_job(owner_id, question):
    now = datetime.now(timezone.utc)
    with Session.begin() as db:
        if not DEVELOPMENT and DAILY_LIMIT > 0:
            db.execute(select(func.pg_advisory_xact_lock(203614)))
            daily = ResearchJob.created_at >= now - timedelta(days=1)
            total = db.scalar(select(func.count()).select_from(ResearchJob).where(daily))
            mine = db.scalar(select(func.count()).select_from(ResearchJob).where(daily, ResearchJob.owner_id == owner_id))
            if total >= DAILY_LIMIT or mine >= min(3, DAILY_LIMIT):
                return None
        job = ResearchJob(id=str(uuid4()), owner_id=owner_id, question=question, status="queued",
                          created_at=now, attempts=0, sources=[], findings=[], error="")
        db.add(job)
        return job.id


@router.post("/research")
async def submit_research(request: Request):
    account, form = await authorized_form(request)
    if form.get("operation") == "cancel":
        job_id = str(form.get("id", ""))
        await run_in_threadpool(cancel_job, account.id, job_id)
        return redirect(f"/research?id={job_id}")
    question = str(form.get("question", "")).strip()
    if not 5 <= len(question) <= 400:
        return redirect("/research?error=question")
    mode = str(form.get("mode", "auto"))
    if mode not in {"auto", *MODES}:
        return redirect("/research?error=question")
    if mode in MODES:
        question = f"{MODES[mode]}: {question}"
    if len(question) > 400:
        return redirect("/research?error=question")
    job_id = await run_in_threadpool(queue_job, account.id, question)
    if job_id is None:
        return redirect("/research?error=limit")
    return redirect(f"/research?id={job_id}")


def cancel_job(account_id, job_id):
    if len(job_id) != 36 or any(char not in "0123456789abcdef-" for char in job_id):
        raise HTTPException(422, "Invalid research job.")
    with Session.begin() as db:
        db.execute(update(ResearchJob).where(
            ResearchJob.id == job_id, ResearchJob.owner_id == account_id,
            ResearchJob.status.in_(("queued", "running")),
        ).values(status="cancelled", error=""))


@router.get("/research")
def view_research(request: Request, id: str = ""):
    account = require_account(request)
    with Session() as db:
        query = select(ResearchJob).where(ResearchJob.owner_id == account.id)
        if id:
            job = db.scalar(query.where(ResearchJob.id == id[:36]))
            if not job or job.id != id:
                raise HTTPException(404, "Research job not found.")
            return {key: getattr(job, key) for key in ("id", "question", "status", "sources", "findings", "error")}
        jobs = db.scalars(query.order_by(ResearchJob.created_at.desc()).limit(10))
        return [{"id": job.id, "question": job.question, "status": job.status} for job in jobs]
