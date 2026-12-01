import PopularNews from "@/components/PopularNews";
import AdSlot from "@/components/AdSlot";
import { sanitizeHtml } from "@/lib/contentCore.mjs";
import { AVATAR_FALLBACK } from "@/lib/authors";

const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&amp;/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Adds ids to <h2> headings and builds a table of contents.
function prepare(html) {
  const toc = [];
  const out = sanitizeHtml(html).replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (m, attrs, inner) => {
    const id = slug(inner);
    toc.push({ id, label: inner.replace(/<[^>]+>/g, "") });
    return `<h2${attrs} id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

const fmt = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

// Magazine-style layout for profile/feature articles (set "layout": "profile" in the article record).
export default function ProfileArticle({ a }) {
  const { html, toc } = prepare(a.bodyHtml);
  const facts = a.keyFacts || [];
  return (
    <main className="site-wrap jp-profile">
      <nav className="jp-crumbs" aria-label="Breadcrumb"><a href="/">JournoPulse</a> › <a href={a.categoryHref}>{a.categoryName}</a> › <span>{a.title}</span></nav>
      <header className="jp-profile-head">
        <a className="jp-kicker" href={a.categoryHref}>{a.categoryName}</a>
        <h1 className="jp-profile-title">{a.title}</h1>
        <p className="jp-profile-dek">{a.tagline}</p>
        <div className="jp-byline">
          <img src={a.author.avatar || AVATAR_FALLBACK} alt="" width="44" height="44" />
          <div>
            <a href={`/author/${a.author.slug}`} rel="author">{a.author.name}</a>
            <span><time dateTime={a.published.datetime}>{fmt(a.published.datetime)}</time>{a.updated.datetime !== a.published.datetime && <> · Updated <time dateTime={a.updated.datetime}>{fmt(a.updated.datetime)}</time></>}</span>
          </div>
        </div>
      </header>

      <div className="jp-profile-grid">
        <article className="jp-profile-main">
          <figure className="jp-profile-hero">
            <img src={a.image.src} alt={a.image.alt} width={a.image.width} height={a.image.height} fetchPriority="high" decoding="async" />
            <figcaption>{a.imageCaption}{a.image.attribution ? <span className="caption-credit"> Image: {a.image.attribution}</span> : null}</figcaption>
          </figure>

          {facts.length > 0 && (
            <section className="jp-facts" aria-label="At a glance">
              <h2>At a glance</h2>
              <dl>
                {facts.map((f, i) => (
                  <div key={i} className={f.featured ? "jp-fact jp-fact-featured" : "jp-fact"}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}{f.note ? <small>{f.note}</small> : null}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {toc.length > 2 && (
            <nav className="jp-toc" aria-label="In this article">
              <strong>In this article</strong>
              <ul>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>)}</ul>
            </nav>
          )}

          <AdSlot slot="leaderboard" index={0} />
          <div className="jp-prose" dangerouslySetInnerHTML={{ __html: html }} />

          {a.timeline?.length > 0 && (
            <section className="jp-timeline" aria-labelledby="jp-timeline-title">
              <h2 id="jp-timeline-title">Timeline</h2>
              <ol>{a.timeline.map((t, i) => <li key={i}><strong>{t.when}</strong><span>{t.what}</span></li>)}</ol>
            </section>
          )}

          {a.sources?.length > 0 && (
            <section className="article-sources" aria-labelledby="jp-sources-title">
              <h2 id="jp-sources-title" className="article-sources-title">Sources</h2>
              <ul>{a.sources.map((s, i) => (
                <li key={i}>{/^https?:\/\//.test(s.url || "") ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a> : <span>{s.name}</span>}{s.type ? <span className="article-source-type"> — {s.type}</span> : null}</li>
              ))}</ul>
            </section>
          )}
          {a.disclosure && <p className="jp-disclosure"><strong>Editor’s note:</strong> {a.disclosure}</p>}
        </article>

        <aside className="jp-profile-side">
          <PopularNews exclude={a.route} />
          <AdSlot slot="sidebar" />
          {a.relatedLinks?.length > 0 && (
            <nav className="jp-related-box" aria-label="Related guides">
              <h2>Related guides</h2>
              <ul>{a.relatedLinks.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
            </nav>
          )}
        </aside>
      </div>
    </main>
  );
}
