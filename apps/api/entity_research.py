"""Entity-specific discovery, source validation and durable background research."""

import asyncio
import os
import re
import time
from datetime import datetime, timedelta, timezone
from difflib import SequenceMatcher
from urllib.parse import urlsplit

import httpx
from fastapi import APIRouter, HTTPException, Request
from sqlalchemy import func, or_, select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.exc import OperationalError
from starlette.concurrency import run_in_threadpool

from accounts import authorized_form
from company_analytics import parse_amount, parse_period, phrase
from company_history import editorial_report
from database import Session
from entity_research_providers import ProviderError, Providers, configured, domain, finish_time, provider_config, text, url
from models import Claim, EnrichmentSnapshot, Entity, Relationship, Role, Source
from profile_enrichment import CURATED, linkedin_id

router = APIRouter()
CHANNEL = "deep_entity_research"
CACHE = timedelta(days=7)
LEASE = timedelta(minutes=10)
COOLDOWN = timedelta(minutes=15)
PERSON = {
    "affiliation": "Current company", "designation": "Designation", "biography": "Biography",
    "education": "Education", "employment": "Employment history", "ventures": "Previous ventures",
    "expertise": "Expertise", "awards": "Achievements and awards", "interviews": "Interviews and publications",
    "professional_social": "Professional social profiles", "professional_contact": "Public business contact",
    "investments": "Investments", "advisory": "Mentorship and advisory", "connections": "Professional affiliations",
    "news": "Professional news", "linkedin": "LinkedIn profile", "photo": "Profile photograph",
}
COMPANY = {
    "overview": "Company overview", "website": "Official website", "logo": "Company logo",
    "linkedin": "LinkedIn company page", "leadership": "Founders and leadership", "founded": "Founded",
    "headquarters": "Headquarters", "sector": "Industry", "business_model": "Business model",
    "product": "Products and services", "customers": "Target customers", "employees": "Employees",
    "revenue": "Revenue", "mrr": "Monthly recurring revenue", "arr": "Annual recurring revenue", "profit": "Profit", "valuation": "Valuation", "funding": "Total funding",
    "round": "Funding rounds", "investors": "Investors", "acquisitions": "Acquisitions",
    "partnerships": "Partnerships", "expansion": "Geographic expansion", "office_coordinates": "Public office coordinates", "hiring": "Hiring", "job_openings": "Open roles",
    "technology": "Technology stack", "competitors": "Competitors", "milestone": "Milestones",
    "news": "Recent news", "risks": "Disclosed business risks", "opportunities": "Disclosed opportunities",
    "professional_contact": "Public business contact", "registration": "Registration",
}
ORGANISATION = {
    "overview": "Overview", "website": "Official website", "linkedin": "LinkedIn page", "leadership": "Leadership",
    "headquarters": "Headquarters", "focus": "Areas of focus", "programmes": "Programmes and resources",
    "partners": "Partners", "news": "News", "professional_contact": "Public business contact",
}
MODIFIERS = {
    "investor": {"portfolio": "Portfolio", "investment_stage": "Investment stage", "investment_focus": "Investment focus"},
    "education": {"education": "Faculties and programmes", "incubation": "Incubation programmes"},
    "accelerator": {"cohorts": "Cohorts", "eligibility": "Eligibility", "funding": "Programme funding"},
    "event": {"event_date": "Event dates", "venue": "Venue", "speakers": "Speakers and organisers",
              "registration": "Public registration"},
}
NUMERIC = {"employees", "revenue", "mrr", "arr", "valuation", "funding", "round", "profit", "job_openings"}
CONTACT = re.compile(r"[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\+\d[\d .()-]{8,}\d)|(?<!\d)\d{10}(?!\d)", re.I)
LINKEDIN = {"linkedin", "photo", "logo"}
PUBLIC_PUBLISHERS = {"entrackr.com", "inc42.com", "yourstory.com", "techcrunch.com", "livemint.com",
                     "indiatimes.com", "business-standard.com"}
