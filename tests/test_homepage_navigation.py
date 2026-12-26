import re
import unittest
from pathlib import Path


class HomepageNavigationTests(unittest.TestCase):
    def test_dropdown_matches_the_homepage_categories(self):
        root = Path(__file__).resolve().parents[1]
        home = (root / "index.html").read_text(encoding="utf8")
        script = (root / "theme.js").read_text(encoding="utf8")
        tiles = re.findall(r'<h3>([^<]+)</h3>\s*<p>[^<]*</p>\s*<div class="tile-actions"><a class="primary category-explore" href="([^"]+)"', home)
        links = re.findall(r"\['([^']+)', '([^']+\.html)'\]", script)
        self.assertEqual(len(tiles), 10)
        self.assertEqual(links, tiles)
        for _, page in links:
            self.assertTrue((root / page).is_file(), page)

    def test_primary_links_point_to_unique_homepage_sections(self):
        page = (Path(__file__).resolve().parents[1] / "index.html").read_text(encoding="utf-8")
        nav = re.search(r'<nav[^>]+aria-label="Main navigation"[^>]*>(.*?)</nav>', page, re.S)
        self.assertIsNotNone(nav, "Homepage labels need a navigation landmark with real links")
        for label, target in (
            ("Products", "coway-category-showcase"),
            ("Why Coway", "coway-brand-trust"),
            ("Support", "authorized-agent"),
        ):
            with self.subTest(label=label):
                self.assertIn(f'<a href="#{target}">{label}</a>', nav.group(1))
                self.assertEqual(page.count(f'id="{target}"'), 1)

    def test_standalone_neo_plus_loads_styles_for_the_footer_tap_target(self):
        root = Path(__file__).resolve().parents[1]
        html = (root / "neo-plus.html").read_text(encoding="utf-8")
        self.assertIn('href="offers.css?v=', html)
        offers = (root / "offers.css").read_text(encoding="utf-8")
        self.assertRegex(offers, r'\.collection-footer\s*>\s*\.advice-cta\s*\{[^}]*min-height:\s*44px')
