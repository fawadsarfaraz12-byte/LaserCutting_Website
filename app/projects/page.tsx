import type { Metadata } from "next";
import Image from "next/image";
import { ProjectArt } from "@/components/Visuals";
import { PageCta } from "@/components/PageCta";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Capability previews for metal cutting, dimensional letters, and illuminated signage.",
};

export default function ProjectsPage() {
  return (
    <main>
      <header className="chapter chapter-tight">
        <div className="container chapter-head">
          <p className="kicker">Projects · capability range</p>
          <h1>
            Work that has to
            <span> hold up in the real world.</span>
          </h1>
          <p>
            These panels show the kinds of work the workshop takes on. They are illustrative visuals, ready to be replaced with verified project photographs.
          </p>
        </div>
      </header>

      <section className="section project-showcase">
        <div className="container project-showcase-grid">
          {siteConfig.projects.map((project, index) => (
            <article className={`showcase-card showcase-${index + 1}`} key={project.number}>
              <div className="project-art project-art-tall">
                {project.image ? <Image src={project.image} alt={project.title} fill sizes="(max-width: 980px) 100vw, 60vw" /> : <ProjectArt index={index} />}
                <span>Illustrative visual · {project.number}</span>
              </div>
              <div className="showcase-copy">
                <small>{project.category}</small>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PageCta
        title="Have a similar piece in mind?"
        text="Tell us the material and the quantity. We will treat it as a new job, scoped to your drawing."
        action="Send the brief"
      />
    </main>
  );
}
