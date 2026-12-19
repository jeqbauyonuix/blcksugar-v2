# BLCK SUGAR

A café website for Cabuyao, Laguna with a homepage and a dedicated [menu page](src/app/menu/page.tsx). Built with Next.js App Router, React, strict TypeScript, Tailwind CSS, Motion and Lucide. The photos and typography are hosted locally.

## Local development

Tested with Node.js 22.17 and npm 11. Use Node.js 22.13 or newer in the 22.x series to match the installed tooling.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No credentials are needed.

## Quality checks

```sh
npm run lint
npx tsc --noEmit
npx prettier --check .
npm run build
npm start
```

With the server running on port 3000, run the following in a second terminal. Install the Chromium shell once per Playwright version.

```sh
npx playwright install chromium --only-shell
npm test
```

Playwright checks that a 390px viewport loads a single correctly sized hero, then tests headline wrapping and horizontal overflow at nine widths, mobile navigation, keyboard filtering, pastry inquiries and restoring the overview. Use `npm run format` to format sources.

## Deploy to Vercel

1. Import the repository into Vercel with the Next.js preset and the project root as the root directory. The included lockfile and default build settings are sufficient.
2. Set `SITE_URL` to the approved absolute HTTPS origin in Production after connecting the official domain. Rebuild when it changes. Vercel supplies `VERCEL_PROJECT_PRODUCTION_URL` as a fallback for sharing metadata, the sitemap and robots. Outside Vercel, set `SITE_URL` before building for public use. The final fallback is localhost for development.
3. Check the preview on desktop and mobile, confirm the information below with the business and verify the map destination before promoting the build. Check `/sitemap.xml`, `/robots.txt`, `/icon.png` and `/opengraph-image.jpg` on the production domain.

The canonical link appears only when `SITE_URL` is configured. The JSON-LD lists the café, its city, province, country and supplied Facebook page. It omits the unconfirmed street address.

## Content and launch checks

- Update business details, navigation and Facebook in [site.ts](src/config/site.ts). The visible address and Google Maps destination share the same source. Confirm the street address and the pin it resolves to with BLCK SUGAR.
- Confirm the drinks and food categories in [menu.ts](src/data/menu.ts). The dedicated menu opens with All selected. The homepage shows both rows with Drinks highlighted. Choose a category to filter. Choose the active category again or use Show all to reset.
- The brief supplies no pastry list. The Pastries control offers an inquiry through the [official Facebook page](https://www.facebook.com/profile.php?id=61559819525283). Instagram and TikTok remain unlinked until the business provides verified URLs.
- Approve the concept photography or replace it with actual products and premises. If the hero changes, update the social preview, the WebP source and all three AVIF sizes together. The page makes no claims about hours, prices or ratings.

## Visual assets

[Design tokens and responsive rules](src/app/globals.css) scale with a 1440px maximum canvas. At 700px and below, the layout stacks, with two-column benefits and product lists. DM Sans is loaded through `next/font/local` with its [OFL license](src/app/fonts/OFL.txt).

| Directory                            | Contents                                                                                                                   |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| [Brand](public/images/brand)         | Black and white transparent PNGs from the original raster mark. The app icon uses the supplied monogram.                   |
| [Hero](public/images/hero)           | One WebP composition and three AVIF exports at 448, 750 and 1122px wide. Each keeps the cups and natural shadows together. |
| [Menu](public/images/menu)           | Eight separate WebPs. White backgrounds blend with the cream surface to preserve contact shadows.                          |
| [Lifestyle](public/images/lifestyle) | Café interior and food combination in WebP. Keep the text area and logo in view when changing crops.                       |

The supplied design was a flattened reference. The built-in image generation tool recreated the unbranded photographs using the [photography prompts](docs/photography-prompts.txt). The original logo was applied at its native aspect ratio to the cups and café wall. All interface text and controls are HTML. The original website screenshot is never served as a page element.

## Visual verification

See the [desktop](docs/screenshots/desktop.png), [tablet](docs/screenshots/tablet.png), [mobile](docs/screenshots/mobile.png) and [side-by-side comparison](docs/screenshots/comparison.jpg). The left side of the comparison is the supplied reference. The right side is a Chrome full-page capture resized from 1440px to 724px wide.

At that width both pages are 2172px tall. The benefits strip starts around y=548, the food cards at y=1145, the café banner at y=1356 and the location panel at y=1962. Remaining differences include drink and garnish details, shadows, furniture, the font and the width of the official logo relative to the mockup. The feature strip has no separator lines, as specified.

## Local QA results

Chrome checks covered widths of 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px. Navigation and filter smoke tests also ran in WebKit and Firefox. The external link checks compared the URLs with the supplied Facebook profile and address. They did not verify the map pin in person or send any messages.

The hero uses pre-encoded AVIF files so the first visitor can download it immediately. The browser selects one size. Next.js optimizes the WebP fallback and the other photos. The Lighthouse runs below used a local production build.

| Run                                     | Performance | Accessibility | Best practices | SEO |   LCP | CLS |
| --------------------------------------- | ----------: | ------------: | -------------: | --: | ----: | --: |
| Desktop                                 |         100 |           100 |            100 | 100 | 0.6 s |   0 |
| Mobile, empty image cache (median of 3) |          97 |           100 |            100 | 100 | 2.6 s |   0 |
| Mobile, optimized images cached         |          96 |           100 |            100 | 100 | 2.8 s |   0 |

The three cold mobile runs scored 70, 97 and 97. Lighthouse recorded a 1.48 s task on the first run that it could not attribute to a script. The hero resource loaded in 7–26 ms in those runs, compared with 412 ms when the server encoded it on demand. The score varies with test conditions. Recheck the public deployment on a real mobile connection.

# blcksugar-v2
