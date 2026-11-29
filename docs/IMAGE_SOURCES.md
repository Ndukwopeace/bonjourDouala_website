# Bonjour Douala image sources

## Official logo

The owner confirmed on 29 November 2026 that the SVG `web/src/assets/images/Logo/BONJOURDOUALA-LOGO-V1.svg` is the official logo master. It has a 149 × 124 intrinsic size and combines vector paths with two embedded 410 × 205 raster layers, so it renders sharply at high pixel densities. The file also carries a C2PA provenance manifest, retained unmodified. The previous `BONJOURDOUALA-LOGO-V4.png` (149 × 124) is archived at [docs/brand/BONJOURDOUALA-LOGO-V4.png](brand/BONJOURDOUALA-LOGO-V4.png). The earlier [Logos.pdf](Logos.pdf) is a historical reference.

| Published path | Usage | Derivation |
| --- | --- | --- |
| `/images/bonjour-douala-logo.svg` | Header (56 px tall on mobile, 64 px from 1024 px, on a white rounded badge so the gold wheat and blue wordmark stay legible on the yellow header) and footer (80 px tall on a white badge) | Byte-for-byte copy of the SVG master. `npm run verify:export` fails if the copy differs from the master. |
| `/images/bonjour-douala-logo.png` | Open Graph and Twitter sharing | 600 × 600 PNG rendered from the SVG master, with the artwork at 480 × 400 px centered on a white canvas. Social platforms do not display SVG sharing images. |
| `/favicon.ico` | Browser tabs and search branding | Unchanged. 16 and 32 px use a crop of the wheat emblem, since the lettering is too small at tab sizes. 48 and 64 px retain the full artwork from the V4 PNG. Regenerate from the SVG master if the artwork changes. |

Asset references are centralized in `web/src/config/business.ts`. That module is also imported by plain Node.js scripts, so assets are referenced by URL string, never by module import. The current WebSite structured data has no logo field.

The owner approved stock photography for illustrative use. The app labels the photographs in French and English. The catalogue photos illustrate broad visual categories where possible. They do not establish the bakery’s recipes, ingredients, dimensions or product appearance. Kumba, Big round and Banana use neutral branded artwork because suitable product references are unavailable. Catalogue photos share a single disclosure in both languages.

Each source page identifies a free Unsplash photo. The [Unsplash License](https://unsplash.com/license) permits downloading, modifying and using these photographs commercially. The source pages and licence were reviewed on 27 November 2026. The optimized WebP files are served locally from `web/public/images/stock/`.

| Local file | Placement | Photographer | Source |
| --- | --- | --- | --- |
| `hero.webp`, `hero-mobile.webp` | Retired from the homepage hero and its mobile derivative | Sollange Brenis | [A group of breads on a wooden board](https://unsplash.com/photos/a-group-of-breads-on-a-wooden-board-xyC-Nyvauv8) |
| `story.webp` | Homepage and About story | Peter Yost | [A person is kneading dough on a pan](https://unsplash.com/photos/a-person-is-kneading-dough-on-a-pan-KmuPDxzNuI0) |
| `big-bread.webp` (800 × 450) | BIG bread | Perry Stevens | [A loaf of bread with a slice cut out](https://unsplash.com/photos/a-loaf-of-bread-with-a-slice-cut-out-vmW8plyvmaA) |
| `big-bread-hero.webp` (1920 × 1080, 148 kB) | Desktop homepage hero | Perry Stevens | Same photograph. Re-exported on 29 November 2026 from the full-resolution Unsplash download (4032 × 2268), with the same full-frame 16:9 framing as `big-bread.webp`, WebP quality 70. |
| `small-sliced-bread.webp` (610 × 450) | Small Sliced bread and Wholesale | Charles Chen | [Sliced white bread on a wooden board](https://unsplash.com/photos/sliced-white-bread-on-wooden-board-w2ZFjDnUL3w) |
| `small-sliced-bread-hero.webp` (1356 × 1000, 75 kB) | Mobile homepage hero | Charles Chen | Same photograph. Re-exported on 29 November 2026 from the full-resolution Unsplash download (6720 × 4480) using the same crop as `small-sliced-bread.webp` (5137 × 3790 from x = 1600, y = 0, which excludes the printed flour sack), WebP quality 70. |
| `kumba.webp` | Retired from Kumba card | Christopher Paul High | [Sliced bread](https://unsplash.com/photos/sliced-bread-VBYbLxPLJvE) |
| `small-round.webp` | Small round | Teresa Kornelsen | [A close up of a bunch of bread rolls](https://unsplash.com/photos/a-close-up-of-a-bunch-of-bread-rolls-aEe6iWN5WPw) |
| `big-round.webp` | Retired from Big round | Nicole Sara | [A freshly baked braided round loaf of bread on tiles](https://unsplash.com/photos/a-freshly-baked-braided-round-loaf-of-bread-on-tiles-dMasmEbIY04) |
| `bakery-assortment.webp` | Retired from Banana card | Ales Krivec | [Cookies, bread, and wheat on table](https://unsplash.com/photos/cookies-bread-and-wheat-on-table-QnNqGoCnBg0) |
| `wholesale.webp` | Retired from Wholesale because it depicts baguettes | Balint Mendlik | [A basket filled with lots of different types of bread](https://unsplash.com/photos/a-basket-filled-with-lots-of-different-types-of-bread-PlwaAywFII0) |
