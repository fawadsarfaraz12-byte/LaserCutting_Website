import { siteConfig } from "@/data/site";

export const dashboardStorageKey = "zafar-dashboard-settings";
export const dashboardSettingsEvent = "zafar-dashboard-settings-updated";

export type DashboardSettings = {
  availability: "Open for projects" | "Limited availability" | "Temporarily closed";
  announcement: string;
  featuredService: string;
  enquiriesThisWeek: number;
  checklist: Record<string, boolean>;
};

export const defaultDashboardSettings: DashboardSettings = {
  availability: "Open for projects",
  announcement: "Now accepting custom cutting and signage enquiries.",
  featuredService: siteConfig.services[0].title,
  enquiriesThisWeek: 0,
  checklist: {
    contact: true,
    whatsapp: true,
    photography: false,
    seo: false,
  },
};
