# Third-party notices

Michael Baker’s original website code and documentation use the [MIT license](LICENSE).
Keep both `LICENSE` and `THIRD_PARTY_NOTICES.md` with copies of the site.
The site ships plain HTML, CSS and JavaScript. It has no direct or transitive runtime
packages, vendored libraries, web fonts, remote embeds or CDN scripts. Links to
other applications and images of their interfaces do not bundle those applications.

## Artwork and screenshots

The site draws Boston in Canvas. The two README previews are captures of that scene.
The MB favicons, inline controls and pixel illustrations in `assets/pixels/` are
local artwork. The galloping horse comes from Pixel Lab. The lighting calculation
uses [NOAA’s solar equations](https://www.gml.noaa.gov/grad/solcalc/solareqns.PDF).

The following files are in `assets/projects/` unless otherwise indicated.

| Source | Files and attribution |
| --- | --- |
| [Postie](https://github.com/michael-baker-us/postie/blob/main/LICENSE) | `postie.svg`, `postie.png`, `postie-dark.png`. MIT, Copyright (c) 2026 Michael Baker. The screenshots show Lucide icons. See the full notices below. |
| [Lightkeeper](https://github.com/michael-baker-us/lightkeeper/blob/main/LICENSE) | `lightkeeper-icon.png`, `lightkeeper.png`, `lightkeeper-dark.png`. MIT, Copyright (c) 2026 Michael Baker. [Apple SF Symbols](https://developer.apple.com/sf-symbols/) appear in the macOS interface as rendered pixels only. |
| [Snowshift](https://github.com/michael-baker-us/snowshift) | `snowshift.svg`, `snowshift.jpg`. The [renderer](https://github.com/michael-baker-us/snowshift/blob/4dff48a89a7506940baad242713f2469e55d708d/docs/rendering.md) uses [CC0 Poly Haven assets](https://polyhaven.com/license) including Boulder 01 by Rico Cilliers, Bark Brown 02 by Rob Tuytel and Wood Table 001 by Dimitrios Savva and Rico Cilliers. |
| [Gridlock](https://github.com/michael-baker-us/gridlock) | `gridlock.png`, `gridlock-cars.webp`, `gridlock-cars-night.webp`, `gridlock-gate.webp`, `gridlock-gate-night.webp`, `gridlock-world.webp`. [World Tour](https://github.com/michael-baker-us/gridlock/blob/d880b1824002cd1402820b4260e41f592ef9b56a/docs/SOL_WORLD_TOUR_PLAN.md) uses public domain [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) data. The game uses Nunito, Copyright 2014 The Nunito Project Authors, SIL OFL 1.1. Only rendered images are included. |
| [Pixel Lab](https://github.com/michael-baker-us/pixel-lab) | `pixel-lab-sailing.png` and `assets/pixels/gallop.png` are game renders. `pixel-lab.svg` is the portfolio’s shield illustration. |
| [Motherload capture record](https://github.com/michael-baker-us/website/blob/d00f496c8cafe80ba857fef9aab8926a60e7fa1f/docs/project-sources.md) | `motherload.webp` is a historical screenshot, retained in source only. Its upstream license could not be verified. |

The Postie and Lightkeeper MIT terms and copyright match the full text in
[LICENSE](LICENSE). No separate license was found in the reviewed Snowshift,
Gridlock or Pixel Lab repositories. Confirm rights with the owner before
redistributing those projects’ artwork or the Motherload image independently.
The website license makes no grant over third-party marks or platform artwork.

## Fonts

The CSS requests fonts already available on the visitor’s device. Fonts used
to render project screenshots are flattened into images. No standalone font
software from those projects is distributed.

`Michael-Baker-Resume.pdf` contains Helvetica Neue, Bold and Bold Italic subsets.
Their embedded OpenType [embedding flags](https://learn.microsoft.com/en-us/typography/opentype/spec/os2#fstype)
are zero. The fonts remain subject to the source system’s font license
(see [Apple’s macOS font clause](https://www.apple.com/legal/sla/docs/macOSTahoe.pdf#page=3)).
Keep the subsets within the document and check embedding rights on re-export.
The embedded copyright record follows.

```text
Copyright (c) 1981, 1982, 1983, 1989 and 1993, Linotype Library GmbH or its affiliated Linotype-Hell companies. All rights reserved.

The digitally encoded machine readable software for producing the Typefaces licensed to you is now the property of Heidelberger Druckmaschinen AG and its licensors, and may not be reproduced, used, displayed, modified, disclosed or transferred without the express written approval of Heidelberger Druckmaschinen AG.

Copyright (c) 1988, 1990, 1993 Adobe Systems Incorporated. All Rights Reserved.
```

## Automation only

Python’s standard library stages the site. Node checks JavaScript syntax.
GitHub Actions runs [checkout](https://github.com/actions/checkout/blob/v7.0.1/LICENSE)
and [upload-pages-artifact](https://github.com/actions/upload-pages-artifact/blob/v5.0.1/LICENSE),
which calls [upload-artifact](https://github.com/actions/upload-artifact/blob/v7.0.1/LICENSE).
[configure-pages](https://github.com/actions/configure-pages/blob/v6.0.0/LICENSE)
and [deploy-pages](https://github.com/actions/deploy-pages/blob/v5.0.1/LICENSE)
handle publication. These actions use MIT licenses. The tools and their
dependency trees stay on the runner and are absent from the site and source archives.

## Lucide and Feather

[Lucide 1.96.0](https://github.com/lucide-icons/lucide/blob/1.96.0/LICENSE)
supplies the following notices for icons visible in Postie’s screenshots.

```text
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
