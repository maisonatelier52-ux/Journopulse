import { getAuthors } from "@/lib/authors";
import { socialIcons } from "@/lib/social";

// "Meet Our Authors": used on the homepage and as the /author directory.
export default function AuthorsShowcase({ as = "h2", limit, showAll = false }) {
  const Heading = as;
  let authors = getAuthors().filter((a) => a.name && a.articles?.length);
  if (limit) authors = authors.slice(0, limit);
  if (!authors.length) return null;

  return (
    <section className="more-to-read jpas" aria-labelledby="jpas-title">
      <div className="jpas-panel">
        <header className="jpas-head">
          <div className="jpas-kicker"><span>The people behind the reporting</span></div>
          <Heading id="jpas-title" className="jpas-title">Meet Our <em>Authors</em></Heading>
          <p className="jpas-sub">Trusted journalists, expert voices and independent perspectives.</p>
        </header>

        <div className="jpas-grid" data-count={authors.length}>
          {authors.map((au) => {
            const n = au.articles.length;
            return (
              <article className="jpas-card" key={au.slug}>
                <a className="jpas-main" href={`/author/${au.slug}`}>
                  {au.avatar ? <img src={au.avatar} alt={au.name} width="76" height="76" loading="lazy" decoding="async" /> : null}
                  <span className="jpas-text">
                    <strong>{au.name}</strong>
                    <small>{au.job || "Journalist"}</small>
                    <em>{n} {n === 1 ? "Story" : "Stories"}</em>
                  </span>
                </a>
                <div className="jpas-icons" aria-label={`${au.name} on social media`}>
                  {socialIcons(au.social).map((s) => (
                    <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer me" aria-label={`${au.name} on ${s.label}`} title={s.label}>
                      <i className={s.icon} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {showAll && (
          <div className="jpas-more"><a href="/author">View all authors <i className="fa-solid fa-arrow-right" aria-hidden="true" /></a></div>
        )}
      </div>
    </section>
  );
}
