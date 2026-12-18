
"use client";

export default function ShareTop({
  url = "https://www.journopulse.com",
}) {
  const shareUrl = url || "https://www.journopulse.com";
  const encoded = encodeURIComponent(shareUrl);

  const shareInstagram = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          url: shareUrl,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        window.alert(
          "Article link copied. You can share it on Instagram."
        );
      } else {
        window.open(
          "https://www.instagram.com/journopulse/",
          "_blank",
          "noopener,noreferrer"
        );
      }
    } catch (e) {
      /* User cancelled the native share sheet. */
    }
  };

  return (
    <div
      id="jp-share-tools"
      className="jp-share-tools"
      aria-label="Share this article"
    >
      {/* Facebook */}
      <a
        href={`https://www.facebook.com/profile.php?id=61595653394976?u=${encoded}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="JournoPulse on Facebook"
      >
        <i className="fa-brands fa-facebook-f" aria-hidden="true" />
      </a>

      {/* Instagram */}
      <a
        href="https://www.instagram.com/journopulse/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="JournoPulse on Instagram"
      >
        <i className="fa-brands fa-instagram" aria-hidden="true" />
      </a>

      {/* X */}
      <a
        href={`https://x.com/JournoPuls4n?url=${encoded}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="JournoPulse on X"
      >
        <i className="fa-brands fa-x-twitter" aria-hidden="true" />
      </a>
    </div>
  );
}
