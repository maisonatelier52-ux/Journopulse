import Header from "./generated/Header";
import Footer from "./generated/Footer";
export default function StaticShell({ children }) { return <div className="site-outer"><Header />{children}<Footer /></div>; }