CHECKED_FIELDS = {
    "summary": "overview", "experience": "employment", "achievement": "awards", "founded_on": "founded",
    "investment_focus": "investment_focus", "stage": "investment_stage", "support": "programmes",
}


def now():
    return datetime.now(timezone.utc)


def settings_int(key, default, minimum, maximum):
    try:
        return min(maximum, max(minimum, int(os.getenv(key, str(default)))))
    except ValueError:
        return default


def schema_for(kind, roles, summary):
    fields = dict(PERSON if kind == "person" else COMPANY if kind == "startup" else ORGANISATION)
    labels = " ".join([*roles, summary]).casefold()
    if "investor" in roles or ("investor" in labels and kind == "organisation"):
        fields.update(MODIFIERS["investor"])
    if kind == "organisation" and re.search(r"university|college", labels):
        fields.update(MODIFIERS["education"])
    if kind == "organisation" and re.search(r"incubat|accelerat", labels):
        fields.update(MODIFIERS["accelerator"])
    if kind == "event":
        fields.update(MODIFIERS["event"])
        fields.pop("linkedin", None)
    return fields


def entity_row(db, entity_id):
    entity = db.get(Entity, entity_id)
    if not entity or not entity.published:
        raise HTTPException(404, "Published entity not found.")
    return entity


def input_context(db, entity):
    roles = list(db.scalars(select(Role.role).where(Role.entity_id == entity.id)))
    companies = list(db.scalars(select(Entity.name).join(Relationship, Entity.id == Relationship.target_id).where(
        Relationship.origin_id == entity.id, Entity.published.is_(True), Entity.kind.in_(("startup", "organisation")),
        Relationship.kind.in_(("founder_of", "cofounder_of", "cofounder_cto_of", "founded", "works_at")),
    )))
    rows = db.execute(select(Claim.field, Claim.value, Source.url, Source.title, Claim.checked_on)
                      .join(Source).where(Claim.entity_id == entity.id, Claim.status == "source_checked",
                                          Claim.field != "growth_history").order_by(Claim.id)).all()
    fields = schema_for(entity.kind, roles, entity.summary)
    baseline = {}
    sites, anchors, linked = set(), set(), []
    prefix = "in" if entity.kind == "person" else "company"
    if slug := linkedin_id(CURATED.get(entity.id), prefix):
        anchors.add(slug)
    for field, value, href, title, checked in rows:
        if entity.kind == "person" and field == "affiliation" and text(value, 150):
            companies.append(text(value, 150))
        if field == "website" and url(value):
            sites.add(url(value))
        if (field == "official_profile" or phrase(entity.name, title)) and (slug := linkedin_id(href, prefix)):
            anchors.add(slug)
        if field == "official_profile" and (slug := linkedin_id(value, prefix) or linkedin_id(href, prefix)):
            anchors.add(slug)
            if url(href):
                linked.append({"value": f"https://www.linkedin.com/{prefix}/{slug}/", "quote": "Source-checked profile link.",
                               "url": url(href), "title": text(title, 180), "retrieved_at": checked.isoformat() if checked else None,
                               "origin": "checked_directory", "period": "", "number": None, "unit": None})
        name = CHECKED_FIELDS.get(field, field)
        if name == "overview" and entity.kind == "person":
            name = "biography"
        if name == "website" and not url(value):
            continue
        if name in fields and url(href) and text(value) and not CONTACT.search(value):
            baseline.setdefault(name, []).append({
                "value": text(value), "quote": text(value), "url": url(href), "title": text(title, 180),
                "retrieved_at": checked.isoformat() if checked else None, "origin": "checked_directory",
                "period": "", "number": None, "unit": None,
            })
    if len(anchors) == 1 and "linkedin" in fields:
        for proof in linked:
            add_evidence(baseline, "linkedin", proof)
    history = db.execute(select(Claim.value, Source.url, Source.title, Claim.checked_on).join(Source).where(
        Claim.entity_id == entity.id, Claim.status == "source_checked", Claim.field == "growth_history",
    ))
    references, events = editorial_report(entity.name, history)
    for event in events:
        field = {"launch": "milestone", "acquisition": "acquisitions", "partnership": "partnerships",
                 "employees_min": "employees_min", "merchants_min": "merchants_min"}.get(event["kind"], event["kind"])
        if field not in fields and field in {"employees_min", "merchants_min"}:
            fields[field] = event["label"]
        if field in fields:
            source = references[event["source"] - 1]
            add_evidence(baseline, field, {key: source[key] for key in ("url", "title", "retrieved_at")} | {
                "value": event["amount"] or event["quote"], "quote": event["quote"], "origin": "checked_directory",
                "period": event["period"], "number": event["value"], "unit": event["unit"],
            })
    return {"name": entity.name, "kind": entity.kind, "location": entity.location, "sector": entity.sector,
            "affiliations": list(dict.fromkeys(companies))[:8], "roles": roles, "fields": fields,
            "websites": sorted(sites), "anchors": sorted(anchors)}, baseline


