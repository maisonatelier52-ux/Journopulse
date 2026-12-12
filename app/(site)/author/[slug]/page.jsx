
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import ArticleCard from "@/components/ArticleCard";
import {
  getAuthors,
  getAuthor,
  CATEGORY_LABELS
} from "@/lib/authors";
import { socialIcons } from "@/lib/social";

export const dynamicParams = false;

const ORIGIN = "https://www.journopulse.com";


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

  const title = `${au.name}, ${au.job || "Journalist"} | JournoPulse`.slice(0, 60);
  const topicNames = (au.topics || []).map((c) => CATEGORY_LABELS[c] || c);
  const base = `${au.name} is ${/^[aeiou]/i.test(au.job || "") ? "an" : "a"} ${au.job || "journalist"} at JournoPulse. Read ${au.articles?.length || 0} ${au.articles?.length === 1 ? "story" : "stories"} on ${topicNames.slice(0, 4).join(", ") || "current affairs"}.`;
  const description = (base.length >= 110 ? base : `${base} Latest reporting, analysis and context from the JournoPulse newsroom.`).slice(0, 158);

  const firstArticle = au.articles?.[0];
  const image = firstArticle?.image?.src ? ORIGIN + firstArticle.image.src : (au.avatar ? ORIGIN + au.avatar : undefined);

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

      image: au.avatar ? ORIGIN + au.avatar : undefined,

      sameAs: links.map(([, url]) => url),

      email: au.email ? `mailto:${au.email}` : undefined,

      worksFor: {
        "@type": "NewsMediaOrganization",
        name: "JournoPulse",
        url: ORIGIN
      }
    }
  };

  const icons = socialIcons(au.social);
  const count = articles.length;

  return (
    <SiteShell topFooter>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ld).replace(/</g, "\\u003c")
        }}
      />

      <main className="site-wrap jp-author jpa-page">
        <nav className="jp-crumbs" aria-label="Breadcrumb">
          <a href="/">JournoPulse</a>
          {" "}›{" "}
          <a href="/author">Authors</a>
          {" "}›{" "}
          <span>{au.name}</span>
        </nav>

        <section className={au.avatar ? "jpa-banner" : "jpa-banner jpa-no-photo"} aria-labelledby="jpa-name">
          {au.avatar ? (
            <div className="jpa-photo">
              <img src={au.avatar} alt={au.name} width="156" height="156" />
            </div>
          ) : null}

          <div className="jpa-id">
            <h1 id="jpa-name">
              {au.name}
              <span className="jpa-verified" title="JournoPulse staff author" aria-label="JournoPulse staff author">
                <i className="fa-solid fa-check" aria-hidden="true" />
              </span>
            </h1>
            <p className="jpa-role">
              <span>{au.job || "Contributor"}</span>
              <span className="jpa-role-sep" aria-hidden="true">|</span>
              <span>JournoPulse</span>
            </p>
            <div className="jpa-social" aria-label={`${au.name} on social media`}>
              {icons.map((s) => (
                <a key={s.key} className={`jpa-soc jpa-soc-${s.key}`} href={s.href} target="_blank" rel="noopener noreferrer me" aria-label={`${au.name} on ${s.label}`} title={s.label}>
                  <i className={s.icon} aria-hidden="true" />
                </a>
              ))}

            </div>
          </div>

          <p className="jpa-bio">{au.bio || `${au.name} reports for JournoPulse.`}</p>

          <dl className="jpa-stats">
            <div>
              <dt><i className="fa-regular fa-file-lines" aria-hidden="true" /></dt>
              <dd><strong>{count}</strong><span>{count === 1 ? "Article" : "Articles"}</span></dd>
            </div>
            <div>
              <dt><i className="fa-regular fa-calendar" aria-hidden="true" /></dt>
              <dd><strong>{au.joined || au.firstYear || "-"}</strong><span>Joined</span></dd>
            </div>
          </dl>
        </section>

        <div className="jpa-topics">
          <span className="jpa-topics-label">Topics</span>
          <ul>
            {cats.map((c) => (
              <li key={c}>
                <a href={"/" + c} className={c === au.category ? "is-main" : ""}>{CATEGORY_LABELS[c] || c}</a>
              </li>
            ))}
          </ul>
        </div>

        <section className="more-to-read jpa-articles" aria-labelledby="jpa-latest">
          <div className="more-to-read-head">
            <span className="more-to-read-business">{au.name}</span>
            <h2 id="jpa-latest" className="more-to-read-title">Latest from {au.name}</h2>
          </div>
          <div className="more-to-read-grid">
            {articles.map((a) => (
              <ArticleCard key={a.route} a={a} />
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
