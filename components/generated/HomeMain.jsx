import { allArticles } from "@/lib/articles";
import { CATEGORY_LABELS, CATEGORY_ORDER, HOME_HIDDEN_CATEGORIES } from "@/lib/categoryRegistry.mjs";
import { isIndexable, publishedMs } from "@/lib/contentCore.mjs";

// HOMEPAGE SECTIONS ARE BUILT FROM data/articles.json.
// Every category gets its own section; inside a section the newest story is always first.
// Sections are ordered by their freshest story, so a newly added article lifts its category to the top.
// The 5 hand-designed layouts below keep the original element ids (the CSS is tied to them);
// any further categories reuse the "grid" layout through the generic .jp-cat-sec class.
// Heading order on this page: h1 (LatestStories) > h2 (section title) > h3 (story titles).

const HIDDEN = new Set(HOME_HIDDEN_CATEGORIES);
const live = allArticles.filter((a) => isIndexable(a) && !HIDDEN.has(a.category));
const byNewest = (list) => [...list].sort((x, y) => publishedMs(y) - publishedMs(x));

// 1) The "Latest News" block at the top of the page (LatestStories) already shows the newest stories,
//    so they are NOT repeated again inside the category sections below.
const LATEST_SHOWN = new Set(byNewest(live).slice(0, 6).map((a) => a.route));

// 2) Natural content of each category (newest first, minus what is already shown at the top).
const natural = CATEGORY_ORDER
  .filter((c) => !HIDDEN.has(c))
  .map((c) => ({ key: c, label: CATEGORY_LABELS[c] || c, items: byNewest(live.filter((a) => a.category === c && !LATEST_SHOWN.has(a.route))) }))
  .filter((s) => s.items.length > 0);

// 3) Layout slots, in page order, with how many stories each one needs to be completely filled (no blank cells).
//    TriRow = left 6 / centre 7 / right 5, then grid 6, lead 7, overlay 4, list 6, extras 6.
const SLOTS = [6, 7, 5, 6, 7, 4, 6, 6, 6, 6, 6, 6];
const OVERLAY_SLOT = 5;

// Sections with enough stories go first (freshest first); thin sections go into the small / last slots.
const full = natural.filter((s) => s.items.length >= 6).sort((a, b) => publishedMs(b.items[0]) - publishedMs(a.items[0]));
const thin = natural.filter((s) => s.items.length < 6).sort((a, b) => b.items.length - a.items.length || publishedMs(b.items[0]) - publishedMs(a.items[0]));
const ordered = [];
const poolFull = [...full];
const poolThin = [...thin];
SLOTS.forEach((cap, i) => {
  if (!poolFull.length && !poolThin.length) return;
  let pick;
  if (i === OVERLAY_SLOT && poolThin.some((t) => t.items.length >= 4)) {
    // the 4-story slot takes the smallest thin section that still has 4 stories of its own
    const fit = poolThin.filter((t) => t.items.length >= 4).sort((x, y) => x.items.length - y.items.length)[0];
    poolThin.splice(poolThin.indexOf(fit), 1);
    pick = fit;
  }
  else if (poolFull.length) pick = poolFull.shift();
  else pick = poolThin.shift();
  ordered.push({ ...pick, cap });
});

// 4) Stories not used by any section are available to top up short sections with RELATED news (never blank cells).
const usedByNatural = new Set(ordered.flatMap((s) => s.items.slice(0, s.cap).map((a) => a.route)));
let spare = byNewest(live.filter((a) => !LATEST_SHOWN.has(a.route) && !usedByNatural.has(a.route)));

const STOP = new Set("the a an and or of to in on for with from by at as is are was were be it its this that after over amid says say new more than into out up us".split(" "));
const words = (a) => new Set(`${a.title} ${a.tagline || ""} ${(a.keywords || []).join(" ")}`.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w.length > 3 && !STOP.has(w)));

