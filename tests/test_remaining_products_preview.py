import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class RemainingProductsPreviewTests(unittest.TestCase):
    def test_homepage_routes_the_remaining_categories_into_the_preview(self):
        home = (ROOT / "index.html").read_text(encoding="utf-8")
        for group in ("air-conditioners", "mattresses", "massage", "laundry", "refrigerators", "bidets", "dehumidifiers"):
            self.assertIn(f'href="{group}.html"', home)
            page = (ROOT / f"{group}.html").read_text(encoding="utf-8")
            self.assertIn(f'data-category="{group}"', page)
            self.assertIn('src="catalogue-card.js?', page)

    def test_category_pages_render_local_filters_not_department_tabs(self):
        js = (ROOT / "product-range.js").read_text(encoding="utf-8")
        self.assertNotIn('aria-label="Product lines"', js)
        self.assertIn('aria-label="Filter models"', js)
        self.assertIn("location.replace", js)

    def test_all_22_current_listings_have_detail_specs_and_distinct_local_images(self):
        path = ROOT / "product-range.json"
        self.assertTrue(path.is_file(), "The remaining product catalogue is missing")
        data = json.loads(path.read_text(encoding="utf-8"))
        self.assertEqual({group: len(items) for group, items in data.items()}, {
            "dehumidifiers": 1, "mattresses": 4, "massage": 6, "bidets": 2,
            "air-conditioners": 4, "laundry": 3, "refrigerators": 2,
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
        self.assertNotIn("ecolite", ids)
        self.assertIn("AD-2325C", dehumidifier["sku"])
        self.assertIn("39.1 L/day at 30 °C and 80% RH", str(dehumidifier["specs"]))
        self.assertIn("23.4 L/day at 27 °C and 60% RH", str(dehumidifier["specs"]))

    def test_cooling_launch_links_images_and_plan_disclosures(self):
        read = lambda name: (ROOT / name).read_text(encoding="utf-8")
        models = json.loads(read('product-range.json'))['air-conditioners']
        self.assertEqual([item['id'] for item in models], ['xseries', 'zseries', 'pseries', 'fseries'])
        for item in models[:2]:
            link = 'product-range-model.html?model=' + item['id']
            for page in ['air-conditioners.html', 'air-conditioner-guide.html']:
                self.assertIn('href="' + link + '"', read(page))
            self.assertEqual(len(set(item['photoSources'].values())), 7)
            self.assertTrue(all(src.startswith('https://www.coway.com.my/') for src in item['photoSources'].values()))
            self.assertEqual(item['price'][0], 'RM89/month')
            self.assertIn('7-year', item['price'][1])
            self.assertIn('RM89 / RM99 / RM119 / RM129', dict(item['specs']).values())
            self.assertIn('RM109 / RM119 / RM139 / RM149', dict(item['specs']).values())
        home = read("index.html")
        self.assertNotIn('id="coway-latest"', home)
        stories = home.split('id="coway-brand-trust"', 1)[1].split('</section>', 1)[0]
        self.assertEqual(stories.count('class="trust-panel '), 4)
        self.assertEqual(stories.count('aria-controls="trust-track"'), 2)
        for topic in ('tests', 'homes', 'lab', 'service'):
            self.assertIn('class="trust-panel ' + topic + '"', stories)
        self.assertNotIn('model=xseries', stories)
        self.assertIn('air-conditioner-guide.html', read('product-range.js'))
        self.assertIn('air-conditioner-guide.html', read("buying-guide.html"))
        self.assertIn('id="coway-brand-trust"', read("index.html"))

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

    def test_air_and_other_catalogues_use_the_same_offer_card_contract(self):
        card = ROOT / "catalogue-card.js"
        self.assertTrue(card.is_file(), "Shared water-style card renderer is missing")
        text = card.read_text(encoding="utf-8")
        for part in ("model-features", "promo-price", "model-actions", "View details", "Get advice", "View 2 offers", "#offers"):
            self.assertIn(part, text)
        for entry in ("air-purifiers.html", "product-range.html", "outdoor-filters.html"):
            self.assertIn('src="catalogue-card.js?', (ROOT / entry).read_text(encoding="utf-8"))
