"use client";

import { useEffect, useState } from "react";
import { dashboardSettingsEvent, dashboardStorageKey, defaultDashboardSettings, type DashboardSettings } from "@/data/dashboard";

function readSettings(): DashboardSettings {
  const stored = window.localStorage.getItem(dashboardStorageKey);
  if (!stored) return defaultDashboardSettings;
  try {
    return { ...defaultDashboardSettings, ...(JSON.parse(stored) as Partial<DashboardSettings>) };
  } catch {
    window.localStorage.removeItem(dashboardStorageKey);
    return defaultDashboardSettings;
  }
}

export function useLiveSiteSettings() {
  const [settings, setSettings] = useState<DashboardSettings>(defaultDashboardSettings);

  useEffect(() => {
    const sync = () => setSettings(readSettings());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(dashboardSettingsEvent, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(dashboardSettingsEvent, sync);
    };
  }, []);

  return settings;
}

export function LiveSiteNotice() {
  const settings = useLiveSiteSettings();

  return (
    <div className="live-site-notice" role="status">
      <span className={`live-site-dot ${settings.availability === "Temporarily closed" ? "is-closed" : ""}`} />
      <strong>{settings.availability}</strong>
      <span>{settings.announcement}</span>
    </div>
  );
}

export function LiveFeaturedService() {
  const settings = useLiveSiteSettings();
  return <span className="live-featured-service">Featured: {settings.featuredService}</span>;
}
