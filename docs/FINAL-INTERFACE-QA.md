# JournoPulse final interface update — QA notes

## Implemented
- One shared header component is now used on the homepage, article/category pages, and static pages.
- Centered JournoPulse logo with a newsroom subtitle.
- Added aligned Facebook, Instagram and X platform shortcuts in header/footer.
- Search dropdown/input/result panel sizing overrides for desktop and mobile.
- New black editorial footer with section, JournoPulse, editorial and policy link groups.
- Added `/correspondents`, grouped by categories actually present in published article bylines.
- Added live/breaking indicator before the byline portrait where an article title/tagline indicates live coverage.
- Replaced the hard-coded stale live ticker with a dynamic live/breaking stories component.
- Added Most Read and Most Commented sidebar sections and More News / Most Commented category sections.
- Added Facebook, Instagram share-sheet/copy fallback, and X sharing controls on article pages.
- Added responsive styling for the new editorial sections and correspondents page.

## Data limitations kept explicit
- The supplied content has no aggregate article view counts or comment totals. Most Read and Most Commented modules therefore show clearly labelled editorial selections and disclose that readership/comment analytics are not connected. They do not claim to be measured rankings.
- Social links currently point to the general Facebook, Instagram and X platform destinations, not verified JournoPulse account profiles. Replace these with the newsroom's confirmed official profile URLs when available.
- Correspondent names and roles are drawn from existing article bylines. No new journalist identities, biographies, credentials or photos were invented.

## Validation
- `node scripts/validate-content.mjs`: 0 errors, 20 existing content warnings.
- TypeScript parser syntax check: 85 JavaScript/JSX files parsed, 0 parse errors.
- A Next.js production build could not be run because dependency installation did not finish in this environment. Run `npm ci` followed by `npm run build` in a Node 18.18+ environment before deployment.
