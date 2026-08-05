import type { Metadata } from "next";
import Dashboard from "../components/Dashboard";

export const metadata: Metadata = {
  title: "Client Dashboard",
  description: "RehabSync client dashboard demonstration.",
};

export default function ClientPage() {
  return <Dashboard role="client" />;
}
