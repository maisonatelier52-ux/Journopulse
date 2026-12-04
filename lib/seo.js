
import seo from "@/data/seo.json";
import { allArticles, articlesByCategory } from "@/lib/articles";
import {
  ORIGIN,
  MIN_ARCHIVE_ARTICLES,
  CATEGORY_LABELS,
  HUBS,
} from "@/lib/categoryRegistry.mjs";
import { isIndexable, hubArticles } from "@/lib/contentCore.mjs";

const LOGO = `${ORIGIN}/img/Group8%20(1).svg`;

const ROBOTS_INDEX =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const ROBOTS_HOLD = "noindex, follow";

const clip = (s = "", n) =>
  s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…";

const clone = (o) => JSON.parse(JSON.stringify(o));

const byRoute = new Map(allArticles.map((a) => [a.route, a]));

function* ldNodes(ld) {
  for (const blk of ld || []) {
    for (const n of blk["@graph"] || [blk]) {
      yield n;
    }
  }
}

/** Builds a complete SEO record for an article that has none in data/seo.json. */
function generateArticleEntry(a) {
  const title = a.metaTitle || clip(a.title, 70);
  const desc = a.metaDescription || clip(a.tagline || "", 155);

  const img = ORIGIN + a.image.src;
  const w = a.image.width || undefined;
  const h = a.image.height || undefined;

  // Safely read author information.
  const authorName = a.author?.name;
  const authorSlug = a.author?.slug;

  // Add author structured data only when an author name exists.
  const author = authorName
    ? {
        "@type": "Person",
        name: authorName,
        ...(authorSlug
          ? { url: `${ORIGIN}/author/${authorSlug}` }
          : {}),
      }
    : undefined;

  // Safely handle missing dates.
  const published = a.published?.datetime || "";
  const modified = a.updated?.datetime || published;

  return {
    title,
    canonical: a.url,

    meta: {
      description: desc,
      robots: ROBOTS_INDEX,

      "og:site_name": "JournoPulse",
      "og:locale": "en_US",
      "og:type": "article",
      "og:title": title,
      "og:description": desc,
      "og:url": a.url,

      "og:image": img,
      "og:image:width": String(w || ""),
      "og:image:height": String(h || ""),
      "og:image:alt": a.image.alt || a.title,

      ...(published
        ? { "article:published_time": published }
        : {}),

      ...(modified
        ? { "article:modified_time": modified }
        : {}),

      ...(authorName
        ? {
            "article:author": authorName,
            ...(authorSlug
              ? {
                  "article:author:url": `${ORIGIN}/author/${authorSlug}`,
                }
              : {}),
          }
        : {}),

      "article:section": a.categoryName,

      "twitter:card": "summary_large_image",
      "twitter:title": title,
      "twitter:description": desc,
      "twitter:image": img,
      "twitter:image:alt": a.image.alt || a.title,
    },

    ld: [
      {
        "@context": "https://schema.org",

        "@graph": [
          {
            "@type": "NewsArticle",
            "@id": `${a.url}#article`,

            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": a.url,
            },

            headline: clip(a.title, 110),
            description: desc,

            image: {
              "@type": "ImageObject",
              url: img,
              width: w,
              height: h,
            },

            ...(published ? { datePublished: published } : {}),
            ...(modified ? { dateModified: modified } : {}),
            ...(author ? { author } : {}),

            publisher: {
              "@type": "NewsMediaOrganization",
              name: "JournoPulse",
              url: ORIGIN + "/",
              logo: {
                "@type": "ImageObject",
                url: LOGO,
              },
            },

            isAccessibleForFree: true,
            inLanguage: "en-US",
            articleSection: a.categoryName,
          },

          {
            "@type": "BreadcrumbList",
            "@id": `${a.url}#breadcrumb`,

            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: ORIGIN + "/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: a.categoryName,
                item: `${ORIGIN}/${a.category}`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: a.title,
              },
            ],
          },
        ],
      },
    ],
  };
}

/** Generates SEO information for hub pages. */
function generateHubEntry(key) {
  const h = HUBS[key];
  const url = `${ORIGIN}/${key}`;
  const title = `${h.label} News | JournoPulse`;

  return {
    title,
    canonical: url,

    meta: {
      description: h.desc,
      robots: ROBOTS_INDEX,

      "og:site_name": "JournoPulse",
      "og:locale": "en_US",
      "og:type": "website",
      "og:title": title,
      "og:description": h.desc,
      "og:url": url,

      "twitter:card": "summary_large_image",
      "twitter:title": title,
      "twitter:description": h.desc,
    },
  };
}

