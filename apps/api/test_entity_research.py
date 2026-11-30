from unittest import IsolatedAsyncioTestCase, TestCase

from entity_research import accept_observation, asset_url, candidate_linkedin, field_state, linkedin_identity, queries
import httpx

from entity_research_providers import Observation, ProviderConfig, ProviderError, Providers, configured, url


class EntityResearchTests(TestCase):
    def setUp(self):
        self.subject = {
            "name": "Priya Sharma", "kind": "person", "location": "Jaipur", "sector": "Software",
            "affiliations": ["Northstar Labs"], "anchors": [], "websites": ["https://northstarlabs.com/"],
            "fields": {"education": "Education", "professional_contact": "Public business contact", "linkedin": "LinkedIn"},
        }

    def test_namesake_and_private_contacts_are_rejected(self):
        self.assertTrue(linkedin_identity(self.subject, {"fullName": "Priya Sharma",
                        "experience": [{"company_name": "Northstar Labs"}]}))
        self.assertFalse(linkedin_identity(self.subject, {"fullName": "Priya Sharma",
                         "experience": [{"company_name": "Different business"}]}))
        quote = "Priya Sharma of Northstar Labs can be reached at priya.sharma@example.com."
        source = {"title": "Northstar Labs", "excerpt": quote, "url": "https://northstarlabs.com/about",
                  "origin": "public_page", "retrieved_at": "2026-12-01"}
        data = Observation(field="professional_contact", value="priya.sharma@example.com", quote=quote,
                           source=1, period="", undisclosed=False)
        self.assertIsNone(accept_observation(data, self.subject, [source]))
        self.assertFalse(asset_url("https://media.licdn.com.example.org/profile-displayphoto", True))
        self.assertEqual(url("https://127.0.0.1/private"), "")

    def test_distinguishes_syndication_from_independent_confirmation(self):
        original = dict(value="Pune University", quote="Priya Sharma studied at Pune University.",
                        url="https://example.org/profile", period="", number=None, unit=None, origin="search")
        copied = {**original, "url": "https://different.com/profile"}
        profile = field_state({"education": "Education"}, {"education": [original, copied]})
        self.assertEqual(profile["fields"]["education"]["status"], "single_source")
        independent = {**copied, "quote": "An alumni interview confirmed that Pune University was where Priya Sharma studied."}
        verified = field_state({"education": "Education"}, {"education": [original, independent]})
        self.assertTrue(all(item["verified"] for item in verified["fields"]["education"]["evidence"]))

    def test_acquisition_statuses_do_not_claim_disclosure_without_evidence(self):
        fields = {"funding": "Funding", "education": "Education", "education_url": "Source"}
        result = field_state(fields, {}, tried=["funding"], failed=["education"])
        self.assertEqual([entry["status"] for entry in result["fields"].values()], ["not_found", "api_failure", "pending"])

    def test_linkedin_search_is_separate_and_conflicting_anchors_block_requests(self):
        self.assertIn("site:linkedin.com/in", queries(self.subject)[0][1])
        self.assertEqual(candidate_linkedin({**self.subject, "anchors": ["first", "second"]}, []), [])
        self.assertFalse(configured(ProviderConfig("unknown", "key", "", "key")))


class OpenRouterProviderTests(IsolatedAsyncioTestCase):
    async def test_existing_keys_work_without_gemini_or_serp(self):
        config = ProviderConfig("", "", "scrapingdog-fixture", "", "openrouter-fixture")
        self.assertTrue(configured(config))
        async def handler(request):
            if request.url.host == "api.scrapingdog.com":
                return httpx.Response(200, json={"organic_data": [
                    {"title": "Example", "link": "https://example.com/about", "snippet": "Example business."},
                ]})
            self.assertEqual(request.url.host, "openrouter.ai")
            self.assertEqual(request.headers["Authorization"], "Bearer openrouter-fixture")
            return httpx.Response(200, json={"choices": [{"message": {"content": '{"observations":[]}'}}]})
        async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as client:
            providers = Providers(client, config)
            sources = await providers.search("Example business")
            self.assertEqual(len(sources), 1)
            self.assertEqual(await providers.extract({"name": "Example"}, {"overview": "Overview"}, sources), [])
            self.assertEqual(dict(providers.calls), {"scrapingdog_search": 1, "openrouter": 1})

    async def test_gemini_failure_falls_back_and_invalid_json_is_rejected(self):
        config = ProviderConfig("", "", "scrapingdog-fixture", "gemini-fixture", "openrouter-fixture")
        async def handler(request):
            if request.url.host == "generativelanguage.googleapis.com":
                return httpx.Response(403)
            return httpx.Response(200, json={"choices": [{"message": {"content": '{"observations":[{"field":"funding"}]}'}}]})
        async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as client:
            providers = Providers(client, config)
            with self.assertRaises(ProviderError):
                await providers.extract({"name": "Example"}, {}, [])
            self.assertEqual(dict(providers.calls), {"gemini": 1, "openrouter": 1})
