from pathlib import Path
import re
import unittest

HTML = (Path(__file__).parents[1] / 'index.html').read_text(encoding='utf-8')


class CategoryGridTests(unittest.TestCase):
    def test_commitment_link_removed_but_trust_section_preserved(self):
        self.assertIsNone(re.search(r'<a\b[^>]*class="trust-link"', HTML))
        self.assertIn('id="coway-brand-trust"', HTML)
        self.assertIn('id="authorized-agent"', HTML)

    def test_category_section_has_ice_blue_surface_and_layered_depth(self):
        block = re.search(r'<style id="compact-category-grid">(.*?)</style>', HTML, re.S)
        css = block.group(1)
        self.assertRegex(css, r'#coway-category-showcase\s*\{[^}]*background:.*?linear-gradient')
        self.assertRegex(css, r'\.category-tile\s*\{[^}]*box-shadow:[^;]*inset[^;]*rgba\(29, 65, 88')

    def test_all_ten_categories_have_a_contained_visual_row(self):
        section = HTML.split('<section id="coway-category-showcase"', 1)[1].split('</section>', 1)[0]
        self.assertEqual(section.count('class="tile-visual"'), 10)
        self.assertEqual(section.count('class="product-art"'), 10)

    def test_all_category_photos_link_to_the_full_category(self):
        section = HTML.split('<section id="coway-category-showcase"', 1)[1].split('</section>', 1)[0]
        links = re.findall(
            r'<div class="tile-visual"><a class="tile-product-link" href="([^"]+)"[^>]*><img class="product-art"[^>]*></a></div>',
            section,
        )
        self.assertEqual(links, [
            "water-purifiers.html",
            "air-purifiers.html",
            "outdoor-filters.html",
            "air-conditioners.html",
            "mattresses.html",
            "massage.html",
            "laundry.html",
            "refrigerators.html",
            "dehumidifiers.html",
            "bidets.html",
        ])
        self.assertEqual(section.count('class="primary category-explore"'), 10)

    def test_dehumidifier_and_bidet_use_the_same_card_markup(self):
        for target, heading in (("dehumidifiers", "Dehumidifiers"), ("bidets", "Hands-free Bidets")):
            section = HTML.split('<section id="coway-category-showcase"', 1)[1].split('</section>', 1)[0]
            card = next((part for part in section.split("</article>") if f"<h3>{heading}</h3>" in part), "")
            self.assertIn('class="category-tile ', card)
            self.assertIn(f'href="{target}.html"', card)
            self.assertIn('class="product-art"', card)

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

    def test_mobile_art_and_backdrops_share_the_visual_row(self):
        css = re.search(r'<style id="compact-category-grid">(.*?)</style>', HTML, re.S).group(1)
        mobile = css.split('@media (max-width: 740px)', 1)[1].split('@media (max-width: 359px)', 1)[0]
        self.assertRegex(mobile, r'\.tile-visual \.product-art\s*\{[^}]*object-position:\s*center;')
        self.assertRegex(mobile, r'\.category-tile::after\s*\{[^}]*grid-row:\s*2;')

    def test_mobile_product_art_can_zoom_inside_its_clipped_row(self):
        css = re.search(r'<style id="compact-category-grid">(.*?)</style>', HTML, re.S).group(1)
        mobile = css.split('@media (max-width: 740px)', 1)[1].split('@media (max-width: 359px)', 1)[0]
        self.assertRegex(mobile, r'\.tile-visual \.product-art\s*\{[^}]*scale:\s*calc\(')
        self.assertRegex(mobile, r'\.tile-visual \.product-art\s*\{[^}]*transform-origin:\s*center 20%;')

    def test_desktop_zoom_is_scoped_separately_from_mobile_zoom(self):
        css = re.search(r'<style id="compact-category-grid">(.*?)</style>', HTML, re.S).group(1)
        desktop = css.split('@media (max-width: 740px)', 1)[0]
        self.assertRegex(desktop, r'@media \(min-width: 1100px\)\s*\{\s*#coway-category-showcase \.category-tile \.tile-visual \.product-art\s*\{[^}]*scale:\s*calc\(')


if __name__ == '__main__':
    unittest.main()
