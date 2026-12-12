
import { allArticles } from "@/lib/articles";
import profiles from "@/data/authors.json";

export { CATEGORY_LABELS } from "@/lib/categories";

export const AVATAR_FALLBACK =
  "/img/illustrations/jeremy-sodergren-author.webp";

// The publication byline ("journopulse") shows the name only, never a photo.
export const avatarFor = (author) =>
  !author || author.slug === "journopulse"
    ? ""
    : author.avatar || author.image || AVATAR_FALLBACK;

// Keep only valid HTTPS social links.
const CATEGORY_ORDER_HINT = [];
const cleanSocial = (o = {}) =>
  Object.fromEntries(
    Object.entries(o).filter(
      ([, v]) =>
        typeof v === "string" &&
        /^https:\/\/[^\s]+$/.test(v.trim())
    ).map(([k, v]) => [k, v.trim()])
  );

const slugify = (s = "") =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function getAuthors() {
  const map = new Map();

  for (const a of allArticles) {
    // Articles without an author are valid; skip them in author archives.
    const author = a?.author;

    if (!author || typeof author !== "object" || Array.isArray(author)) {
      continue;
    }

    const name =
      typeof author.name === "string" ? author.name.trim() : "";

    if (!name) continue;

    // Editorial desks are not individual author profiles.
    if (String(author.slug || "").endsWith("-desk") || /\bdesk\b/i.test(name)) continue;

    const slug =
      typeof author.slug === "string" && author.slug.trim()
        ? author.slug.trim()
        : slugify(name);

    if (!slug) continue;

    const profile = profiles?.[slug] || {};

    if (!map.has(slug)) {
      map.set(slug, {
        slug,
        name,
        avatar: avatarFor({ ...author, slug }),
        job: author.job || profile.job || "",
        category: profile.category || "",
        bio: profile.bio || "",
        location: profile.location || "",
        joined: profile.joined || "",
        beats: Array.isArray(profile.beats) ? profile.beats : [],
        email: profile.email || "",
        social: cleanSocial(profile.social),
        articles: [],
      });
    }

    map.get(slug).articles.push(a);
  }

  const order = Object.keys(profiles || {}).filter((k) => !k.startsWith("_"));
  return [...map.values()].map((au) => {
    // Main section: the profile's own choice, otherwise the section they publish in most.
    if (!au.category) {
      const counts = {};
      au.articles.forEach((s) => { counts[s.category] = (counts[s.category] || 0) + 1; });
      au.category = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "";
    }
    au.topics = [...new Set(au.articles.map((s) => s.category).filter(Boolean))];
    const dates = au.articles.map((s) => new Date((s.published || {}).datetime)).filter((d) => !Number.isNaN(d.getTime()));
    au.firstYear = dates.length ? new Date(Math.min(...dates)).getUTCFullYear() : "";
    return au;
  }).sort((a, b) => {
    const ia = order.indexOf(a.slug), ib = order.indexOf(b.slug);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
}

export function getAuthor(slug) {
  if (!slug) return undefined;

  return getAuthors().find((author) => author.slug === slug);
}

export function formatDate(a) {
  // Show the first-publication date.
  const iso = (a?.published || a?.updated || {}).datetime;

  if (!iso) return "";

  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  });
}
