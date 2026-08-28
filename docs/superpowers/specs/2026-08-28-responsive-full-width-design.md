# Responsive Full-Width Design

## Scope

Update only the Coway sales website in `jayd3n7117/coway-website`. Do not edit, deploy, or change DNS/settings for `cowaysalescareer.my` or `jayd3n7117.github.io`.

## Objective

Keep every approved homepage section, image, slider, button, animation, and wording while making the page feel intentionally organized on iPhone and Android. Desktop must remain visually consistent with the approved design.

## Layout design

- Add a complete HTML document shell with a mobile viewport declaration.
- Remove the browser's default body margin and make the homepage and hero truly edge-to-edge.
- Preserve the current hero composition and slider behavior; scale and crop its contents responsively rather than redesigning it.
- Keep readable internal gutters for text and controls outside full-bleed visual areas.
- Reflow category cards and footer content for narrow screens without hiding products or overlapping buttons.
- Reduce oversized vertical gaps on mobile while preserving section hierarchy.
- Keep slider controls at least 44px square and preserve swipe behavior.
- Respect iPhone safe-area insets for edge-positioned controls.

## Breakpoints and acceptance checks

- Small iPhone: 375 x 812
- Modern iPhone: 390 x 844
- Android: 412 x 915
- Tablet/landscape sanity check: 768px wide
- Desktop regression check: 1440px wide

At every test width:

- document width equals viewport width;
- no horizontal page overflow;
- no white space around the hero;
- product images do not overlap buttons;
- headings and body text remain readable;
- navigation and slider controls remain tappable;
- every current section remains present.

## Implementation boundary

Use the smallest CSS/HTML changes that address the confirmed root causes. Do not change content, WhatsApp destinations, product assets, brand-story copy, or unrelated animations.
