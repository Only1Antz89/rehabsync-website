import { createPageMetadata } from "../../lib/seo";
import Dashboard from "../components/Dashboard";

export const metadata = createPageMetadata({
  title: "RehabSync Admin Workspace Product Demo",
  description: "Interactive demonstration of the RehabSync clinic administration workspace.",
  path: "/admin",
  noIndex: true,
});

export default function AdminPage() {
  return <Dashboard role="admin" />;
}
