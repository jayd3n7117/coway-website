import json
import re
import unittest
from pathlib import Path
from urllib.parse import parse_qs, urlsplit


ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "index.html").read_text(encoding="utf-8")


class HomepageHeroTests(unittest.TestCase):
    def test_large_cutouts_stay_in_the_slide_frame(self):
        carousel = re.search(r"#coway-product-slider \.carousel\s*\{([^}]+)\}", HTML).group(1)
        self.assertIn("overflow: clip;", carousel, "Focusing the dots must not scroll the product out of its frame")
        rule = re.search(r"#coway-product-slider \.slide img\s*\{([^}]+)\}", HTML).group(1)
        self.assertIn("min-width: 0;", rule)
        self.assertIn("min-height: 0;", rule)
        self.assertIn("object-fit: contain;", rule)

    def test_homepage_product_icons_are_transparent_pngs(self):
        hero = HTML.split('<section id="coway-product-slider"', 1)[1].split('</section>', 1)[0]
        grid = HTML.split('<section id="coway-category-showcase"', 1)[1].split('</section>', 1)[0]
        slides = dict(re.findall(r'<div class="slide ([^"]+)" data-name="[^"]+"><img src="([^"]+)"', hero))
        tiles = re.findall(r'<img class="product-art" src="([^"]+)"', grid)
        self.assertEqual((len(slides), len(tiles)), (8, 10))
        manifest = json.loads(re.search(r"const featuredProducts = (\{[^;]+\});", hero).group(1))
        for key, values in manifest.items():
            self.assertEqual(Path(values[2]).suffix, ".png")
            self.assertTrue(slides[key] == values[2], f"{key} must use the same image before and after loading")
        for image in [*slides.values(), *tiles]:
            self.assertTrue(image.endswith(".png"), "Use PNG cutouts in the homepage grid and carousel")
            header = (ROOT / image).read_bytes()[:26]
            self.assertEqual(header[:8], b"\x89PNG\r\n\x1a\n")
            self.assertEqual(header[25], 6, image + " must have an alpha channel")

    def test_every_hero_slide_maps_to_an_existing_product_and_image(self):
        manifest = re.search(r"const featuredProducts = (\{[^;]+\});", HTML)
        self.assertIsNotNone(manifest, "Each hero slide needs a product-detail destination")
        products = json.loads(manifest.group(1))
        self.assertEqual(set(products), set(re.findall(r'<div class="slide ([^"]+)" data-name=', HTML)))
        rows = {
            "model.html": json.loads((ROOT / "catalogue.json").read_text(encoding="utf-8")),
            "air-model.html": json.loads((ROOT / "air-purifiers.json").read_text(encoding="utf-8")),
            "product-range-model.html": [
                item for group in json.loads((ROOT / "product-range.json").read_text(encoding="utf-8")).values()
                for item in group
            ],
        }
        categories = {
            "water": "water-purifiers.html", "air-purifier": "air-purifiers.html",
            "outdoor": "outdoor-filters.html", "aircond": "air-conditioners.html",
            "mattress": "mattresses.html", "massage": "massage.html",
            "laundry": "laundry.html", "fridge": "refrigerators.html",
        }
        self.assertEqual({key: value[-1] for key, value in products.items()}, categories)
        for category, (name, href, image, category_href) in products.items():
            with self.subTest(category=category):
                dest = urlsplit(href)
                self.assertTrue((ROOT / dest.path).is_file())
                self.assertTrue((ROOT / image).is_file())
                self.assertTrue((ROOT / category_href).is_file())
                self.assertTrue(name)
                if dest.path != "outdoor-filters.html":
                    self.assertIn(parse_qs(dest.query)["model"][0], {row["id"] for row in rows[dest.path]})

    def test_mix_match_is_a_named_icon_inside_the_carousel(self):
        self.assertRegex(HTML, r'<div class="carousel"[^>]*>\s*<a class="mix-mark"[^>]+aria-label="[^"]*Mix &amp; Match[^"]*"')
        self.assertNotIn('SAVE MORE WITH <b>MIX', HTML)

    def test_product_link_has_a_stable_target_separate_from_moving_slides(self):
        self.assertIn('<a class="slide-product-link" href="water-purifiers.html"', HTML[:HTML.index('const featuredProducts')][-3500:], "The first photo must link to the category before JavaScript runs")
        self.assertRegex(HTML, r"\.slide-product-link\s*\{[^}]*position:\s*absolute")
        self.assertNotIn("slide.append(link)", HTML)