def field_state(fields, claims, tried=(), failed=(), pending=False):
    tried, failed = set(tried), set(failed)
    output = {}
    for field, label in fields.items():
        items = claims.get(field, [])
        positives = [item for item in items if not item.get("undisclosed")]
        status = "pending" if pending or field not in tried else "not_found"
        confidence = "none"
        if positives:
            by_period = {}
            if field in {"designation", "website", "linkedin", "founded", "headquarters", "affiliation"} | (NUMERIC - {"round"}):
                for item in positives:
                    if field in NUMERIC and item["number"] is None:
                        continue
                    by_period.setdefault((item["period"], item["unit"]), set()).add(
                        item["number"] if item["number"] is not None else normalize(item["value"])
                    )
            conflict = any(len(values) > 1 for values in by_period.values())
            def corroborates(item, other):
                same_value = ((item["number"], item["unit"]) == (other["number"], other["unit"])
                              if item["number"] is not None else normalize(item["value"]) == normalize(other["value"]))
                return (same_value and item["period"] == other["period"] and domain(item["url"]) != domain(other["url"])
                        and SequenceMatcher(None, normalize(item["quote"]), normalize(other["quote"])).ratio() < .88)

            items = [dict(item, verified=not item.get("undisclosed") and (
                item.get("origin") in {"checked_directory", "matched_linkedin"}
                or any(corroborates(item, other) for other in positives)
            )) for item in items]
            verified = any(item["verified"] for item in items)
            status = "conflicting" if conflict else "verified" if verified else "single_source"
            confidence = "conflicting" if conflict else "corroborated" if verified else "limited"
        elif items:
            status = "not_disclosed"
        elif field in failed:
            status = "api_failure"
        output[field] = {"label": label, "status": status, "confidence": confidence, "evidence": items[:12]}
    complete = sum(state["status"] in {"verified", "single_source"} for state in output.values())
    return {"fields": output, "coverage": round(100 * complete / max(1, len(output))),
            "verified_fields": sum(state["status"] == "verified" for state in output.values())}


def normalize(value):
    return " ".join(re.findall(r"[^\W_]+", value.casefold()))


def queue_data(db, entity_id):
    row = db.get(EnrichmentSnapshot, (entity_id, CHANNEL))
    return row.results[0] if row and row.results else {}


def state(db, entity):
    stored = queue_data(db, entity.id)
    if not stored.get("report"):
        subject, baseline = input_context(db, entity)
        report = field_state(subject["fields"], baseline)
    else:
        report = stored["report"]
    peers = peer_benchmarks(db, entity, report) if entity.kind == "startup" else []
    return {**report, "peers": peers, "available": configured(provider_config()), "status": stored.get("status", "idle"),
            "stage": stored.get("stage"), "error": stored.get("error"), "updated_at": stored.get("finished_at")}


