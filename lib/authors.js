
import { allArticles } from "@/lib/articles";
import profiles from "@/data/authors.json";

export { CATEGORY_LABELS } from "@/lib/categories";

export const AVATAR_FALLBACK =
  "/img/illustrations/jeremy-sodergren-author.webp";

// Keep only valid HTTPS social links.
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
        job: author.job || "",
        avatar: author.avatar || AVATAR_FALLBACK,
        bio: profile.bio || "",
        location: profile.location || "",
        beats: Array.isArray(profile.beats) ? profile.beats : [],
        email: profile.email || "",
        social: cleanSocial(profile.social),
        articles: [],
      });
    }

    map.get(slug).articles.push(a);
  }

  return [...map.values()];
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
