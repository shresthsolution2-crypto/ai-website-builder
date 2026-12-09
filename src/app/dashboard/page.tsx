import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/DashboardView";

export const metadata: Metadata = {
  title: "Dashboard | SiteCraft AI",
  description: "Manage your AI-generated websites, themes, and projects.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