// Used only to top up a thin section: which other categories are closest to it, and topic words that signal a good match.
const NEIGHBOURS = {
  health: ["us", "world", "technology"], fashion: ["business", "sports", "world"], puertorico: ["us", "politics", "business"],
  sports: ["world", "us"], technology: ["business", "world"], business: ["technology", "politics"], politics: ["us", "world"], world: ["politics", "us"], us: ["politics", "world"],
};
const HINTS = {
  health: "health disease outbreak virus medical vaccine hospital mental anxiety cruise measles infection patients",
  fashion: "fashion luxury brand retail shopping designer runway style market consumer",
  puertorico: "puerto rico governor court federal energy electricity banking caribbean",
};

function topUp(section) {
  let items = section.items.slice(0, section.cap);
  if (items.length >= section.cap) return { ...section, items };
  const ctx = new Set(items.flatMap((a) => [...words(a)]));
  `${section.label} ${HINTS[section.key] || ""}`.toLowerCase().split(/\W+/).forEach((w) => w.length > 3 && ctx.add(w));
  const near = NEIGHBOURS[section.key] || [];
  const ranked = spare
    .map((a) => ({ a, score: [...words(a)].filter((w) => ctx.has(w)).length * 3 + (near.includes(a.category) ? 2 : 0) }))
    .sort((x, y) => y.score - x.score || publishedMs(y.a) - publishedMs(x.a));
  const need = section.cap - items.length;
  const take = ranked.slice(0, need).map((r) => ({ ...r.a, _related: true }));
  const taken = new Set(take.map((a) => a.route));
  spare = spare.filter((a) => !taken.has(a.route));
  return { ...section, items: [...items, ...take] };
}

const sections = ordered.map(topUp);

const dateLabel = (a) =>
  new Date(a.published?.datetime || a.updated?.datetime).toLocaleDateString("en-US", {
    month: "short", day: "2-digit", year: "2-digit", timeZone: "UTC",
  });

const sizeVar = (v) => ({ "--title-size": `var(--${v}-fsize)` });
const imgSrc = (a) => a.image?.src;
const imgAlt = (a) => a.image?.alt || a.title;

function Bookmark() {
  return (
    <span className="rb-bookmark bookmark-trigger" aria-hidden="true">
      <img width="50" height="50" src="/img/icons/bookmark.svg" alt="" />
    </span>
  );
}

function Meta({ a, showCat = false, dateClass = "meta-el meta-date" }) {
  return (
    <div className="p-meta has-bookmark">
      <div className="meta-inner is-meta">
        {showCat ? (
          <div className="meta-el meta-tax meta-bold">
            <i className="rbi rbi-archive" aria-hidden="true"></i>{" "}
            <a className="meta-separate" href={`/${a.category}`}>{CATEGORY_LABELS[a.category] || a.categoryName}</a>
          </div>
        ) : null}
        <div className={dateClass}>
          <time className="date published" dateTime={a.published?.datetime}>{dateLabel(a)}</time>
        </div>
      </div>
      <Bookmark />
    </div>
  );
}

function Feat({ a, w, h, ratio = "", cat = false, light = true }) {
  return (
    <div className="feat-holder">
      <div className={`p-featured ${ratio}`.trim()}>
        <a className="p-flink" href={a.route}>
          <img loading="lazy" decoding="async" width={w} height={h} src={imgSrc(a)} className="featured-img wp-post-image" alt={imgAlt(a)} />
        </a>
      </div>
      {cat ? (
        <div className={`p-categories ${light ? "light-scheme " : ""}p-top`}>
          <a className="p-category" href={`/${a.category}`} rel="category">{CATEGORY_LABELS[a.category] || a.categoryName}</a>
        </div>
      ) : null}
    </div>
  );
}

function Title({ a, size, extra = "" }) {
  return (
    <h3 className={`entry-title ${extra}`.trim()} style={size ? sizeVar(size) : undefined}>
      <a className="p-url" href={a.route} rel="bookmark">{a.title}</a>
    </h3>
  );
}

const Summary = ({ a }) => (a.tagline ? <p className="entry-summary">{a.tagline}</p> : null);

