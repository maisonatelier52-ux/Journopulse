import PopularNews from "@/components/PopularNews";
import { MostRead, MostCommented } from "@/components/EditorialSections";

export default function Sidebar({ exclude }) {
  return (
    <div className="sidebar-inner jp-sidebar-clean">
      <MostRead exclude={exclude} />
      <MostCommented exclude={exclude} />
      <PopularNews exclude={exclude} />
    </div>
  );
}
