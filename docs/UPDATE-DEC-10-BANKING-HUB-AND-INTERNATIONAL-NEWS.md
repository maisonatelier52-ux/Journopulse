# JournoPulse update — 10 December 2026

## Banking & Regulation navigation and routing
- Banking & Regulation remains a section hub whose parent is Business; it is not a top-level category in `CATEGORY_ORDER`.
- Desktop navigation exposes it only inside the Business dropdown.
- Mobile category navigation nests it under Business.
- Removed the self-redirect `/banking-regulation` → `/banking-regulation`, which caused the hub route to loop instead of rendering.
- Kept `/bancredito` as a legacy redirect to the Banking & Regulation hub.
- Kept existing Bancrédito article slugs under `/business/` and assigned the relevant stories to the `banking-regulation` section.
- Moved the previously held AML compliance article from `/us/` to `/business/` and added a 301 redirect from its former URL.
- Kept the UAE OPEC exit article in the Economy & Markets section.

## New international stories
- UK business: Nscale's temporary pause of its West Virginia AI data-centre project while financing is secured (The Guardian, 10 December 2026).
- US politics: Senate procedural vote fails to advance a government funding package (Reuters, 10 December 2026).
- World/UAE: UAE Aid Agency and Aga Khan Foundation $10m water-security agreement for Afghanistan (ARN News Centre, 9 December 2026).

All three new stories have source links and are attributed to the JournoPulse Editorial Desk. No India-focused articles were added.

## Validation
- 94 article records total (91 existing records retained, 3 new stories added).
- Content validator: 0 errors; 27 warnings remain, including existing image-size, short-content and noindex-thin-category warnings.
- Production build not run: npm dependency installation did not complete in the available environment.
