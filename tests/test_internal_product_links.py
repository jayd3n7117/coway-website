import re
import json
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
HOME = ROOT / "index.html"


class InternalProductLinksTests(unittest.TestCase):
    def test_lifestyle_explore_opens_the_catalogue(self):
        html = HOME.read_text(encoding="utf-8")
        self.assertRegex(html, r'<a class="lifestyle-cta" href="water-purifiers\.html">Explore water purifiers</a>')

    def test_product_and_catalogue_home_links_stay_on_the_current_site(self):
        for name in ("water-purifiers.html", "model.html", "neo-plus.html"):
            with self.subTest(page=name):
                html = (ROOT / name).read_text(encoding="utf-8")
                self.assertIn('href="./">Home</a>', html)
                self.assertNotRegex(html, r'<a [^>]*href="https://coway-website\.pages\.dev/')
        self.assertIn('href="./#coway-category-showcase">Products</a>', (ROOT / "catalogue.js").read_text(encoding="utf-8"))

    def test_water_purifier_explore_links_to_internal_catalogue(self):
        html = HOME.read_text(encoding="utf-8")
        card_match = re.search(
            r'<article class="category-tile water">(?P<card>.*?)</article>',
            html,
            flags=re.DOTALL,
        )

        self.assertIsNotNone(card_match, "Water Purifiers category card is missing")
        card = card_match.group("card")
        self.assertRegex(
            card,
            r'<a class="primary category-explore" href="water-purifiers\.html">Explore</a>',
        )
        self.assertNotRegex(
            card,
            r'class="[^"]*category-explore[^"]*"[^>]+target="_blank"',
        )

    def test_water_purifier_catalogue_exists_at_link_target(self):
        self.assertTrue(
            (ROOT / "water-purifiers.html").is_file(),
            "Homepage target water-purifiers.html must be deployed with the homepage",
        )

    def test_neo_plus_uses_a_product_page_without_replacing_homepage(self):
        catalogue = json.loads((ROOT / "catalogue.json").read_text(encoding="utf-8"))
        neo_plus = next(item for item in catalogue if item["id"] == "neo-plus")

        self.assertEqual(neo_plus["detail"], "neo-plus.html")
        self.assertTrue((ROOT / neo_plus["detail"]).is_file())


if __name__ == "__main__":
    unittest.main()