def peer_benchmarks(db, entity, report):
    metrics = ("funding", "revenue", "employees", "valuation")
    lead = report.get("fields", {}).get("competitors", {})
    if lead.get("status") not in {"verified", "single_source"}:
        return []
    names = {item["value"].strip().casefold() for item in lead.get("evidence", []) if not item.get("undisclosed")}
    if not names:
        return []
    companies = db.scalars(select(Entity).where(
        Entity.published.is_(True), Entity.kind == "startup", Entity.id != entity.id,
        func.lower(Entity.name).in_(names),
    ).order_by(Entity.name).limit(6)).all()
    if not companies:
        return []
    duplicates = {company.name.casefold() for company in companies
                  if sum(peer.name.casefold() == company.name.casefold() for peer in companies) > 1}
    roster = [(entity, report)] + [(company, queue_data(db, company.id).get("report") or {})
                                    for company in companies[:5] if company.name.casefold() not in duplicates]
    for index, (company, cached) in enumerate(roster):
        if not cached:
            subject, baseline = input_context(db, company)
            roster[index] = (company, field_state(subject["fields"], baseline))
    return [{"id": company.id, "name": company.name, "metrics": {
        key: [proof for proof in item["evidence"] if proof.get("verified") and proof.get("number") is not None
              and proof.get("period") and proof.get("unit")]
        for key, item in cached.get("fields", {}).items() if key in metrics and item["status"] == "verified"
    }} for company, cached in roster] if len(roster) > 1 else []


def request_entity(entity_id):
    with Session() as db:
        return state(db, entity_row(db, entity_id))


def enqueue(entity_id):
    with Session.begin() as db:
        entity = entity_row(db, entity_id)
        current = now()
        stmt = insert(EnrichmentSnapshot).values(
            entity_id=entity_id, channel=CHANNEL, fetched_at=current, results=[{"status": "queued", "stage": "Queued"}],
        )
        payload = EnrichmentSnapshot.results[0]
        previous = queue_data(db, entity_id)
        queued = {"status": "queued", "stage": "Queued", "report": previous.get("report"),
                  "attempted_at": previous.get("attempted_at"), "finished_at": previous.get("finished_at"),
                  "usage": previous.get("usage", [])}
        db.execute(stmt.on_conflict_do_update(index_elements=[EnrichmentSnapshot.entity_id, EnrichmentSnapshot.channel],
            set_={"fetched_at": current, "results": [queued]},
            where=payload["status"].astext.not_in(("queued", "running")) & or_(
                (payload["status"].astext == "failed") & (EnrichmentSnapshot.fetched_at <= current - COOLDOWN),
                EnrichmentSnapshot.fetched_at <= current - CACHE,
            )))
        db.expire_all()
        return state(db, entity)


def claim_job():
    current = now()
    daily = settings_int("DEEP_RESEARCH_DAILY_LIMIT", 8, 0, 100)
    with Session.begin() as db:
        if not db.scalar(select(func.pg_try_advisory_xact_lock(203617))):
            return None
        query = select(EnrichmentSnapshot).where(EnrichmentSnapshot.channel == CHANNEL)
        recent = db.scalars(query.where(EnrichmentSnapshot.fetched_at > current - timedelta(days=1))).all()
        count = sum(len([ts for ts in row.results[0].get("usage", []) if datetime.fromisoformat(ts) > current - timedelta(days=1)])
                    for row in recent if row.results)
        if count >= daily:
            return None
        status = EnrichmentSnapshot.results[0]["status"].astext
        job = db.scalar(query.join(Entity, Entity.id == EnrichmentSnapshot.entity_id)
            .where(Entity.published.is_(True), EnrichmentSnapshot.fetched_at <= current,
                   or_(status == "queued", (status == "running") & (EnrichmentSnapshot.fetched_at <= current - LEASE)))
            .order_by(EnrichmentSnapshot.fetched_at, EnrichmentSnapshot.entity_id).limit(1).with_for_update(of=EnrichmentSnapshot, skip_locked=True))
        if not job:
            return None
        stamp = current.isoformat()
        previous = job.results[0]
        usage = [ts for ts in previous.get("usage", []) if datetime.fromisoformat(ts) > current - timedelta(days=1)]
        job.results = [{**previous, "status": "running", "stage": "Resolving identity", "error": None,
                        "attempted_at": stamp, "usage": [*usage, stamp]}]
        job.fetched_at = current
        return job.entity_id, stamp


