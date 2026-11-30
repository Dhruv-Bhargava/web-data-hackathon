import argparse
import csv
import re
from collections import Counter
from datetime import date
from hashlib import sha256
from pathlib import Path
from urllib.parse import urlsplit

from openpyxl import load_workbook
from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert

from database import Session
from editorial import FACTS, ISTART
from models import Claim, Entity, Relationship, Role, Source
from rajasthan_import import import_directory, import_growth


EVENT_DATES = {
    "muj-business-conference-2026": (date(2026, 12, 17), date(2026, 12, 19)),
    "muj-alumni-engineering-to-business": (date(2024, 11, 18), date(2024, 11, 18)),
}

SCRAPINGDOG_ABOUT = "https://www.scrapingdog.com/about/"

SEEDS = (
    ("jaipur-startup-ecosystem", "organisation", "Jaipur Startup Ecosystem", "Entrepreneurship",
     "Explore Jaipur companies, founders, investors, incubation centres and startup events.",
     ISTART, "iStart Rajasthan", ("ecosystem",)),
    ("scrapingdog", "startup", "Scrapingdog", "Data infrastructure",
     "A Jaipur-based company providing web data extraction APIs.",
     "https://www.linkedin.com/company/scrapingdog/", "Scrapingdog company profile", ()),
    ("hackingly", "startup", "Hackingly", "EdTech",
     "A Jaipur-based platform for hackathons, skills development and career opportunities.",
     "https://www.hackingly.in/about-us", "About Hackingly", ()),
    ("manthan-koolwal", "person", "Manthan Koolwal", "Data infrastructure",
     "Founder of Scrapingdog.",
     SCRAPINGDOG_ABOUT, "Scrapingdog founder biographies", ("founder",)),
    ("darshan-khandelwal", "person", "Darshan Khandelwal", "Data infrastructure",
     "CTO and co-founder of Scrapingdog. Previously launched SerpDog, which was integrated with Scrapingdog.",
     SCRAPINGDOG_ABOUT, "Scrapingdog founder biographies", ("founder",)),
    ("sameer-kumar-mishra", "person", "Sameer Kumar Mishra", "Education",
     "Founder of NavKaushal and Mechanical Engineering alumnus of Manipal University Jaipur.",
     "https://jaipur.manipal.edu/fosta/img/programs/news-letter/Newsletter-July-Dec-2025.pdf",
     "Manipal University Jaipur alumni newsletter", ("founder", "alumnus")),
    ("prathit-sharma", "person", "Prathit Sharma", "Engineering",
     "Manipal University Jaipur alumnus who spoke about his path from engineering to entrepreneurship.",
     "https://www.jaipur.manipal.edu/fosta/event-details.php?url=533%2Fan-alumni-talk-on-journey",
     "Manipal University Jaipur event report", ("alumnus",)),
    ("muj-alumni-engineering-to-business", "event", "Journey from Engineering to Business", "Entrepreneurship",
     "A Manipal University Jaipur alumni talk about building a company after engineering studies.",
     "https://www.jaipur.manipal.edu/fosta/event-details.php?url=533%2Fan-alumni-talk-on-journey",
     "Manipal University Jaipur event report", ()),
    ("muj-business-conference-2026", "event", "Redefining Business Conference", "Entrepreneurship",
     "A Manipal University Jaipur conference with a track on innovation, entrepreneurship and startups.",
     "https://jaipur.manipal.edu/fomca/event-details.php?url=866%2Finternational-conference-on-redefining-business",
     "Manipal University Jaipur conference listing", ()),
    ("saas-dekho", "startup", "SaaS Dekho", "SaaS",
     "A Jaipur startup that helps businesses find and compare software products.",
     "https://www.aicmuj.com/our-startups", "AIC-MUJ startup roster", ()),
    ("funedulearn", "startup", "FunEduLearn", "EdTech",
     "A Jaipur startup building mobile apps for coaching institutes.",
     "https://www.aicmuj.com/our-startups", "AIC-MUJ startup roster", ()),
    ("prateek-mathur-saas-dekho", "person", "Prateek Mathur", "SaaS",
     "Founder of Jaipur-based SaaS Dekho, as listed by AIC-MUJ.",
     "https://www.aicmuj.com/our-startups", "AIC-MUJ startup roster", ("founder",)),
    ("rvcf", "organisation", "Rajasthan Venture Capital Fund", "Venture capital",
     "A Jaipur-based venture capital firm that typically invests from seed to Series A.",
     "https://rvcf.org/about.php", "RVCF", ("investor",)),
    ("techno-hub-jaipur", "organisation", "Techno Hub Jaipur", "Incubation",
     "A Government of Rajasthan startup hub providing incubation and mentorship.",
     "https://istart.rajasthan.gov.in/techno-hub", "iStart Rajasthan", ()),
    ("startup-oasis", "organisation", "Startup Oasis", "Incubation",
     "A Jaipur incubation centre supporting entrepreneurs and startups in Rajasthan.",
     "https://istart.rajasthan.gov.in/startup-oasis", "iStart Rajasthan", ()),
    ("aic-muj", "organisation", "AIC-MUJ", "Incubation",
     "Atal Incubation Centre at Manipal University Jaipur.",
     "https://www.aicmuj.com/", "AIC-MUJ", ()),
    ("google-startup-weekend-muj", "event", "Google Startup Weekend at AIC-MUJ", "Entrepreneurship",
     "A past entrepreneurship event documented by AIC-MUJ.",
     "https://www.aicmuj.com/", "AIC-MUJ", ()),
)

