"""Editorial facts backed by public primary sources."""

ROSTER = "https://www.aicmuj.com/our-startups"
RVCF = "https://rvcf.org/about.php"
ISTART = "https://istart.rajasthan.gov.in/pages/istart"
DOG = "https://www.scrapingdog.com/about/"
FACTS = {
    "hackingly": ("https://www.hackingly.in/", "Hackingly official website", {
        "website": "hackingly.in",
        "product": "Lists hackathons, bootcamps, workshops, internships and jobs.",
    }),
    "saas-dekho": (ROSTER, "AIC-MUJ startup roster", {
        "product": "Software discovery and comparison for business buyers.",
        "customers": "Businesses evaluating software subscriptions.",
    }),
    "funedulearn": (ROSTER, "AIC-MUJ startup roster", {
        "product": "Mobile apps and digital tools for coaching institutes.",
        "customers": "Coaching institutes and education providers.",
    }),
    "scrapingdog": (DOG, "Scrapingdog founder biographies", {
        "product": "APIs for extracting data from public web sources.",
        "milestone": "Scrapingdog and SerpDog combined their products in 2024.",
    }),
    "manthan-koolwal": (DOG, "Scrapingdog founder biographies", {
        "achievement": "Scrapingdog's founder biography says the railway data API he helped build was acquired in 2017.",
        "experience": "Founded Scrapingdog after launching hotel and flight data products.",
        "expertise": "Web data extraction and commercial API products.",
    }),
    "darshan-khandelwal": (DOG, "Scrapingdog founder biographies", {
        "achievement": "Built SerpDog before its 2024 integration with Scrapingdog.",
        "experience": "Launched SerpDog in 2022 for Google search data. He is CTO and co-founder of Scrapingdog.",
        "expertise": "Search data extraction and API development.",
    }),
    "prateek-mathur-saas-dekho": (ROSTER, "AIC-MUJ startup roster", {
        "experience": "Listed by AIC-MUJ as founder of SaaS Dekho.",
        "expertise": "Business software discovery and comparison.",
    }),
    "rvcf": (RVCF, "RVCF investment thesis", {
        "stage": "Typically seed through Series A.",
        "investment_focus": "Technology-enabled businesses with growth potential across India.",
        "investor_type": "Venture capital firm.",
    }),
    "jaipur-startup-ecosystem": (ISTART, "iStart Rajasthan", {
        "focus": "Startup creation, innovation, investment and job creation in Rajasthan.",
        "support": "A starting point for founders, investors, incubators, accelerators and mentors is the state's iStart programme.",
    }),
}
