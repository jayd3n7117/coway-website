from pathlib import Path
import re
import unittest


HTML = (Path(__file__).parents[1] / "index.html").read_text(encoding="utf-8")


class ResponsiveContractTests(unittest.TestCase):
    def test_document_uses_the_device_viewport(self):
        self.assertTrue(HTML.lstrip().lower().startswith("<!doctype html>"))
        self.assertRegex(
            HTML,
            r'<meta\s+name="viewport"\s+content="width=device-width, initial-scale=1, viewport-fit=cover">',
        )
        self.assertIn('<html lang="en">', HTML)
        self.assertIn("</body>", HTML)
        self.assertIn("</html>", HTML)

    def test_page_shell_is_full_width_without_outer_gutters(self):
        foundation = re.search(
            r'<style id="responsive-foundation">(?P<css>.*?)</style>',
            HTML,
            re.S,
        )
        self.assertIsNotNone(foundation)
        css = foundation.group("css")
        self.assertRegex(css, r'html,\s*body\s*\{[^}]*margin:\s*0;')
        self.assertRegex(css, r'html,\s*body\s*\{[^}]*width:\s*100%;')
        self.assertRegex(css, r'#coway-combined-homepage\s*\{[^}]*max-width:\s*none;')
        self.assertRegex(css, r'#coway-product-slider\s*\{[^}]*border-radius:\s*0;')

    def test_mobile_contract_has_safe_areas_and_touch_targets(self):
        self.assertIn("env(safe-area-inset-left)", HTML)
        self.assertIn("env(safe-area-inset-right)", HTML)
        self.assertRegex(HTML, r'@media\s*\(max-width:\s*760px\)')
        self.assertIn("min-height: 44px", HTML)
        self.assertIn("min-width: 44px", HTML)

    def test_mobile_overrides_raise_primary_controls_to_44_pixels(self):
        overrides = re.search(
            r'<style id="responsive-mobile-overrides">(?P<css>.*?)</style>',
            HTML,
            re.S,
        )
        self.assertIsNotNone(overrides)
        css = overrides.group("css")
        self.assertRegex(
            css,
            r'#coway-product-slider\s+\.sales-cta[^}]*min-height:\s*44px;',
        )
        self.assertRegex(
            css,
            r'#coway-category-showcase\s+\.tile-actions\s+a[^}]*min-height:\s*44px;',
        )
        self.assertRegex(
            css,
            r'#coway-lifestyle-slider\s+\.lifestyle-(?:cta|arrow)[^}]*min-height:\s*44px;',
        )


if __name__ == "__main__":
    unittest.main()
