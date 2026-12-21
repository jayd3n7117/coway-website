import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class RemainingProductsPreviewTests(unittest.TestCase):
    def test_homepage_routes_the_remaining_categories_into_the_preview(self):
        home = (ROOT / "index.html").read_text(encoding="utf-8")
        for group in ("air-conditioners", "mattresses", "massage", "laundry", "refrigerators", "bidets", "dehumidifiers"):
            self.assertIn(f'href="product-range.html?category={group}"', home)

    def test_all_21_official_listings_have_detail_specs_and_distinct_local_images(self):
        path = ROOT / "product-range.json"
        self.assertTrue(path.is_file(), "The remaining product catalogue is missing")
        data = json.loads(path.read_text(encoding="utf-8"))
        self.assertEqual({group: len(items) for group, items in data.items()}, {
            "dehumidifiers": 1, "mattresses": 5, "massage": 6, "bidets": 2,
            "air-conditioners": 2, "laundry": 3, "refrigerators": 2,
        })
        ids = set()
        for items in data.values():
            for item in items:
                with self.subTest(model=item["id"]):
                    self.assertNotIn(item["id"], ids)
                    ids.add(item["id"])
                    self.assertGreaterEqual(len(item["specs"]), 4)
                    self.assertEqual(len(item["features"]), 3)
                    self.assertTrue(item["source"].startswith("https://www.coway.com.my/products/"))
                    self.assertEqual(len(set(item["photos"].values())), 7)
                    for f in item["photos"].values():
                        self.assertGreater((ROOT / f).stat().st_size, 0)
        dehumidifier = data["dehumidifiers"][0]
        self.assertIn("AD-2325C", dehumidifier["sku"])
        self.assertIn("39.1 L/day at 30 °C and 80% RH", str(dehumidifier["specs"]))
        self.assertIn("23.4 L/day at 27 °C and 60% RH", str(dehumidifier["specs"]))

    def test_detail_uses_shared_offer_cards_without_an_official_site_link(self):
        html = ROOT / "product-range-model.html"
        self.assertTrue(html.is_file())
        self.assertIn('src="offers.js?', html.read_text(encoding="utf-8"))
        js = (ROOT / "product-range.js").read_text(encoding="utf-8")
        self.assertIn('product:offers-ready', js)
        self.assertNotIn('href="${m.source}', js)

    def test_collection_banners_have_the_air_range_structure(self):
        js = (ROOT / "product-range.js").read_text(encoding="utf-8")
        outdoor = (ROOT / "outdoor-filters.html").read_text(encoding="utf-8")
        for text in (js, outdoor):
            for token in ('class="collection-hero', 'class="collection-copy"', 'class="collection-visual'):
                self.assertIn(token, text)
