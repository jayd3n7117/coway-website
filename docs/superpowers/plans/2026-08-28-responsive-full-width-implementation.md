# Responsive Full-Width Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the Coway sales homepage full-width and intentionally responsive on iPhone, Android, tablet, and desktop while preserving every approved section and the current hero composition.

**Architecture:** Convert the existing HTML fragment into a complete document and add a small, isolated responsive-foundation layer before the existing component styles. Let the existing section-specific media queries continue to control their designs, adding only the full-bleed, safe-area, touch-target, and overflow rules required by the responsive contract.

**Tech Stack:** Static HTML, CSS media queries, vanilla JavaScript, Python standard-library `unittest`, Cloudflare Pages.

## Global Constraints

- Modify only `jayd3n7117/coway-website`.
- Do not edit, deploy, inspect, or change configuration for `cowaysalescareer.my` or `jayd3n7117.github.io`.
- Keep every approved homepage section, image, slider, button, animation, WhatsApp destination, and wording.
- Keep the current hero composition while removing all white outer space.
- Test 375x812, 390x844, 412x915, 768px wide, and 1440px wide.

---

### Task 1: Establish the responsive document contract

**Files:**
- Create: `tests/test_responsive_contract.py`
- Modify: `index.html:1`
- Modify: `index.html` after the final closing homepage container

**Interfaces:**
- Consumes: the existing `#coway-combined-homepage` fragment and all embedded section styles/scripts.
- Produces: a standards-mode HTML document with a real mobile viewport and a zero-margin full-width page shell.

- [ ] **Step 1: Write the failing contract test**

```python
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


if __name__ == "__main__":
    unittest.main()
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```powershell
python -m unittest tests/test_responsive_contract.py -v
```

Expected: three failures because the existing file has no doctype, viewport metadata, body reset, or `responsive-foundation` style block.

- [ ] **Step 3: Add the minimal document shell**

Insert before the existing `#coway-combined-homepage` element:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Coway Authorized Sales Agent</title>
  <style id="responsive-foundation">
    html,
    body {
      width: 100%;
      min-width: 0;
      margin: 0;
      padding: 0;
      overflow-x: clip;
      background: #f5f5f7;
    }

    body > #coway-combined-homepage {
      width: 100%;
      max-width: none;
      margin: 0;
    }

    #coway-product-slider {
      border-radius: 0;
    }

    @media (max-width: 760px) {
      #coway-product-slider {
        min-height: max(760px, 100svh);
        border-radius: 0;
      }

      #coway-product-slider .slider-nav {
        width: 100%;
        padding-left: max(16px, env(safe-area-inset-left));
        padding-right: max(16px, env(safe-area-inset-right));
      }

      #coway-product-slider .slider-copy {
        width: min(100% - 32px, 980px);
      }

      #coway-product-slider .slider-actions {
        flex-wrap: wrap;
        justify-content: center;
      }

      #coway-product-slider .slider-primary,
      #coway-product-slider .slider-secondary,
      #coway-product-slider .slider-offer {
        min-height: 44px;
      }

      #coway-product-slider .arrow {
        min-width: 44px;
        min-height: 44px;
      }
    }
  </style>
</head>
<body>
```

Append after the existing final `</div>`:

```html
</body>
</html>
```

- [ ] **Step 4: Run the test and verify GREEN**

Run:

```powershell
python -m unittest tests/test_responsive_contract.py -v
```

Expected: `Ran 3 tests` and `OK`.

- [ ] **Step 5: Commit the responsive foundation**

```powershell
git add index.html tests/test_responsive_contract.py
git commit -m "fix: make sales homepage responsive and full width"
```

### Task 2: Validate and refine the real layouts

**Files:**
- Modify only if evidence requires it: `index.html` inside `#responsive-foundation`
- Test: `tests/test_responsive_contract.py`

**Interfaces:**
- Consumes: the responsive document shell from Task 1.
- Produces: verified layouts at all required widths without horizontal overflow, white hero gutters, clipped content, or button/product collisions.

- [ ] **Step 1: Start a local static server**

```powershell
python -m http.server 4173 --directory .
```

Expected: the site is available at `http://127.0.0.1:4173/`.

- [ ] **Step 2: Reproduce each acceptance viewport**

For 375x812, 390x844, 412x915, 768px wide, and 1440px wide, record:

```javascript
({
  innerWidth: window.innerWidth,
  scrollWidth: document.documentElement.scrollWidth,
  bodyWidth: document.body.getBoundingClientRect().width,
  heroLeft: document.querySelector('#coway-product-slider').getBoundingClientRect().left,
  heroRight: document.querySelector('#coway-product-slider').getBoundingClientRect().right
})
```

Expected at each width: `scrollWidth <= innerWidth`, `bodyWidth === innerWidth`, `heroLeft === 0`, and `heroRight === innerWidth`.

- [ ] **Step 3: Visually inspect every section**

Confirm that the hero remains visually familiar, all current sections are present, category cards reflow cleanly, product images stay below their buttons, sliders remain swipeable, controls meet the 44px target, and section spacing is balanced.

- [ ] **Step 4: If a visual failure exists, add one failing assertion before one minimal CSS correction**

Add the exact selector/property contract to `tests/test_responsive_contract.py`, run it to observe the expected failure, then add only the corresponding rule inside `#responsive-foundation`. Repeat one issue at a time.

- [ ] **Step 5: Run the complete checks**

```powershell
python -m unittest discover -s tests -v
git diff --check
git status --short
```

Expected: all tests pass, `git diff --check` has no output, and only intended sales-site files are changed.

- [ ] **Step 6: Commit evidence-based refinements if any**

```powershell
git add index.html tests/test_responsive_contract.py
git commit -m "fix: organize sales homepage on mobile"
```

### Task 3: Publish and verify only the sales site

**Files:**
- No source changes expected.

**Interfaces:**
- Consumes: verified commits on the sales repository `main` branch.
- Produces: an updated `https://coway-website.pages.dev/` deployment through the existing Cloudflare integration.

- [ ] **Step 1: Confirm the Git remote before publishing**

```powershell
git remote -v
```

Expected: both fetch and push point to `https://github.com/jayd3n7117/coway-website.git` and no remote references `jayd3n7117.github.io`.

- [ ] **Step 2: Push only the sales repository**

```powershell
git push origin main
```

Expected: the new responsive commits are pushed to `jayd3n7117/coway-website`.

- [ ] **Step 3: Verify the Cloudflare deployment**

Open `https://coway-website.pages.dev/`, confirm the new commit is deployed, and repeat the width/overflow measurements at 390x844, 412x915, and 1440px.

- [ ] **Step 4: Confirm the isolation boundary**

Report that no command, browser action, DNS change, repository change, or deployment was performed against `cowaysalescareer.my` or `jayd3n7117.github.io`.
