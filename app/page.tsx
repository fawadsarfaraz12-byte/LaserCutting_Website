import { ArrowDown, ArrowUpRight, Layers3, Lightbulb, ScanLine, Type } from "lucide-react";
import Image from "next/image";
import { AboutMark, LaserBed, ProjectArt } from "@/components/Visuals";
import { LiveFeaturedService } from "@/components/LiveSiteControls";
import { siteConfig } from "@/data/site";

const serviceIcons = {
  scan: ScanLine,
  layers: Layers3,
  type: Type,
  lightbulb: Lightbulb,
} as const;

const facts = [
  { label: "Processes", value: "Fiber & CO₂ laser" },
  { label: "Materials", value: "Steel, acrylic, wood & more" },
  { label: "Signage", value: "3D letters, LED & lightboxes" },
];

export default function HomePage() {
  const rail = [...siteConfig.materials, ...siteConfig.materials];

  return (
    <main>
      <section className="home-hero">
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="kicker">
              <i />
              {siteConfig.business.location}
            </p>
            <h1>
              Precision cutting.
              <span>Powerful results.</span>
            </h1>
            <p className="lede">{siteConfig.business.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="/contact">
                Discuss your project <ArrowUpRight size={16} />
              </a>
              <a className="button button-quiet" href="/services">
                Explore services <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-metrics" aria-label="Workshop capabilities">
              <div><strong>01</strong><span>Precision-first workflow</span></div>
              <div><strong>02</strong><span>Fiber + CO₂ processes</span></div>
              <div><strong>03</strong><span>Built in Karachi</span></div>
            </div>
          </div>
          <LaserBed />
        </div>
      </section>

      <section className="fact-row" aria-label="Workshop focus">
        <div className="container fact-grid">
          {facts.map((fact) => (
            <div key={fact.label}>
              <span>{fact.label}</span>
              <strong>{fact.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <div className="material-rail" aria-label="Materials">
        <div className="rail-track">
          {rail.map((item, index) => (
            <span key={`${item}-${index}`}>
              {item}
              <i />
            </span>
          ))}
        </div>
      </div>

      <section className="section home-services">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="kicker">Services</p>
              <LiveFeaturedService />
              <h2>
                Four ways we
                <span> bring a job to life.</span>
              </h2>
            </div>
            <a className="text-link" href="/services">
              View all services <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="service-preview">
            {siteConfig.services.map((service) => {
              const Icon = serviceIcons[service.icon];
              return (
                <a className="service-tile" href="/services" key={service.number}>
                  <div className="service-tile-top">
                    <span>{service.number}</span>
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.detail}</p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-about">
        <div className="container about-band about-band-grid">
          <div className="about-band-copy">
            <p className="kicker">The workshop</p>
            <h2>{siteConfig.about.heading}</h2>
            <p>{siteConfig.about.body}</p>
            <a className="text-link" href="/about">
              About the workshop <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="about-side-panel">
            <div className="about-side-head"><span>WORKSHOP SYSTEM</span><b>01 — 03</b></div>
            <AboutMark />
            <div className="about-side-footer"><span>METAL · ACRYLIC · WOOD</span><strong>KARACHI / PAKISTAN</strong></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="kicker">Selected work</p>
              <h2>
                The kinds of pieces
                <span> this shop takes on.</span>
              </h2>
            </div>
            <a className="text-link" href="/projects">
              See the range <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="project-grid">
            {siteConfig.projects.map((project, index) => (
              <a className="project-card" href="/projects" key={project.number}>
                <div className="project-art">
                  {project.image ? (
                    <Image src={project.image} alt={project.title} fill sizes="(max-width: 980px) 100vw, 33vw" />
                  ) : (
                    <ProjectArt index={index} />
                  )}
                  <span>Illustrative visual</span>
                </div>
                <div className="project-info">
                  <small>{project.category}</small>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="process-band">
        <div className="container">
          <p className="kicker">How a job starts</p>
          <div className="process-steps">
            {siteConfig.process.map((step) => (
              <article key={step.number}>
                <b>{step.number}</b>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-close">
        <div className="container home-close-grid">
          <div className="home-close-inner">
            <p className="kicker">Start a project</p>
            <h2>
              Have a piece
              <span> in mind?</span>
            </h2>
            <p>Share the material, the size, and the result you want. We will turn it into a WhatsApp inquiry you can send yourself.</p>
            <a className="button button-primary" href="/contact">
              Open the inquiry form <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="cta-spec-panel">
            <div className="cta-spec-top"><span>PROJECT INTAKE</span><b>READY / 01</b></div>
            <div className="cta-spec-orbit"><span>01</span><i /><b>SHARE</b></div>
            <div className="cta-spec-list">
              <div><strong>Material</strong><span>Steel · Acrylic · Wood</span></div>
              <div><strong>Dimensions</strong><span>Size · Quantity · Finish</span></div>
              <div><strong>Next step</strong><span>Clear WhatsApp brief</span></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