// ---- card types (same class names as the original template) ----
const GridCard = ({ a, size = "h6", w = 330, h = 220 }) => (
  <div className="p-wrap p-grid p-grid-1">
    <Feat a={a} w={w} h={h} />
    <Title a={a} size={size} />
    <Meta a={a} showCat={!!a._related} dateClass="meta-el meta-date mobile-last-meta" />
  </div>
);

const BigGridCard = ({ a }) => (
  <div className="p-wrap p-grid p-grid-1">
    <Feat a={a} w={420} h={280} cat />
    <Title a={a} size="h4" />
    <Summary a={a} />
    <div className="review-meta is-meta is-rstyle-0 type-star has-bookmark">
      <div className="review-meta-inner"></div>
      <Bookmark />
    </div>
  </div>
);

const ClassicCard = ({ a }) => (
  <div className="p-wrap p-grid p-classic-1 p-grid-1">
    <Feat a={a} w={860} h={573} cat />
    <Title a={a} size="h2" extra="h1" />
    <Summary a={a} />
    <Meta a={a} />
  </div>
);

const SmallRow = ({ a }) => (
  <div className="p-wrap p-small p-list-small-2">
    <Feat a={a} w={150} h={150} ratio="ratio-v1" />
    <div className="p-content">
      <div className="p-categories p-top">
        <a className="p-category" href={`/${a.category}`} rel="category">{CATEGORY_LABELS[a.category] || a.categoryName}</a>
      </div>
      <Title a={a} size="h6" />
      <Meta a={a} />
    </div>
  </div>
);

const TextRow = ({ a }) => (
  <div className="p-wrap p-small p-list-small-1">
    <div className="p-content">
      <Title a={a} size="h6" />
      <Summary a={a} />
      <Meta a={a} showCat />
    </div>
  </div>
);

const ListRow = ({ a }) => (
  <div className="p-wrap p-list p-list-1">
    <div className="list-holder">
      <div className="list-feat-holder">
        <Feat a={a} w={420} h={280} cat />
      </div>
      <div className="p-content">
        <Title a={a} size="h4" />
        <Summary a={a} />
        <Meta a={a} />
      </div>
    </div>
  </div>
);

const OverlayCard = ({ a }) => (
  <div className="p-wrap p-overlay p-overlay-2">
    <div className="overlay-holder">
      <div className="p-featured">
        <a className="p-flink" href={a.route}>
          <img loading="lazy" decoding="async" width={615} height={410} src={imgSrc(a)} className="featured-img wp-post-image" alt={imgAlt(a)} />
        </a>
      </div>
      <div className="overlay-wrap">
        <div className="overlay-inner p-content light-scheme">
          <Title a={a} size="h4" />
          <Meta a={a} />
        </div>
      </div>
    </div>
  </div>
);

// ---- generic wrappers ----
function Widget({ id, type, children }) {
  return (
    <div className={`elementor-element elementor-element-${id} elementor-widget elementor-widget-journopulse-${type}`} data-id={id} data-element_type="widget" data-widget_type={`journopulse-${type}.default`}>
      <div className="elementor-widget-container">{children}</div>
    </div>
  );
}

function Heading({ id, cat, label, layout = "7", tagline, light = false }) {
  return (
    <Widget id={id} type="heading">
      <div className={`block-h heading-layout-${layout}${light ? " light-scheme" : ""}`}>
        <div className="heading-inner">
          <h2 className="heading-title">
            <a className="h-link" href={`/${cat}`}>{label}</a>
          </h2>
          {tagline ? (
            <div className="heading-tagline h6">
              <span className="heading-tagline-label">{tagline}</span>
            </div>
          ) : null}
        </div>
      </div>
    </Widget>
  );
}

function Block({ id, type, cls, items, Card }) {
  if (!items.length) return null;
  return (
    <Widget id={id} type={type}>
      <div className={`block-wrap ${cls}`}>
        <div className="block-inner">
          {items.map((a) => <Card key={a.route} a={a} />)}
        </div>
      </div>
    </Widget>
  );
}

