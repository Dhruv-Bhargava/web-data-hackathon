import os
from urllib.parse import urlsplit

from authlib.integrations.starlette_client import OAuth

SESSION_SECRET = os.getenv("SESSION_SECRET", "")
APP_ORIGIN = (os.getenv("APP_BASE_URL") or os.getenv("RENDER_EXTERNAL_URL") or "http://localhost:3000").rstrip("/")
DEVELOPMENT = os.getenv("APP_ENV", "development") == "development"
origin = urlsplit(APP_ORIGIN)
ENABLED = len(SESSION_SECRET) >= 32 and not (origin.path or origin.query or origin.fragment or origin.username or origin.password) and (
    (origin.scheme == "https" and bool(origin.hostname))
    or (DEVELOPMENT and origin.scheme == "http" and origin.hostname in {"localhost", "127.0.0.1"})
)

oauth = OAuth()
providers: dict[str, str] = {}


def register(name, prefix, issuer, **options):
    client_id = os.getenv(f"{prefix}_CLIENT_ID", "")
    secret = os.getenv(f"{prefix}_CLIENT_SECRET", "")
    if ENABLED and client_id and secret:
        oauth.register(name, client_id=client_id, client_secret=secret, **options)
        providers[name] = issuer


def register_oidc(name, prefix, issuer):
    if issuer.startswith("https://"):
        register(
            name, prefix, issuer,
            server_metadata_url=issuer.rstrip("/") + "/.well-known/openid-configuration",
            client_kwargs={"scope": "openid profile", "code_challenge_method": "S256"},
        )


register_oidc("oidc", "OIDC", os.getenv("OIDC_ISSUER_URL", "").strip())
register_oidc("google", "GOOGLE", "https://accounts.google.com")
register(
    "github", "GITHUB", "https://github.com",
    authorize_url="https://github.com/login/oauth/authorize",
    access_token_url="https://github.com/login/oauth/access_token",
    api_base_url="https://api.github.com/",
    client_kwargs={"code_challenge_method": "S256"},
)


async def provider_subject(name, request):
    client = oauth.create_client(name)
    token = await client.authorize_access_token(request)
    if name == "github":
        response = await client.get("user", token=token, headers={"Accept": "application/vnd.github+json"})
        response.raise_for_status()
        user_id = response.json().get("id")
        if type(user_id) is int and user_id > 0:
            return str(user_id)
        return None
    claims = token.get("userinfo") or {}
    subject = claims.get("sub")
    if claims.get("iss") == providers[name] and isinstance(subject, str) and 0 < len(subject) <= 255:
        return subject
    return None
