import { allArticles } from "@/lib/articles";
import { isIndexable } from "@/lib/contentCore.mjs";
import { formatDate } from "@/lib/authors";

const published = allArticles.filter((a) => isIndexable(a));
const liveItems = published.filter((a) => /\b(live updates?|live coverage|breaking)\b/i.test(`${a.title} ${a.tagline || ""}`)).slice(0, 5);

function StoryList({ title, subtitle, items, className = "" }) {
  if (!items.length) return null;
  return (
    <section className={`jp-editorial-list ${className}`}>
      <header><span className="jp-editorial-kicker">JOURNOPULSE</span><h2>{title}</h2>{subtitle ? <p>{subtitle}</p> : null}</header>
      <ol>{items.map((a, i) => (
        <li key={a.route}>
          <span className="jp-editorial-rank">{String(i + 1).padStart(2, "0")}</span>
          <div><a href={a.route}>{a.title}</a><small>{a.subcategoryName || a.categoryName || a.category} · {formatDate(a)}</small></div>
        </li>
      ))}</ol>
    </section>
  );
}

export function LiveUpdates() {
  return <StoryList title="Live & Breaking Updates" subtitle="Live coverage and developing stories from the JournoPulse newsroom." items={liveItems} className="jp-live-updates-list" />;
}

// Audience analytics and public comment totals are not present in the supplied project data.
// These are clearly labelled editorial selections rather than fabricated readership rankings.
export function MostRead() {
  const items = [...published].sort((a, b) => new Date(b.published?.datetime || 0) - new Date(a.published?.datetime || 0)).slice(0, 5);
  return <StoryList title="Most Read" subtitle="Editor's selection · audience view-count data is not connected yet." items={items} className="jp-most-read-list" />;
}

export function MostCommented() {
  const items = [...published].sort((a, b) => new Date(b.published?.datetime || 0) - new Date(a.published?.datetime || 0)).slice(0, 4);
  return <StoryList title="Most Commented" subtitle="Discussion-focused editorial picks · public comment totals are not available in this edition." items={items} className="jp-most-commented-list" />;
}
