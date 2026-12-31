from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]


class SiteShell(unittest.TestCase):
    def test_navigation_and_service_contact_across_public_templates(self):
        pages = list(ROOT.glob("*.html"))
        self.assertGreaterEqual(len(pages), 22)
        for page in pages:
            with self.subTest(page=page.name):
                source = page.read_text(encoding="utf-8")
                self.assertEqual(source.count('src="site-shell.js?'), 1)
                self.assertEqual(source.count('href="site-shell.css?'), 1)
                footer = source.split('<footer', 1)[1].split('</footer>', 1)[0]
                self.assertEqual(footer.count('Consultations across Malaysia'), 1)
                self.assertLess(footer.index('planner-phone'), footer.index('Service area'))
                self.assertRegex(footer, r'class="planner-chat"[^>]*href="https://wa.me/[0-9]+')
                self.assertEqual(footer.count('SSM registration number'), 1)
                self.assertEqual(footer.count('202603344263 (LA0096834-A)'), 1)
                self.assertLess(footer.index('planner-phone'), footer.index('SSM registration number'))
                self.assertLess(footer.index('SSM registration number'), footer.index('Service area'))
                self.assertTrue('class="slider-nav"' in source or 'class="site-header"' in source)

    def test_quick_chat_reuses_the_shared_footer_destination(self):
        shell = (ROOT / 'site-shell.js').read_text(encoding='utf-8')
        self.assertIn('chat.href = contact.href', shell)
        self.assertNotIn('wa.me/', shell)
        self.assertIn('chat.hidden = entry.isIntersecting', shell)
        self.assertIn('aria-expanded', shell)
        self.assertIn('Escape', shell)
