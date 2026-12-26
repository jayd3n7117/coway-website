import json
from hashlib import sha256
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]


class AirPurifierPreviewTests(unittest.TestCase):
    def test_public_site_does_not_link_to_the_official_coway_site(self):
        for page in (*ROOT.glob("*.html"), *ROOT.glob("*.js")):
            with self.subTest(page=page.name):
                content = page.read_text(encoding="utf-8").lower()
                self.assertNotIn("coway.com.my", content)
                self.assertNotIn("see the official coway model page", content)

    def test_all_six_models_have_local_photos_and_official_sources(self):
        models = json.loads((ROOT / "air-purifiers.json").read_text(encoding="utf-8"))
        self.assertEqual({m["id"] for m in models}, {"atrium", "noble-2", "storm-2", "studio", "suite", "lombok-3"})
        for model in models:
            with self.subTest(model=model["id"]):
                self.assertTrue(model["source"].startswith("https://www.coway.com.my/products/air-purifier/"))
                self.assertGreaterEqual(len(model["photos"]), 3)
                for filename, _ in model["photos"]:
                    self.assertGreater((ROOT / "assets" / "air-purifiers" / model["id"] / filename).stat().st_size, 0)

    def test_models_supply_three_distinct_story_and_card_photos_and_detailed_specs(self):
        models = json.loads((ROOT / "air-purifiers.json").read_text(encoding="utf-8"))
        for model in models:
            with self.subTest(page=model["id"]):
                photo_roles = model["featurePhotos"]
                self.assertEqual(len(photo_roles), 3)
                self.assertTrue(all(isinstance(photo, dict) for photo in photo_roles), "Feature photos must be separate from the gallery")
                folder = ROOT / "assets" / "air-purifiers" / model["id"]
                gallery_hashes = {sha256((folder / filename).read_bytes()).digest() for filename, _ in model["photos"]}
                feature_hashes = {sha256((folder / photo["file"]).read_bytes()).digest() for photo in photo_roles}
                self.assertEqual(len(feature_hashes), 3)
                self.assertTrue(gallery_hashes.isdisjoint(feature_hashes))
                self.assertTrue(all(photo["alt"] and photo["source"].startswith("https://www.coway.com.my/files/") for photo in photo_roles))
                self.assertTrue(model["function"])
                self.assertTrue(model["controls"])
                self.assertTrue(model["filterCare"])
        renderer = (ROOT / "air-purifiers.js").read_text(encoding="utf-8")
        for label in ("at a glance.", "Made for the right space.", "Functions and controls", "Filter care"):
            self.assertIn(label, renderer)

    def test_feature_cards_use_edge_to_edge_photo_fit(self):
        css = (ROOT / "air-purifiers.css").read_text(encoding="utf-8")
        self.assertRegex(css, r"\.air-page \.air-detail-grid \.detail-card img\s*\{[^}]*object-fit:\s*cover")

    def test_preview_pages_use_the_shared_theme_and_homepage_link(self):
        self.assertGreaterEqual((ROOT / "index.html").read_text(encoding="utf-8").count('href="air-purifiers.html"'), 2)
        for name in ("air-purifiers.html", "air-model.html"):
            with self.subTest(page=name):
                html = (ROOT / name).read_text(encoding="utf-8")
                for expected in ('src="theme.js?v=products-2"', 'data-theme-toggle', 'href="./">Home</a>', 'src="air-purifiers.js?v='):
                    self.assertIn(expected, html)
