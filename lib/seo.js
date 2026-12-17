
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

const fitText = (value = "", min, max, fallback = "") => {
  let text = String(value || fallback).replace(/\s+/g, " ").trim();

  if (text.length > max) {
    text = text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
  }

  if (text.length < min) {
    const add =
      " Read the latest reporting, context and updates from JournoPulse.";
    text = (text + add).slice(0, max);
  }

  while (text.length < min) {
    text += (text.endsWith(".") ? "" : ".") + " More news.";
    text = text.slice(0, max);
  }

  return text;
};

// Page title <= 60 characters.
const BRAND_SUFFIX = " | JournoPulse";

export const smartTitle = (raw = "") => {
  const title = String(raw).replace(/\s+/g, " ").trim();

  if ((title + BRAND_SUFFIX).length <= 60) {
    return title + BRAND_SUFFIX;
  }

  if (title.length <= 60) {
    return title;
  }

  const head = title.slice(0, 61);
  let best = -1;

  for (const b of [
    ": ",
    " – ",
    " — ",
    ", ",
    " as ",
    " after ",
    " amid ",
    " over ",
    " while ",
    " but ",
    " with ",
  ]) {
    const i = head.lastIndexOf(b);
    if (i > 28) best = Math.max(best, i);
  }

  if (best > 0) {
    return title.slice(0, best).replace(/[,:;\s]+$/, "");
  }

  return title.slice(0, 60).replace(/\s+\S*$/, "");
};

const articleSEO = (a) => {
  const title = a.metaTitle || smartTitle(a.title);

  const description = fitText(
    a.metaDescription || a.tagline || `${a.title}.`,
    150,
    160,
    `${a.title}.`
  );

  const keywords = [
    ...new Set(
      [
        ...(Array.isArray(a.keywords) ? a.keywords : []),
        a.title,
        `${a.categoryName || a.category} news`,
        `${a.categoryName || a.category} latest updates`,
      ].filter(Boolean)
    ),
  ].slice(0, 8);

  return { title, description, keywords };
};

function* ldNodes(ld) {
  for (const blk of ld || []) {
    for (const n of blk["@graph"] || [blk]) {
      yield n;
    }
  }
}

/**
 * Builds a complete SEO record for an article
 * that has no entry in data/seo.json.
 */
