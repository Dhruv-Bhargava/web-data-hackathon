import json
import os
import secrets
from urllib.parse import urlsplit
from uuid import uuid4

from authlib.integrations.base_client import OAuthError
from authlib.integrations.starlette_client import OAuth
from fastapi import APIRouter, FastAPI, HTTPException, Request
from fastapi.responses import RedirectResponse
from httpx import HTTPError
from joserfc.errors import JoseError
from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from starlette.concurrency import run_in_threadpool
from starlette.middleware.sessions import SessionMiddleware

from database import Session
from models import Account, Ecosystem, FounderClaim

ROLES = {"researcher", "organizer", "founder"}
GOALS = {"research", "connect", "organize", "list", "events", "alumni", "explore"}
ISSUER = os.getenv("OIDC_ISSUER_URL", "").strip()
CLIENT_ID = os.getenv("OIDC_CLIENT_ID", "")
CLIENT_SECRET = os.getenv("OIDC_CLIENT_SECRET", "")
SESSION_SECRET = os.getenv("SESSION_SECRET", "")
APP_ORIGIN = os.getenv("APP_BASE_URL", "http://localhost:3000").rstrip("/")
DEVELOPMENT = os.getenv("APP_ENV", "development") == "development"
CONFIGURED = bool(
    ISSUER.startswith("https://") and CLIENT_ID and CLIENT_SECRET and len(SESSION_SECRET) >= 32
    and (APP_ORIGIN.startswith("https://") or (
        DEVELOPMENT and urlsplit(APP_ORIGIN).hostname in {"localhost", "127.0.0.1"}
    ))
)

oauth = OAuth()
if CONFIGURED:
    oauth.register(
        "provider", client_id=CLIENT_ID, client_secret=CLIENT_SECRET,
        server_metadata_url=ISSUER.rstrip("/") + "/.well-known/openid-configuration",
        client_kwargs={"scope": "openid profile email", "code_challenge_method": "S256"},
    )
router = APIRouter(prefix="/account-api")


def setup_accounts(app: FastAPI):
    app.add_middleware(
        SessionMiddleware, secret_key=SESSION_SECRET if CONFIGURED else secrets.token_urlsafe(32),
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
    goal, kind = role_destination[role]
    if goal in goals:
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


async def authorized_form(request):
    account = await run_in_threadpool(require_account, request)
    form = await request.form(max_fields=8, max_files=0, max_part_size=8192)
    token = form.get("csrf")
    expected = request.session.get("csrf")
    if not isinstance(token, str) or not expected or not secrets.compare_digest(token, expected):
        raise HTTPException(403, "Refresh the form and try again.")
    return account, form


@router.get("/status")
def status():
    return {"configured": CONFIGURED, "origin": APP_ORIGIN if CONFIGURED else None}


@router.get("/start")
async def start(request: Request, role: str = "", goals: str = ""):
    chosen = sorted(set(goals.split(",")))
    if role not in ROLES or not set(chosen) <= GOALS:
        return redirect("/onboarding")
    if not CONFIGURED:
        raise HTTPException(503, "Sign-in has not been configured.")
    state = secrets.token_urlsafe(32)
    request.session["intent"] = {"role": role, "goals": chosen, "state": state}
    try:
        return await oauth.provider.authorize_redirect(
            request, APP_ORIGIN + "/account-api/callback", state=state,
        )
    except (OAuthError, HTTPError):
        return redirect("/onboarding?error=sign-in")


def save_account(info, intent):
    values = {
        "id": str(uuid4()), "issuer": ISSUER, "subject": info["sub"],
        "role": intent["role"], "portal": portal_for(intent["goals"]),
        "goals": json.dumps(intent["goals"]),
    }
    statement = insert(Account).values(**values)
    with Session.begin() as db:
        return db.scalar(statement.on_conflict_do_update(
            index_elements=[Account.issuer, Account.subject],
            set_={key: values[key] for key in ("role", "portal", "goals")},
        ).returning(Account.id))


@router.get("/callback")
async def callback(request: Request):
    intent = request.session.get("intent")
    if not CONFIGURED or not intent or request.query_params.get("state") != intent["state"]:
        return redirect("/onboarding?error=sign-in")
    try:
        token = await oauth.provider.authorize_access_token(request)
        request.session.pop("intent", None)
    except (OAuthError, HTTPError, JoseError, ValueError):
        return redirect("/onboarding?error=sign-in")
    info = token.get("userinfo") or {}
    subject = info.get("sub")
    if info.get("iss") != ISSUER or not isinstance(subject, str) or not 0 < len(subject) <= 255:
        return redirect("/onboarding?error=sign-in")
    account_id = await run_in_threadpool(save_account, info, intent)
    request.session.clear()
    request.session.update(account=account_id, csrf=secrets.token_urlsafe(32))
    return redirect(next_page(portal_for(intent["goals"]), intent["goals"], intent["role"]))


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
