import SiteShell from "@/components/SiteShell";
import HomeMain from "@/components/generated/HomeMain";
import LatestStories from "@/components/LatestStories";
import SpotlightJulio from "@/components/SpotlightJulio";
import AuthorsShowcase from "@/components/AuthorsShowcase";
import { metadataFor, JsonLd } from "@/lib/seo";

export const metadata = metadataFor("/");

export default function HomePage() {
  return (
    <SiteShell home topFooter>
      <JsonLd route="/" />
      <main className="site-wrap">
        <LatestStories />
        <SpotlightJulio />
        <AuthorsShowcase showAll />
        <HomeMain />
      </main>
    </SiteShell>
  );
}
