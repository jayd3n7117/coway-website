import re
import unittest
from pathlib import Path


class HomepageNavigationTests(unittest.TestCase):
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
