"""Collect publicly attributed Rajasthan startups and founders through Scrapingdog."""
import argparse
import json
import re
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from html import unescape
from pathlib import Path
from urllib.parse import urljoin, urlsplit

import httpx

from research_worker import BASE, ProviderFailure, provider_get, structured_rows

AIC = "https://www.aicmuj.com/our-startups"
MAP = "https://indianstartupmap.com/cities/jaipur"
COMMUNITY = "https://basic.echai.ventures/cities/jaipur/community"
ECHAI = "https://echai.ventures/jaipur"
SEARCHES = (
    'site:aicmuj.com "our startups" Jaipur',
    'site:indianstartupmap.com/cities/jaipur startups',
    'site:echai.ventures Jaipur founder startup community',
)


def cleaned(fragment):
    return " ".join(unescape(re.sub(r"<[^>]*>", " ", fragment or "")).split())


def capture(pattern, text):
    match = re.search(pattern, text, re.S | re.I)
    return cleaned(match[1]) if match else ""


def record(kind, name, url, title, location, summary="", sector="", company="", **facts):
    return dict(kind=kind, name=name, url=url, title=title, location=location, summary=summary,
                sector=sector, company=company, facts={key: value for key, value in facts.items() if value})


def aic_records(page):
    title = "AIC-MUJ incubated startup roster"
    for card in re.split(r"<h3\b", page)[1:]:
        fragment = card.split("Founder:", 1)
        if len(fragment) != 2 or fragment[0].count("</h3>") != 1:
            continue
        name = capture(r"^[^>]*>(.*?)</h3>", card)
        sector = capture(r"</h3>\s*<span[^>]*>(.*?)</span>", card)
        founder = capture(r"Founder:\s*</span>\s*<span[^>]*>(.*?)</span>", card)
        location = capture(r"Location:\s*</span>\s*<span[^>]*>(.*?)</span>", card)
        if not name or not founder:
            continue
        summary = f"{name} is listed in the AIC-MUJ startup roster" + (f" under {sector}." if sector else ".")
        yield record("startup", name, AIC, title, location, summary, sector, incubation="Listed by AIC-MUJ")
        names = re.split(r"\s+(?:and|&)\s+|\s*[,;]\s*", founder)
        for person in names:
            person = re.sub(r"^(?:Dr|Mr|Mrs|Ms)\.\s+", "", person, flags=re.I)
            if valid_name(person):
                yield record("person", person, AIC, title, location, f"Listed as a founder of {name} by AIC-MUJ.", sector, name)


def valid_name(name):
    words = name.split()
    return 2 <= len(words) <= 7 and len(name) <= 100 and all(re.fullmatch(r"[^\W\d_][^\W\d_.’'-]*[.’'-]?", word) for word in words)


def map_records(page, url):
    for path, name_html, block in re.findall(r'<a href="(/company/[a-z0-9-]+)" class="stretched-link">(.*?)</a>\s*</h3>(.*?)(?=<h3|</article>)', page, re.S):
        name = cleaned(name_html)
        location = capture(r"<p[^>]*>(.*?)</p>", block)
        sector = capture(r"<span[^>]*>(.*?)</span>", block)
        year = re.search(r"\best\s+(\d{4})\b", location, re.I)
        if name and re.search(r"\bJaipur\b", location, re.I):
            yield record("startup", name, urljoin(url, path), "Indian Startup Map directory record", "Jaipur",
                         f"Listed in the Jaipur startup directory{f' under {sector}' if sector else ''}.", sector,
                         founded_on=year[1] if year else "")


def community_records(page, url):
    pattern = r'<img\b[^>]*?data-name="([^"]+)"\s+data-description="([^"]+)"'
    for name, tagline in re.findall(pattern, page, re.S):
        name, tagline = cleaned(name), cleaned(tagline)
        match = re.match(r"^(?:co[- ]?)?founder\b[^,]{0,45}(?:,\s*|\s+(?:at|of)\s+)([^|;]+)", tagline, re.I)
        if not valid_name(name) or not match:
            continue
        company = match[1].strip(" .")
        if 2 <= len(company) <= 110 and company.casefold() != "chartered accountant" and "@" not in company:
            yield record("person", name, url, "eChai Jaipur participant directory", "",
                         f"eChai Jaipur lists {name} as a founder of {company}.", company=company, designation=tagline[:180])
            # Participant location alone does not establish company headquarters.


