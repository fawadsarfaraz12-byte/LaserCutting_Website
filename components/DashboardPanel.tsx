"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, ExternalLink, RotateCcw, Save, Settings2, Sparkles, Users } from "lucide-react";
import { siteConfig } from "@/data/site";
import { dashboardSettingsEvent, dashboardStorageKey, defaultDashboardSettings, type DashboardSettings } from "@/data/dashboard";

const checklistItems = [
  { key: "contact", label: "Business contact details confirmed", note: "Phone, address and location" },
  { key: "whatsapp", label: "WhatsApp number connected", note: "Inquiry handoff is active" },
  { key: "photography", label: "Real project photography added", note: "Replace illustrative visuals" },
  { key: "seo", label: "SEO and social preview reviewed", note: "Metadata and sharing cards" },
] as const;

function normalizeSettings(value: Partial<DashboardSettings>): DashboardSettings {
  return {
    ...defaultDashboardSettings,
    ...value,
    enquiriesThisWeek: Math.max(0, Number(value.enquiriesThisWeek ?? defaultDashboardSettings.enquiriesThisWeek) || 0),
    checklist: { ...defaultDashboardSettings.checklist, ...(value.checklist || {}) },
  };
}

function readSettings() {
  const stored = window.localStorage.getItem(dashboardStorageKey);
  if (!stored) return defaultDashboardSettings;
  try {
    return normalizeSettings(JSON.parse(stored) as Partial<DashboardSettings>);
  } catch {
    window.localStorage.removeItem(dashboardStorageKey);
    return defaultDashboardSettings;
  }
}

export function DashboardPanel() {
  const [settings, setSettings] = useState<DashboardSettings>(defaultDashboardSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(readSettings());
  }, []);

  const completedChecks = useMemo(() => Object.values(settings.checklist).filter(Boolean).length, [settings.checklist]);
  const healthScore = Math.round((completedChecks / checklistItems.length) * 100);

  function updateSettings(next: Partial<DashboardSettings>) {
    setSettings((current) => normalizeSettings({ ...current, ...next }));
    setSaved(false);
  }

  function saveSettings() {
    window.localStorage.setItem(dashboardStorageKey, JSON.stringify(settings));
    window.dispatchEvent(new CustomEvent(dashboardSettingsEvent));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  }

  function resetSettings() {
    setSettings(defaultDashboardSettings);
    window.localStorage.removeItem(dashboardStorageKey);
    window.dispatchEvent(new CustomEvent(dashboardSettingsEvent));
    setSaved(false);
  }

  function toggleChecklist(key: string) {
    updateSettings({ checklist: { ...settings.checklist, [key]: !settings.checklist[key] } });
  }

  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="dashboard-brand"><span className="brand-symbol">Z</span><div><strong>CONTROL ROOM</strong><small>Website operations</small></div></div>
        <nav aria-label="Dashboard navigation">
          <a className="dashboard-nav-item is-active" href="#overview">Overview</a>
          <a className="dashboard-nav-item" href="#website">Website controls</a>
          <a className="dashboard-nav-item" href="#content">Content checklist</a>
        </nav>
        <div className="dashboard-sidebar-note"><span>Environment</span><strong>Browser-connected preview</strong><small>Changes are saved in this browser and reflected on the live site.</small></div>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-header">
          <div><p className="kicker">Admin dashboard</p><h1>Good morning, Zafar.</h1><p>One place to monitor the website and keep the shop information current.</p></div>
          <a className="button button-quiet" href="/" target="_blank" rel="noreferrer">View live site <ExternalLink size={15} /></a>
        </header>

        <section className="dashboard-stats" id="overview" aria-label="Website overview">
          <article className="dashboard-stat"><span><Users size={16} /> Enquiries this week</span><strong>{settings.enquiriesThisWeek}</strong><small>Updated from dashboard controls</small></article>
          <article className="dashboard-stat"><span><Sparkles size={16} /> Website readiness</span><strong>{healthScore}<span className="stat-unit">%</span></strong><small>{completedChecks} of {checklistItems.length} checks complete</small></article>
          <article className="dashboard-stat"><span><Settings2 size={16} /> Services listed</span><strong>{String(siteConfig.services.length).padStart(2, "0")}</strong><small>Read from the live site configuration</small></article>
        </section>

        <section className="dashboard-grid" id="website">
          <div className="dashboard-card dashboard-card-wide">
            <div className="dashboard-card-heading"><div><p className="kicker">Live controls</p><h2>Keep the front door current.</h2></div><span className="status-dot">{saved ? "Changes saved" : "Ready to save"}</span></div>
            <div className="dashboard-form-grid">
              <label>Workshop availability<select value={settings.availability} onChange={(event) => updateSettings({ availability: event.target.value as DashboardSettings["availability"] })}>{["Open for projects", "Limited availability", "Temporarily closed"].map((option) => <option key={option}>{option}</option>)}</select></label>
              <label>Featured service<select value={settings.featuredService} onChange={(event) => updateSettings({ featuredService: event.target.value })}>{siteConfig.services.map((service) => <option key={service.number}>{service.title}</option>)}</select></label>
              <label>Enquiries this week<input value={settings.enquiriesThisWeek} min="0" type="number" onChange={(event) => updateSettings({ enquiriesThisWeek: Number(event.target.value) })} /></label>
              <label className="dashboard-full-field">Homepage announcement<input value={settings.announcement} onChange={(event) => updateSettings({ announcement: event.target.value })} placeholder="Short announcement for visitors" /></label>
            </div>
            <div className="dashboard-save-row"><small>Save controls to update the live site notice and featured service.</small><div className="dashboard-actions"><button className="button button-quiet" type="button" onClick={resetSettings}><RotateCcw size={15} /> Reset</button><button className="button button-primary" type="button" onClick={saveSettings}>{saved ? <><Check size={16} /> Saved</> : <><Save size={16} /> Save controls</>}</button></div></div>
          </div>

          <div className="dashboard-card"><p className="kicker">Current signal</p><h2 className="dashboard-signal">{settings.availability}</h2><p className="dashboard-muted">Visitors see this status before starting a project enquiry.</p><div className="dashboard-preview"><span>Announcement</span><strong>{settings.announcement || "No announcement set."}</strong></div></div>
        </section>

        <section className="dashboard-card dashboard-checklist" id="content">
          <div className="dashboard-card-heading"><div><p className="kicker">Content checklist</p><h2>Track the launch work.</h2></div><span className="status-dot">{completedChecks}/{checklistItems.length} complete</span></div>
          <div className="dashboard-check-grid">{checklistItems.map((item, index) => { const done = Boolean(settings.checklist[item.key]); return <button className={`dashboard-check ${done ? "is-complete" : ""}`} type="button" key={item.key} onClick={() => toggleChecklist(item.key)} aria-pressed={done}><span className={done ? "is-done" : ""}>{done ? <Check size={14} /> : index + 1}</span><div><strong>{item.label}</strong><small>{done ? "Complete" : item.note}</small></div></button>; })}</div>
        </section>
      </div>
    </div>
  );
}
