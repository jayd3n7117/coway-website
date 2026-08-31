from pathlib import Path
import re
import unittest

HTML = (Path(__file__).parents[1] / 'index.html').read_text(encoding='utf-8')


class CategoryGridTests(unittest.TestCase):
    def test_all_eight_products_have_a_contained_visual_row(self):
        section = HTML.split('<section id="coway-category-showcase"', 1)[1].split('</section>', 1)[0]
        self.assertEqual(section.count('class="tile-visual"'), 8)
        self.assertEqual(section.count('class="product-art"'), 8)

    def test_compact_grid_responsive_breakpoints(self):
        block = re.search(r'<style id="compact-category-grid">(.*?)</style>', HTML, re.S)
        self.assertIsNotNone(block)
        css = block.group(1)
        self.assertIn('repeat(4, minmax(0, 1fr))', css)
        self.assertIn('repeat(2, minmax(0, 1fr))', css)
        self.assertIn('@media (max-width: 1099px)', css)
        self.assertIn('@media (max-width: 359px)', css)

    def test_visual_row_is_clipped_and_separate_from_copy(self):
        block = re.search(r'<style id="compact-category-grid">(.*?)</style>', HTML, re.S)
        self.assertIsNotNone(block)
        css = block.group(1)
        self.assertRegex(css, r'\.category-tile\s*\{[^}]*grid-template-rows:\s*auto minmax\(0, 1fr\)')
        self.assertRegex(css, r'\.tile-visual\s*\{[^}]*overflow:\s*hidden')
        self.assertRegex(css, r'\.tile-visual\s*\{[^}]*margin-top:\s*12px')


if __name__ == '__main__':
    unittest.main()