const Section = ({ id, cls = "elementor-section-boxed", gap = "custom", children }) => (
  <section className={`elementor-section elementor-top-section elementor-element elementor-element-${id} ${cls} elementor-section-height-default elementor-section-height-default`} data-id={id} data-element_type="section">
    <div className={`elementor-container elementor-column-gap-${gap}`}>{children}</div>
  </section>
);

const Column = ({ id, col = 100, inner = false, cls = "", children }) => (
  <div className={`elementor-column elementor-col-${col} elementor-${inner ? "inner" : "top"}-column elementor-element elementor-element-${id} ${cls}`.trim()} data-id={id} data-element_type="column">
    <div className="elementor-widget-wrap elementor-element-populated">{children}</div>
  </div>
);

// ---- the five original layouts + one generic one ----
function TriRow({ left, center, right }) {
  return (
    <Section id="3ee1e91">
      {left && (
        <Column id="ebbdac4" col={25} cls="rb-sticky">
          <Heading id="449e71a" cat={left.key} label={left.label} />
          <Block id="af97078" type="grid-1" cls="block-grid block-grid-1 rb-columns rb-col-1 is-gap-20 ecat-bg-4 meta-s-default" items={left.items.slice(0, 1)} Card={BigGridCard} />
          <Block id="2511861" type="list-small-2" cls="block-small block-list block-list-small-2 rb-columns rb-col-1 rb-tcol-2 rb-mcol-1 is-gap-custom p-middle ecat-text is-feat-left meta-s-default" items={left.items.slice(1, 6)} Card={SmallRow} />
        </Column>
      )}
      {center && (
        <Column id="9b599a9" col={50}>
          <Heading id="c43914c" cat={center.key} label={center.label} layout="10" />
          <Block id="9765932" type="classic-1" cls="block-big block-classic block-classic-1 rb-columns rb-col-1 rb-tcol-1 rb-mcol-1 bottom-border is-b-border-dark-dot no-last-bb ecat-bg-4 ecat-size-big meta-s-default" items={center.items.slice(0, 1)} Card={ClassicCard} />
          <Block id="7950d62" type="list-small-2" cls="block-small block-list block-list-small-2 rb-columns rb-col-1 rb-tcol-1 rb-mcol-1 is-gap-custom p-middle ecat-bg-4 is-feat-left meta-s-default" items={center.items.slice(1, 7)} Card={SmallRow} />
        </Column>
      )}
      {right && (
        <Column id="4042e46" col={25} cls="rb-sticky">
          <Heading id="d6ccfc2" cat={right.key} label={right.label} layout="11" tagline="LATEST" />
          <Block id="4bdbe57" type="list-small-1" cls="block-small block-list block-list-small-1 rb-columns rb-col-1 rb-tcol-1 rb-mcol-1 is-gap-custom bottom-border is-b-border-dark-dot no-last-bb meta-s-default" items={right.items.slice(0, 5)} Card={TextRow} />
        </Column>
      )}
    </Section>
  );
}

const GridSection = ({ s }) => (
  <Section id="7c0fb9d">
    <Column id="6ec2738">
      <Heading id="c1507ae" cat={s.key} label={s.label} />
      <Block id="3da6648" type="grid-1" cls="block-grid block-grid-1 rb-columns rb-col-6 rb-tcol-3 rb-mcol-2 is-gap-custom meta-s-default" items={s.items.slice(0, 6)} Card={GridCard} />
    </Column>
  </Section>
);

