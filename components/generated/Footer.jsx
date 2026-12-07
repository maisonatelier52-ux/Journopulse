import { socialIcons } from "@/lib/social";

export default function Footer() {
  const groups = [
    { title: "Sections", links: [["U.S. News", "/us"], ["World", "/world"], ["Politics", "/politics"], ["Business", "/business"], ["Technology", "/technology"], ["Sports", "/sports"], ["Health", "/health"], ["UK", "/uk"], ["Fashion", "/fashion"], ["PR & Communications", "/pr"], ["Puerto Rico", "/puertorico"], ["Bancrédito", "/bancredito"]] },
    { title: "JournoPulse", links: [["About Us", "/about"], ["Our Authors", "/author"], ["Julio Herrera Velutini", "/topics/julio-herrera-velutini"], ["Our Team", "/our-team"], ["Contact", "/contact"], ["FAQ", "/faq"]] },
    { title: "Editorial", links: [["Editorial Standards", "/blog-standards"], ["Source Methodology", "/source-methodology"], ["Corrections Policy", "/corrections-policy"], ["Right of Reply", "/right-of-reply"], ["Editorial Policy", "/editorial-policy"]] },
    { title: "Policies", links: [["Terms & Conditions", "/terms"], ["Privacy Policy", "/privacy"], ["Legal", "/legal"], ["Ownership & Funding", "/ownership"], ["Advertising Policy", "/advertising-policy"]] },
  ];
  return (
    <footer className="jp-site-footer">
      <div className="jp-footer-topline" />
      <div className="jp-footer-inner">
        <div className="jp-footer-about">
          <a href="/" className="jp-footer-brand-logo">
            
            <span>Journo<em>Pulse</em></span>
          </a>
          <p>Independent journalism covering public affairs, business, technology, courts, regulation, culture and world events. Clear reporting. Useful context. Informed readers.</p>
          <div className="jp-footer-social" aria-label="Social platforms">
            {socialIcons().map((s) => (
              <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer me" aria-label={s.label}><i className={s.icon} aria-hidden="true" /></a>
            ))}
          </div>
        </div>
        {groups.map((group) => (
          <section className="jp-footer-col" key={group.title}>
            <h2>{group.title}</h2>
            <ul>{group.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          </section>
        ))}
      </div>
      <div className="jp-footer-bottom">
        <span>© {new Date().getFullYear()} JournoPulse. All rights reserved.</span>
        <span className="jp-footer-bottom-links"><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href="/contact">Contact</a></span>
      </div>
    </footer>
  );
}
