# Responsive manual ad placements

Accepted 2026-12-30. Replaces the advertising paragraph of ADR-0012.

Browser zoom changes the space available for ads. Use the viewport width in CSS
pixels and check the actual margins before displaying each manual unit.

| Viewport | Side placements |
| --- | --- |
| Below 1024 | None |
| 1024–1279 | Right, 120 × 600 |
| 1280–1439 | Left and right, 120 × 600 |
| 1440 and above | Left and right, 160 × 600 |

Keep a 28px gap from content and 12px from the viewport edge. Reuse previously
requested units when resizing. Leave automatic site-wide ads off.

Game details may include one labelled responsive horizontal unit after the
source information and before related games at every width. Hide the mobile
Play shortcut while the banner is in view. Collapse unfilled units and keep
utility and legal pages free of ads.
