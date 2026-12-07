import { permanentRedirect } from "next/navigation";

// The Correspondents page was merged into the Authors directory.
export default function CorrespondentsRedirect() {
  permanentRedirect("/author");
}