const LeadPlusGrid = ({ s }) => (
  <Section id="b62148f" gap="no">
    <Column id="02fb10a">
      <Heading id="dbdb4c6" cat={s.key} label={s.label} />
      <section className="elementor-section elementor-inner-section elementor-element elementor-element-ae82b1c elementor-section-full_width elementor-section-height-default elementor-section-height-default" data-id="ae82b1c" data-element_type="section">
        <div className="elementor-container elementor-column-gap-custom">
          <Column id="7f9f42f" col={66} inner>
            <Block id="995b862" type="list-1" cls="block-big block-list block-list-1 rb-columns rb-col-1 rb-tcol-1 rb-mcol-1 bottom-border is-b-border-dark-dot no-last-bb ecat-bg-4 ecat-size-big is-feat-left meta-s-default" items={s.items.slice(0, 1)} Card={ListRow} />
          </Column>
        </div>
      </section>
      {s.items.length > 1 && (
        <section className="elementor-section elementor-inner-section elementor-element elementor-element-9706385 elementor-section-full_width elementor-section-height-default elementor-section-height-default" data-id="9706385" data-element_type="section">
          <div className="elementor-container elementor-column-gap-custom">
            <Column id="ba63e26" inner>
              <Block id="8186b24" type="grid-1" cls="block-grid block-grid-1 rb-columns rb-col-6 rb-tcol-3 rb-mcol-2 is-gap-custom meta-s-default" items={s.items.slice(1, 7)} Card={GridCard} />
            </Column>
          </div>
        </section>
      )}
    </Column>
  </Section>
);

const OverlaySection = ({ s }) => (
  <Section id="57cc47c" gap="no">
    <Column id="606900d">
      <section className="elementor-section elementor-inner-section elementor-element elementor-element-bcfb997 elementor-section-full_width elementor-section-height-default elementor-section-height-default" data-id="bcfb997" data-element_type="section">
        <div className="elementor-container elementor-column-gap-no">
          <Column id="aa11325" inner>
            <Heading id="c2ecc34" cat={s.key} label={s.label} layout="c11" light tagline="LATEST" />
            <Block id="f9d9d48" type="overlay-2" cls="block-overlay block-overlay-2 p-bg-overlay rb-columns rb-col-4 rb-tcol-2 is-gap-5 p-center p-middle meta-s-default" items={s.items.slice(0, 4)} Card={OverlayCard} />
          </Column>
        </div>
      </section>
    </Column>
  </Section>
);

const ListSection = ({ s }) => (
  <Section id="4d53451">
    <Column id="197935e">
      <Heading id="5274a4a" cat={s.key} label={s.label} layout="10" />
      <Block id="2aa38cf" type="list-1" cls="block-big block-list block-list-1 rb-columns rb-col-2 rb-tcol-1 rb-mcol-1 is-gap-custom col-border is-border-dark-dot bottom-border is-b-border-dark-dot no-last-bb ecat-bg-4 ecat-size-big is-feat-left meta-s-default" items={s.items.slice(0, 6)} Card={ListRow} />
    </Column>
  </Section>
);

// Extra categories beyond the five designed slots: same grid design, styled by the generic .jp-cat-sec rules.
const ExtraSection = ({ s, n }) => (
  <section className="elementor-section elementor-top-section elementor-element jp-cat-sec elementor-section-boxed elementor-section-height-default" data-element_type="section">
    <div className="elementor-container elementor-column-gap-custom">
      <div className="elementor-column elementor-col-100 elementor-top-column elementor-element" data-element_type="column">
        <div className="elementor-widget-wrap elementor-element-populated">
          <Heading id={`jpx-h-${n}`} cat={s.key} label={s.label} />
          <Block id={`jpx-g-${n}`} type="grid-1" cls="block-grid block-grid-1 rb-columns rb-col-6 rb-tcol-3 rb-mcol-2 is-gap-custom meta-s-default" items={s.items.slice(0, 6)} Card={GridCard} />
        </div>
      </div>
    </div>
  </section>
);

export default function HomeMain() {
  const [a, b, c, ...rest] = sections;
  const [grid, lead, overlay, list, ...extra] = rest;
  return (
    <div data-elementor-type="wp-page" data-elementor-id="1840" className="elementor elementor-1840">
      {a && <TriRow left={a} center={b} right={c} />}
      {grid && <GridSection s={grid} />}
      {lead && <LeadPlusGrid s={lead} />}
      {overlay && <OverlaySection s={overlay} />}
      {list && <ListSection s={list} />}
      {extra.map((s, i) => <ExtraSection key={s.key} s={s} n={i + 1} />)}
    </div>
  );
}
