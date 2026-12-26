from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]


class SiteThemeTests(unittest.TestCase):
    def test_all_page_templates_have_one_shared_theme_control(self):
        for name in ("index.html", "water-purifiers.html", "model.html", "neo-plus.html"):
            with self.subTest(page=name):
                html = (ROOT / name).read_text(encoding="utf-8")
                head = html.split("</head>", 1)[0]
                self.assertIn('<script src="theme.js?v=products-2"></script>', head)
                self.assertIn('href="theme.css?v=products-2"', head)
                self.assertEqual(html.count("data-theme-toggle"), 1)
                self.assertIn('aria-pressed="false">Dark view</button>', html)

    def test_catalogue_does_not_reset_the_shared_theme(self):
        js = (ROOT / "catalogue.js").read_text(encoding="utf-8")
        self.assertNotIn("dataset.theme", js)
