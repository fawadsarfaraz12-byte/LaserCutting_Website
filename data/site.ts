/**
 * Customer configuration for the reusable portfolio template.
 *
 * To create another customer's website, copy this configuration and replace
 * the business details, services, portfolio entries, contact information,
 * and brand colors. Keep customer-specific data out of shared components.
 */
export const siteConfig = {
  business: {
    name: "Zafar Laser Cutting",
    shortName: "ZAFAR",
    descriptor: "LASER CUTTING",
    tagline: "Precision cutting. Powerful results.",
    description:
      "Professional fiber and CO₂ laser cutting, custom metalwork, and standout signage — engineered with precision in Karachi.",
    location: "Liaquatabad, Karachi, Pakistan",
    address:
      "Shop #172, B Road, Liaquatabad, Near Sheesh Mehl Hotel, Karachi, Pakistan",
    // Add the full international WhatsApp number without +, spaces or dashes.
    // Example format only: 923001234567. Do not publish until confirmed by the customer.
    whatsappNumber: "",
    phoneDisplay: "",
    email: "",
    mapUrl: "",
  },
  brand: {
    background: "#111315",
    surface: "#191c1f",
    accent: "#ff713b",
    foreground: "#f4f3ef",
    muted: "#a6aaad",
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
  services: [
    {
      number: "01",
      title: "Fiber Laser Cutting",
      description:
        "Accurate cutting solutions for stainless steel and mild steel components, panels, and custom shapes.",
      detail: "Stainless steel · Mild steel",
      icon: "scan",
    },
    {
      number: "02",
      title: "CO₂ Laser Cutting",
      description:
        "Detailed cutting and engraving for acrylic, MDF, wood, plywood, leather, fabric, and craft materials.",
      detail: "Acrylic · MDF · Wood · More",
      icon: "layers",
    },
    {
      number: "03",
      title: "3D Custom Signage",
      description:
        "Dimensional stainless-steel and acrylic letters designed to give business identities a strong presence.",
      detail: "3D letters · Shop signs",
      icon: "type",
    },
    {
      number: "04",
      title: "LED & Lightbox Signs",
      description:
        "Illuminated sign solutions, LED lightboxes, neon-style signs, and custom business boards.",
      detail: "LED · Lightboxes · Signboards",
      icon: "lightbulb",
    },
  ],
  projects: [
    {
      number: "01",
      category: "METAL WORK",
      title: "Precision metal components",
      description: "Custom SS and MS cutting for fabrication and industrial applications.",
      image: "",
    },
    {
      number: "02",
      category: "CUSTOM SIGNAGE",
      title: "Dimensional business letters",
      description: "3D acrylic and stainless-steel lettering for business identities.",
      image: "",
    },
    {
      number: "03",
      category: "ILLUMINATED SIGNS",
      title: "LED display solutions",
      description: "Lightboxes and illuminated signage for storefront visibility.",
      image: "",
    },
  ],
  about: {
    eyebrow: "ABOUT THE WORKSHOP",
    heading: "Built on precision. Driven by craft.",
    body:
      "Zafar Laser Cutting provides custom cutting and signage solutions for businesses, designers, fabricators, and makers. From material preparation to the finished cut, every project is approached with care for detail and practical requirements.",
  },
  seo: {
    title: "Zafar Laser Cutting | Precision Cutting & Custom Signage",
    description:
      "Fiber and CO₂ laser cutting, custom metal and acrylic signage, LED lightboxes, and shop boards in Liaquatabad, Karachi.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
