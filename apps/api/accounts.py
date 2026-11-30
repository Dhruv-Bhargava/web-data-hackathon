import json
import secrets
from urllib.parse import parse_qsl, urlencode, urlsplit
from uuid import uuid4

from authlib.integrations.base_client import OAuthError
from fastapi import APIRouter, FastAPI, HTTPException, Request
from fastapi.responses import RedirectResponse
from httpx import HTTPError
from joserfc.errors import JoseError
from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from starlette.concurrency import run_in_threadpool
from starlette.middleware.sessions import SessionMiddleware

from database import Session
from identity import APP_ORIGIN, ENABLED, SESSION_SECRET, oauth, provider_subject, providers
from models import Account, Ecosystem, FounderClaim

ROLES = {"researcher", "organizer", "founder", "student", "investor", "mentor", "representative"}
GOALS = {"research", "connect", "organize", "list", "events", "alumni", "explore"}
router = APIRouter(prefix="/account-api")


def setup_accounts(app: FastAPI):
    app.add_middleware(
        SessionMiddleware, secret_key=SESSION_SECRET if ENABLED else secrets.token_urlsafe(32),
        session_cookie="node0_session", max_age=60 * 60 * 8,
        same_site="lax", https_only=APP_ORIGIN.startswith("https://"),
    )
    app.include_router(router)


def portal_for(goals):
    if "list" in goals:
        return "founder"
    if "alumni" in goals:
        return "student"
    return "general"


def next_page(portal, goals, role):
    if portal == "founder":
        return "/claim-company"
    if "organize" in goals:
        return "/ecosystems/new"
    if "alumni" in goals:
        return "/discover?kind=alumnus"
    role_destination = {
        "researcher": ("research", "startup"),
        "organizer": ("events", "event"),
        "founder": ("connect", "person"),
    }
    goal, kind = role_destination.get(role, ("explore", ""))
    if kind and goal in goals:
        return f"/discover?kind={kind}"
    if "events" in goals:
        return "/discover?kind=event"
    if "research" in goals:
        return "/discover?kind=startup"
    if "connect" in goals:
        return "/discover?kind=person"
    return "/"


def redirect(path):
    return RedirectResponse(path, status_code=303, headers={"Cache-Control": "no-store"})


def require_account(request):
    account_id = request.session.get("account")
    if not account_id:
        raise HTTPException(401, "Sign in to continue.")
    with Session() as db:
        account = db.get(Account, account_id)
    if account is None:
        request.session.clear()
        raise HTTPException(401, "Sign in to continue.")
    return account


async def authorized_form(request, *, max_fields=8):
    account = await run_in_threadpool(require_account, request)
    form = await request.form(max_fields=max_fields, max_files=0, max_part_size=8192)
    token = form.get("csrf")
    expected = request.session.get("csrf")
    if not isinstance(token, str) or not expected or not secrets.compare_digest(token, expected):
        raise HTTPException(403, "Refresh the form and try again.")
    return account, form


@router.get("/status")
def status():
    return {"providers": list(providers), "origin": APP_ORIGIN if ENABLED else None, "password": ENABLED}


def intended_destination(value):
    allowed = {"/", "/dashboard", "/projects", "/research", "/ecosystems/new", "/claim-company"}
    if value in allowed:
        return value
    if value.startswith("/research?q=") and len(value) <= 4800:
        query = parse_qsl(value.partition("?")[2])
        if len(query) == 1 and query[0][0] == "q" and 0 < len(query[0][1]) <= 370:
            return "/research?" + urlencode(query)
    return "/"


@router.get("/start")
async def start(request: Request, role: str = "", goals: str = "", provider: str = "", next: str = ""):
    returning = not role and not goals
    chosen = ["explore"] if returning else sorted(set(goals.split(",")))
    role = "researcher" if returning else role
    if role not in ROLES or not set(chosen) <= GOALS:
        return redirect("/onboarding")
    provider = provider or ("oidc" if "oidc" in providers else "")
    if provider not in providers:
        raise HTTPException(503, "Sign-in has not been configured.")
    state = secrets.token_urlsafe(32)
    request.session["intent"] = {"role": role, "goals": chosen, "state": state, "provider": provider, "returning": returning, "next": intended_destination(next)}
    try:
        return await oauth.create_client(provider).authorize_redirect(
            request, APP_ORIGIN + "/account-api/callback", state=state,
        )
    except (OAuthError, HTTPError):
        return oauth_failure(request.session.pop("intent", None))


def oauth_failure(intent):
    if intent and intent.get("returning"):
        return redirect("/login?" + urlencode({"error": "sign-in", "next": intent["next"]}))
    return redirect("/onboarding?error=sign-in")


def save_account(issuer, subject, intent):
    values = {
        "id": str(uuid4()), "issuer": issuer, "subject": subject,
        "role": intent["role"], "portal": portal_for(intent["goals"]),
        "goals": json.dumps(intent["goals"]),
        "profile_details": "{}",
    }
    statement = insert(Account).values(**values)
    with Session.begin() as db:
        created = db.scalar(statement.on_conflict_do_nothing(
            index_elements=[Account.issuer, Account.subject],
        ).returning(Account.id))
        if created:
            return created, True
        if intent.get("returning"):
            existing = db.scalar(select(Account).where(Account.issuer == issuer, Account.subject == subject))
            return existing.id, existing.profile_details == "{}"
        record = db.execute(statement.on_conflict_do_update(
            index_elements=[Account.issuer, Account.subject],
            set_={key: values[key] for key in ("role", "portal", "goals")},
        ).returning(Account.id, Account.profile_details)).one()
        return record.id, record.profile_details == "{}"


