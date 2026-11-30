import csv
from io import StringIO
from uuid import uuid4

from fastapi import APIRouter, HTTPException, Request, Response
from sqlalchemy import delete, func, select
from sqlalchemy.dialects.postgresql import insert
from starlette.concurrency import run_in_threadpool

from accounts import authorized_form, redirect, require_account
from database import Session
from models import Claim, Entity, Invitation, Project, ShortlistEntry, Source

router = APIRouter(prefix="/account-api")
STATUSES = {"draft", "sent", "accepted", "declined"}
EXPORT_FIELDS = ("name", "kind", "location", "sector", "summary", "sources", "verification", "project_notes")


def owned_project(db, owner_id, project_id):
    project = db.scalar(select(Project).where(Project.id == project_id, Project.owner_id == owner_id))
    if not project:
        raise HTTPException(404, "Project not found.")
    return project


def shortlist(db, project_id):
    return db.scalars(select(Entity).join(ShortlistEntry, ShortlistEntry.entity_id == Entity.id)
                      .where(ShortlistEntry.project_id == project_id, Entity.published.is_(True))
                      .order_by(Entity.name, Entity.id)).all()


@router.get("/projects")
def projects(request: Request, id: str = ""):
    account = require_account(request)
    with Session() as db:
        if not id:
            pending = select(func.count()).where(
                Invitation.project_id == Project.id, Invitation.status.in_(("draft", "sent")),
            ).scalar_subquery()
            rows = db.execute(select(Project, pending).where(Project.owner_id == account.id).order_by(Project.name))
            return [{"id": project.id, "name": project.name, "objective": project.objective,
                     "archived": project.archived, "pending_invitations": count} for project, count in rows]
        project = owned_project(db, account.id, id)
        items = shortlist(db, id)
        invitations = db.execute(select(Invitation, Entity.name).join(Entity, Entity.id == Invitation.entity_id)
                                 .where(Invitation.project_id == id).order_by(Entity.name))
        return {"id": project.id, "name": project.name, "objective": project.objective, "notes": project.notes,
                "archived": project.archived,
                "items": [{"id": item.id, "name": item.name, "kind": item.kind} for item in items],
                "invitations": [dict(id=item.id, recipient=name, subject=item.subject,
                                     message=item.message, status=item.status) for item, name in invitations]}


@router.post("/projects")
async def change_project(request: Request):
    account, form = await authorized_form(request, max_fields=24)
    return await run_in_threadpool(apply_change, account.id, form)


def apply_change(owner_id, form):
    action = str(form.get("operation", ""))
    with Session.begin() as db:
        if action == "create":
            name = str(form.get("name", "")).strip()
            if not 2 <= len(name) <= 120:
                return redirect("/projects?error=name")
            project = Project(id=str(uuid4()), owner_id=owner_id, name=name)
            db.add(project)
            return redirect(f"/projects?id={project.id}")

        project = owned_project(db, owner_id, str(form.get("project_id", "")))
        target = f"/projects?id={project.id}"
        entity_id = str(form.get("entity_id", ""))
        if action == "update":
            name = str(form.get("name", "")).strip()
            objective = str(form.get("objective", "")).strip()
            notes = str(form.get("notes", "")).strip()
            if not 2 <= len(name) <= 120 or len(objective) > 500 or len(notes) > 2000:
                return redirect(target + "&error=details")
            project.name, project.objective, project.notes = name, objective, notes
            project.archived = form.get("archived") == "yes"
        elif action == "shortlist":
            entity_ids = set(form.getlist("entity_id"))
            if not entity_ids or len(entity_ids) > 20:
                return redirect(target + "&error=entity")
            published = set(db.scalars(select(Entity.id).where(Entity.id.in_(entity_ids), Entity.published.is_(True))))
            if published != entity_ids:
                return redirect(target + "&error=entity")
            db.execute(insert(ShortlistEntry).values([
                {"project_id": project.id, "entity_id": id} for id in sorted(published)
            ]).on_conflict_do_nothing())
        elif action == "remove":
            chosen = set(form.getlist("entity_id"))
            if not chosen or len(chosen) > 20:
                return redirect(target + "&error=entity")
            db.execute(delete(ShortlistEntry).where(ShortlistEntry.project_id == project.id, ShortlistEntry.entity_id.in_(chosen)))
        elif action == "invite":
            person = db.scalar(select(Entity).join(ShortlistEntry, ShortlistEntry.entity_id == Entity.id)
                               .where(ShortlistEntry.project_id == project.id, Entity.id == entity_id,
                                      Entity.kind == "person", Entity.published.is_(True)))
            if not person:
                return redirect(target + "&error=entity")
            subject = str(form.get("subject", "")).strip()
            message = str(form.get("message", "")).strip()
            if not 2 <= len(subject) <= 160 or not 2 <= len(message) <= 2500:
                return redirect(target + "&error=draft")
            db.execute(insert(Invitation).values(
                id=str(uuid4()), project_id=project.id, entity_id=person.id,
                subject=subject, message=message, status="draft",
            ).on_conflict_do_nothing(index_elements=[Invitation.project_id, Invitation.entity_id]))
        elif action == "status":
            status = str(form.get("status", ""))
            invite = db.scalar(select(Invitation).where(
                Invitation.id == str(form.get("invitation_id", "")), Invitation.project_id == project.id))
            if not invite or status not in STATUSES:
                return redirect(target + "&error=status")
            invite.status = status
        else:
            raise HTTPException(400, "Unknown project operation.")
        return redirect(target)


def spreadsheet_value(value):
    text = str(value or "")
    return "'" + text if text.lstrip().startswith(("=", "+", "-", "@")) or text.startswith(("\t", "\r", "\n")) else text


@router.get("/project-export")
def project_export(request: Request, id: str = ""):
    account = require_account(request)
    requested = request.query_params.getlist("column")
    selected = set(request.query_params.getlist("entity_id"))
    fields = [field for field in EXPORT_FIELDS if field in requested or (not requested and field not in {"verification", "project_notes"})]
    if not fields:
        raise HTTPException(400, "Select a valid export column.")
    output = StringIO(newline="")
    writer = csv.writer(output)
    writer.writerow(fields)
    with Session() as db:
        project = owned_project(db, account.id, id)
        items = shortlist(db, project.id)
        if selected:
            items = [item for item in items if item.id in selected]
            if len(items) != len(selected):
                raise HTTPException(422, "Select published records from this shortlist.")
        source_map = {}
        if {"sources", "verification"}.intersection(fields) and items:
            links = db.execute(select(Claim.entity_id, Source.url)
                               .join(Source, Source.id == Claim.source_id)
                               .where(Claim.entity_id.in_([item.id for item in items]), Claim.status == "source_checked")
                               .order_by(Source.url))
            for entity_id, url in links:
                source_map.setdefault(entity_id, set()).add(url)
        for item in items:
            sources = sorted(source_map.get(item.id, set()))
            extras = {"sources": ", ".join(sources), "verification": "source_checked" if sources else "unverified",
                      "project_notes": project.notes}
            writer.writerow([spreadsheet_value(extras[field] if field in extras else getattr(item, field)) for field in fields])
    return Response(output.getvalue(), media_type="text/csv",
                    headers={"Content-Disposition": 'attachment; filename="node0-shortlist.csv"', "Cache-Control": "no-store"})
