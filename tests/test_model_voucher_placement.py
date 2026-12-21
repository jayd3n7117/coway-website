import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class ModelVoucherPlacementTests(unittest.TestCase):
    def test_neo_plus_places_one_offer_section_after_questions(self):
        html = (ROOT / "neo-plus.html").read_text(encoding="utf-8")
        self.assertEqual(html.count('id="offers"'), 1)
        self.assertLess(html.index('class="product-nav"'), html.index('id="offers"'))
        self.assertLess(html.index('id="questions"'), html.index('id="offers"'))

    def test_shared_model_keeps_one_offer_placeholder(self):
        html = (ROOT / "model.html").read_text(encoding="utf-8")
        script = (ROOT / "catalogue.js").read_text(encoding="utf-8")
        self.assertEqual(html.count('id="offers"'), 1)
        self.assertNotIn('<section id="offers"', script)

    def test_shared_water_renderer_keeps_offers_at_the_bottom(self):
        script = (ROOT / "catalogue.js").read_text(encoding="utf-8")
        self.assertNotIn("productNav.insertAdjacentElement('afterend', offers)", script)

    def test_offer_hash_is_supported_after_dynamic_render(self):
        script = (ROOT / "catalogue.js").read_text(encoding="utf-8")
        self.assertIn(
            "['#offers','#features','#specifications','#questions']",
            script,
        )

    def test_air_product_places_shared_vouchers_after_questions(self):
        html = (ROOT / "air-model.html").read_text(encoding="utf-8")
        script = (ROOT / "air-purifiers.js").read_text(encoding="utf-8")
        self.assertIn('href="offers.css?v=', html)
        self.assertLess(html.index('src="offers.js?v='), html.index('src="air-purifiers.js?v='))
        self.assertEqual(script.count('id="offers"'), 1)
        self.assertLess(script.index('class="product-nav"'), script.index('id="offers"'))
        self.assertLess(script.index('id="questions"'), script.index('id="offers"'))

    def test_remaining_model_places_shared_vouchers_after_questions(self):
        script = (ROOT / "product-range.js").read_text(encoding="utf-8")
        self.assertEqual(script.count('id="offers"'), 1)
        self.assertLess(script.index('id="questions"'), script.index('id="offers"'))

    def test_catalogues_include_a_category_specific_offers_section(self):
        for page in ("air-purifiers", "air-conditioners", "mattresses", "massage", "laundry", "refrigerators", "dehumidifiers", "bidets"):
            with self.subTest(page=page):
                html = (ROOT / f"{page}.html").read_text(encoding="utf-8")
                self.assertIn('src="offers.js?', html)
                self.assertEqual(html.count('id="offers"'), 1)
                self.assertRegex(html, r'id="offers"[^>]+data-model="Coway [^"]+"')
                self.assertLess(html.index('id="offers"'), html.index('<footer'))

    def test_product_and_category_pages_share_the_water_footer(self):
        for page in ("water-purifiers", "air-purifiers", "model", "neo-plus", "air-model", "outdoor-filters",
                     "product-range-model", "air-conditioners", "mattresses", "massage", "laundry", "refrigerators", "dehumidifiers", "bidets"):
            with self.subTest(page=page):
                html = (ROOT / f"{page}.html").read_text(encoding="utf-8")
                footer = html.split("<footer", 1)[1].split("</footer>", 1)[0]
                self.assertIn('class="collection-footer wrap"', footer)
                self.assertIn('Coway Authorized Sales Agent', footer)
                self.assertIn('Get advice', footer)

    def test_air_vouchers_use_the_rendered_model_identity(self):
        script = (ROOT / "air-purifiers.js").read_text(encoding="utf-8")
        offers = (ROOT / "offers.js").read_text(encoding="utf-8")
        self.assertIn("detail: m", script)
        self.assertIn("render(`Coway ${item.name} (${item.sku})`, section)", offers)


if __name__ == "__main__":
    unittest.main()
