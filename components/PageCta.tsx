import { ArrowUpRight } from "lucide-react";

export function PageCta({ title, text, action }: { title: string; text: string; action: string }) {
  return (
    <section className="page-cta">
      <div className="container page-cta-inner">
        <div>
          <p className="kicker">Next</p>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <a className="button button-primary" href="/contact">
          {action} <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
