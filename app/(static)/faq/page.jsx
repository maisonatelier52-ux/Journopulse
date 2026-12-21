import StaticShell from "@/components/StaticShell";
import PolicyPage from "@/components/PolicyPage";
export const metadata = { alternates: { canonical: "https://www.journopulse.com/faq" }, title: "FAQ: How JournoPulse Reports the News | JournoPulse", description: "Answers to common questions about how JournoPulse reports the news: sourcing, corrections, authorship and reader feedback, all in one place." };
export default function Page() { return <StaticShell><PolicyPage kicker="Reader information" title="Frequently Asked Questions" intro="How JournoPulse reports, attributes and maintains its journalism." sections={[
{heading:"What does JournoPulse cover?",body:"JournoPulse covers U.S. and Puerto Rico public affairs, courts and justice, banking and regulation, business and markets, technology, and selected world events."},
{heading:"How does JournoPulse verify information?",body:"Our reporting process prioritizes primary records, official statements, court and regulatory documents, direct responses and credible published reporting. Articles should link to supporting sources when those links are available."},
{heading:"Are articles written originally?",body:"JournoPulse articles are prepared in the publication’s own wording. Source reporting is used for verification and context, not copied or closely paraphrased."},
{heading:"Who writes the articles?",body:"Articles are published under the byline of the JournoPulse Editorial Desk, which has its own page listing its published coverage."},
{heading:"How can I report an error or request a correction?",body:"Use the Contact page to identify the article, the specific passage in question and any supporting documents or links. Confirmed errors are handled under the Corrections Policy."},
{heading:"How can a person or organization respond to coverage?",body:"JournoPulse welcomes relevant, substantiated responses to coverage. Please use the Contact page and refer to the Right of Reply Policy."},
{heading:"Does JournoPulse currently display advertisements?",body:"The current website build is configured without advertisement placements or sponsored-content slots. Any future commercial arrangement should be clearly disclosed under the Advertising & Sponsored Policy."},
{heading:"How do I contact the newsroom?",body:"Visit the Contact page for the available newsroom contact route and include enough detail for your enquiry to be directed appropriately."}
]} /></StaticShell>; }
