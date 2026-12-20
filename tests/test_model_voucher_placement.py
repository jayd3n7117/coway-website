import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class ModelVoucherPlacementTests(unittest.TestCase):
    def test_neo_plus_places_one_offer_section_before_features(self):
        html = (ROOT / "neo-plus.html").read_text(encoding="utf-8")
        self.assertEqual(html.count('id="offers"'), 1)
        self.assertLess(html.index('class="product-nav"'), html.index('id="offers"'))
        self.assertLess(html.index('id="offers"'), html.index('id="features"'))

    def test_shared_model_keeps_one_offer_placeholder(self):
        html = (ROOT / "model.html").read_text(encoding="utf-8")
        script = (ROOT / "catalogue.js").read_text(encoding="utf-8")
        self.assertEqual(html.count('id="offers"'), 1)
        self.assertNotIn('<section id="offers"', script)

    def test_shared_renderer_moves_offers_after_product_navigation(self):
        script = (ROOT / "catalogue.js").read_text(encoding="utf-8")
        self.assertIn("productNav.insertAdjacentElement('afterend', offers)", script)

    def test_offer_hash_is_supported_after_dynamic_render(self):
        script = (ROOT / "catalogue.js").read_text(encoding="utf-8")
        self.assertIn(
            "['#offers','#features','#specifications','#questions']",
            script,
        )

    def test_air_product_preview_places_shared_vouchers_before_features(self):
        html = (ROOT / "air-model.html").read_text(encoding="utf-8")
        script = (ROOT / "air-purifiers.js").read_text(encoding="utf-8")
        self.assertIn('href="offers.css?v=', html)
        self.assertLess(html.index('src="offers.js?v='), html.index('src="air-purifiers.js?v='))
        self.assertEqual(script.count('id="offers"'), 1)
        self.assertLess(script.index('class="product-nav"'), script.index('id="offers"'))
        self.assertLess(script.index('id="offers"'), script.index('id="features"'))

    def test_air_vouchers_use_the_rendered_model_identity(self):
        script = (ROOT / "air-purifiers.js").read_text(encoding="utf-8")
        offers = (ROOT / "offers.js").read_text(encoding="utf-8")
        self.assertIn("detail: m", script)
        self.assertIn("render(`Coway ${item.name} (${item.sku})`, section)", offers)


if __name__ == "__main__":
    unittest.main()
