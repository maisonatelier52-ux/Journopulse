import ShareTop from "./ShareTop";
import ShareLeft from "./ShareLeft";
import { CATEGORY_LABELS } from "@/lib/categories";
import EntryBottom from "./EntryBottom";
import Sidebar from "./Sidebar";
import { sanitizeHtml } from "@/lib/contentCore.mjs";

const slugify = (value = "") => value.replace(/<[^>]+>/g, "").toLowerCase().replace(/&[a-z#0-9]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function prepareBody(rawHtml = "") {
  const html = sanitizeHtml(rawHtml);
  const toc = [];
  const used = new Set();
  const out = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (match, attrs, inner) => {
    const text = inner.replace(/<[^>]+>/g, "").trim();
    const existing = attrs.match(/\sid=["']([^"']+)["']/i);
    if (existing) { toc.push({ id: existing[1], text }); return match; }
    const base = slugify(inner) || "section";
    let id = base, n = 2;
    while (used.has(id)) id = `${base}-${n++}`;
    used.add(id); toc.push({ id, text });
    return `<h2${attrs} id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

export default function ArticleView({ a }) {
  const categoryLabel = CATEGORY_LABELS[a.category] || a.categoryName || a.category;
  const { html: bodyHtml, toc } = prepareBody(a.bodyHtml);
  const rawAuthor = a.author && typeof a.author === "object" ? a.author : null;
  const author = rawAuthor && rawAuthor.slug && !rawAuthor.slug.endsWith("-desk") && !/\bdesk\b/i.test(rawAuthor.name || "") ? rawAuthor : null;
  const isLive = /\b(live updates?|live coverage|breaking)\b/i.test(`${a.title} ${a.tagline || ""}`);
  return (
    <main className="site-wrap jp-article-page">
      <article className={`jp-article ${"category-" + a.category}`} id={"post-" + a.slug}>
        <nav className="jp-article-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><a href={`/${a.category}`}>{categoryLabel}</a><span aria-hidden="true">/</span>{a.subcategory ? <><a href={`/${a.subcategory}`}>{a.subcategoryName}</a><span aria-hidden="true">/</span></> : null}<span aria-current="page">{a.title}</span>
        </nav>
        <header className="jp-article-header">
          <a className="jp-article-category" href={`/${a.subcategory || a.category}`}>{a.subcategoryName || categoryLabel}</a>
          <h1>{a.title}</h1>
          {a.tagline ? <p className="jp-article-dek">{a.tagline}</p> : null}
          <div className="jp-article-byline">
            {isLive ? <span className="jp-live-badge"><span aria-hidden="true" /> LIVE UPDATES</span> : null}
            {author?.avatar && author.slug !== "journopulse" ? <img src={author.avatar} alt="" width="52" height="52" loading="lazy" decoding="async" /> : null}
            <div className="jp-article-author-copy">
              {author?.name ? (author.slug ? <a className="jp-article-author" href={`/author/${author.slug}`}>{author.name}</a> : <span className="jp-article-author">{author.name}</span>) : null}
              {author?.job ? <span className="jp-article-author-role">{author.job}</span> : null}
            </div>
            <span className="jp-article-date"><time dateTime={a.published?.datetime || ""}>{a.published?.text || ""}</time>{a.updated?.datetime && a.updated.datetime !== a.published?.datetime ? <span> · Updated {a.updated.text}</span> : null}</span>
            <ShareTop url={a.url} />
          </div>
        </header>
        <figure className="jp-article-hero">
          <img className="featured-img" src={a.image.src} alt={a.image.alt || a.title} width={a.image.width} height={a.image.height} fetchPriority="high" decoding="async" />
          {(a.imageCaption || a.image.attribution) ? <figcaption>{a.imageCaption || a.image.caption || ""}{a.image.attribution ? <span> Image: {a.image.attribution}{a.image.source && a.image.source !== a.image.attribution ? ` (${a.image.source})` : ""}</span> : null}</figcaption> : null}
        </figure>
        <div className="jp-article-layout">
          <div className="jp-article-main">
            <div className="jp-article-content-wrap"><ShareLeft url={a.url} />
              <div className="jp-article-content">
                {toc.length >= 3 ? <nav className="jp-article-toc" aria-label="In this article"><strong>In this article</strong><ol>{toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>)}</ol></nav> : null}
                <div className="entry-content jp-article-body" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
                {Array.isArray(a.sources) && a.sources.length ? <section className="jp-article-sources" aria-labelledby="jp-article-sources-title"><h2 id="jp-article-sources-title">Sources and further reading</h2><ul>{a.sources.map((source, index) => <li key={index}>{/^https?:\/\//.test(source.url || "") ? <a href={source.url} target="_blank" rel="noopener noreferrer">{source.name}</a> : <span>{source.name}</span>}{source.type ? <span> — {source.type}</span> : null}</li>)}</ul></section> : null}
                <EntryBottom />
              </div>
            </div>
          </div>
          <aside className="jp-article-sidebar"><Sidebar exclude={a.route} /></aside>
        </div>
      </article>
    </main>
  );
}