def persist(entity_id, attempt, **update):
    with Session.begin() as db:
        row = db.get(EnrichmentSnapshot, (entity_id, CHANNEL), with_for_update=True)
        if not row or row.results[0].get("attempted_at") != attempt:
            return
        row.results = [{**row.results[0], **update}]
        row.fetched_at = now()


def queries(subject):
    name = subject["name"].replace('"', "")
    hint = (subject["affiliations"] or [subject["location"].split(",")[0]])[0].replace('"', "")
    prefix = f'"{name}"' + (f' "{hint}"' if hint else "")
    if subject["kind"] == "person":
        return [
            (("linkedin", "affiliation", "designation"), prefix + " site:linkedin.com/in", False),
            (("biography", "ventures", "employment", "education", "expertise"), prefix + " biography education professional experience", False),
            (("awards", "interviews", "publications", "advisory", "investments"), prefix + " interviews achievements mentorship investments", False),
        ]
    base = [
        (("linkedin",), prefix + " site:linkedin.com/company", False),
        (("leadership", "founded", "registration", "website", "overview", "headquarters"), prefix + " official website founders headquarters registration", False),
    ]
    if subject["kind"] == "startup":
        base += [
            (("round", "funding", "investors", "valuation"), prefix + " funding rounds investors valuation", False),
            (("employees", "revenue", "profit", "hiring"), prefix + " annual report employees revenue profit hiring", False),
            (("product", "customers", "business_model", "competitors"), prefix + " products customers competitors", False),
        ]
    else:
        base += [(("focus", "programmes", "investment_focus", "portfolio"), prefix + " programmes partners portfolio", False)]
    return base


def relevance(source, subject):
    caption = source["title"] + " " + source["excerpt"]
    checked = {domain(website) for website in subject["websites"]}
    return (4 * phrase(subject["name"], caption) + 3 * (domain(source["url"]) in checked)
            + 2 * any(phrase(name, caption) for name in subject["affiliations"])
            + int(phrase(subject["location"].split(",")[0], caption)))


def office_coordinates(value):
    match = re.fullmatch(r"(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)", value)
    if not match:
        return None
    latitude, longitude = map(float, match.groups())
    if -85 <= latitude <= 85 and -180 <= longitude <= 180:
        return {"latitude": latitude, "longitude": longitude}
    return None


