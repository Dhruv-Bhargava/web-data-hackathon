from datetime import date
from json import dumps
from unittest import TestCase

from company_history import combine, editorial_report, period_start


class EditorialCompanyHistoryTests(TestCase):
    def test_projects_checked_milestones_without_mixing_metric_definitions(self):
        events = [
            dict(date="2024-03", metric="Monthly recurring revenue", description="Reported USD 20,000 MRR.",
                 amount=20000, unit="USD"),
            dict(date="2025-12", metric="Annual recurring revenue", description="Reported USD 2 million ARR.",
                 amount=2000000, unit="USD"),
            dict(date="2023", metric="Team size milestone (lower bound)", description="A team of at least 1,200.",
                 amount=1200, unit="employees"),
            dict(date="2025-45", metric="Funding", description="Invalid month", amount=40, unit="USD"),
        ]
        sources, records = editorial_report("Example", [
            (dumps(events), "https://example.org/about", "Primary source", date(2026, 11, 30)),
        ])
        self.assertEqual([row["kind"] for row in records], ["mrr", "arr", "employees_min"])
        self.assertEqual(sources[0]["checked_on"], "2026-11-30")
        self.assertEqual(period_start("2024-03"), date(2024, 3, 1))

    def test_funding_round_seen_in_both_pipelines_is_counted_once(self):
        funding = dict(kind="round", company="Example", label="Series B", period="2022",
                       value=30000000, unit="USD", source=1)
        live = dict(updated_at="2026-11-30T00:00:00+00:00", records=[{**funding, "period":"2022-06-30"}],
                    sources=[dict(id=1)], coverage={"funding_news": "failed"})
        result = combine(live, [dict(id=1)], [funding])
        self.assertEqual(len(result["records"]), 1)
        self.assertEqual(result["records"][0]["source"], 2)
        self.assertEqual(result["coverage"], {"funding_news": "failed"})