@router.get("/callback")
async def callback(request: Request):
    intent = request.session.get("intent")
    provider = intent.get("provider") if intent else None
    if not intent or provider not in providers or request.query_params.get("state") != intent["state"]:
        return oauth_failure(intent)
    try:
        subject = await provider_subject(provider, request)
    except (OAuthError, HTTPError, JoseError, ValueError):
        return oauth_failure(request.session.pop("intent", None))
    if not subject:
        return oauth_failure(request.session.pop("intent", None))
    account_id, created = await run_in_threadpool(save_account, providers[provider], subject, intent)
    request.session.clear()
    request.session.update(account=account_id, csrf=secrets.token_urlsafe(32))
    if created:
        return redirect(onboarding_path("" if intent.get("returning") else intent["role"], intent["goals"], intent["next"]))
    if intent.get("returning"):
        return redirect(intent["next"])
    return redirect(next_page(portal_for(intent["goals"]), intent["goals"], intent["role"]))


def onboarding_path(role, goals, destination="/"):
    params = [("role", role), *(("goal", goal) for goal in goals)] if role else []
    if destination != "/":
        params.append(("next", destination))
    return "/onboarding?" + urlencode(params) if params else "/onboarding"


@router.get("/me")
def me(request: Request):
    account = require_account(request)
    with Session() as db:
        ecosystems = db.scalars(select(Ecosystem).where(
            Ecosystem.owner_id == account.id,
        ).order_by(Ecosystem.name, Ecosystem.id)).all()
        claims = db.scalars(select(FounderClaim).where(
            FounderClaim.account_id == account.id,
        ).order_by(FounderClaim.company)).all()
    return {
        "profile": json.loads(account.profile_details or "{}"),
        "onboarding_pending": account.profile_details == "{}",
        "role": account.role, "portal": account.portal, "goals": json.loads(account.goals),
        "csrf": request.session["csrf"],
        "ecosystems": [
            {"id": item.id, "name": item.name, "description": item.description} for item in ecosystems
        ],
        "claims": [{"company": item.company, "status": item.status} for item in claims],
    }


@router.post("/sign-out")
async def sign_out(request: Request):
    await authorized_form(request)
    request.session.clear()
    return redirect("/")


@router.post("/ecosystems")
async def create_ecosystem(request: Request):
    account, form = await authorized_form(request)
    if account.portal not in {"student", "general"}:
        raise HTTPException(403, "An organizer or student account is required.")
    name = str(form.get("name", "")).strip()
    description = str(form.get("description", "")).strip()
    if not 2 <= len(name) <= 120 or len(description) > 2000:
        return redirect("/ecosystems/new?error=invalid")
    statement = insert(Ecosystem).values(
        id=str(uuid4()), owner_id=account.id, name=name, description=description,
    )
    await run_in_threadpool(insert_record, statement)
    return redirect("/?created=ecosystem")


def insert_record(statement):
    with Session.begin() as db:
        db.execute(statement)


@router.post("/claims")
async def create_claim(request: Request):
    account, form = await authorized_form(request)
    if account.portal != "founder":
        raise HTTPException(403, "Use the founder claim portal.")
    company = str(form.get("company", "")).strip()
    evidence_url = str(form.get("evidence_url", "")).strip()
    company_key = " ".join(company.casefold().split())
    try:
        parsed = urlsplit(evidence_url)
        valid_url = parsed.scheme == "https" and parsed.hostname and not parsed.username and not parsed.password
    except ValueError:
        valid_url = False
    if not 2 <= len(company) <= 120 or len(company_key) > 255 or not valid_url or len(evidence_url) > 1800:
        return redirect("/claim-company?error=invalid")
    statement = insert(FounderClaim).values(
        id=str(uuid4()), account_id=account.id, company=company, company_key=company_key,
        evidence_url=evidence_url, status="pending_review",
    ).on_conflict_do_nothing(index_elements=[FounderClaim.account_id, FounderClaim.company_key])
    await run_in_threadpool(insert_record, statement)
    return redirect("/claim-company?submitted=1")


@router.post("/onboarding")
async def finish_onboarding(request: Request):
    account, form = await authorized_form(request, max_fields=26)
    roles = list(dict.fromkeys(form.getlist("role")))
    goals = list(dict.fromkeys(form.getlist("goal")))
    interests = list(dict.fromkeys(form.getlist("interest")))
    industries = {"AI", "SaaS", "FinTech", "EdTech", "Healthcare", "Sustainability"}
    destination = intended_destination(str(form.get("next", "")))
    if not roles or not goals or not set(roles) <= ROLES or not set(goals) <= GOALS or not set(interests) <= industries:
        return redirect(onboarding_path("", [], destination) + ("&" if destination != "/" else "?") + "error=answers")
    profile = {key: str(form.get(key, "")).strip()[:limit] for key, limit in (
        ("name", 80), ("affiliation", 120), ("designation", 80), ("location", 100),
    )}
    profile.update(roles=roles, interests=interests)
    await run_in_threadpool(save_preferences, account.id, roles[0], goals, profile)
    if destination != "/" and not {"list", "organize"}.intersection(goals):
        return redirect(destination)
    return redirect(next_page(portal_for(goals), goals, roles[0]))


def save_preferences(account_id, role, goals, profile):
    with Session.begin() as db:
        account = db.get(Account, account_id)
        account.role = role
        account.portal = portal_for(goals)
        account.goals = json.dumps(goals)
        account.profile_details = json.dumps(profile)
