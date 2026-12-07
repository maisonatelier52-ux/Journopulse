import Header from "./generated/Header";
import HomeHeader from "./generated/HomeHeader";
import Footer from "./generated/Footer";

export default function SiteShell({ home = false, children }) {
  return <div className="site-outer">{home ? <HomeHeader /> : <Header />}{children}<Footer /></div>;
}
