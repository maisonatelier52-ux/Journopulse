import SiteShell from "@/components/SiteShell";

const URL = "https://www.journopulse.com/careers";
const DESC = "Work with JournoPulse: how to pitch stories, apply to write or edit, and the standards we expect from everyone who reports for us. Read before you apply.";
export const metadata = {
  title: "Careers and Contributors | JournoPulse",
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { type: "website", siteName: "JournoPulse", title: "Careers and Contributors | JournoPulse", description: DESC, url: URL },
  twitter: { card: "summary", title: "Careers and Contributors | JournoPulse", description: DESC },
};

export default function CareersPage() {
  return (
    <SiteShell topFooter>
      <main className="site-wrap jp-hub">
        <nav className="jp-crumbs" aria-label="Breadcrumb"><a href="/">JournoPulse</a> › <span>Careers</span></nav>
        <header className="jp-hub-head">
          <span className="jp-kicker">Careers</span>
          <h1 className="jp-hub-title">Careers and Contributors</h1>
          <p className="jp-hub-intro">JournoPulse is building a document-driven desk for U.S. and Puerto Rico public affairs, courts, banking regulation and communications.</p>
        </header>
        <article className="jp-prose jp-narrow">
          <h2>Roles we recruit for</h2>
          <ul>
            <li>Puerto Rico and U.S. courts reporters (dockets, rulings, clemency records)</li>
            <li>Banking and regulation reporters (FinCEN, OCIF, SEC filings)</li>
            <li>Economy and markets writers</li>
            <li>Copy editors and fact-checkers</li>
            <li>Data and graphics journalists</li>
          </ul>
          <p>Open positions are announced on this page. If none is listed, you can still introduce yourself through our <a href="/contact">contact page</a> with your CV and two published or sample stories.</p>
          <h2>What we expect</h2>
          <p>Every story needs an attributable source, a precise date and an editor’s sign-off before publication. Read our <a href="/editorial-policy">Editorial Policy</a>, <a href="/source-methodology">Source Methodology</a> and <a href="/corrections-policy">Corrections Policy</a> before applying.</p>
          <h2>Pitching a story</h2>
          <p>Send a short pitch with the news hook, the documents or sources you will use, and the date you can file. We do not publish rewritten wire copy or unattributed claims.</p>
        </article>
      </main>
    </SiteShell>
  );
}
