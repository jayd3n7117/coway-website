import unittest
from pathlib import Path


class GlassPreviewTests(unittest.TestCase):
    def test_shared_preview(self):
        root = Path(__file__).resolve().parents[1]
        css = (root / 'theme.css').read_text(encoding='utf8')
        js = (root / 'theme.js').read_text(encoding='utf8')
        home = (root / 'index.html').read_text(encoding='utf8')
        self.assertTrue('#d9bd72' not in home and '#f0d04b' not in home)
        for rule in ('prefers-reduced-transparency', 'prefers-reduced-motion', 'backdrop-filter', '.all-products'):
            self.assertIn(rule, css)
        self.assertIn('./#coway-category-showcase', js)
        self.assertIn('showModal()', js)
        self.assertIn('aria-pressed', js)