function generateArticleEntry(a) {
  const title = a.metaTitle || smartTitle(a.title);
  const desc = a.metaDescription || clip(a.tagline || "", 155);

  const img = a.image?.src
    ? a.image.src.startsWith("http")
      ? a.image.src
      : `${ORIGIN}${a.image.src}`
    : undefined;

  const w = a.image?.width || undefined;
  const h = a.image?.height || undefined;

  const isDeskAuthor =
    /\bdesk\b/i.test(a.author?.name || "") ||
    String(a.author?.slug || "").endsWith("-desk");

  const authorName = isDeskAuthor ? undefined : a.author?.name;
  const authorSlug = isDeskAuthor ? undefined : a.author?.slug;

  const author = authorName
    ? {
        "@type": "Person",
        name: authorName,
        ...(authorSlug
          ? { url: `${ORIGIN}/author/${authorSlug}` }
          : {}),
      }
    : undefined;

  const published = a.published?.datetime || "";
  const modified = a.updated?.datetime || published;

  return {
    title,
    canonical: a.url || `${ORIGIN}${a.route}`,

    meta: {
      description: desc,
      robots: ROBOTS_INDEX,

      "og:site_name": "JournoPulse",
      "og:locale": "en_US",
      "og:type": "article",
      "og:title": title,
      "og:description": desc,
      "og:url": a.url || `${ORIGIN}${a.route}`,

      "og:image": img,
      "og:image:width": String(w || ""),
      "og:image:height": String(h || ""),
      "og:image:alt": a.image?.alt || a.title,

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
      "twitter:image:alt": a.image?.alt || a.title,
    },

    ld: [
      {
        "@context": "https://schema.org",

        "@graph": [
          {
            "@type": "NewsArticle",
            "@id": `${a.url || `${ORIGIN}${a.route}`}#article`,

            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": a.url || `${ORIGIN}${a.route}`,
            },

            headline: clip(a.title, 110),
            description: desc,

            ...(img
              ? {
                  image: {
                    "@type": "ImageObject",
                    url: img,
                    width: w,
                    height: h,
                  },
                }
              : {}),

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
            "@id": `${a.url || `${ORIGIN}${a.route}`}#breadcrumb`,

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

/**
 * Converts nested seo.json fields into the flat metadata
 * format used internally by this SEO module.
 *
 * Supports both:
 * 1. Existing meta: { "og:image": "..." } entries.
 * 2. Nested og: { image: "..." }, twitter: { image: "..." } entries.
 */
function normalizeSEOEntry(raw) {
  const m = { ...(raw.meta || {}) };

  // Root-level SEO fields.
  if (raw.description && !m.description) {
    m.description = raw.description;
  }

  if (raw.robots && !m.robots) {
    m.robots = raw.robots;
  }

  if (raw["googlebot-news"] && !m["googlebot-news"]) {
    m["googlebot-news"] = raw["googlebot-news"];
  }

  // Open Graph fields.
  if (raw.og) {
    const og = raw.og;

    m["og:site_name"] =
      og.site_name || m["og:site_name"];

    m["og:locale"] =
      og.locale || m["og:locale"];

    m["og:type"] =
      og.type || m["og:type"];

    m["og:title"] =
      og.title || m["og:title"];

    m["og:description"] =
      og.description || m["og:description"];

    m["og:url"] =
      og.url || m["og:url"];

    m["og:image"] =
      og.image || m["og:image"];

    m["og:image:secure_url"] =
      og.image_secure_url || m["og:image:secure_url"];

    m["og:image:type"] =
      og.image_type || m["og:image:type"];

    m["og:image:width"] =
      og.image_width || m["og:image:width"];

    m["og:image:height"] =
      og.image_height || m["og:image:height"];

    m["og:image:alt"] =
      og.image_alt || m["og:image:alt"];
  }

  // Twitter fields.
  if (raw.twitter) {
    const tw = raw.twitter;

    m["twitter:card"] =
      tw.card || m["twitter:card"];

    m["twitter:title"] =
      tw.title || m["twitter:title"];

    m["twitter:description"] =
      tw.description || m["twitter:description"];

    m["twitter:image"] =
      tw.image || m["twitter:image"];

    m["twitter:image:alt"] =
      tw.image_alt || m["twitter:image:alt"];

    m["twitter:site"] =
      tw.site || m["twitter:site"];
  }

  return m;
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

  const s = seo[route]
    ? clone(seo[route])
    : generateArticleEntry(a);

  // Build JSON-LD for manually configured entries.
  if (!s.ld) {
    s.ld = generateArticleEntry(a).ld;

    for (const n of ldNodes(s.ld)) {
      if (n["@type"] === "NewsArticle") {
        n.description =
          s.meta?.description || s.description || n.description;

        if (a.keywords?.length) {
          n.keywords = a.keywords.join(", ");
        }
      }
    }
  }

  // Normalize nested SEO JSON into metadata fields.
  s.meta = normalizeSEOEntry(s);

  const m = s.meta;

  // Safely handle article dates.
  const published = a.published?.datetime || "";
  const modified = a.updated?.datetime || published;

  // Safely handle author information.
  const isDeskAuthor =
    /\bdesk\b/i.test(a.author?.name || "") ||
    String(a.author?.slug || "").endsWith("-desk");

  const authorName = isDeskAuthor ? undefined : a.author?.name;
  const authorSlug = isDeskAuthor ? undefined : a.author?.slug;

  const url = a.url || `${ORIGIN}${a.route}`;

  // Canonical URL.
  s.canonical = s.canonical || url;
  m["og:url"] = m["og:url"] || s.canonical || url;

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

  // Author metadata.
  if (authorName) {
    m["article:author"] = authorName;

    if (authorSlug) {
      m["article:author:url"] =
        `${ORIGIN}/author/${authorSlug}`;
    } else {
      delete m["article:author:url"];
    }
  } else {
    delete m["article:author"];
    delete m["article:author:url"];
  }

  m["article:section"] =
    a.subcategoryName || a.categoryName;

  // Ensure the article image is available when no manual OG image exists.
  const imageUrl = a.image?.src
    ? a.image.src.startsWith("http")
      ? a.image.src
      : `${ORIGIN}${a.image.src}`
    : "";

  if (!m["og:image"] && imageUrl) {
    m["og:image"] = imageUrl;
    m["og:image:alt"] = a.image?.alt || a.title;
    m["og:image:width"] = String(a.image?.width || "");
    m["og:image:height"] = String(a.image?.height || "");
    m["og:image:type"] = a.image?.format === "webp"
      ? "image/webp"
      : undefined;
  }

  if (!m["twitter:image"] && imageUrl) {
    m["twitter:image"] = imageUrl;
    m["twitter:image:alt"] = a.image?.alt || a.title;
  }

  // Keep dimensions synchronized with the article image
  // when both images point to the same file.
  if (imageUrl && m["og:image"] === imageUrl) {
    m["og:image:width"] = String(
      a.image?.width || m["og:image:width"] || ""
    );

    m["og:image:height"] = String(
      a.image?.height || m["og:image:height"] || ""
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

      n.mainEntityOfPage = {
        "@type": "WebPage",
        "@id": url,
      };

      n.articleSection =
        a.subcategoryName || a.categoryName;

      // Author.
      if (authorName) {
        n.author = {
          "@type":
            authorSlug === "journopulse"
              ? "Organization"
              : "Person",
          name: authorName,

          ...(authorSlug
            ? { url: `${ORIGIN}/author/${authorSlug}` }
            : {}),
        };
      } else {
        delete n.author;
      }

      // Image dimensions and URL.
      if (
        n.image &&
        typeof n.image === "object" &&
        !Array.isArray(n.image)
      ) {
        if (m["og:image"]) {
          n.image.url = m["og:image"];
        }

        if (a.image?.width) {
          n.image.width = a.image.width;
        }

        if (a.image?.height) {
          n.image.height = a.image.height;
        }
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
        ...(a.subcategory
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: a.subcategoryName,
                item: `${ORIGIN}/${a.subcategory}`,
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: a.subcategory ? 4 : 3,
          name: a.title,
        },
      ];
    }
  }

  return s;
}

// Keep every page title <= 60 characters.
const normTitle = (raw = "") => {
  const t = String(raw).replace(/\s+/g, " ").trim();

  if (t.length <= 60) return t;

  return smartTitle(
    t.replace(/\s*\|\s*JournoPulse$/i, "")
  );
};

// Keep descriptions <= 158 characters.
const normDesc = (raw = "") => {
  const d = String(raw).replace(/\s+/g, " ").trim();

  if (d.length <= 158) return d;

  const cut = d.slice(0, 158);
  const sentence = Math.max(
    cut.lastIndexOf(". "),
    cut.lastIndexOf("; ")
  );

  if (sentence >= 105) {
    return cut.slice(0, sentence + 1);
  }

  const comma = cut.lastIndexOf(", ");

  if (comma >= 110) {
    return cut.slice(0, comma) + ".";
  }

  return (
    cut
      .slice(0, 157)
      .replace(/\s+\S*$/, "")
      .replace(/[,;:]$/, "") + "…"
  );
};

/** Converts SEO records into Next.js metadata. */
export function metadataFor(route) {
  const raw = seoFor(route);

  if (!raw) {
    return {};
  }

  // Supports both nested SEO JSON and existing flat metadata.
  const m = normalizeSEOEntry(raw);

  const nt = normTitle(raw.title || "");

  // Use article summary when the description is too short.
  const art = byRoute.get(route);

  if (art && String(m.description || "").length < 100) {
    const plain = (h = "") =>
      String(h)
        .replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    const better = [
      art.tagline,
      plain(art.bodyHtml),
    ]
      .map((x) => String(x || "").trim())
      .find((x) => x.length >= 100);

    if (better) {
      for (const k of [
        "description",
        "og:description",
        "twitter:description",
      ]) {
        if (m[k] !== undefined || k === "description") {
          m[k] = better;
        }
      }
    }
  }

  for (const k of [
    "description",
    "og:description",
    "twitter:description",
  ]) {
    if (m[k]) {
      m[k] = normDesc(m[k]);
    }
  }

  for (const k of ["og:title", "twitter:title"]) {
    if (m[k]) {
      m[k] = normTitle(m[k]);
    }
  }

  const s = {
    ...raw,
    title: nt,
    meta: m,
  };

  // Open Graph metadata.
  const og = {
    siteName: m["og:site_name"],
    locale: m["og:locale"],
    type: m["og:type"] || "website",
    title: m["og:title"] || s.title,
    description:
      m["og:description"] || m.description,
    url: m["og:url"] || s.canonical,
  };

  // Open Graph image.
  if (m["og:image"]) {
    og.images = [
      {
        url: m["og:image"],
        secureUrl:
          m["og:image:secure_url"] || undefined,
        type:
          m["og:image:type"] || undefined,
        width:
          Number(m["og:image:width"]) || undefined,
        height:
          Number(m["og:image:height"]) || undefined,
        alt:
          m["og:image:alt"] || undefined,
      },
    ];
  }

  if (og.type === "article") {
    og.publishedTime =
      m["article:published_time"] || undefined;

    og.modifiedTime =
      m["article:modified_time"] || undefined;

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

  // Additional metadata.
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

  // Author metadata.
  const authors = m["article:author"]
    ? [
        {
          name: m["article:author"],
          url:
            m["article:author:url"] || undefined,
        },
      ]
    : undefined;

  // Thin category archives stay out of the index
  // until they have enough stories.
  let robots = m.robots;

  const cat = route.slice(1);

  if (
    CATEGORY_LABELS[cat] &&
    articlesByCategory(cat).filter(isIndexable).length <
      MIN_ARCHIVE_ARTICLES
  ) {
    robots = ROBOTS_HOLD;
  }

  if (
    HUBS[cat] &&
    hubArticles(cat, allArticles).length <
      MIN_ARCHIVE_ARTICLES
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
      card:
        m["twitter:card"] || "summary_large_image",

      site:
        m["twitter:site"] || undefined,

      title:
        m["twitter:title"] || s.title,

      description:
        m["twitter:description"] || m.description,

      images: m["twitter:image"]
        ? [
            {
              url: m["twitter:image"],
              alt:
                m["twitter:image:alt"] || undefined,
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
        __html: JSON.stringify(item).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  ));
}
