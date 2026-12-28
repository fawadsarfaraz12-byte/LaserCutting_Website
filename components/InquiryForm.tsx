"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";

export function InquiryForm() {
  const [formMessage, setFormMessage] = useState("");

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

  return (
    <form className="inquiry-form" onSubmit={handleInquiry}>
      <div className="form-heading">
        <span>Project inquiry</span>
        <small>01 — 04</small>
      </div>
      <label>
        Your name
        <input name="name" type="text" placeholder="Enter your name" autoComplete="name" required />
      </label>
      <label>
        Phone number
        <input name="phone" type="tel" placeholder="03XX XXXXXXX" autoComplete="tel" required />
      </label>
      <label>
        Service required
        <select name="service" defaultValue="" required>
          <option value="" disabled>
            Select a service
          </option>
          {siteConfig.services.map((service) => (
            <option key={service.number}>{service.title}</option>
          ))}
          <option>Other / Not sure yet</option>
        </select>
      </label>
      <label>
        Project details
        <textarea name="details" rows={5} placeholder="Material, dimensions, quantity, and what you have in mind..." required />
      </label>
      <button className="button button-primary submit-button" type="submit">
        Prepare WhatsApp inquiry <ArrowUpRight size={16} />
      </button>
      {formMessage && (
        <p className="form-message" role="status">
          {formMessage}
        </p>
      )}
      <small className="form-note">
        Your WhatsApp app will open with a pre-filled message. You must press Send in WhatsApp to submit your inquiry.
      </small>
    </form>
  );
}
