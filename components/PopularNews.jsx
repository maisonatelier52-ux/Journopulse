import { allArticles } from "@/lib/articles";
import { isIndexable } from "@/lib/contentCore.mjs";
import { formatDate } from "@/lib/authors";

const pick = (test, exclude, n) => allArticles.filter((a) => isIndexable(a) && a.route !== exclude && test(a)).slice(0, n);
const text = (a) => `${a.title} ${a.tagline || ""}`.toLowerCase();

// "Popular now" sidebar built from real articles: Trump news, live updates, newest stories. Newest first, current story excluded.
export default function PopularNews({ exclude }) {
  const used = new Set();
  const groups = [
    { id: "trump", title: "Trump News", items: pick((a) => text(a).includes("trump"), exclude, 4) },
    { id: "live", title: "Live Updates", items: pick((a) => /live updates|live:|breaking/.test(text(a)), exclude, 3) },
    { id: "latest", title: "Latest News", items: pick(() => true, exclude, 5) },
  ].map((g) => ({ ...g, items: g.items.filter((a) => (g.id === "latest" ? true : !used.has(a.route))).map((a) => { used.add(a.route); return a; }) }));
  return (
    <aside className="jp-popular" aria-label="Popular news">
      <h2 className="jp-popular-title"><span className="jp-pulse" aria-hidden="true"></span> Popular Now</h2>
      {groups.filter((g) => g.items.length).map((g) => (
        <section key={g.id} className="jp-popular-group">
          <h3>{g.title}</h3>
          <ol>
            {g.items.map((a) => (
              <li key={a.route}>
                <a href={a.route}>{a.title}</a>
                <span className="jp-popular-meta">{a.subcategoryName || a.categoryName} · {formatDate(a)}</span>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </aside>
  );
}
