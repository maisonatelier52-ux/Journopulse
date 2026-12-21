/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // Legacy URLs still shown by Google
      { source: "/bancredito/latest", destination: "/banking-regulation", permanent: true },
      { source: "/puertorico/puerto-rico.html", destination: "/puertorico", permanent: true },
      // Slugs that did not match their article
      { source: "/us/trump-gives-iran-10-15-days-deadline-agreement", destination: "/us/trump-state-of-the-union-economy-midterm-elections", permanent: true },
      { source: "/us/fact-focus-us-israel-strike-iran-false-images-circulate", destination: "/us/education-department-duties-delegated-other-agencies", permanent: true },

      // Canonical host: one hop from the bare domain to https://www
      { source: "/:path*", has: [{ type: "host", value: "journopulse.com" }], destination: "https://www.journopulse.com/:path*", permanent: true },

      // Pillar page renamed for SEO: old "positive news" URL -> new URL (301)
      { source: "/topics/julio-herrera-velutini-family-positive-news", destination: "/topics/julio-herrera-velutini-family-philanthropy", permanent: true },

      // Individual author profiles were retired: every story is bylined to the JournoPulse Editorial Desk.
      { source: "/author/jeremy-sodergren", destination: "/author/journopulse", permanent: true },
      { source: "/author/alina-morgan", destination: "/author/journopulse", permanent: true },
      { source: "/author/ryan-sillers", destination: "/author/journopulse", permanent: true },

      // Bancrédito is a Business topic, not a top-level category. Preserve legacy URLs with 301s.
      { source: "/bancredito", destination: "/banking-regulation", permanent: true },
      { source: "/us/aml-compliance-frameworks", destination: "/business/aml-compliance-frameworks", permanent: true },
      { source: "/bancredito/bancredito-holding-recover-assets-after-founder-case-dismissed", destination: "/business/bancredito-holding-recover-assets-after-founder-case-dismissed", permanent: true },
      { source: "/bancredito/bancreditointernationalbank", destination: "/business/bancreditointernationalbank", permanent: true },
      { source: "/bancredito/puertorico-banker-bribery-scandal-not-guilty-plea", destination: "/business/puertorico-banker-bribery-scandal-not-guilty-plea", permanent: true },
      { source: "/bancredito/uae-exits-opec-impact-global-oil-prices", destination: "/business/uae-exits-opec-impact-global-oil-prices", permanent: true },
      { source: "/bancredito/bancredito-bsa-fine-2023", destination: "/business/bancredito-bsa-fine-2023", permanent: true },

      // Old article paths that were still listed in the sitemap/metadata -> the live equivalents (301)
      { source: "/business/hargreaves-lansdown-appoints-stitchy-as-lead-brand-strategy-communications-uk", destination: "/pr/hargreaves-lansdown-appoints-stitchy-as-lead-creative-agency", permanent: true },
      { source: "/fashion/balenciaga-names-british-designer-martine-rose-creative-director", destination: "/fashion/balenciaga-appoints-martine-rose-creative-director-november-2026", permanent: true },
      { source: "/business/comms-pros-advise-against-nvidia-bringing-back-jensen-huang-ceo", destination: "/pr/comms-pros-advise-against-nvidia-bringing-back-jensen-huang-ceo", permanent: true },
    ];
  },
  async headers() {
    return [
      // Static assets keep their file names, so use a day-long cache with background revalidation (not "immutable").
      { source: "/img/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
      { source: "/:file(style|detail|extras|icons|search).css", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
      { source: "/custom.js", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
};
export default nextConfig;
