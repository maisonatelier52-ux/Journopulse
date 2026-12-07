import siteSocial from "@/data/social.json";

// One place that decides which URL every social icon points to.
// Author URL (data/authors.json) -> JournoPulse account (data/social.json "site") -> network home page.
export const NETWORKS = [
  { key: "facebook", label: "Facebook", icon: "fa-brands fa-facebook-f" },
  { key: "instagram", label: "Instagram", icon: "fa-brands fa-instagram" },
  { key: "x", label: "X (Twitter)", icon: "fa-brands fa-x-twitter" },
];

const ok = (u) => typeof u === "string" && /^https:\/\/[^\s]+$/.test(u.trim());

export function networkUrl(key, own = {}) {
  if (ok(own?.[key])) return own[key].trim();
  if (ok(siteSocial?.site?.[key])) return siteSocial.site[key].trim();
  return siteSocial?.fallback?.[key] || "#";
}

// Icons for a person (author) or for the site (no argument).
export function socialIcons(own = {}) {
  return NETWORKS.map((n) => ({ ...n, href: networkUrl(n.key, own) }));
}
