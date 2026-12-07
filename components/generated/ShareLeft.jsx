"use client";

export default function ShareLeft({ url = "https://www.journopulse.com" }) {
  const shareUrl = url || "https://www.journopulse.com";
  const encoded = encodeURIComponent(shareUrl);
  const shareInstagram = async () => {
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: shareUrl });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(shareUrl); window.alert("Article link copied. You can share it on Instagram."); }
      else window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
    } catch (e) { /* User cancelled the native share sheet. */ }
  };
  return (
    <div className="jp-share-rail" aria-label="Share article">
      <span>Share</span>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encoded}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook"><i className="fa-brands fa-facebook-f" aria-hidden="true" /></a>
      <button type="button" onClick={shareInstagram} aria-label="Share on Instagram"><i className="fa-brands fa-instagram" aria-hidden="true" /></button>
      <a href={`https://twitter.com/intent/tweet?url=${encoded}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X"><i className="fa-brands fa-x-twitter" aria-hidden="true" /></a>
    </div>
  );
}
