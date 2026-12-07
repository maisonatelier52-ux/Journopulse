import StaticShell from "@/components/StaticShell";
import PolicyPage from "@/components/PolicyPage";
import { metadataFor, JsonLd } from "@/lib/seo";
import "@/styles/static-base.css";

export const metadata = metadataFor("/advertising-policy");

export default function Page() {
  return (
    <StaticShell>
      <JsonLd route="/advertising-policy" />
      <PolicyPage kicker="Transparency" title="Advertising & Sponsored Policy" intro="JournoPulse is currently configured without display-ad placements, ad banners or sponsored-content modules on the website." sections={[
        { heading: "Current website status", body: "The current website presentation does not display advertising units, sponsored placements, affiliate banners or reserved ad spaces. Editorial pages are intended to present reporting without commercial interruptions." },
        { heading: "If commercial content is introduced", body: "Any future paid placement, sponsorship, affiliate relationship or partner-supported material must be clearly and prominently identified so readers can distinguish it from independent newsroom reporting. Commercial support must not determine editorial coverage, headlines, conclusions or corrections." },
        { heading: "Editorial independence", body: "Editorial decisions remain separate from commercial decisions. Payment or sponsorship must not guarantee coverage, favorable treatment, a particular conclusion or control over published journalism." },
        { heading: "Reader questions", body: "Readers may raise questions about a possible commercial relationship or disclosure through the Contact page. JournoPulse should review the specific page or material identified and respond with relevant clarification." }
      ]} />
    </StaticShell>
  );
}
