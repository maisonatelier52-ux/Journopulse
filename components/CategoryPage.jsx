
import ArticleCard from "@/components/ArticleCard";
import { allArticles, articlesByCategory } from "@/lib/articles";
import { CATEGORY_LABELS, CATEGORY_META } from "@/lib/categories";
import { formatDate } from "@/lib/authors";
import { MostCommented } from "@/components/EditorialSections";
import { isIndexable } from "@/lib/contentCore.mjs";

const bg = (src, shade) => ({
  backgroundImage: `${shade ? "linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)), " : ""}url('${src}')`,
});

// Safely display author and publication date.
const articleMeta = (article) => {
  const candidate = article.author;
  const authorName = candidate?.slug && !candidate.slug.endsWith("-desk") && !/\bdesk\b/i.test(candidate.name || "") ? candidate.name : "";
  const date = formatDate(article);
  return [authorName, date].filter(Boolean).join(" | ");
};

// Data-driven category page.
export default function CategoryPage({ category }) {
  const meta = CATEGORY_META[category];
  const label = CATEGORY_LABELS[category];
  const list = articlesByCategory(category);

  const [main, ...rest] = list;
  const sides = rest.slice(0, 2);
  const grid = rest.slice(2);

  const more = grid.length
    ? []
    : allArticles.filter((a) => a.category !== category).slice(0, 3);

  return (
    <div className="jp-category-layout">
      <div className="jp-category-main">
     <div className={`cate-sec-long-time-container ${category === "pr" ? "pr-category-page" : ""}`}>
        <header className="cate-sec-long-time-header">
          <div className="cate-sec-long-time-header-content">
            <div className="cate-sec-long-time-breadcrumb">
              <a href="/">JournoPulse</a> &gt; {label}
            </div>

            {category === "pr" && (
              <div className="pr-category-kicker">
                THE COMMUNICATIONS DESK <span>•</span> REPUTATION / MEDIA / STRATEGY
              </div>
            )}

            <h1 className="cate-sec-long-time-title">{meta.h1}</h1>
            <p className="cate-sec-long-time-intro">{meta.intro}</p>

            {category === "bancredito" && (
              <p className="cate-sec-long-time-intro">
                <a href="/bancredito/latest">
                  <strong>Read the Bancrédito latest news and timeline →</strong>
                </a>
              </p>
            )}

            {category === "pr" && (
              <div className="pr-category-topics">
                <span>Corporate PR</span>
                <span>Brand Reputation</span>
                <span>Media Relations</span>
                <span>Crisis Communications</span>
              </div>
            )}
          </div>

          <div className="cate-sec-long-time-header-img"></div>
        </header>

        {main && (
          <div className="cate-sec-long-time-grid">
            <div
              className="cate-sec-long-time-card cate-sec-long-time-main-card"
              style={bg(main.image.src)}
            >
              <a
                href={main.route}
                aria-label={main.title}
                style={{ position: "absolute", inset: 0, zIndex: 1 }}
              ></a>

              <div className="cate-sec-long-time-card-content">
                <span className="cate-sec-long-time-badge">{label}</span>{" "}

                <a href={main.route}>
                  <h2 className="cate-sec-long-time-main-title">
                    {main.title}
                  </h2>
                </a>

                <p style={{ fontSize: "14px", opacity: 0.9 }}>
                  {main.tagline}
                </p>

                <div className="cate-sec-long-time-meta">
                  {articleMeta(main)}
                </div>
              </div>
            </div>

            {sides.map((a, i) => (
              <div
                key={a.route}
                className={`cate-sec-long-time-card cate-sec-long-time-side-card-${i + 1}`}
                style={bg(a.image.src, true)}
              >
                <a
                  href={a.route}
                  aria-label={a.title}
                  style={{ position: "absolute", inset: 0, zIndex: 1 }}
                ></a>

                <div className="cate-sec-long-time-card-content">
                  <a href={a.route}>
                    <h3 className="cate-sec-long-time-side-title">
                      {a.title}
                    </h3>
                  </a>

                  <div className="cate-sec-long-time-meta">
                    {articleMeta(a)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        

        
      </div>

      <section className="cat-sec-grid-layout-section">
        <div className="cat-sec-grid-layout-header">
          <span className="cat-sec-grid-layout-header-bar"></span>

          <h2 className="cat-sec-grid-layout-header-title">
            {grid.length ? meta.grid : "More from JournoPulse"}
          </h2>
        </div>

        <div className="cat-sec-grid-layout-grid">
          {(grid.length ? grid : more).map((a) => (
            <ArticleCard key={a.route} a={a} />
          ))}
        </div>
      </section>

      <section className="jp-category-more-news">
        <div className="jp-category-section-heading"><span>MORE FROM THE NEWSROOM</span><h2>More News</h2></div>
        <div className="jp-category-more-grid">
          {allArticles.filter((a) => isIndexable(a) && a.category !== category).slice(0, 4).map((a) => <ArticleCard key={a.route} a={a} />)}
        </div>
      </section>
      </div>
      <aside className="jp-category-discussion" aria-label="Most commented stories"><MostCommented /></aside>
    </div>
  );
}