SHEETS = {
    "research-aryan.xlsx": ("Founder Research",),
    "research-bhoomik.xlsx": ("Research Details",),
    "research-kunal.xlsx": ("New 3 Founders",),
    "research-muskan-s.xlsx": ("Research Details", "Reserve Founders"),
    "research-rishabh.xlsx": ("Founder shortlist ",),
    "research-sameeksha.xlsx": ("Sheet1",),
    "research-vikram.xlsx": ("Sheet1",),
}


def value(cell):
    return str(cell).strip() if cell is not None else ""


def save_source(session, url, title):
    session.execute(insert(Source).values(url=url, title=title).on_conflict_do_nothing())
    return session.scalar(select(Source.id).where(Source.url == url))


def save_claim(session, entity_id, source_id, field, claim, status, checked_on=None):
    statement = insert(Claim).values(
        entity_id=entity_id, source_id=source_id, field=field,
        value=claim, status=status, checked_on=checked_on,
    )
    session.execute(statement.on_conflict_do_nothing())


def seed_checked_linkedin(session):
    # Company sites link their own pages. The founder linked his profile in his public bio.
    records = (
        ("woodenstreet", "startup", "https://www.woodenstreet.com/about-us", "WoodenStreet company timeline",
         "https://www.linkedin.com/company/wooden-street/"),
        ("cardekho", "startup", "https://www.cardekho.com/info/about_us", "CarDekho company overview",
         "https://www.linkedin.com/company/cardekhogroup/"),
        ("scrapingdog", "startup", "https://www.scrapingdog.com/about/", "Scrapingdog company timeline",
         "https://www.linkedin.com/company/scrapingdog/"),
        ("darshan-khandelwal", "person", "https://medium.com/@darshankhandelwal12/about", "Darshan Khandelwal's public bio",
         "https://www.linkedin.com/in/darshan-khandelwal-6b405b228/"),
    )
    for entity_id, kind, evidence, title, profile in records:
        entity = session.get(Entity, entity_id)
        if entity and entity.published and entity.kind == kind:
            source_id = save_source(session, evidence, title)
            save_claim(session, entity.id, source_id, "official_profile", profile, "source_checked", date(2026, 12, 1))


def seed(session):
    for entity_id, kind, name, sector, summary, url, title, roles in SEEDS:
        start, end = EVENT_DATES.get(entity_id, (None, None))
        session.execute(insert(Entity).values(
            id=entity_id, kind=kind, name=name, location="Jaipur", sector=sector,
            summary=summary, published=True, event_starts_on=start, event_ends_on=end,
        ).on_conflict_do_nothing())
        source_id = save_source(session, url, title)
        save_claim(session, entity_id, source_id, "summary", summary, "source_checked", date(2026, 11, 30))
        for role in roles:
            session.execute(insert(Role).values(entity_id=entity_id, role=role).on_conflict_do_nothing())
    for entity_id, (url, title, facts) in FACTS.items():
        source_id = save_source(session, url, title)
        for field, detail in facts.items():
            save_claim(session, entity_id, source_id, field, detail, "source_checked", date(2026, 11, 30))
    for member in ("aic-muj", "techno-hub-jaipur", "startup-oasis", "rvcf", "scrapingdog", "hackingly",
                   "saas-dekho", "funedulearn", "muj-business-conference-2026"):
        session.execute(insert(Relationship).values(
            origin_id="jaipur-startup-ecosystem", target_id=member, kind="directory_listing",
        ).on_conflict_do_nothing())
    founder_source = save_source(session, SCRAPINGDOG_ABOUT, "Scrapingdog founder biographies")
    for person, kind, description in (
        ("manthan-koolwal", "founder_of", "Manthan Koolwal is the founder of Scrapingdog."),
        ("darshan-khandelwal", "cofounder_cto_of", "Darshan Khandelwal is the CTO and co-founder of Scrapingdog."),
    ):
        session.execute(insert(Relationship).values(
            origin_id=person, target_id="scrapingdog", kind=kind,
        ).on_conflict_do_nothing())
        save_claim(session, "scrapingdog", founder_source, kind, description, "source_checked", date(2026, 11, 30))
    for url, title in (
        ("https://www.linkedin.com/company/scrapingdog/", "Scrapingdog on LinkedIn"),
        ("https://x.com/scrapingdog", "Scrapingdog on X"),
    ):
        social_source = save_source(session, url, title)
        save_claim(session, "scrapingdog", social_source, "official_profile", title, "source_checked", date(2026, 11, 30))
    contact_source = save_source(session, "https://www.rvcf.org/contact.php", "RVCF contact page")
    save_claim(session, "rvcf", contact_source, "professional_contact", "info@rvcf.org", "source_checked", date(2026, 11, 30))
    session.execute(insert(Relationship).values(
        origin_id="prateek-mathur-saas-dekho", target_id="saas-dekho", kind="founded",
    ).on_conflict_do_nothing())
    session.execute(insert(Relationship).values(
        origin_id="aic-muj", target_id="google-startup-weekend-muj", kind="documented_event",
    ).on_conflict_do_nothing())


