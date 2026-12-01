import adData from "@/data/ads.json";

// Responsive, clearly labelled ad box. Space is reserved from the creative's real width/height (no layout shift),
// the image scales down on phones, and paid ads get rel="sponsored". Nothing renders if no creative matches the slot.
export default function AdSlot({ slot = "leaderboard", index = 0 }) {
  const list = (adData.ads || []).filter((a) => a.slot === slot);
  if (!list.length) return null;
  const ad = list[index % list.length];
  const external = /^https?:\/\//.test(ad.href || "");
  return (
    <aside className={`jp-ad jp-ad-${slot}`} aria-label="Advertisement">
      <span className="jp-ad-label">Advertisement</span>
      <a href={ad.href} rel={ad.sponsored ? "sponsored noopener noreferrer" : external ? "noopener noreferrer" : undefined} target={external ? "_blank" : undefined}>
        <img src={ad.image} alt={ad.alt || "Advertisement"} width={ad.width} height={ad.height} loading="lazy" decoding="async" style={{ aspectRatio: `${ad.width} / ${ad.height}` }} />
      </a>
    </aside>
  );
}
