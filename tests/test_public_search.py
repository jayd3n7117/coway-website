import json
import re
import unittest
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]


class PublicSearch(unittest.TestCase):
    def test_public_pages_and_sitemap(self):
        read = lambda name: (ROOT / name).read_text(encoding="utf8")
        home = read("index.html")
        paths = re.findall(r'class="primary category-explore" href="([^"]+)"', home)
        self.assertEqual(len(paths), 10)
        models = [m["detail"] for m in json.loads(read("catalogue.json"))]
        models += ["air-model.html?model=" + m["id"] for m in json.loads(read("air-purifiers.json"))]
        models += ["product-range-model.html?model=" + m["id"]
                   for group in json.loads(read("product-range.json")).values() for m in group]
        urls = [loc.text for loc in ElementTree.fromstring(read("sitemap.xml")).findall(".//{*}loc")]
        site = urls[0]
        self.assertIn("Sitemap: " + site + "sitemap.xml", read("robots.txt"))
        self.assertEqual(sorted(urls), sorted([site] + [site + p.replace(".html", "") for p in paths + models + ["water-purifier-guide.html", "air-purifier-guide.html", "fridge-guide.html", "berex-elite-guide.html", "buying-guide.html", "air-conditioner-guide.html"]]))
        for page in ["index.html", "water-purifier-guide.html", "air-purifier-guide.html", "fridge-guide.html", "berex-elite-guide.html", "buying-guide.html", "air-conditioner-guide.html", *paths, *set(p.split("?")[0] for p in models)]:
            html = read(page)
            self.assertFalse("noindex" in html, page)
            if page not in ("model.html", "air-model.html", "product-range-model.html"):
                self.assertIn('name="description"', html[:1500], page)
                self.assertIn('rel="canonical"', html[:1500], page)
        for path in models:
            self.assertIn('href="' + path + '"', ''.join(read(p) for p in paths))
