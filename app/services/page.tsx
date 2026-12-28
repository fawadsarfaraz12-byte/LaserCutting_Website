import type { Metadata } from "next";
import { Layers3, Lightbulb, ScanLine, Type } from "lucide-react";
import { PageCta } from "@/components/PageCta";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Fiber laser cutting, CO₂ cutting, 3D signage, and LED lightboxes from Zafar Laser Cutting in Karachi.",
};

const serviceIcons = {
  scan: ScanLine,
  layers: Layers3,
  type: Type,
  lightbulb: Lightbulb,
} as const;

export default function ServicesPage() {
  return (
    <main>
      <header className="chapter">
        <div className="container chapter-head">
          <p className="kicker">Services · {String(siteConfig.services.length).padStart(2, "0")} disciplines</p>
          <h1>
            The right cut for
            <span> the material in front of you.</span>
          </h1>
          <p>
            From detailed components to bold business signage, each service is set up around a different material and a different kind of finish.
          </p>
        </div>
      </header>

      <section className="service-list">
        <div className="container">
          {siteConfig.services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <article className="service-row" key={service.number}>
                <div className="service-index">
                  <span>{service.number}</span>
                  <Icon size={26} strokeWidth={1.4} />
                </div>
                <div>
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                </div>
                <div className="service-materials">
                  {service.detail.split("·").map((item) => (
                    <span key={item}>{item.trim()}</span>
                  ))}
                  <a href="/contact">Ask about this service</a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="material-board">
        <div className="container">
          <p className="kicker">Materials on the bed</p>
          <h2>What the machines are set up to cut.</h2>
          <div className="material-chips">
            {siteConfig.materials.map((material) => (
              <span key={material}>{material}</span>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Not sure which process fits?"
        text="Describe the material and the piece. We will tell you which service it belongs with."
        action="Describe the job"
      />
    </main>
  );
}
