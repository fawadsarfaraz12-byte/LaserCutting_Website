"use client";

import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Layers3,
  Lightbulb,
  Menu,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Type,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/site";

const serviceIcons = [ScanLine, Layers3, Type, Lightbulb];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  // Reveal content as it enters the viewport. Disconnect when the page unmounts.
  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  // Convert the inquiry into a WhatsApp draft. The visitor must press Send in WhatsApp.
  function handleInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const details = String(formData.get("details") || "").trim();

    if (!name || !phone || !service || !details) {
      setFormMessage("Please complete all required fields.");
      return;
    }

    if (!siteConfig.business.whatsappNumber) {
      setFormMessage("WhatsApp number is not configured yet. Please contact the business using the details provided.");
      return;
    }

    const message = [
      `Hello ${siteConfig.business.name}, I would like to request a quote.`,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Project details: ${details}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${siteConfig.business.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setFormMessage("WhatsApp opened with your inquiry. Please press Send there to submit it.");
  }

  const brandStyle = {
    "--bg": siteConfig.brand.background,
    "--panel": siteConfig.brand.surface,
    "--panel-2": "#202428",
    "--text": siteConfig.brand.foreground,
    "--muted": siteConfig.brand.muted,
    "--accent": siteConfig.brand.accent,
  } as CSSProperties;

  return (
    <main style={brandStyle}>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label={`${siteConfig.business.name} home`}>
            <span className="brand-symbol">Z</span>
            <span className="brand-name"><strong>{siteConfig.business.shortName}</strong><small>{siteConfig.business.descriptor}</small></span>
          </a>

          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {siteConfig.navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
            <a className="nav-quote" href="#contact" onClick={() => setMenuOpen(false)}>Get a quote <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow"><span /> PRECISION · QUALITY · CRAFTSMANSHIP</p>
            <h1>Make your ideas<br /><em>take shape.</em></h1>
            <p className="hero-description">{siteConfig.business.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Discuss your project <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#services">Explore services <ArrowDown size={15} /></a>
            </div>
            <div className="hero-proof"><span className="proof-dot" /> Custom cutting solutions for businesses, designers & makers</div>
          </div>

          <div className="hero-art" aria-label="Abstract industrial laser-cut geometry illustration">
            <div className="art-crosshair crosshair-one" />
            <div className="art-crosshair crosshair-two" />
            <div className="art-frame">
              <div className="art-inner"><span className="art-letter">Z</span><span className="art-beam" /></div>
            </div>
            <div className="art-caption caption-top">PRECISION ENGINEERING <b>01 / 04</b></div>
            <div className="art-caption caption-bottom">KARACHI, PAKISTAN <b>EST. WORKSHOP</b></div>
            <div className="art-coordinate">24°55&apos;N<br />67°04&apos;E</div>
          </div>
        </div>
        <div className="hero-counter">01 <span>/</span> 04</div>
      </section>

      <section className="capability-strip" aria-label="Main capabilities">
        <div className="container strip-inner"><span>OUR CAPABILITIES</span><b>METAL CUTTING</b><i /><b>ACRYLIC & MDF</b><i /><b>3D SIGNAGE</b><i /><b>LED LIGHTBOXES</b></div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div><p className="eyebrow">01 / WHAT WE DO</p><h2>Solutions built around<br /><em>your vision.</em></h2></div>
            <p className="section-intro">From detailed components to bold business signage, we bring the right tools and hands-on experience to every job.</p>
          </div>
          <div className="service-grid">
            {siteConfig.services.map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <article className="service-card" data-reveal key={service.number}>
                  <div className="service-top"><span>{service.number}</span><Icon size={25} strokeWidth={1.5} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-detail">{service.detail}</div>
                  <a href="#contact" aria-label={`Ask about ${service.title}`}><ArrowUpRight size={19} /></a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-section section" id="about">
        <div className="container about-layout">
          <div className="about-visual" data-reveal>
            <div className="about-visual-grid" />
            <div className="about-stamp"><ShieldCheck size={25} /><span>MADE WITH<br />PRECISION</span></div>
            <div className="about-visual-label">CRAFT · TECHNOLOGY · DETAIL</div>
          </div>
          <div className="about-copy" data-reveal>
            <p className="eyebrow">02 / {siteConfig.about.eyebrow}</p>
            <h2>{siteConfig.about.heading.split(".")[0]}.<br /><em>{siteConfig.about.heading.split(".").slice(1).join(".").trim()}</em></h2>
            <p>{siteConfig.about.body}</p>
            <div className="about-points"><span><CheckCircle2 size={17} /> Material-focused solutions</span><span><CheckCircle2 size={17} /> Custom project requirements</span><span><CheckCircle2 size={17} /> Attention to finishing details</span></div>
            <a className="inline-link" href="#contact">Talk about your project <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">03 / SELECTED CAPABILITIES</p><h2>Work that makes<br /><em>an impression.</em></h2></div>
            <p className="section-intro">A preview of the kinds of work we undertake. Replace these illustrative panels with verified customer project photographs before launch.</p>
          </div>
          <div className="project-grid">
            {siteConfig.projects.map((project, index) => (
              <article className={`project-card project-${index + 1}`} data-reveal key={project.number}>
                <div className="project-art"><span className="project-art-label">PROJECT TYPE / {project.number}</span><div className="project-shape" /><span className="project-art-foot">ILLUSTRATIVE VISUAL</span></div>
                <div className="project-info"><span>{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><ChevronRight size={18} /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="process-band">
        <div className="container process-layout" data-reveal>
          <div><p className="eyebrow">04 / HOW WE WORK</p><h2>From first idea<br />to <em>finished detail.</em></h2></div>
          <div className="process-steps"><div><b>01</b><span>Share your idea</span><p>Tell us about the design, material, size, and quantity.</p></div><div><b>02</b><span>Discuss the details</span><p>We review requirements and clarify the work needed.</p></div><div><b>03</b><span>Move to production</span><p>Once the details are agreed, the project can move forward.</p></div></div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="container contact-layout">
          <div className="contact-copy" data-reveal>
            <p className="eyebrow">05 / START A PROJECT</p>
            <h2>Have a project<br />in <em>mind?</em></h2>
            <p>Share a few details and start a conversation with our team. We will use your information to prepare an inquiry message.</p>
            <div className="contact-detail"><span>VISIT THE WORKSHOP</span><p>{siteConfig.business.address}</p></div>
            <div className="contact-detail"><span>LOCATION</span><p>{siteConfig.business.location}</p></div>
            {siteConfig.business.phoneDisplay && <div className="contact-detail"><span>CALL US</span><p>{siteConfig.business.phoneDisplay}</p></div>}
          </div>

          <form className="inquiry-form" data-reveal onSubmit={handleInquiry}>
            <div className="form-heading"><Sparkles size={18} /><span>PROJECT INQUIRY</span></div>
            <label>Your name<input name="name" type="text" placeholder="Enter your name" autoComplete="name" required /></label>
            <label>Phone number<input name="phone" type="tel" placeholder="03XX XXXXXXX" autoComplete="tel" required /></label>
            <label>Service required<select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{siteConfig.services.map((service) => <option key={service.number}>{service.title}</option>)}<option>Other / Not sure yet</option></select></label>
            <label>Project details<textarea name="details" rows={4} placeholder="Material, dimensions, quantity, and what you have in mind..." required /></label>
            <button className="button button-primary submit-button" type="submit">Prepare WhatsApp inquiry <ArrowUpRight size={17} /></button>
            {formMessage && <p className="form-message" role="status">{formMessage}</p>}
            <small className="form-note">Your WhatsApp app will open with a pre-filled message. You must press Send in WhatsApp to submit your inquiry.</small>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-top"><a className="brand" href="#home"><span className="brand-symbol">Z</span><span className="brand-name"><strong>{siteConfig.business.shortName}</strong><small>{siteConfig.business.descriptor}</small></span></a><p>Precision cutting. Powerful results.</p><a href="#home">BACK TO TOP ↑</a></div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.business.name}. All rights reserved.</span><span>{siteConfig.business.location}</span></div>
      </footer>
    </main>
  );
}
