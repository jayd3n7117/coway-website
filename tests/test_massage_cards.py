import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class MassageCardTests(unittest.TestCase):
    def test_pebble_uses_product_only_png(self):
        models = json.loads((ROOT / 'product-range.json').read_text(encoding='utf8'))['massage']
        pebble = next(m for m in models if m['sku'] == 'MC-C01')
        product = ROOT / pebble['photos']['product']
        self.assertEqual(product.suffix, '.png')
        header = product.read_bytes()[:26]
        self.assertEqual(header[:8], b'\x89PNG\r\n\x1a\n')
        self.assertEqual(header[25], 6, 'Expected an RGBA product cutout')

    def test_advice_icon_comes_only_from_the_shared_styles(self):
        css = (ROOT / 'style.css').read_text(encoding='utf8')
        self.assertIn('.advice-link::before', css)
        for path in [*ROOT.glob('*.html'), *ROOT.glob('*.js')]:
            buttons = re.findall(r'<a class="(?:advice-link|advice-cta|header-contact)"[^>]*>(.*?)</a>',
                                 path.read_text(encoding='utf8'), re.S)
            for label in buttons:
                self.assertNotRegex(label, r'<(?:img|svg)\b', path.name)