def source_links(cells):
    for cell in cells:
        for match in re.findall(r'https?://[^\s<>()]+', value(cell)):
            url = match.rstrip(".,;]")
            try:
                parsed = urlsplit(url)
                if parsed.hostname and not parsed.username and not parsed.password and len(url) <= 1800:
                    yield url
            except ValueError:
                continue


def candidates(directory):
    for filename, sheets in SHEETS.items():
        path = directory / filename
        if not path.is_file():
            raise ValueError(f"Missing workbook: {filename}")
        book = load_workbook(path, read_only=True, data_only=True)
        try:
            sources = {}
            if "Sources" in book.sheetnames:
                for row in book["Sources"].values:
                    if row:
                        sources[value(row[0])] = tuple(source_links(row[2:3]))
            for sheet in sheets:
                rows = iter(book[sheet].values)
                headers = [value(cell).lower() for cell in next(rows)]
                name_index = next(i for i, header in enumerate(headers) if header.startswith("founder"))
                company_index = next(
                    (i for i, header in enumerate(headers) if header.startswith("startup")), None,
                )
                evidence_indexes = [
                    i for i, header in enumerate(headers)
                    if "source" in header or "linkedin" in header or header == "website"
                ]
                for number, row in enumerate(rows, 2):
                    if not any(value(cell) for cell in row):
                        continue
                    raw_name = value(row[name_index])
                    name = raw_name.splitlines()[0].strip() if raw_name else ""
                    company = value(row[company_index]) if company_index is not None else ""
                    evidence_cells = [row[i] for i in evidence_indexes if i < len(row)]
                    urls = set(source_links(evidence_cells))
                    for cell in evidence_cells:
                        for source_id in re.findall(r'\bS\d+\b', value(cell)):
                            urls.update(sources.get(source_id, ()))
                    yield filename, sheet, number, name, company, urls
        finally:
            book.close()


def import_workbooks(session, directory, report):
    rows = list(candidates(directory))
    names = Counter(" ".join(row[3].casefold().split()) for row in rows)
    with report.open("w", newline="", encoding="utf-8") as file:
        writer = csv.writer(file)
        writer.writerow(("workbook", "sheet", "row", "candidate_id", "review_reason", "sources"))
        for filename, sheet, number, name, company, urls in rows:
            reason = "requires_source_review"
            candidate_id = ""
            if not name or len(name) > 255 or not company:
                reason = "missing_or_invalid_identity"
            else:
                key = f"{filename}\n{sheet}\n{number}\n{name}\n{company}"
                candidate_id = "legacy-" + sha256(key.encode()).hexdigest()
                session.execute(insert(Entity).values(
                    id=candidate_id, kind="person", name=name, location="", sector="",
                    summary="", published=False,
                ).on_conflict_do_nothing())
                for url in sorted(urls):
                    source_id = save_source(session, url, "Legacy workbook source")
                    save_claim(session, candidate_id, source_id, "affiliation", company, "unverified")
                if names[" ".join(name.casefold().split())] > 1:
                    reason = "possible_duplicate"
                elif not urls:
                    reason = "missing_source"
            writer.writerow((filename, sheet, number, candidate_id, reason, len(urls)))
    print(f"Reviewed {len(rows)} workbook rows. Review report: {report}")


def main():
    parser = argparse.ArgumentParser(description="Load NODE0 discovery data")
    parser.add_argument("--seed", action="store_true")
    parser.add_argument("--workbooks", type=Path)
    parser.add_argument("--report", type=Path, default=Path("legacy-review.csv"))
    options = parser.parse_args()
    if not (options.seed or options.workbooks):
        parser.error("Pass --seed, --workbooks, or both")
    with Session.begin() as session:
        if options.seed:
            seed(session)
            import_directory(session)
            import_growth(session)
            seed_checked_linkedin(session)
        if options.workbooks:
            import_workbooks(session, options.workbooks, options.report)


if __name__ == "__main__":
    main()
