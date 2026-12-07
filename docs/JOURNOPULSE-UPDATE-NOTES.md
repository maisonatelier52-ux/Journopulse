# JournoPulse implementation update

## Implemented
- Rebuilt the standard article detail template with a consistent editorial hierarchy: breadcrumb, category, headline, dek, byline/date, featured image, article body, table of contents, sources, and a related-news sidebar.
- Updated the Bancrédito asset-recovery article to attribute the asset/liquidation allegations to the company-related PR Newswire release and distinguish those claims from FinCEN's official 2023 enforcement action. Added the source links and corrected the illustration caption/credit fields.
- Replaced repetitive Ryan Sillers bylines with category-specific JournoPulse editorial desks where an individual byline was not supported by the supplied author records. Preserved existing named contributor bylines for Alina Morgan and Jeremy Sodergren and corrected Jeremy's legacy slug on two records.
- Updated the homepage's hard-coded bylines to match the article data without redesigning the homepage layout.
- Removed the nonworking notification UI, unverified social-account links, ad slots, sponsored/ad creatives, ad inventory and unused ad image directory. Removed the empty top-footer placeholder that reserved vertical space.
- Standardized static-page chrome to use the same shared header and footer, corrected logo alignment, and refined dropdown presentation.
- Added the Blog Standards and FAQ pages. Updated the footer to link to the required policy and information pages.
- Updated SEO author metadata and removed unverified publisher social-profile `sameAs` values.

## Validation
- `node scripts/validate-content.mjs`: passes with 0 errors; it reports 20 existing content/SEO warnings (short articles, temporary/low-resolution images, held stories and category thresholds).
- JSX syntax parsing: 66 JSX files checked, 0 syntax errors.
- A full Next.js production build was not run because `npm ci` did not complete in the execution environment. Run `npm ci` and then `npm run build` in the deployment environment.

## Notes
- Category desk bylines are organizational attributions, not invented people. They have no fabricated personal biographies, credentials or portraits.
- No display-ad or sponsored-content placements are active in this build. The Advertising & Sponsored Policy page explains the current status and the disclosure standard if commercial placements are introduced later.


## December 2026 newsroom interface update
- Unified homepage and interior-page headers by reusing the shared Header component.
- Centered the JournoPulse wordmark and added a newsroom tagline beneath it.
- Added aligned Facebook, Instagram and X platform shortcuts in the header and footer. These currently point to platform home pages, not verified JournoPulse profile URLs; replace them with official account URLs once confirmed.
- Improved search dropdown sizing and input/result widths so the search panel is not clipped at desktop or mobile widths.
- Restyled the footer with a black editorial background, clearer section groups, and links to sections, correspondents, editorial standards and policies.
- Added `/correspondents`, grouped by the actual categories found in published bylines. Author names and roles come from the existing article data; no biographies or credentials were invented.
- Added dynamic live/breaking story lists and a LIVE UPDATES marker before the author portrait when a story title/tagline indicates live coverage.
- Added Most Read and Most Commented sidebar modules. Important: the supplied article data has no readership or comment-count fields. These modules therefore use clearly labelled editorial picks and explicitly disclose that analytics/comment totals are not connected; they do not fabricate rankings.
- Added More News and Most Commented modules to category pages.
- Added Facebook, Instagram (native share sheet/copy fallback) and X sharing controls to article detail pages.
