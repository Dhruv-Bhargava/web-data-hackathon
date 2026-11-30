"""Project checked growth claims into the same observation format as live research."""

import json
import re
from datetime import date, datetime, timezone

from pydantic import BaseModel, Field, ValidationError


class Milestone(BaseModel):
    date: str
    metric: str
    description: str
    amount: float | None = Field(default=None, allow_inf_nan=False)
    unit: str | None = None


METRICS = {
    "Monthly recurring revenue": ("mrr", "Monthly recurring revenue"),
    "Annual recurring revenue": ("arr", "Annual recurring revenue"),
    "Team size milestone (lower bound)": ("employees_min", "Reported minimum team size"),
    "Merchant milestone (lower bound)": ("merchants_min", "Reported minimum merchants"),
    "Store count": ("stores", "Stores"),
    "Customers": ("customers", "Customers"),
    "Funding": ("round", "Funding round"),
    "Product": ("launch", "Product milestone"),
    "Acquisition announcement": ("acquisition", "Acquisition announcement"),
}


def period_start(value):
    if not re.fullmatch(r"\d{4}(?:-\d{2}(?:-\d{2})?)?", value):
        return None
    try:
        return date.fromisoformat(value + {4: "-01-01", 7: "-01", 10: ""}[len(value)])
    except ValueError:
        return None


def editorial_report(name, claims):
    sources, records = [], []
    for value, url, title, checked in claims:
        try:
            items = [Milestone.model_validate(item) for item in json.loads(value)]
        except (ValueError, TypeError, ValidationError):
            continue
        if not checked or not url.startswith(("https://", "http://")):
            continue
        source = len(sources) + 1
        observed = datetime.combine(checked, datetime.min.time(), timezone.utc).isoformat()
        sources.append(dict(id=source, url=url, title=title, publisher="", published="", retrieved_at=observed,
                            checked_on=checked.isoformat(), type="directory"))
        for event in items:
            if period_start(event.date) is None:
                continue
            kind, label = METRICS.get(event.metric, ("milestone", event.metric))
            if kind == "round":
                stage = re.search(r"\b(?:series [a-z]|pre-IPO|seed)\b", event.description, re.I)
                if stage:
                    label = stage[0]
            value = event.amount
            unit = event.unit
            investors = []
            if kind == "round":
                investor = re.search(r"(?:led by (.+?)\.|^(.+?) led the )", event.description, re.I)
                if investor:
                    investors = [next(name for name in investor.groups() if name)]
            records.append(dict(kind=kind, company=name, label=label, detail="", period=event.date, value=value,
                                unit=unit, amount=f"{value:,.0f} {unit or ''}".strip() if value is not None else "",
                                investors=investors, source=source, quote=event.description))
    return sources, records


def same_round(a, b):
    if a["kind"] != "round" or b["kind"] != "round" or a["company"] != b["company"]:
        return False
    left, right = a["period"], b["period"]
    if not left or not right:
        return False
    if left != right and not (left.startswith(right + "-") or right.startswith(left + "-")):
        return False
    same_stage = a["label"].casefold() == b["label"].casefold() and a["label"] != "Funding round"
    same_amount = a["value"] is not None and (a["value"], a["unit"]) == (b["value"], b["unit"])
    return same_stage or same_amount


def combine(live, sources, records):
    live = live or {}
    provider_sources = live.get("sources", [])
    offset = max((source["id"] for source in provider_sources), default=0)
    provider_records = live.get("records", [])
    combined = [dict(row, source=row["source"] + offset) for row in records]
    for row in provider_records:
        original = next((prior for prior in combined if same_round(prior, row)), None)
        if not original:
            combined.append(row)
        elif original["value"] is None and row["value"] is not None:
            combined[combined.index(original)] = row
    if not combined and not live:
        return None
    return dict(updated_at=live.get("updated_at"), sources=[*provider_sources, *(
        dict(item, id=item["id"] + offset) for item in sources)], records=combined,
        coverage=live.get("coverage", {}), warning=live.get("warning"))
