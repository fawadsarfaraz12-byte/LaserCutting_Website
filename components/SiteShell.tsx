"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MouseAura } from "@/components/MouseAura";
import { TextMagnet } from "@/components/TextMagnet";
import { LiveSiteNotice } from "@/components/LiveSiteControls";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const brandStyle = {
    "--bg": siteConfig.brand.background,
    "--panel": siteConfig.brand.surface,
    "--text": siteConfig.brand.foreground,
    "--muted": siteConfig.brand.muted,
    "--line": "rgba(255, 255, 255, .16)",
    "--accent": siteConfig.brand.accent,
    "--accent-secondary": siteConfig.brand.secondary,
  } as CSSProperties;

  return (
    <div className="site" style={brandStyle}>
      <MouseAura />
      <TextMagnet />
      <header className="site-header">
        <div className="container nav-wrap">
          <Link className="brand" href="/" aria-label={`${siteConfig.business.name} home`}>
            <Image className="brand-logo" src="/zafar-logo.png" alt="" width={44} height={44} priority />
            <span className="brand-name">
              <strong>{siteConfig.business.shortName}</strong>
              <small>{siteConfig.business.descriptor}</small>
            </span>
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {siteConfig.navigation.map((item) => {
              const current = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}>
                  {item.label}
                </Link>
              );
            })}
            <Link className="nav-quote" href="/contact">
              Get a quote <ArrowUpRight size={15} />
            </Link>
          </nav>
        </div>
      </header>

      <LiveSiteNotice />

      {menuOpen && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {siteConfig.navigation.map((item) => {
            const current = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined}>
                {item.label}
              </Link>
            );
          })}
          <Link className="mobile-menu-quote" href="/contact">
            Get a quote <ArrowUpRight size={17} />
          </Link>
        </nav>
      )}

      {children}

      <footer className="site-footer">
        <div className="container footer-hero">
          <div>
            <p className="kicker">Precision / Karachi / Since today</p>
            <h2>Built to make ideas <span>take shape.</span></h2>
          </div>
          <div className="footer-hero-mark" aria-hidden="true"><span>Z</span><b>LC</b><i /></div>
        </div>
        <div className="container footer-grid">
          <div>
            <Link className="brand" href="/">
              <Image className="brand-logo" src="/zafar-logo.png" alt="" width={44} height={44} />
              <span className="brand-name">
                <strong>{siteConfig.business.shortName}</strong>
                <small>{siteConfig.business.descriptor}</small>
              </span>
            </Link>
            <p>{siteConfig.business.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <span>Explore</span>
            {siteConfig.navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div>
            <span>Workshop</span>
            <p>{siteConfig.business.address}</p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} {siteConfig.business.name}. All rights reserved.
          </span>
          <span>{siteConfig.business.location}</span>
        </div>
      </footer>
    </div>
  );
}
