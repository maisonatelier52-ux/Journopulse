
import {
  CATEGORY_LABELS,
  formatDate,
  avatarFor
} from "@/lib/authors";

export default function ArticleCard({ a, as: Heading = "h3" }) {
  if (!a) return null;

  const author =
    a.author &&
    a.author.slug &&
    !a.author.slug.endsWith("-desk") &&
    !/\bdesk\b/i.test(a.author.name || "")
      ? a.author
      : null;

  // Safe article image fallback
  const imageSrc =
    a.image?.src || "/img/illustrations/default-news.webp";

  const imageAlt =
    a.image?.alt || a.title || "JournoPulse news";

  return (
    <article className="cat-sec-grid-layout-card">
      <div className="cat-sec-grid-layout-image-wrapper">
        <a href={a.route || "#"} aria-label={a.title || "Read article"}>
          <img
            src={imageSrc}
            className="cat-sec-grid-layout-image"
            alt={imageAlt}
            width={a.image?.width || 1536}
            height={a.image?.height || 1024}
            loading="lazy"
            decoding="async"
          />
        </a>

        <span className="cat-sec-grid-layout-category">
          {a.subcategoryName ||
            CATEGORY_LABELS[a.category] ||
            a.categoryName}
        </span>
      </div>

      <a href={a.route || "#"}>
        <Heading className="cat-sec-grid-layout-title">
          {a.title}
        </Heading>
      </a>

      <p className="cat-sec-grid-layout-desc">
        {a.tagline}
      </p>

      <div className="cat-sec-grid-layout-meta">
        <div className="cat-sec-grid-layout-author">

          {author?.name && (
            <>
              {avatarFor(author) && (
                <img
                  loading="lazy"
                  decoding="async"
                  width="150"
                  height="150"
                  src={avatarFor(author)}
                  className="photo avatar"
                  alt={author.name}
                />
              )}

              <a
                className="cat-sec-grid-layout-name"
                href={"/author/" + author.slug}
              >
                {author.name}
              </a>
            </>
          )}

          <span className="cat-sec-grid-layout-date">
            {author?.name ? "| " : ""}
            {formatDate(a)}
          </span>
          {a.readTime && (
  <span className="cat-sec-grid-layout-readtime">
    <i className="fa-regular fa-clock"></i>
    {a.readTime}
  </span>
)}

        </div>

        <div className="cat-sec-grid-layout-bookmark">
          <i className="fa-regular fa-bookmark"></i>
        </div>
      </div>
    </article>
  );
}
