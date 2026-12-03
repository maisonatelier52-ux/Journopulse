import { allArticles } from "@/lib/articles";
import profiles from "@/data/authors.json";

export { CATEGORY_LABELS } from "@/lib/categories";

export const AVATAR_FALLBACK = "/img/illustrations/jeremy-sodergren-author.webp";

// Only well-formed https links are kept; empty fields are dropped so no empty buttons render.
const cleanSocial = (o = {}) => Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v === "string" && /^https:\/\/[^\s]+$/.test(v.trim())).map(([k, v]) => [k, v.trim()]));

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function getAuthors() {
  const map = new Map();
  for (const a of allArticles) {
    const slug = a.author.slug || slugify(a.author.name);
    if (!map.has(slug)) map.set(slug, { slug, name: a.author.name, job: a.author.job, avatar: a.author.avatar || AVATAR_FALLBACK, bio: profiles[slug]?.bio || "", location: profiles[slug]?.location || "", beats: profiles[slug]?.beats || [], email: profiles[slug]?.email || "", social: cleanSocial(profiles[slug]?.social), articles: [] });
    map.get(slug).articles.push(a);
  }
  return [...map.values()];
}

export function getAuthor(slug) {
  return getAuthors().find((x) => x.slug === slug);
}

export function formatDate(a) {
  const iso = (a.published || a.updated || {}).datetime; // show first-publication date
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", { month: "long", day: "2-digit", year: "numeric", timeZone: "UTC" });
}
