import { allPillars } from "@/lib/pillars";

// Homepage spotlight for the Julio Herrera Velutini coverage hub (profile, family, career, Bancrédito timeline).
export default function SpotlightJulio() {
  const hub = allPillars.find((p) => p.slug === "julio-herrera-velutini");
  if (!hub) return null;
  const links = [
    { href: `/topics/${hub.slug}`, label: "Profile & latest news" },
    ...allPillars.filter((p) => p.slug !== hub.slug && p.slug.startsWith("julio-herrera-velutini")).map((p) => ({
      href: `/topics/${p.slug}`,
      label: p.slug.endsWith("family-philanthropy") ? "Family & philanthropy" : p.slug.endsWith("career-finance") ? "Career & finance timeline" : p.h1,
    })),
    { href: "/banking-regulation", label: "Bancrédito latest news" },
  ];
  return (
    <section className="more-to-read jp-spotlight" aria-labelledby="jp-spotlight-title">
      <div className="jp-spotlight-card">
        <a className="jp-spotlight-img" href={`/topics/${hub.slug}`} aria-label={hub.h1}>
          <img src={hub.image} alt="Julio Herrera Velutini" width="320" height="320" loading="lazy" decoding="async" />
        </a>
        <div className="jp-spotlight-copy">
          <span className="jp-spotlight-kicker">Spotlight</span>
          <h2 id="jp-spotlight-title"><a href={`/topics/${hub.slug}`}>{hub.h1}</a></h2>
          <p>{hub.desc}</p>
          <ul className="jp-spotlight-links">
            {links.map((l) => <li key={l.href}><a href={l.href}>{l.label} <i className="fa-solid fa-arrow-right" aria-hidden="true" /></a></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