def echai_records(page, url):
    blocks = re.findall(r'<a class="fr-person" href="(/founders/[a-z0-9_-]+)">(.*?)</a>', page, re.S)
    for path, block in blocks:
        name = capture(r'<span class="fr-person-name">(.*?)<span class="founder-verified"', block)
        if not name:
            name = capture(r'<span class="fr-person-name">(.*?)</span>\s*</span>', block)
        company = capture(r'<span class="fr-person-co">(.*?)</span>', block)
        tagline = capture(r'<span class="fr-person-line">(.*?)</span>', block)
        matched = company and re.search(r"\b(?:co[- ]?)?founder\b.{0,45}\b" + re.escape(company) + r"\b", tagline, re.I)
        if valid_name(name) and (matched or (company and "Verified: eChai Partner Brand founder" in block)):
            yield record("person", name, urljoin(url, path), "eChai founder directory", "",
                         f"eChai identifies {name} as a founder associated with {company}.", company=company,
                         designation=tagline[:180])


def fetch(url, cache, refresh):
    path = cache / (sha256(url.encode()).hexdigest() + ".html")
    if path.exists() and not refresh:
        return path.read_text(encoding="utf-8")
    with httpx.Client(timeout=httpx.Timeout(45, connect=8)) as client:
        response = provider_get(client, BASE + "/scrape", {"url": url, "dynamic": "false"})
    if not response.text.strip():
        raise ProviderFailure("Empty HTML response.")
    path.write_text(response.text, encoding="utf-8")
    return response.text


def google_discovery(cache, refresh):
    path = cache / "google-discovery.json"
    if path.exists() and not refresh:
        return json.loads(path.read_text(encoding="utf-8"))
    urls = set()
    completed = 0
    with httpx.Client(timeout=httpx.Timeout(45, connect=8)) as client:
        for query in SEARCHES:
            try:
                rows = structured_rows(client, "/google", {"query": query, "country": "in"}, "organic_results", "organic_data")
            except ProviderFailure as error:
                print(f"Google discovery: {error}", flush=True)
                continue
            completed += 1
            for row in rows:
                url = row.get("link")
                if isinstance(url, str) and source_parser(url):
                    urls.add(url.split("#", 1)[0])
    if completed == len(SEARCHES):
        path.write_text(json.dumps(sorted(urls)), encoding="utf-8")
    return sorted(urls)


def source_parser(url):
    parts = urlsplit(url)
    if parts.scheme != "https" or parts.username or parts.password or parts.port:
        return None
    if url == AIC:
        return aic_records
    if parts.hostname == "indianstartupmap.com" and re.fullmatch(r"/cities/jaipur(?:/[a-z-]+)?", parts.path):
        return lambda page: map_records(page, url)
    if parts.hostname == "basic.echai.ventures" and parts.path == "/cities/jaipur/community":
        return lambda page: community_records(page, url)
    if parts.hostname == "echai.ventures" and parts.path in {"/jaipur", "/udaipur", "/jodhpur", "/kota"}:
        return lambda page: echai_records(page, url)
    return None


def state_sources():
    sectors = ("it-services", "education", "healthcare-lifesciences", "food-beverages")
    return [AIC, MAP, *(f"{MAP}/{sector}" for sector in sectors), ECHAI, COMMUNITY,
            *(f"{COMMUNITY}?page={page}&per_page=24" for page in range(2, 5)),
            *(f"https://echai.ventures/{city}" for city in ("udaipur", "jodhpur", "kota"))]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--refresh", action="store_true")
    options = parser.parse_args()
    options.cache.mkdir(parents=True, exist_ok=True)
    urls = list(dict.fromkeys(state_sources() + google_discovery(options.cache, options.refresh)))

    def collect(url):
        try:
            return list(source_parser(url)(fetch(url, options.cache, options.refresh)))
        except ProviderFailure as error:
            print(f"{url}: {error}", flush=True)
            return []

    with ThreadPoolExecutor(max_workers=4) as pool:
        records = [row for batch in pool.map(collect, urls) for row in batch]
    if not records:
        parser.error("No records extracted. Existing output was preserved.")
    options.output.write_text(json.dumps(records, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Collected {len(records)} source records.", flush=True)


if __name__ == "__main__":
    main()
