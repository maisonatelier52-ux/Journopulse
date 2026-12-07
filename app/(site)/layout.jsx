import Script from "next/script";
import HeadAssets from "@/components/HeadAssets";
import SiteTail from "@/components/generated/SiteTail";
import "./site-inline.css";

export const metadata = {
  metadataBase: new URL("https://www.journopulse.com"),
  icons: { icon: "/img/Group8 (1).svg" },
};

const themeInit = `document.body.setAttribute('data-theme', 'default');`;

const coreParams = `window.journopulseCoreParams = window.journopulseCoreParams || { ajaxurl: '', nonce: '', isLoggedIn: false };`;

export default function SiteLayout({ children }) {
  return (
    <html lang="en-US">
      <head>
        <HeadAssets />
      </head>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeInit + coreParams }} />
        {children}
        <SiteTail />
        <Script src="/custom.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
