import type { Metadata } from "next";
import Dashboard from "../components/Dashboard";

export const metadata: Metadata = {
  title: "Consultant Dashboard",
  description: "RehabSync consultant dashboard demonstration.",
};

export default function ConsultantPage() {
  return <Dashboard role="consultant" />;
}
