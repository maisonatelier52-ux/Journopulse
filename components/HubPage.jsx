import ArticleCard from "@/components/ArticleCard";
import AdSlot from "@/components/AdSlot";
import PopularNews from "@/components/PopularNews";
import { allArticles } from "@/lib/articles";
import { HUBS, CATEGORY_LABELS } from "@/lib/categoryRegistry.mjs";
import { hubArticles } from "@/lib/contentCore.mjs";

// Section hub (Courts & Justice, Banking & Regulation, Economy & Markets): its own stories first,
// then "Related latest news" from the parent category and the other hubs.
export default function HubPage({ hub }) {
  const h = HUBS[hub];
  const list = hubArticles(hub, allArticles);
  const ids = new Set(list.map((a) => a.route));
  const related = allArticles.filter((a) => !a.hold && a.category === h.parent && !ids.has(a.route)).slice(0, 6);
  const parentLabel = CATEGORY_LABELS[h.parent];
  const siblings = Object.entries(HUBS).filter(([k, v]) => k !== hub && v.parent === h.parent);
  return (
    <main className="site-wrap jp-hub">
      <nav className="jp-crumbs" aria-label="Breadcrumb"><a href="/">JournoPulse</a> › <a href={"/" + h.parent}>{parentLabel}</a> › <span>{h.label}</span></nav>
      <header className="jp-hub-head">
        <span className="jp-kicker">{parentLabel}</span>
        <h1 className="jp-hub-title">{h.h1}</h1>
        <p className="jp-hub-intro">{h.intro}</p>
        <p className="jp-hub-links">
          <a href={"/" + h.parent}>All {parentLabel} news</a>
          {siblings.map(([k, v]) => <a key={k} href={"/" + k}>{v.label}</a>)}
        </p>
      </header>
      <AdSlot slot="leaderboard" index={1} />
      <div className="jp-hub-grid">
        <section aria-labelledby="hub-latest">
          <h2 id="hub-latest" className="jp-section-title">{h.grid}</h2>
          <div className="jp-card-grid">
            {list.map((a) => <ArticleCard key={a.route} a={a} />)}
          </div>
          {related.length > 0 && (
            <>
              <h2 className="jp-section-title">Related latest news</h2>
              <div className="jp-card-grid">
                {related.map((a) => <ArticleCard key={a.route} a={a} />)}
              </div>
            </>
          )}
        </section>
        <aside className="jp-hub-side">
          <PopularNews />
          <AdSlot slot="sidebar" />
        </aside>
      </div>
    </main>
  );
}
