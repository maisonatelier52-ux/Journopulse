# Growth plan (backlinks, competitors, regional news, ads) – phase 2
These are working notes for the editor/SEO owner. Nothing here guarantees rankings.

## Backlinks (earned only)
- Publish things others cite: document-based explainers (FinCEN/OCIF/court dockets), a Puerto Rico public-records data page, a "court calendar" for PR/federal cases.
- Give local universities, trade bodies and other outlets a reason to link: quotable data, corrections done openly, expert Q&As.
- Use Search Console → Links to see who already links to you; fix broken inbound URLs with 301s.
- Do NOT buy links, join link networks or use exact-match anchor campaigns. The current website build contains no display-ad or sponsored-content placements. Any future commercial links or placements require clear disclosure and a separate editorial review.

## Competitors to benchmark monthly (10–20 target queries, same device/location)
San Juan Daily Star (Puerto Rico), SCOTUSblog (courts), Reuters/AP (standards), PRWeek (PR desk, once accessible). Compare: date freshness, sources linked, original documents, author evidence, internal links. Record impressions/position from Search Console, not from third-party scores.

## Regional news
`/regions` lists Puerto Rico, U.S., UK and World. Add a region by adding its category in `lib/categoryRegistry.mjs` and a row in `REGIONS` in `app/(site)/regions/page.jsx`. Aim for 3+ stories before a region is indexed (automatic).

## Section hubs
Courts & Justice (under Politics), Banking & Regulation and Economy & Markets (under Business). A story joins a hub through `"sections": ["courts-justice"]` in `data/articles.json`; the URL does not change. Hubs with <3 stories are noindex automatically.

## Daily cadence
2–4 verified stories per working day: 1 Puerto Rico/courts/regulation record story, 1 U.S. politics or business brief, 0–2 technology/world/PR. Each needs: primary source linked, date, author, category, hub, image rights, editor sign-off. Do not publish unsourced or rewritten wire copy to hit a number.

## Ads
The current website build intentionally contains no display-ad or sponsored-content placements. Any future commercial placements require a separate product decision and prominent disclosure under the Advertising & Sponsored Policy.

## Author profiles
Fill `data/authors.json` (bio, location, email, social links). Only `https://` links are shown; empty fields are hidden. Social links also feed the Person `sameAs` schema.
