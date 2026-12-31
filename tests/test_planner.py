from pathlib import Path
import re
import unittest

SITE = Path(__file__).resolve().parents[1]


class PlannerTests(unittest.TestCase):
    def test_contact_information_is_consistent_without_javascript(self):
        pages = sorted(SITE.glob('*.html'))
        self.assertGreaterEqual(len(pages), 17)
        footers = set()
        for path in pages:
            with self.subTest(page=path.name):
                html = path.read_text(encoding='utf-8')
                contacts = re.findall(r'<footer\b[^>]*>.*?</footer>', html, re.S)
                self.assertEqual(len(contacts), 1)
                footer = contacts[0]
                footers.add(footer.strip())
                self.assertIn('KOAY CHIN HEAN', footer)
                self.assertIn('Coway Health Planner', footer)
                self.assertIn('HP71056', footer)
                self.assertEqual(footer.count('href="tel:+601125375633"'), 1)
                self.assertEqual(footer.count('href="https://wa.me/601125375633'), 1)
                self.assertIn('+60 11-2537 5633', footer)
                self.assertIn('SSM registration number', footer)
                self.assertIn('id="authorized-agent"', footer)
                self.assertIn('href="planner.css', html)
                self.assertIn('HP71056', html.split('</header>', 1)[0].split('<footer', 1)[0])
        self.assertEqual(len(footers), 1)