/** Returns the SEO record for a route. */
export function seoFor(route) {
  // Hub pages.
  if (HUBS[route.slice(1)]) {
    return generateHubEntry(route.slice(1));
  }

  const a = byRoute.get(route);

  if (!a) {
    return seo[route] ? clone(seo[route]) : undefined;
  }

  const s = seo[route] ? clone(seo[route]) : generateArticleEntry(a);

  // Ensure metadata exists.
  s.meta = s.meta || {};

  const m = s.meta;

  // Safely handle article dates.
  const published = a.published?.datetime || "";
  const modified = a.updated?.datetime || published;

  // Safely handle author information.
  const authorName = a.author?.name;
  const authorSlug = a.author?.slug;

  const url = a.url || `${ORIGIN}${a.route}`;

  // Canonical URL.
  s.canonical = url;
  m["og:url"] = url;

  // Published and modified dates.
  if (published) {
    m["article:published_time"] = published;
  } else {
    delete m["article:published_time"];
  }

  if (modified) {
    m["article:modified_time"] = modified;
  } else {
    delete m["article:modified_time"];
  }

  // Add author metadata only when author information exists.
  if (authorName) {
    m["article:author"] = authorName;

    if (authorSlug) {
      m["article:author:url"] = `${ORIGIN}/author/${authorSlug}`;
    } else {
      delete m["article:author:url"];
    }
  } else {
    delete m["article:author"];
    delete m["article:author:url"];
  }

  m["article:section"] = a.categoryName;

  // Update image dimensions when the article image matches.
  const imageUrl = a.image?.src ? ORIGIN + a.image.src : "";

  if (imageUrl && m["og:image"] === imageUrl) {
    m["og:image:width"] = String(
      a.image.width || m["og:image:width"] || ""
    );

    m["og:image:height"] = String(
      a.image.height || m["og:image:height"] || ""
    );
  }

  // Hold articles should not be indexed.
  if (a.hold) {
    m.robots = ROBOTS_HOLD;
    delete m["googlebot-news"];
  }

  // Update existing JSON-LD.
  for (const n of ldNodes(s.ld)) {
    if (n["@type"] === "NewsArticle") {
      // Dates.
      if (published) {
        n.datePublished = published;
      } else {
        delete n.datePublished;
      }

      if (modified) {
        n.dateModified = modified;
      } else {
        delete n.dateModified;
      }

      // Main article URL.
      n.mainEntityOfPage = {
        "@type": "WebPage",
        "@id": url,
      };

      // Author: include only when an author name exists.
      if (authorName) {
        n.author = {
          "@type": "Person",
          name: authorName,

          ...(authorSlug
            ? { url: `${ORIGIN}/author/${authorSlug}` }
            : {}),
        };
      } else {
        delete n.author;
      }

      // Image dimensions.
      if (
        n.image &&
        typeof n.image === "object" &&
        !Array.isArray(n.image) &&
        imageUrl &&
        n.image.url === imageUrl
      ) {
        n.image.width = a.image.width;
        n.image.height = a.image.height;
      }
    }

    // Breadcrumbs.
    if (n["@type"] === "BreadcrumbList") {
      n.itemListElement = [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: ORIGIN + "/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: a.categoryName,
          item: `${ORIGIN}/${a.category}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: a.title,
        },
      ];
    }
  }

  return s;
}

/** Converts SEO records into Next.js metadata. */
export function metadataFor(route) {
  const s = seoFor(route);

  if (!s) {
    return {};
  }

  const m = s.meta || {};

  const og = {
    siteName: m["og:site_name"],
    locale: m["og:locale"],
    type: m["og:type"] || "website",
    title: m["og:title"],
    description: m["og:description"],
    url: m["og:url"],
  };

  if (m["og:image"]) {
    og.images = [
      {
        url: m["og:image"],
        width: Number(m["og:image:width"]) || undefined,
        height: Number(m["og:image:height"]) || undefined,
        alt: m["og:image:alt"] || undefined,
      },
    ];
  }

  if (og.type === "article") {
    og.publishedTime = m["article:published_time"] || undefined;
    og.modifiedTime = m["article:modified_time"] || undefined;

    og.authors = m["article:author"]
      ? [m["article:author"]]
      : undefined;

    og.section = m["article:section"];

    og.tags = m["article:tag"]
      ? m["article:tag"]
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : undefined;
  }

  const other = {};

  for (const k of [
    "geo.region",
    "geo.placename",
    "ICBM",
    "googlebot-news",
  ]) {
    if (m[k]) {
      other[k] = m[k];
    }
  }

  // Add Next.js author metadata only when an author exists.
  const authors = m["article:author"]
    ? [
        {
          name: m["article:author"],
          url: m["article:author:url"] || undefined,
        },
      ]
    : undefined;

  // Thin category archives stay out of the index until they have enough stories.
  let robots = m.robots;

  const cat = route.slice(1);

  if (
    CATEGORY_LABELS[cat] &&
    articlesByCategory(cat).filter(isIndexable).length < MIN_ARCHIVE_ARTICLES
  ) {
    robots = ROBOTS_HOLD;
  }

  if (
    HUBS[cat] &&
    hubArticles(cat, allArticles).length < MIN_ARCHIVE_ARTICLES
  ) {
    robots = ROBOTS_HOLD;
  }

  return {
    title: s.title,
    description: m.description,
    authors,
    robots,

    alternates: {
      canonical: s.canonical,
      types: {
        "application/rss+xml": ORIGIN + "/rss.xml",
      },
    },

    openGraph: og,

    twitter: {
      card: m["twitter:card"] || "summary_large_image",
      title: m["twitter:title"],
      description: m["twitter:description"],

      images: m["twitter:image"]
        ? [
            {
              url: m["twitter:image"],
              alt: m["twitter:image:alt"] || undefined,
            },
          ]
        : undefined,
    },

    other,
  };
}

/** Outputs JSON-LD structured data. */
export function JsonLd({ route }) {
  const s = seoFor(route);

  if (!s || !s.ld) {
    return null;
  }

  return s.ld.map((item, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(item).replace(/</g, "\\u003c"),
      }}
    />
  ));
}
