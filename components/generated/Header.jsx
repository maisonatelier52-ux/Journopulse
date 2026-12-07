import SearchForm from "@/components/SearchForm";
import HeaderDate from "@/components/HeaderDate";
import { socialIcons } from "@/lib/social";
 export default function Header() {
  return (
    <>
      <header id="site-header" className="header-wrap rb-section header-5 header-fw style-tb-shadow-border has-quick-menu jp-header jp-header-v2">
        <div className="jp-topbar">
          <div className="jp-topbar-inner">
            <div className="jp-topbar-left">
              <HeaderDate />
              <span className="jp-topbar-sep" aria-hidden="true"></span>
              <span className="jp-follow-label">Follow Us:</span>
              <div className="jp-header-social jp-topbar-social" aria-label="JournoPulse social platforms">
                {socialIcons().map((s) => (
                  <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer me" aria-label={s.label} title={s.label}><i className={s.icon} aria-hidden="true"></i></a>
                ))}
              </div>
            </div>
            <a href="/" className="jp-compact-brand" title="JournoPulse" aria-label="JournoPulse home">
              <span className="jp-compact-logo"><span>Journo</span><em>Pulse</em></span>
              <span className="jp-brand-tagline">Independent journalism. Clear perspectives. Informed readers.</span>
            </a>
          <div className="jp-topbar-right">
              {/* <span className="jp-trust-tag"><em>Trusted News. Always.</em></span> */}
              <span className="jp-topbar-sep" aria-hidden="true"></span>
              <div className="jp-topbar-search">
                <i className="fa-solid fa-magnifying-glass jp-topbar-search-icon" aria-hidden="true"></i>
                <SearchForm inputId="site-search-1" />
              </div>
              
            </div>
          </div>
        </div>
        <div id="navbar-outer" className="navbar-outer">
          <div id="sticky-holder" className="sticky-holder">
            <div className="navbar-wrap">
              <div className="rb-container edge-padding">
                <div className="navbar-inner">
                  <div className="navbar-center">
                    <nav id="site-navigation" className="main-menu-wrap" aria-label="main menu">
                      <ul id="menu-main" className="main-menu rb-menu large-menu" itemScope itemType="https://www.schema.org/SiteNavigationElement">
                        <li id="menu-item-1655" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-home jp-home-nav menu-item-1655">
                          <a href="/">
                            <span><i className="fa-solid fa-house jp-home-icon" aria-hidden="true"></i>Home</span>
                          </a>
                        </li>
                        <li id="menu-item-1578" className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1578 menu-item-has-children menu-has-child-mega is-child-wide mega-hierarchical">
                          <a href="/us">
                            <span>
                              U.S. News
                            </span>
                           
                          </a>
                          <div className="mega-dropdown is-mega-category">
                            <div className="rb-container edge-padding">
                              <div className="mega-dropdown-inner">
                                <div className="mega-col mega-col-intro">
                                  <div className="h3">
                                    <a className="p-url" href="#">
                                      U.S News
                                    </a>
                                  </div>
                                  <div className="category-hero-wrap">
                                    <div className="category-hero-item">
                                      <div className="category-hero-item-inner">
                                        <img loading="lazy" decoding="async" src="/img/illustrations/northeast-us-recovers-severe-storm-flight-delays-school-closures.webp" alt="" />
                                      </div>
                                    </div>
                                    <div className="category-hero-item">
                                      <div className="category-hero-item-inner">
                                        <img loading="lazy" decoding="async" src="/img/illustrations/northeast-us-recovers-severe-storm-flight-delays-school-closures.webp" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                  <div className="cbox-description">
                                    The Northeast US recovers from a severe storm that caused aircraft delays and school closures.
                                  </div>
                                  <a className="mega-link p-readmore" href="/us">
                                    <span>
                                      Show More
                                    </span>
                                  </a>
                                </div>
                                <div className="mega-col mega-col-trending">
                                  <div className="mega-header">
                                    <i className="rbi rbi-trending" aria-hidden="true"></i>
                                    <span className="h4">
                                      Top News
                                    </span>
                                  </div>
                                  <div id="mega-listing-trending-1578" className="block-wrap block-small block-list block-list-small-2 rb-columns rb-col-1 meta-s-default">
                                    <div className="block-inner">
                                      <div className="p-wrap p-small p-list-small-2" data-pid="56">
                                        <div className="feat-holder">
                                          <div className="p-featured ratio-v1">
                                            <a className="p-flink" href="/us/us-supreme-court-hear-exxon-suncor-bid-toss-boulders-climate-suit" title={"Supreme Court to Hear Oil Firms’ Appeals in Climate Lawsuits.Top Court Takes Up Oil Climate Case."}>
                                              <img loading="lazy" width="150" height="150" src="/img/illustrations/us-supreme-court-hear-exxon-suncor-bid-toss-boulders-climate-suit.webp" className="featured-img wp-post-image" alt="" decoding="async" />
                                            </a>
                                          </div>
                                        </div>
                                        <div className="p-content">
                                          <div className="entry-title h4 is-p-protected">
                                            <a className="p-url" href="/us/us-supreme-court-hear-exxon-suncor-bid-toss-boulders-climate-suit" rel="bookmark">
                                              {" "}Supreme Court to Hear Oil Firms’ Appeals in Climate Lawsuits.Top Court Takes Up Oil Climate Case{" "}
                                            </a>
                                          </div>
                                          <div className="p-meta">
                                            <div className="meta-inner is-meta">
                                              <div className="meta-el meta-update">
                                                <time className="updated" dateTime="2022-04-07T11:19:53+00:00">
                                                  March 05, 26
                                                </time>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="p-wrap p-small p-list-small-2" data-pid="199">
                                        <div className="feat-holder">
                                          <div className="p-featured ratio-v1">
                                            <a className="p-flink" href="/us/southern-california-officials-trying-to-prevent-explosion-or-leak-from-damaged-chemical-tank" title={"Authorities in Southern California are attempting to stop a chemical tank explosion or leak."}>
                                              <img loading="lazy" width="150" height="150" src="/img/illustrations/southern-california-officials-trying-to-prevent-explosion-or-leak-from-damaged-chemical-tank.webp" className="featured-img wp-post-image" alt="" decoding="async" />
                                            </a>
                                          </div>
                                        </div>
                                        <div className="p-content">
                                          <div className="entry-title h4">
                                            <a className="p-url" href="/us/southern-california-officials-trying-to-prevent-explosion-or-leak-from-damaged-chemical-tank" rel="bookmark">{"Authorities in Southern California are attempting to stop a chemical tank explosion or leak."}</a>
                                          </div>
                                          <div className="p-meta">
                                            <div className="meta-inner is-meta">
                                              <div className="meta-el meta-update">
                                                <time className="updated" dateTime="2026-05-25T14:03:00+00:00">May 25, 26</time>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="p-wrap p-small p-list-small-2" data-pid="216">
                                        <div className="feat-holder">
                                          <div className="p-featured ratio-v1">
                                            <a className="p-flink" href="/us/aml-compliance-frameworks" title={"Following the case closure, Bancrédito Holding is shifting its focus toward rebuilding its compliance infrastructure in line with U.S. regulatory expectations."}>
                                              <img loading="lazy" width="150" height="150" src="/img/illustrations/aml-compliance-frameworks.webp" className="featured-img wp-post-image" alt="" decoding="async" />
                                            </a>
                                          </div>
                                        </div>
                                        <div className="p-content">
                                          <div className="entry-title h4">
                                            <a className="p-url" href="/us/aml-compliance-frameworks" rel="bookmark">{"Following the case closure, Bancrédito Holding is shifting its focus toward rebuilding its compliance infrastructure in line with U.S. regulatory expectations."}</a>
                                          </div>
                                          <div className="p-meta">
                                            <div className="meta-inner is-meta">
                                              <div className="meta-el meta-update">
                                                <time className="updated" dateTime="2026-05-06T14:03:00+00:00">May 06, 26</time>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="mega-col mega-col-latest">
                                  <div className="mega-header">
                                    <i className="rbi rbi-clock" aria-hidden="true"></i>
                                    <span className="h4">
                                      Latest News
                                    </span>
                                  </div>
                                  <div id="mega-listing-latest-1578" className="block-wrap block-small block-list block-list-small-1 bottom-border is-b-border-gray no-last-bb meta-s-default">
                                    <div className="block-inner">
                                      <div className="p-wrap p-small p-list-small-1" data-pid="56">
                                        <div className="p-content">
                                          <div className="entry-title h4 is-p-protected">
                                            <a className="p-url" href="/us/asset-recovery-strategies-financial-institutions" rel="bookmark">{"Retail investors are not the only ones leaving the most damaged funds in private credit."}</a>
                                          </div>
                                          <div className="p-meta">
                                            <div className="meta-inner is-meta">
                                              <div className="meta-el meta-update">
                                                <time className="updated" dateTime="2026-05-05T14:03:00+00:00">May 05, 26</time>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="p-wrap p-small p-list-small-1" data-pid="199">
                                        <div className="p-content">
                                          <div className="entry-title h4">
                                            <a className="p-url" href="/politics/florida-polls-open-2026-governor-race-successor-ron-desantis" rel="bookmark">{"Live updates: Polls open in Florida as state seeks a successor to Gov. Ron DeSantis."}</a>
                                          </div>
                                          <div className="p-meta">
                                            <div className="meta-inner is-meta">
                                              <div className="meta-el meta-update">
                                                <time className="updated" dateTime="2026-08-18T14:03:00+00:00">Aug 18, 26</time>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="p-wrap p-small p-list-small-1" data-pid="216">
                                        <div className="p-content">
                                          <div className="entry-title h4">
                                            <a className="p-url" href="/us/fact-focus-us-israel-strike-iran-false-images-circulate" rel="bookmark">
                                              {" "}FACT FOCUS: After the US and Israel strike Iran, false pictures circulate.
                                            </a>
                                          </div>
                                          <div className="p-meta">
                                            <div className="meta-inner is-meta">
                                              <div className="meta-el meta-update">
                                                <time className="updated" dateTime="2022-04-07T09:43:08+00:00">
                                                  March 05, 26
                                                </time>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="p-wrap p-small p-list-small-1" data-pid="43">
                                        <div className="p-content">
                                          <div className="entry-title h4">
                                            <a className="p-url" href="/fashion/fashion-week-siriano-inaugural-collection-fantasy-surrealism" rel="bookmark">
                                              {" "}Fashion week: Siriano's inaugural collection is infused with "fantasy" and "surrealism."
                                            </a>
                                          </div>
                                          <div className="p-meta">
                                            <div className="meta-inner is-meta">
                                              <div className="meta-el meta-update">
                                                <time className="updated" dateTime="2022-04-07T09:40:40+00:00">
                                                  March 05, 26
                                                </time>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </li>
                        <li id="menu-item-1577" className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1577 menu-item-has-children menu-has-child-mega is-child-wide">
                          <a href="/technology">
                            <span>
                              Technology
                            </span>
                          </a>
                          <div className="mega-dropdown is-mega-category">
                            <div className="rb-container edge-padding">
                              <div className="mega-dropdown-inner">
                                <div className="mega-header mega-header-fw">
                                  <span className="h4">
                                    Technology
                                  </span>
                                  <a className="mega-link is-meta" href="/technology">
                                    <span>
                                      Show More
                                    </span>
                                    <i className="rbi rbi-cright" aria-hidden="true"></i>
                                  </a>
                                </div>
                                <div id="mega-listing-1577" className="block-wrap block-small block-grid block-grid-small-1 rb-columns rb-col-5 is-gap-10 meta-s-default">
                                  <div className="block-inner">
                                    <div className="p-wrap p-grid p-grid-small-1" data-pid="1350">
                                      <div className="feat-holder">
                                        <div className="p-featured">
                                          <a className="p-flink" href="/technology/artemis-ii-crew-reunited-with-moonship-after-three-months" title={"Three months after their historic mission, the Artemis II crew are reunited with their moonship."}>
                                            <img loading="lazy" width="330" height="220" src="/img/illustrations/artemis-ii-crew-reunited-with-moonship-after-three-months.webp" className="featured-img wp-post-image" alt="" decoding="async" />
                                          </a>
                                        </div>
                                      </div>
                                      <div className="p-content">
                                        <div className="entry-title h4">
                                          <a className="p-url" href="/technology/artemis-ii-crew-reunited-with-moonship-after-three-months" rel="bookmark">{"Three months after their historic mission, the Artemis II crew are reunited with their moonship."}</a>
                                        </div>
                                        <div className="p-meta has-bookmark">
                                          <div className="meta-inner is-meta">
                                            <div className="meta-el meta-date">
                                              <time className="date published" dateTime="2026-07-09T14:03:00+00:00">Jul 09, 26</time>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="p-wrap p-grid p-grid-small-1" data-pid="1079">
                                      <div className="feat-holder">
                                        <div className="p-featured">
                                          <a className="p-flink" href="/technology/why-americans-love-iphones-but-wish-they-didnt-need-them" title={"Americans love their iPhones though sometimes they wish they could live without them."}>
                                            <img loading="lazy" width="330" height="220" src="/img/illustrations/why-americans-love-iphones-but-wish-they-didnt-need-them.webp" className="featured-img wp-post-image" alt="" decoding="async" />
                                          </a>
                                        </div>
                                      </div>
                                      <div className="p-content">
                                        <div className="entry-title h4">
                                          <a className="p-url" href="/technology/why-americans-love-iphones-but-wish-they-didnt-need-them" rel="bookmark">
                                            {" "}Americans love their iPhones though sometimes they wish they could live without them..{" "}
                                          </a>
                                        </div>
                                        <div className="review-meta is-meta is-rstyle-0 type-score has-bookmark">
                                          <div className="review-meta-inner">
                                            <span className="rline-wrap">
                                              <span className="rline activated"></span>
                                              <span className="rline activated"></span>
                                              <span className="rline activated"></span>
                                              <span className="rline activated"></span>
                                              <span className="rline activated"></span>
                                            </span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="p-wrap p-grid p-grid-small-1" data-pid="163">
                                      <div className="feat-holder">
                                        <div className="p-featured">
                                          <a className="p-flink" href="/technology/trump-tariffs-us-stocks-plummet-ai-losers" title={"Trump's increased tariffs cause US stocks to plummet, as investors dump possible AI losers.."}>
                                            <img loading="lazy" width="330" height="220" src="/img/illustrations/trump-tariffs-us-stocks-plummet-ai-losers.webp" className="featured-img wp-post-image" alt="" decoding="async" />
                                          </a>
                                        </div>
                                      </div>
                                      <div className="p-content">
                                        <div className="entry-title h4">
                                          <a className="p-url" href="/technology/trump-tariffs-us-stocks-plummet-ai-losers" rel="bookmark">
                                            {" "}Trump's increased tariffs cause US stocks to plummet, as investors dump possible AI losers.
                                          </a>
                                        </div>
                                        <div className="p-meta has-bookmark">
                                          <div className="meta-inner is-meta">
                                            <div className="meta-el meta-date">
                                              <time className="date published" dateTime="2021-09-08T08:01:50+00:00">
                                                March 05, 26
                                              </time>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="p-wrap p-grid p-grid-small-1" data-pid="155">
                                      <div className="feat-holder">
                                        <div className="p-featured">
                                          <a className="p-flink" href="/technology/india-joins-us-effort-safe-technologies-supply-chains" title={"India joins the US-led effort to create supply chains for safe technologies.."}>
                                            <img loading="lazy" width="330" height="220" src="/img/illustrations/india-joins-us-effort-safe-technologies-supply-chains.webp" className="featured-img wp-post-image" alt="" decoding="async" />
                                          </a>
                                        </div>
                                      </div>
                                      <div className="p-content">
                                        <div className="entry-title h4">
                                          <a className="p-url" href="/technology/india-joins-us-effort-safe-technologies-supply-chains" rel="noopener nofollow">
                                            {" "}India joins the US-led effort to create supply chains for safe technologies.{" "}
                                          </a>
                                        </div>
                                        
                                      </div>
                                    </div>
                                    <div className="p-wrap p-grid p-grid-small-1" data-pid="1316">
                                      <div className="feat-holder">
                                        <div className="p-featured">
                                          <a className="p-flink" href="/technology/love-my-woke-pope-leo-first-encyclical-viral-papal-approach" title={"Love my woke pope': Why Leo’s first encyclical went viral and how it speaks to his papal approach."}>
                                            <img loading="lazy" width="330" height="220" src="/img/illustrations/love-my-woke-pope-leo-first-encyclical-viral-papal-approach.webp" className="featured-img wp-post-image" alt="" decoding="async" />
                                          </a>
                                        </div>
                                      </div>
                                      <div className="p-content">
                                        <div className="entry-title h4">
                                          <a className="p-url" href="/technology/love-my-woke-pope-leo-first-encyclical-viral-papal-approach" rel="bookmark">{"Love my woke pope': Why Leo’s first encyclical went viral and how it speaks to his papal approach."}</a>
                                        </div>
                                        <div className="p-meta has-bookmark">
                                          <div className="meta-inner is-meta">
                                            <div className="meta-el meta-date">
                                              <time className="date published" dateTime="2026-06-02T14:03:00+00:00">Jun 02, 26</time>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </li>
                        <li id="menu-item-1588" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-1588">
                          <a href="/business">
                            <span>
                              Business
                            </span>
                          </a>
                          <ul className="sub-menu"><li className="menu-item"><a href="/banking-regulation"><span>Banking &amp; Regulation</span></a></li><li className="menu-item"><a href="/economy-markets"><span>Economy &amp; Markets</span></a></li></ul>
                        </li>
                        <li className="menu-item menu-item-type-custom menu-item-object-custom"><a href="/pr"><span>PR &amp; Communications</span></a></li>
                        <li id="menu-item-1594" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-1594">
                          <a href="/politics">
                            <span>
                              Politics
                            </span>
                          </a>
                          <ul className="sub-menu"><li className="menu-item"><a href="/courts-justice"><span>Courts &amp; Justice</span></a></li></ul>
                        </li>
                        <li id="menu-item-1789" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-1789">
                          <a href="/world">
                            <span>
                              World
                            </span>
                          </a>
                        </li>
                        <li id="menu-item-1789" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-1789">
                          <a href="/puertorico">
                            <span>
                              Puerto Rico
                            </span>
                          </a>
                        </li>
                        <li id="menu-item-1789" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-1789">
                          <a href="/bancredito">
                            <span>
                              Bancredito
                            </span>
                          </a>
                        </li>
                        <li id="menu-item-1769" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-1769">
                          <a href="/about">
                            <span>
                              <i className="menu-item-icon " aria-hidden="true"></i>
                              About Us
                            </span>
                          </a>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
            <div id="header-mobile" className="header-mobile mh-style-shadow">
              <div className="header-mobile-wrap">
                <div className="mbnav mbnav-center edge-padding">
                  <div className="navbar-left">
                    <div className="mobile-toggle-wrap">
                      <a href="#" className="mobile-menu-trigger" role="button" rel="nofollow" aria-label="Open mobile menu">
                        <span className="burger-icon">
                          <span></span>
                          <span></span>
                          <span></span>
                        </span>
                      </a>
                    </div>
                  </div>
                  <div className="navbar-center">
                    <div className="logo-wrap site-branding">
                      <a href="/" className="logo text-logo" title="JournoPulse">
                        <span className="logo-texts">
                          <span className="logo-journo">
                            Journo
                          </span>
                          <span className="logo-pulse">
                            Pulse
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>
                  <div className="navbar-right">
                    
                  </div>
                </div>
                <div className="mobile-qview">
                  <ul id="menu-mobile-quick-access-1" className="mobile-qview-inner">
                    <li className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1542">
                      <a href="/us">
                        <span>
                          U.S. News
                        </span>
                      </a>
                    </li>
                    <li className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1447">
                      <a href="/technology">
                        <span>
                          Technology
                        </span>
                      </a>
                    </li>
                    <li className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1543">
                      <a href="/business">
                        <span>
                          Business
                        </span>
                      </a>
                    </li><li className="menu-item"><a href="/banking-regulation"><span>Banking &amp; Regulation</span></a></li><li className="menu-item"><a href="/economy-markets"><span>Economy &amp; Markets</span></a></li>
                    <li className="menu-item"><a href="/pr"><span>PR &amp; Communications</span></a></li>
                    <li className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1544">
                      <a href="/politics">
                        <span>
                          Politics
                        </span>
                      </a>
                    </li><li className="menu-item"><a href="/courts-justice"><span>Courts &amp; Justice</span></a></li>
                    <li className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1545">
                      <a href="/world">
                        <span>
                          World News
                        </span>
                      </a>
                    </li>
                    <li id="menu-item-1789" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-1789">
                      <a href="/puertorico">
                        <span>
                          Puerto Rico
                        </span>
                      </a>
                    </li>
                    <li id="menu-item-1789" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-1789">
                      <a href="/bancredito">
                        <span>
                          Bancredito
                        </span>
                      </a>
                    </li>
                    <li className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1546">
                      <a href="/about">
                        <span>
                          About Us
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mobile-collapse">
                <div className="collapse-holder">
                  <div className="collapse-inner">
                    <div className="mobile-search-form edge-padding">
                      <div className="header-search-form is-form-layout">
                        <span className="h5">
                          Search
                        </span>
                        <SearchForm inputId="site-search-2" />
                      </div>
                    </div>
                    <nav className="mobile-menu-wrap edge-padding">
                      <ul id="mobile-menu" className="mobile-menu">
                        <li id="menu-item-1832" className="menu-item menu-item-type-custom menu-item-object-custom current-menu-ancestor current-menu-parent menu-item-has-children menu-item-1832">
                          <a href="#">
                            <span></span>
                          </a>
                          <ul className="sub-menu">
                            <li id="menu-item-1833" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-home menu-item-1833">
                              <a href="/">
                                <span>
                                  Home{" "}
                                </span>
                              </a>
                            </li>
                          </ul>
                        </li>
                        <li id="menu-item-1547" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-1547">
                          <a href="#">
                            <span>
                              Categories
                            </span>
                          </a>
                          <ul className="sub-menu">
                            <li id="menu-item-1548" className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1548">
                              <a href="/us">
                                <span>
                                  U.S. News
                                </span>
                              </a>
                            </li>
                            <li id="menu-item-1549" className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1549">
                              <a href="/technology">
                                <span>
                                  Technology
                                </span>
                              </a>
                            </li>
                            <li id="menu-item-1550" className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1550">
                              <a href="/business">
                                <span>
                                  Business
                                </span>
                              </a>
                            </li>
                            <li className="menu-item"><a href="/pr"><span>PR &amp; Communications</span></a></li>
                            <li id="menu-item-1551" className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1551">
                              <a href="/politics">
                                <span>
                                  Politics
                                </span>
                              </a>
                            </li>
                            <li id="menu-item-1552" className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1552">
                              <a href="/world">
                                <span>
                                  World
                                </span>
                              </a>
                            </li>
                            <li id="menu-item-1789" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-1789">
                              <a href="/puertorico">
                                <span>
                                  Puerto Rico
                                </span>
                              </a>
                            </li>
                            <li id="menu-item-1789" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-1789">
                              <a href="/bancredito">
                                <span>
                                  Bancredito
                                </span>
                              </a>
                            </li>
                            <li id="menu-item-1553" className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-1553">
                              <a href="/about">
                                <span>
                                  About us
                                </span>
                              </a>
                            </li>
                          </ul>
                        </li>
                        <li id="menu-item-1557" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-1557">
                          <a href="/terms">
                            <span>
                              Terms and conditions
                            </span>
                          </a>
                          <ul className="sub-menu">
                            <li id="menu-item-1603" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-1603">
                              <a href="/privacy">
                                <span>
                                  Privacy policy
                                </span>
                              </a>
                            </li>
                            <li id="menu-item-1604" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-1604">
                              <a href="/contact">
                                <span>
                                  Contact us
                                </span>
                              </a>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </nav>
                    <div className="collapse-sections">
                      <div className="mobile-login">
                        <span className="mobile-login-title h6">
                          {" "}Have an existing account?{" "}
                        </span>
                        {" "}
                        <a href="#" className="login-toggle is-login is-btn" rel="nofollow">
                          Sign In
                        </a>
                      </div>
                      <div className="mobile-socials">
                        <span className="mobile-social-title h6">
                          Follow US
                        </span>
                        {" "}
                        <a className="social-link-facebook" aria-label="Facebook" data-title="Facebook" href="https://www.facebook.com/sharer/sharer.php?u=https://www.journopulse.com/" target="_blank" rel="noopener nofollow">
                          <img width="24" height="24" src="/img/icons/facebook.svg" alt="facebook-new" />
                        </a>
                        {" "}
                        
                        
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
