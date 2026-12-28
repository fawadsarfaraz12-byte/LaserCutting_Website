import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { AboutMark } from "@/components/Visuals";
import { PageCta } from "@/components/PageCta";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: siteConfig.about.body,
};

export default function AboutPage() {
  return (
    <main>
      <header className="statement">
        <div className="container">
          <p className="kicker">{siteConfig.about.eyebrow}</p>
          <h1>
            Built on precision.
            <span> Driven by craft.</span>
          </h1>
        </div>
      </header>

      <section className="about-split">
        <div className="container about-split-grid">
          <AboutMark />
          <div className="about-prose">
            <p className="lede">{siteConfig.about.body}</p>
            <p>
              The workshop works with businesses, designers, fabricators, and makers who need a cut part, a set of letters, or a sign that has to read clearly from the street.
            </p>
            <p>Bring a drawing, a sample, or a rough size. The conversation starts from the practical requirements of the piece.</p>
          </div>
        </div>
      </section>

      <section className="principles">
        <div className="container">
          <p className="kicker">How the work is approached</p>
          <div className="principle-grid">
            {siteConfig.principles.map((principle, index) => (
              <article key={principle.title}>
                <span>0{index + 1}</span>
                <h2>{principle.title}</h2>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="visit">
        <div className="container visit-card">
          <div>
            <p className="kicker">
              <MapPin size={14} /> Visit
            </p>
            <h2>The workshop is in Liaquatabad.</h2>
            <p>{siteConfig.business.address}</p>
          </div>
          <div className="visit-meta">
            <span>Area</span>
            <strong>{siteConfig.business.location}</strong>
          </div>
        </div>
      </section>

      <PageCta
        title="Bring the drawing, the sample, or the idea."
        text="A short description is enough to start. We will ask for the details that change the cut."
        action="Start the conversation"
      />
    </main>
  );
}