def accept_observation(item, subject, sources):
    if item.field not in subject["fields"] or item.field in LINKEDIN or not 0 <= item.source - 1 < len(sources):
        return None
    source = sources[item.source - 1]
    quote, value = text(item.quote, 700), text(item.value, 500)
    available = " ".join([source["title"], source["excerpt"]])
    if len(quote) < 20 or quote not in available or not phrase(subject["name"], quote):
        return None
    if subject["kind"] == "person" and not (source["origin"] == "linkedin"
            or any(phrase(name, available) for name in subject["affiliations"])):
        return None
    if CONTACT.search(quote) or CONTACT.search(value):
        # Only role-based business addresses published on a previously checked official domain.
        matches = CONTACT.findall(quote)
        official = {domain(website) for website in subject["websites"]}
        if item.field != "professional_contact" or domain(source["url"]) not in official or not matches or any(
            not re.fullmatch(r"(?:info|media|press|support|contact|sales|hello|office)@[\w.-]+", match, re.I)
            or domain("https://" + match.rsplit("@", 1)[-1]) not in official for match in matches
        ):
            return None
    if item.field == "website":
        checked = url(value)
        if not checked:
            return None
        if checked not in subject["websites"]:
            publisher = domain(source["url"])
            branded = normalize(domain(checked).split(".")[0]).replace(" ", "") == normalize(subject["name"]).replace(" ", "")
            if publisher not in PUBLIC_PUBLISHERS or not branded or not phrase("official website", quote):
                return None
        value = checked
    coordinates = None
    if item.field == "office_coordinates" and not item.undisclosed:
        coordinates = office_coordinates(value)
        if not coordinates or not re.search(r"\boffice\b|\bheadquarters\b", quote, re.I):
            return None
    if item.undisclosed:
        if not phrase(subject["fields"][item.field], quote) and not phrase(item.field.replace("_", " "), quote):
            return None
        if not re.search(r"not disclosed|did not disclose|undisclosed|not publicly available", quote, re.I):
            return None
        value = "Explicitly undisclosed"
    elif not value or value not in quote:
        return None
    period = parse_period(text(item.period, 45), quote)
    number, unit = None, None
    if item.field in NUMERIC and not item.undisclosed:
        if item.field == "revenue" and re.search(r"\b(?:run.rate|annual recurring|monthly recurring|MRR|ARR)\b", quote, re.I):
            return None
        if item.field == "job_openings":
            converted = re.sub(r"\b(?:job openings|open positions|open roles|vacancies)\b", "employees", quote, flags=re.I)
            if converted == quote:
                return None
            number, unit = parse_amount("employees", value, converted)
            if number is not None:
                unit = "open roles"
        elif item.field == "profit":
            if not re.search(r"\bnet profit\b", quote, re.I):
                return None
            number, unit = parse_amount("revenue", value, re.sub(r"\bprofit\b", "revenue", quote, flags=re.I))
        else:
            number, unit = parse_amount(item.field, value, quote)
        if number is None:
            return None
    return {**{key: source[key] for key in ("url", "title", "retrieved_at", "origin")},
            "value": value, "quote": quote, "period": period or "", "number": number, "unit": unit,
            "undisclosed": item.undisclosed, "coordinates": coordinates}


def add_evidence(claims, field, item):
    current = claims.setdefault(field, [])
    key = (item["url"], item["value"], item["period"])
    if not any((other["url"], other["value"], other["period"]) == key for other in current) and len(current) < 30:
        current.append(item)


def candidate_linkedin(subject, sources):
    prefix = "in" if subject["kind"] == "person" else "company"
    anchors = subject["anchors"]
    if anchors:
        return anchors[:1] if len(anchors) == 1 else []
    scores = {}
    for source in sources:
        slug = linkedin_id(source["url"], prefix)
        if slug and phrase(subject["name"], source["title"]):
            scores[slug] = max(scores.get(slug, 0), relevance(source, subject))
    return sorted(scores, key=lambda slug: (-scores[slug], slug))[:2]


def linkedin_identity(subject, data):
    person = subject["kind"] == "person"
    name = (data.get("fullName") or data.get("full_name")
            or f"{text(data.get('first_name'))} {text(data.get('last_name'))}") if person else (
                data.get("company_name") or data.get("name"))
    if normalize(text(name)) != normalize(subject["name"]):
        return False
    if person:
        experiences = data.get("experience")
        employers = [text(data.get("current_company"))]
        if isinstance(experiences, list):
            employers.extend(text(item.get("company_name") or item.get("company"))
                             for item in experiences[:20] if isinstance(item, dict))
        return any(normalize(expected) == normalize(company) for expected in subject["affiliations"]
                   for company in employers if company)
    official = {domain(website) for website in subject["websites"]}
    website = url(data.get("website"))
    return bool((website and domain(website) in official) or (
        phrase(subject["location"].split(",")[0], text(data.get("headquarters") or data.get("location")))
        and phrase(subject["sector"], text(data.get("industry")))
    ))


def asset_url(value, person):
    checked = url(value)
    if not checked:
        return ""
    parts = urlsplit(checked)
    kind = "profile-displayphoto" if person else "company-logo"
    if not re.fullmatch(r"media(?:-[a-z0-9-]+)?\.licdn\.com", parts.netloc) or kind not in parts.path:
        return ""
    return checked


