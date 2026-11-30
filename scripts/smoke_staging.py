from argparse import ArgumentParser
from urllib.error import HTTPError
from urllib.request import Request, urlopen

parser = ArgumentParser()
parser.add_argument("--base-url", default="http://127.0.0.1:3080")
options = parser.parse_args()
origin = options.base_url.rstrip("/")


def get(path, expected, absent=None):
    with urlopen(origin + path, timeout=20) as response:
        content = response.read().decode()
        if expected not in content or (absent and absent in content):
            raise RuntimeError(f"Unexpected staging content at {path}")


get("/healthz", '"ready"')
get("/", "Find your place in")
get("/discover?q=Hackingly", 'href="/entities/hackingly"', absent="No directory matches")
get("/discover?kind=alumnus&q=Manipal", "Sameer Kumar Mishra")
get("/discover?kind=event&timing=all", "Journey from Engineering to Business")
get("/compare?left=saas-dekho&right=funedulearn", "SaaS Dekho")
get("/entities/rvcf", "info@rvcf.org")
get("/entities/scrapingdog", "Manthan Koolwal")
get("/entities/scrapingdog", "Darshan Khandelwal")
get("/entities/scrapingdog", "Company evolution")
get("/entities/scrapingdog", "Company analytics")
get("/discover?kind=startup&search_mode=concept&q=web+scraping", 'href="/entities/scrapingdog"', absent="No directory matches")
get("/entities/darshan-khandelwal", "Search data extraction")
get("/entities/jaipur-startup-ecosystem", "Explore the ecosystem")
get("/projects", "Sign in to keep private shortlists")
get("/research", "Sign in to run research")

try:
    urlopen(Request(
        origin + "/account-api/projects",
        data=b"operation=create&name=Guest",
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    ), timeout=10)
except HTTPError as error:
    if error.code != 401:
        raise
else:
    raise RuntimeError("Guest project mutation unexpectedly succeeded")

try:
    urlopen(Request(
        origin + "/account-api/refresh-company-analytics",
        data=b"entity_id=scrapingdog",
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    ), timeout=10)
except HTTPError as error:
    if error.code != 401:
        raise
else:
    raise RuntimeError("Guest analytics refresh unexpectedly succeeded")

print("Staging release smoke passed")
