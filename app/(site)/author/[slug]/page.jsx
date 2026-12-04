
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import ArticleCard from "@/components/ArticleCard";
import AdSlot from "@/components/AdSlot";
import {
  getAuthors,
  getAuthor,
  CATEGORY_LABELS,
  formatDate
} from "@/lib/authors";

export const dynamicParams = false;

const ORIGIN = "https://www.journopulse.com";

const SOCIAL = {
  x: ["fa-brands fa-x-twitter", "X"],
  linkedin: ["fa-brands fa-linkedin-in", "LinkedIn"],
  facebook: ["fa-brands fa-facebook-f", "Facebook"],
  instagram: ["fa-brands fa-instagram", "Instagram"],
  youtube: ["fa-brands fa-youtube", "YouTube"],
  threads: ["fa-brands fa-threads", "Threads"],
  substack: ["fa-solid fa-envelope-open-text", "Substack"],
  medium: ["fa-brands fa-medium", "Medium"],
  website: ["fa-solid fa-globe", "Website"],
};

// Generate pages only for authors that actually exist.
export function generateStaticParams() {
  return getAuthors()
    .filter((author) => author?.slug && author?.name)
    .map((author) => ({
      slug: author.slug
    }));
}

// Author page SEO metadata.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const au = getAuthor(slug);

  if (!au) return {};

  const title = `${au.name} - Author at JournoPulse`;
  const description =
    au.bio || `Articles by ${au.name} on JournoPulse.`;

  const firstArticle = au.articles?.[0];
  const image = firstArticle?.image?.src
    ? ORIGIN + firstArticle.image.src
    : ORIGIN + (au.avatar || "/img/illustrations/jeremy-sodergren-author.webp");

  return {
    title,
    description,

    alternates: {
      canonical: `${ORIGIN}/author/${au.slug}`
    },

    openGraph: {
      type: "profile",
      siteName: "JournoPulse",
      title,
      description,
      url: `${ORIGIN}/author/${au.slug}`,
      images: [
        {
          url: image,
          width: firstArticle?.image?.width || undefined,
          height: firstArticle?.image?.height || undefined
        }
      ]
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    }
  };
}

export default async function AuthorPage({ params }) {
  const { slug } = await params;
  const au = getAuthor(slug);

  if (!au || !au.articles?.length) {
    notFound();
  }

  const articles = au.articles;

  const cats = [
    ...new Set(articles.map((a) => a.category).filter(Boolean))
  ];

  const newest = articles[0];
  const oldest = articles[articles.length - 1];

  const links = Object.entries(au.social || {}).filter(
    ([, url]) => typeof url === "string" && url.trim()
  );

  const authorUrl = `${ORIGIN}/author/${au.slug}`;

  const ld = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: authorUrl,

    ...(newest?.updated?.datetime
      ? { dateModified: newest.updated.datetime }
      : {}),

    mainEntity: {
      "@type": "Person",
      "@id": `${authorUrl}#person`,
      name: au.name,
      jobTitle: au.job || undefined,
      description: au.bio || undefined,
      url: authorUrl,

      image:
        ORIGIN +
        (au.avatar || "/img/illustrations/jeremy-sodergren-author.webp"),

      sameAs: links.map(([, url]) => url),

      email: au.email ? `mailto:${au.email}` : undefined,

      worksFor: {
        "@type": "NewsMediaOrganization",
        name: "JournoPulse",
        url: ORIGIN
      }
    }
  };

  return (
    <SiteShell topFooter>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ld).replace(/</g, "\\u003c")
        }}
      />

      <main className="site-wrap jp-author">

        <nav className="jp-crumbs" aria-label="Breadcrumb">
          <a href="/">JournoPulse</a>
          {" "}›{" "}
          <a href="/author">Authors</a>
          {" "}›{" "}
          <span>{au.name}</span>
        </nav>

        <section className="jp-author-card">

          <div
            className="jp-author-cover"
            aria-hidden="true"
          ></div>

          <div className="jp-author-top">

            <img
              className="jp-author-avatar"
              src={
                au.avatar ||
                "/img/illustrations/jeremy-sodergren-author.webp"
              }
              alt={`Portrait of ${au.name}`}
              width="132"
              height="132"
            />

            <div className="jp-author-id">
              <h1>{au.name}</h1>

              <p className="jp-author-role">
                {au.job || "Contributor"} · JournoPulse
                {au.location ? ` · ${au.location}` : ""}
              </p>
            </div>

            <div className="jp-author-actions">

              {links.map(([k, url]) =>
                SOCIAL[k] ? (
                  <a
                    key={k}
                    className={`jp-social jp-social-${k}`}
                    href={url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={`${au.name} on ${SOCIAL[k][1]}`}
                  >
                    <i
                      className={SOCIAL[k][0]}
                      aria-hidden="true"
                    ></i>

                    <span>{SOCIAL[k][1]}</span>
                  </a>
                ) : null
              )}

              {au.email && (
                <a
                  className="jp-social"
                  href={`mailto:${au.email}`}
                  aria-label={`Email ${au.name}`}
                >
                  <i
                    className="fa-solid fa-envelope"
                    aria-hidden="true"
                  ></i>
                  <span>Email</span>
                </a>
              )}

            </div>
          </div>

          <p className="jp-author-bio">
            {au.bio ||
              `${au.name} is a contributor at JournoPulse. A full profile will be published here.`}
          </p>

          <ul className="jp-author-stats">

            <li>
              <strong>{articles.length}</strong>
              <span>Stories</span>
            </li>

            <li>
              <strong>{cats.length}</strong>
              <span>Sections</span>
            </li>

            <li>
              <strong>
                {oldest
                  ? formatDate(oldest).split(" ").slice(-1)[0]
                  : "-"}
              </strong>
              <span>First story</span>
            </li>

            <li>
              <strong>
                {newest
                  ? formatDate(newest).replace(/,? \d{4}$/, "")
                  : "-"}
              </strong>
              <span>Latest story</span>
            </li>

          </ul>

          <div className="jp-author-chips">

            {[
              ...new Set([
                ...(au.beats || []),
                ...cats.map((c) => CATEGORY_LABELS[c] || c)
              ])
            ].map((c) => (
              <span key={c}>{c}</span>
            ))}

            {cats.map((c) => (
              <a key={c} href={"/" + c}>
                {CATEGORY_LABELS[c] || c} →
              </a>
            ))}

          </div>

        </section>

        <AdSlot slot="leaderboard" index={0} />

        <section
          className="jp-author-feed"
          aria-labelledby="author-feed-title"
        >
          <h2
            id="author-feed-title"
            className="jp-section-title"
          >
            Latest from {au.name}
          </h2>

          <div className="jp-card-grid">
            {articles.map((a) => (
              <ArticleCard
                key={a.route}
                a={a}
              />
            ))}
          </div>

        </section>

      </main>
    </SiteShell>
  );
}
