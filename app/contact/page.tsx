import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Request a quote from ${siteConfig.business.name} in ${siteConfig.business.location}.`,
};

export default function ContactPage() {
  return (
    <main>
      <section className="contact-stage">
        <div className="container contact-layout">
          <div className="contact-copy">
            <p className="kicker">Contact</p>
            <h1>
              Tell us the material,
              <span> the size, and the result.</span>
            </h1>
            <p className="lede">
              The form prepares a WhatsApp message. Nothing is sent until you press Send inside WhatsApp.
            </p>

            <ol className="expect-list">
              {siteConfig.process.map((step) => (
                <li key={step.number}>
                  <b>{step.number}</b>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="contact-detail">
              <span>Visit the workshop</span>
              <p>{siteConfig.business.address}</p>
            </div>
            <div className="contact-detail">
              <span>Location</span>
              <p>{siteConfig.business.location}</p>
            </div>
            {siteConfig.business.phoneDisplay && (
              <div className="contact-detail">
                <span>Call</span>
                <p>{siteConfig.business.phoneDisplay}</p>
                <a className="text-link" href={`https://wa.me/${siteConfig.business.whatsappNumber}`} target="_blank" rel="noreferrer">
                  Message on WhatsApp
                </a>
              </div>
            )}
          </div>
          <InquiryForm />
        </div>
      </section>
    </main>
  );
}
