"""Company news fetched on demand and retained in the directory database."""
import re
from datetime import datetime, timedelta, timezone

import httpx
from fastapi import APIRouter, HTTPException
from sqlalchemy import func, select

from database import Session
from models import EnrichmentSnapshot, Entity
from profile_enrichment import company_key
from research import SCRAPINGDOG_KEY
from research_worker import ProviderFailure, safe_url, structured_rows

router = APIRouter()
CHANNEL = "company_news"


@router.get("/api/v1/entities/{entity_id}/news")
def company_news(entity_id: str):
    with Session.begin() as db:
        entity = db.get(Entity, entity_id)
        if not entity or not entity.published or entity.kind != "startup":
            raise HTTPException(404, "Company not found.")
        now = datetime.now(timezone.utc)
        snapshot = db.get(EnrichmentSnapshot, (entity_id, CHANNEL))
        if snapshot and now - snapshot.fetched_at < timedelta(hours=24):
            return {"items": snapshot.results, "updated_at": snapshot.fetched_at}
        if not SCRAPINGDOG_KEY:
            raise HTTPException(503, "Company news is temporarily unavailable.")
        if not db.scalar(select(func.pg_try_advisory_xact_lock(func.hashtextextended(f"node0:{CHANNEL}:{entity_id}", 0)))):
            if snapshot:
                return {"items": snapshot.results, "updated_at": snapshot.fetched_at}
            raise HTTPException(503, "Company news is already being fetched.")
        db.expire_all()
        snapshot = db.get(EnrichmentSnapshot, (entity_id, CHANNEL))
        if snapshot and now - snapshot.fetched_at < timedelta(hours=24):
            return {"items": snapshot.results, "updated_at": snapshot.fetched_at}
        brand = re.sub(r"(?:\s+(?:private|pvt\.?|limited|ltd\.?|llp))+$", "", entity.name, flags=re.I)
        query = re.sub(r"[^\w &.-]", " ", brand).strip()
        if len(company_key(query)) < 3:
            return {"items": [], "updated_at": None}
        try:
            with httpx.Client(timeout=httpx.Timeout(12, connect=5)) as client:
                rows = structured_rows(client, "/google_news/v2",
                                       {"query": f'"{query}" {entity.location}', "country": "in"}, "news_results")
        except ProviderFailure:
            if snapshot:
                return {"items": snapshot.results, "updated_at": snapshot.fetched_at}
            raise HTTPException(503, "Company news is temporarily unavailable.") from None
        items = {}
        for row in rows[:15]:
            url = safe_url(row.get("link"))
            title = str(row.get("title") or "").strip()
            if not url or not title or company_key(query) not in company_key(title):
                continue
            items.setdefault(url, {"url": url, "title": title[:250],
                "publisher": str(row.get("source") or "")[:120], "date": str(row.get("date") or "")[:60]})
        if snapshot is None:
            snapshot = EnrichmentSnapshot(entity_id=entity_id, channel=CHANNEL)
            db.add(snapshot)
        snapshot.results = list(items.values())
        snapshot.fetched_at = now
        return {"items": snapshot.results, "updated_at": now}
