import { createPageMetadata } from "../../lib/seo";
import Dashboard from "../components/Dashboard";

export const metadata = createPageMetadata({
  title: "RehabSync Consultant Workspace Product Demo",
  description: "Interactive demonstration of the RehabSync consultant workspace.",
  path: "/consultant",
  noIndex: true,
});

export default function ConsultantPage() {
  return <Dashboard role="consultant" />;
}
