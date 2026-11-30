import hashlib
import hmac
import json
import re
import secrets
from datetime import datetime, timedelta, timezone
from urllib.parse import urlencode
from uuid import uuid4

from fastapi import APIRouter, HTTPException, Request
from sqlalchemy import delete, func, select
from sqlalchemy.dialects.postgresql import insert
from starlette.concurrency import run_in_threadpool

from accounts import GOALS, ROLES, intended_destination, next_page, onboarding_path, portal_for, redirect
from database import Session
from identity import APP_ORIGIN, DEVELOPMENT, ENABLED, SESSION_SECRET
from urllib.parse import urlsplit
from models import Account, PasswordAttempt

router = APIRouter(prefix="/account-api")
ISSUER = "urn:node0:password"
EMAIL = re.compile(r"[^\s@]+@[^\s@]+\.[^\s@]+")
DUMMY = bytes(16).hex() + ":" + bytes(32).hex()


def derive(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=32768, r=8, p=3, maxmem=64 * 1024 * 1024, dklen=32)


def reserve_attempt(email):
    key = hmac.digest(SESSION_SECRET.encode(), email.encode(), "sha256").hex()
    now = datetime.now(timezone.utc)
    cutoff = now - timedelta(minutes=15)
    with Session.begin() as db:
        db.execute(select(func.pg_advisory_xact_lock(341720)))
        db.execute(delete(PasswordAttempt).where(PasswordAttempt.started_at < cutoff))
        if db.scalar(select(func.coalesce(func.sum(PasswordAttempt.count), 0))) >= 120:
            return False
        attempt = db.get(PasswordAttempt, key)
        if attempt and attempt.count >= 8:
            return False
        if attempt:
            attempt.count += 1
        else:
            db.add(PasswordAttempt(key=key, started_at=now, count=1))
    return True


def authenticate(email, password, operation, role, goals):
    if not reserve_attempt(email):
        return None, "limited"
    values = {"role": role or "researcher", "portal": portal_for(goals), "goals": json.dumps(goals)}
    if operation == "register":
        salt = secrets.token_bytes(16)
        encoded = salt.hex() + ":" + derive(password, salt).hex()
        with Session.begin() as db:
            statement = insert(Account).values(id=str(uuid4()), issuer=ISSUER, subject=email,
                                               password_hash=encoded, profile_details="{}", **values)
            id = db.scalar(statement.on_conflict_do_nothing(
                index_elements=[Account.issuer, Account.subject],
            ).returning(Account.id))
        return (id, "") if id else (None, "registration")

    with Session.begin() as db:
        account = db.scalar(select(Account).where(Account.issuer == ISSUER, Account.subject == email))
        salt, expected = ((account.password_hash if account else None) or DUMMY).split(":")
        match = hmac.compare_digest(derive(password, bytes.fromhex(salt)).hex(), expected)
        if not account or not account.password_hash or not match:
            return None, "credentials"
        for field, value in (values.items() if role else ()):
            setattr(account, field, value)
        return account.id, "onboarding" if account.profile_details == "{}" else ""


@router.post("/password")
async def password_login(request: Request):
    if not ENABLED:
        raise HTTPException(503, "Password sign-in is unavailable.")
    origin = request.headers.get("origin", "")
    local_match = False
    if DEVELOPMENT and origin != APP_ORIGIN:
        try:
            incoming, configured = urlsplit(origin), urlsplit(APP_ORIGIN)
            local_match = (incoming.scheme == configured.scheme == "http"
                           and incoming.hostname in {"localhost", "127.0.0.1"}
                           and configured.hostname in {"localhost", "127.0.0.1"}
                           and not (incoming.path or incoming.query or incoming.fragment or incoming.username)
                           and incoming.port == configured.port)
        except ValueError:
            pass
    if origin != APP_ORIGIN and not local_match:
        raise HTTPException(403, "Open the sign-in page from the configured NODE0 website.")
    form = await request.form()
    role = str(form.get("role", ""))
    goals = sorted(set(str(form.get("goals", "")).split(",")))
    operation = str(form.get("operation", ""))
    returning = not role and goals == [""]
    destination = intended_destination(str(form.get("next", "")))
    if returning:
        goals = ["explore"]
    if (not returning and role not in ROLES) or not set(goals) <= GOALS or operation not in {"login", "register"}:
        return redirect("/onboarding")

    portal = portal_for(goals)
    email = str(form.get("email", "")).strip().lower()
    password = str(form.get("password", ""))
    error = "invalid"
    if len(email) <= 254 and EMAIL.fullmatch(email) and password:
        account_id, error = await run_in_threadpool(authenticate, email, password, operation, role, goals)
        if account_id:
            request.session.clear()
            request.session.update(account=account_id, csrf=secrets.token_urlsafe(32))
            if operation == "register" or error == "onboarding":
                return redirect(onboarding_path(role, goals, destination))
            if returning:
                return redirect(destination)
            return redirect(next_page(portal, goals, role))
    if returning:
        return redirect("/login?" + urlencode({"email_error": error, "mode": operation, "next": destination}))
    query = urlencode([("role", role), *(("goal", goal) for goal in goals),
                       ("email_error", error), ("mode", operation)])
    return redirect(f"/login/{portal}?{query}")
