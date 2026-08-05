import type { Metadata } from "next";
import Dashboard from "../components/Dashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "RehabSync clinic administration dashboard demonstration.",
};

export default function AdminPage() {
  return <Dashboard role="admin" />;
}
