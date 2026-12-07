import SiteShell from "@/components/SiteShell";
import AuthorsShowcase from "@/components/AuthorsShowcase";

export const metadata = {
  title: "Our Authors: JournoPulse Journalists & Editors",
  description: "Meet the JournoPulse authors and editors: their biographies, the sections they cover and every story they have published, from politics to technology.",
  alternates: { canonical: "https://www.journopulse.com/author" },
};

export default function AuthorsPage() {
  return (
    <SiteShell topFooter>
      <main className="site-wrap jp-author-directory jpas-page">
        <AuthorsShowcase as="h1" />
      </main>
    </SiteShell>
  );
}
