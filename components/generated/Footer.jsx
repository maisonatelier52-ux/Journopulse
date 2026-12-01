export default function Footer() {
  return (
    <>
      <footer style={{backgroundColor: "black"}}>
        {/* <div className="footer-explore">
          <a className="footer-explore-btn" href="/">Explore the Blog</a>
        </div> */}
        <div className="footer-top">
          <div className="footer-col">
            {/* <div className="footer-logo" style={{fontSize: "32px"}}>
              Journo
              <span style={{color: "red", fontFamily: "'Merriweather', serif"}}>
                Pulse
              </span>
            </div> */}
            <p>
              JournoPulse delivers the latest business, technology, and global news to a growing audience, providing reliable insights and stories that matter.
            </p>
          </div>
          <div className="footer-col">
            <h4 style={{textDecoration: "underline", margin: "2px"}}>
              Sections
            </h4>
            <ul>
              <li>
                <a href="/us">
                  U.S News
                </a>
              </li>
              <li>
                <a href="/technology">
                  Technology
                </a>
              </li>
              <li>
                <a href="/pr"><span>PR &amp; Communications</span></a>
                <a href="/business">
                  Business
                </a>
              </li>
              <li>
                <a href="/politics">
                  Politics
                </a>
              </li>
              <li>
                <a href="/world">
                  World
                </a>
              </li>
              <li><a href="/courts-justice">Courts &amp; Justice</a></li>
              <li><a href="/banking-regulation">Banking &amp; Regulation</a></li>
              <li><a href="/economy-markets">Economy &amp; Markets</a></li>
              <li><a href="/regions">Regions</a></li>
              <li><a href="/careers">Careers</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 style={{textDecoration: "underline", margin: "2px"}}>
              Legal
            </h4>
            <ul>
              <li>
                <a href="/terms">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="/privacy">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/contact">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/about">
                  About Us
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 style={{textDecoration: "underline", margin: "2px"}}>
              News room
            </h4>
            <ul>
              <li>
                <a href="/our-team">
                  Our Team
                </a>
              </li>
              <li>
                <a href="/editorial-policy">
                  Editorial Policy
                </a>
              </li>
              <li>
                <a href="/corrections-policy">
                  Corrections Policy
                </a>
              </li>
              <li>
                <a href="/source-methodology">
                  Source Methodology
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 style={{textDecoration: "underline", margin: "2px"}}>
              Standards
            </h4>
            <ul>
              <li>
                <a href="/ownership">
                  Ownership &amp; Funding
                </a>
              </li>
              <li>
                <a href="/advertising-policy">
                  Advertising Policy
                </a>
              </li>
              <li>
                <a href="/right-of-reply">
                  Right of Reply
                </a>
              </li>
              <li>
                <a href="/corrections-policy">
                  Corrections Policy
                </a>
              </li>
              <li>
                <a href="/legal">
                  Legal
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 style={{textDecoration: "underline", margin: "2px"}}>
              Follow Us
            </h4>
            <ul>
              <li>
                <a href="https://substack.com/@journopulse">
                  Substack
                </a>
              </li>
              <li>
                <a href="https://x.com/journopulse_">
                  Twitter / X
                </a>
              </li>
              <li>
                <a href="https://medium.com/@admin_30375">
                  Medium{" "}
                </a>
              </li>
            </ul>
          </div>
        </div>
        {/* <div className="enterly-news-diff-wrapper">
          <span className="enterly-news-diff-live">
            <span className="enterly-news-diff-dot"></span>
            {" "}LIVE{" "}
          </span>
          {" "}
          <span className="enterly-news-diff-all">
            ALL
          </span>
          <div className="enterly-news-diff-breaking">
            {" "}BREAKING NEWS UPDATES{" "}
          </div>
        </div> */}
        <div className="jp-footer-brand">
          <a href="/" className="jp-footer-brand-logo" aria-label="JournoPulse home">
            <img src="/img/Group8%20(1).svg" alt="JournoPulse logo" width="56" height="56" loading="lazy" decoding="async" />
            <span>Journo<em>Pulse</em></span>
          </a>
          <p>
            JournoPulse is an independent, English-language news site covering U.S. and Puerto Rico public affairs, courts and justice, banking and regulation, business and markets, technology and world events. Every story is dated, attributed to its sources and corrected in the open under our <a href="/editorial-policy">editorial</a> and <a href="/corrections-policy">corrections</a> policies.
          </p>
        </div>
        <div className="footer-bottom">
          {" "}© 2026 JournoPulse. Your Source for Business &amp; Technology News. All Rights Reserved. |{" "}
          <a href="/terms">
            Terms &amp; Conditions
          </a>
          {" "}|{" "}
          <a href="/privacy">
            Privacy Policy
          </a>
        </div>
      </footer>
    </>
  );
}
