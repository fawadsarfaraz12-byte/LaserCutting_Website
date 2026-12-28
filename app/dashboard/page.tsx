import type { Metadata } from "next";
import { DashboardPanel } from "@/components/DashboardPanel";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Dashboard",
  description: `Website dashboard for ${siteConfig.business.name}.`,
};

export default function DashboardPage() {
  return <main className="dashboard-page"><DashboardPanel /></main>;
}