async def add_linkedin(providers, subject, sources, claims, failed, tried):
    if "linkedin" not in subject["fields"]:
        return
    if not providers.scrapingdog:
        failed.add("linkedin")
        return
    tried.update(("linkedin", "photo", "logo"))
    slugs = candidate_linkedin(subject, sources)
    person = subject["kind"] == "person"
    matches = []
    lookup_failed = False
    for slug in slugs:
        try:
            profile = await providers.linkedin(slug, not person)
        except ProviderError:
            lookup_failed = True
            failed.add("linkedin")
            continue
        if linkedin_identity(subject, profile):
            matches.append((slug, profile))
    if len(matches) != 1 or lookup_failed:
        return
    slug, data = matches[0]
    href = f"https://www.linkedin.com/{'in' if person else 'company'}/{slug}/"
    source = {"url": href, "title": subject["name"] + " LinkedIn profile", "retrieved_at": finish_time(), "origin": "linkedin"}
    identity_excerpt = " ".join(filter(None, [subject["name"], text(data.get("headline")),
                                     text(data.get("current_company")), text(data.get("about") or data.get("description"), 1800)]))
    sources.append({**source, "excerpt": identity_excerpt})
    evidence = {**source, "origin": "matched_linkedin", "period": "", "number": None, "unit": None,
                "quote": "Profile identifier and professional context matched the directory entity."}
    add_evidence(claims, "linkedin", {**evidence, "value": href})
    images = {image for key in ("profile_photo", "profile_pic", "profile_picture", "profile_photo_url", "logo", "logo_url")
              if (image := asset_url(data.get(key), person))}
    if len(images) == 1:
        add_evidence(claims, "photo" if person else "logo", {**evidence, "value": next(iter(images))})


async def research(subject, claims, providers, progress):
    started = time.monotonic()
    initial_states = field_state(subject["fields"], claims)
    before = initial_states["coverage"]
    previously_found = {key for key, item in initial_states["fields"].items()
                        if item["status"] in {"verified", "single_source"}}
    seen, tried, failed = {}, set(), set()
    initial = queries(subject)
    budget = settings_int("DEEP_RESEARCH_SEARCH_LIMIT", 9, 3, 16)
    extracted = 0

    async def collect(plan):
        batches = await asyncio.gather(*(providers.search(query, news) for _, query, news in plan), return_exceptions=True)
        for (fields, _, _), results in zip(plan, batches, strict=True):
            fields = set(fields) & subject["fields"].keys()
            tried.update(fields)
            if isinstance(results, BaseException):
                failed.update(fields)
                continue
            for source in results:
                seen.setdefault(source["url"], source)

    def report(pending):
        current = field_state(subject["fields"], claims, tried, failed, pending)
        return {**current, "before": before, "sources_analyzed": extracted, "provider_calls": dict(providers.calls),
                "new_fields": [state["label"] for key, state in current["fields"].items()
                               if key not in previously_found and state["status"] in {"verified", "single_source"}],
                "seconds": round(time.monotonic() - started, 2)}

    async def extract_sources(sources, target):
        nonlocal extracted
        if not sources:
            return
        try:
            rows = await providers.extract({key: value for key, value in subject.items() if key not in {"fields", "anchors"}},
                                           {key: subject["fields"][key] for key in target}, sources)
        except ProviderError:
            failed.update(target)
            return
        extracted = max(extracted, len(sources))
        for item in rows:
            if value := accept_observation(item, subject, sources):
                add_evidence(claims, item.field, value)

    await collect(initial[:budget - 2])
    await progress("Checking identity and sources", report(True))
    ranked = sorted(seen.values(), key=lambda item: relevance(item, subject), reverse=True)
    await add_linkedin(providers, subject, ranked, claims, failed, tried)
    known = {domain(website) for website in subject["websites"]}
    pages = [item for item in ranked if item["origin"] == "search" and (
        domain(item["url"]) in known or (relevance(item, subject) >= 4 and
        domain(item["url"]) in PUBLIC_PUBLISHERS))][:4]
    if providers.scrapingdog:
        contents = await asyncio.gather(*(providers.page(item["url"]) for item in pages), return_exceptions=True)
        for item, content in zip(pages, contents, strict=True):
            if isinstance(content, str) and content:
                item["excerpt"] = text(item["excerpt"] + " " + content, 6200)
                item["origin"] = "public_page"
    await extract_sources(ranked[:22], subject["fields"])
    await progress("Researching remaining fields", report(True))
    missing = [key for key in subject["fields"] if key not in LINKEDIN and not claims.get(key)]
    n = budget - len(initial[:budget - 2])
    if missing:
        chunks = [missing[i:i + 3] for i in range(0, len(missing), 3)]
        focus = f'"{subject["name"].replace(chr(34), "")}"'
        if subject["affiliations"]:
            focus += f' "{subject["affiliations"][0].replace(chr(34), "")}"'
        elif subject["location"]:
            focus += " " + subject["location"].split(",")[0]
        if "news" in missing:
            chunks = [["news"], *([field for field in chunk if field != "news"] for chunk in chunks)]
        plan = [(tuple(chunk), focus + " " + " OR ".join(subject["fields"][field] for field in chunk),
                 chunk == ["news"] and bool(providers.scrapingdog)) for chunk in chunks if chunk][:n]
        await collect(plan)
        ranked = sorted(seen.values(), key=lambda item: relevance(item, subject), reverse=True)
        await extract_sources(ranked[:28], missing)
    return report(False), bool(extracted or claims.get("linkedin"))


