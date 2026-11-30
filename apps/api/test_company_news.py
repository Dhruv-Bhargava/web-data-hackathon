from unittest import TestCase

from company_analytics import parse_amount, parse_period
from company_history import consolidate_rounds
from company_news import NewsAnalysis, apply_signals, collect_items, filter_identity, normal_date


class NewsAndFundingTests(TestCase):
    def test_documented_news_shape_collapses_tracking_and_sorts_actual_dates(self):
        entity = {"name": "WoodenStreet", "kind": "startup"}
        rows = [
            {"title": "Wooden Street raises funds", "link": "https://publisher.com/funding/?utm_source=news",
             "source": "Publisher", "date": "2025-03-27T12:11:00.000 Z", "thumbnail": "https://images.publisher.com/funding.jpg"},
            {"title": "WoodenStreet funding report", "link": "https://publisher.com/funding",
             "source": "Publisher", "date": "2025-03-27T12:00:00Z"},
            {"title": "WoodenStreet launches a product", "link": "https://publisher.com/product",
             "source": "Publisher", "date": "2025-03-29T12:00:00Z"},
            {"title": "WoodenStreeter raises funding", "link": "https://publisher.com/unrelated"},
        ]
        items = collect_items(entity, rows)
        self.assertEqual([item["category"] for item in items], ["launch", "funding"])
        self.assertEqual(items[1]["thumbnail"], "https://images.publisher.com/funding.jpg")
        self.assertEqual(items[1]["date"], "2025-03-27")
        self.assertEqual(normal_date("2 days ago"), "")

    def test_unverified_namesake_and_unsupported_ai_numbers_are_excluded(self):
        subject = {"kind": "person", "name": "Example Founder", "affiliations": ["Example Labs"]}
        item = dict(title="Example Founder introduces a new tool", excerpt="Example Founder from Example Labs launched a tool.")
        self.assertEqual(filter_identity(subject, [{**item, "excerpt": "Another company"}]), [])
        self.assertEqual(filter_identity(subject, [item]), [item])
        report = NewsAnalysis.model_validate({"items": [{
            "index": 1, "summary": "The tool will bring in 200 new clients", "impact": "May improve reach.",
            "evidence": item["excerpt"], "category": "launch", "sentiment": "positive",
        }]})
        apply_signals([item], report)
        self.assertNotIn("summary", item)
        report.items[0].summary = "Example Labs launched a new tool."
        apply_signals([item], report)
        self.assertEqual(item["sentiment"], "positive")

    def test_funding_dedup_preserves_stage_date_precision_and_disputes(self):
        def row(stage, date, amount, source, **extras):
            return dict(kind="round", company="Example", label=stage, period=date, value=amount, unit="USD",
                        source=source, amount=str(amount), **extras)
        funding = [
            row("Series A", "2023", 10, 1),
            row("Series A", "2023-04-01", 10, 2, date_basis="announced"),
            row("Series A", "2023-04-03", 10, 3),
            row("Series B", "2023-04-03", 10, 4),
            row("Series C", "2024-02-05", 50, 5),
            row("Series C", "2024-02-05", 60, 6),
        ]
        results = consolidate_rounds(funding, [])
        self.assertEqual(len(results), 3)
        self.assertEqual(results[0]["period"], "2023-04-01")
        self.assertEqual(results[0]["source_ids"], [1, 2, 3])
        self.assertIsNone(results[2]["value"])
        self.assertEqual(results[2]["quality"], "disputed")
        self.assertEqual(parse_period("2024-03", "In 2024-03, Example updated its numbers."), "2024-03")
        self.assertEqual(parse_amount("profit", "USD 5 million", "Example reported net profit of USD 5 million."), (5000000, "USD"))
        self.assertEqual(parse_amount("profit", "USD 5 million", "Example reported a net loss of USD 5 million."), (-5000000, "USD"))
