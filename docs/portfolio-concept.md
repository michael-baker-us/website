# Boston portfolio

The [homepage](../index.html) features Postie, Lightkeeper, Snowshift, Gridlock and Pixel Lab immediately after
the introduction. Visitors can jump straight to the work summary or resume.

| Reference | What it suggests for Michael’s site |
| --- | --- |
| [Brittany Chiang](https://brittanychiang.com/) | Keep role, experience, and project evidence easy to scan. Give each project a short description and direct links. |
| [Bruno Simon](https://bruno-simon.com/) | Make exploring the portfolio feel like playing with something the developer built. Here the visitor controls the skyline lighting, and scrolling moves a sailboat. Regular links still reach every destination. |
| [Boston’s Charles River views](https://www.bostontourism.org/most-instagrammable-places-in-boston/) | A local silhouette with sailboats, the Prudential Tower and the Hancock Tower connects the professional introduction in Boston to Gridlock’s miniature cities. The pixel illustration is original and stylized. |

The header search opens with `/`, Command-K or Control-K. Type a project, topic or section,
then use the arrow keys and Enter. Escape closes it.

## What to check before launch

- [WCAG 2.2 target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
  specifies 24 by 24 CSS pixels at Level AA with exceptions. The design uses a
  larger 44-pixel height for the main links and controls.
- [Focus visibility under sticky navigation](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
  matters at every breakpoint. Check Tab and Shift-Tab with the search dialog open
  and the browser zoomed in.
- [Interaction animation](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
  can affect people with vestibular sensitivities. Reduced motion disables sailboat
  movement, smooth scrolling and card lifts. Verify on real touch devices.
- [Core Web Vitals](https://web.dev/articles/vitals) targets are LCP at most 2.5 seconds,
  INP at most 200 milliseconds and CLS at most 0.1 at the 75th percentile, separately
  for mobile and desktop. Measure under throttling before launch and verify with
  real visits when data is available. Local layout checks cannot establish these scores.

## Assets

The project icons are copied from Postie’s `public/postie.svg`,
Lightkeeper’s `build/Lightkeeper.iconset/icon_128x128@2x.png`, Snowshift’s
`public/snowshift.svg` and Gridlock’s
`build/web/game.apple-touch-icon.png`. Pixel Lab’s header pairs a custom shield icon with eight
gallop frames drawn by the game’s `src/art/areas/riding.ts`. See [project sources](project-sources.md) for asset credits.
