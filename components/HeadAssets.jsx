// Stylesheets and fonts shared by every page (home, categories, articles, authors and static pages),
// so the header, footer and social icons look identical everywhere.
export default function HeadAssets({ legacyStaticFonts = false }) {
  return (
    <>
      <link rel="stylesheet" href="/style.css" />
      <link rel="stylesheet" href="/detail.css" />
      <link rel="stylesheet" href="/extras.css" />
      <link rel="stylesheet" href="/icons.css" />
      <link rel="stylesheet" href="/search.css" />
      <link rel="stylesheet" href="/jp-site-updates.css" />
      <link rel="stylesheet" href="/jp-header.css" />
      <link rel="stylesheet" href="/jp-authors.css" />
      <link rel="stylesheet" href="/jp-theme.css" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500..900;1,500..900&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Playfair:ital,opsz,wght@0,5..1200,300..900;1,5..1200,300..900&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@200..700&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      {legacyStaticFonts && (
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Open+Sans:wght@400;600;700&display=swap" />
      )}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" crossOrigin="anonymous" referrerPolicy="no-referrer" />
    </>
  );
}
