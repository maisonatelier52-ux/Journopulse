import SiteShell from "@/components/SiteShell";
import ArticleCard from "@/components/ArticleCard";
import AdSlot from "@/components/AdSlot";
import { latestArticles } from "@/lib/articles";

const URL = "https://www.journopulse.com/regions";
const DESC = "News by region from JournoPulse: Puerto Rico, the United States, the United Kingdom and the world, with the latest stories from each.";
export const metadata = {
  title: "News by Region: Puerto Rico, U.S., UK & World | JournoPulse",
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { type: "website", siteName: "JournoPulse", title: "News by Region | JournoPulse", description: DESC, url: URL },
  twitter: { card: "summary_large_image", title: "News by Region | JournoPulse", description: DESC },
};

const REGIONS = [
  { key: "puertorico", label: "Puerto Rico", blurb: "Government, courts, power, water and public records on the island." },
  { key: "us", label: "United States", blurb: "Federal decisions, transport, emergencies and consumer impact." },
  { key: "uk", label: "United Kingdom", blurb: "Parliament, energy policy and business." },
  { key: "world", label: "World", blurb: "Diplomacy, sanctions, trade and conflict with U.S. and Caribbean relevance." },
];

export default function RegionsPage() {
  return (
    <SiteShell topFooter>
      <main className="site-wrap jp-hub">
        <nav className="jp-crumbs" aria-label="Breadcrumb"><a href="/">JournoPulse</a> › <span>Regions</span></nav>
        <header className="jp-hub-head">
          <span className="jp-kicker">Regions</span>
          <h1 className="jp-hub-title">News by Region</h1>
          <p className="jp-hub-intro">Pick a region to see what is happening there now.</p>
        </header>
        <AdSlot slot="leaderboard" index={0} />
        {REGIONS.map((r) => {
          const items = latestArticles(3, r.key);
          if (!items.length) return null;
          return (
            <section key={r.key} aria-labelledby={`region-${r.key}`}>
              <h2 id={`region-${r.key}`} className="jp-section-title"><a href={"/" + r.key}>{r.label}</a></h2>
              <p className="jp-region-blurb">{r.blurb}</p>
              <div className="jp-card-grid">{items.map((a) => <ArticleCard key={a.route} a={a} />)}</div>
            </section>
          );
        })}
      </main>
    </SiteShell>
  );
}
