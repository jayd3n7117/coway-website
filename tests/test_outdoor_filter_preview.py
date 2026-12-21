from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]


class OutdoorFilterPreviewTests(unittest.TestCase):
    def preview(self):
        page = ROOT / "outdoor-filters.html"
        self.assertTrue(page.is_file(), "Outdoor Filters preview is missing")
        return page.read_text(encoding="utf-8")

    def test_homepage_outdoor_links_open_the_outdoor_range(self):
        homepage = (ROOT / "index.html").read_text(encoding="utf-8")
        for classes in ("primary category-explore", "tile-product-link", "lifestyle-cta"):
            self.assertIn(f'class="{classes}" href="outdoor-filters.html"', homepage)
        self.preview()

    def test_product_has_qualified_specs_and_model_specific_vouchers(self):
        page = self.preview()
        for value in ("POE-23A", "15–80 psi", "3,200–3,300 L/h", "60 psi", "0.01 µm", "36 months", "127 × 1,090 mm", "10 kg"):
            self.assertIn(value, page)
        self.assertIn('data-model="Coway Outdoor Filter (POE-23A)"', page)
        self.assertIn('src="offers.js?', page)
        self.assertLess(page.index('id="questions"'), page.index('id="offers"'))
        self.assertIn("data-theme-toggle", page)
        self.assertNotIn("coway.com.my", page)

    def test_feature_photos_are_local_and_separate_from_the_product_gallery(self):
        page = self.preview()
        refs = re.findall(r'(?:src|data-outdoor-image)="(assets/outdoor-filters/[^"]+)"', page)
        self.assertGreaterEqual(len(set(refs)), 6)
        for ref in set(refs):
            self.assertGreater((ROOT / ref).stat().st_size, 0)
