import { createPageMetadata } from "../../lib/seo";
import Dashboard from "../components/Dashboard";

export const metadata = createPageMetadata({
  title: "RehabSync Client Workspace Product Demo",
  description: "Interactive demonstration of the RehabSync client workspace.",
  path: "/client",
  noIndex: true,
});

export default function ClientPage() {
  return <Dashboard role="client" />;
}