def run_next():
    config = provider_config()
    if not configured(config) or not (job := claim_job()):
        return False
    entity_id, attempt = job
    with Session() as db:
        entity = db.get(Entity, entity_id)
        if not entity or not entity.published:
            persist(entity_id, attempt, status="failed", stage="Interrupted", error="This profile is no longer public.")
            return True
        subject, baseline = input_context(db, entity)
        previous = queue_data(db, entity_id).get("report") or {}
        for field, saved in previous.get("fields", {}).items():
            if field not in subject["fields"]:
                continue
            for record in saved.get("evidence", []):
                stamp = record.get("retrieved_at")
                if not stamp or record.get("origin") in {"checked_directory", "matched_linkedin"}:
                    continue
                try:
                    captured = datetime.fromisoformat(stamp)
                except ValueError:
                    continue
                if captured.tzinfo and captured >= now() - timedelta(days=30):
                    add_evidence(baseline, field, record)

    async def run():
        async with httpx.AsyncClient(timeout=httpx.Timeout(20, connect=6), follow_redirects=False) as client:
            async def progress(stage, report):
                await asyncio.to_thread(persist, entity_id, attempt, stage=stage, report=report)
            return await research(subject, baseline, Providers(client, config), progress)

    try:
        result, usable = asyncio.run(asyncio.wait_for(run(), timeout=220))
        persist(entity_id, attempt, status="completed" if usable else "failed", stage="Finished",
                report=result, finished_at=finish_time(),
                error=None if usable else "No provider evidence could be processed. Check provider configuration and quotas.")
    except OperationalError:
        raise
    except Exception:
        persist(entity_id, attempt, status="failed", stage="Interrupted",
                error="Research could not finish. Existing evidence is still available.")
    return True


@router.get("/api/v1/entities/{entity_id}/deep-research")
def read_entity_research(entity_id: str):
    return request_entity(entity_id)


@router.get("/account-api/deep-research-status")
def research_status(id: str):
    return request_entity(id)


@router.post("/account-api/deep-research")
async def start_research(request: Request):
    _, form = await authorized_form(request)
    entity_id = form.get("entity_id")
    if not isinstance(entity_id, str) or not re.fullmatch(r"[a-zA-Z0-9_-]{1,128}", entity_id):
        raise HTTPException(422, "Invalid entity ID.")
    if not configured(provider_config()):
        raise HTTPException(503, "Deep Research providers are not configured.")
    return await run_in_threadpool(enqueue, entity_id)
