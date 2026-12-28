# Reusable Industrial Business Portfolio Template

A reusable, independently deployable business portfolio website. The first customer configuration is **Zafar Laser Cutting** in Karachi.

## Technology

- Next.js App Router
- React 19
- TypeScript
- Custom responsive CSS
- Lucide icons
- WhatsApp Click-to-Chat for inquiry handoff

## Run locally

1. Install Node.js 20.9 or newer.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000)

Create a production build with `npm run build`, then run it with `npm start`.

## Customize for a customer

Customer-specific information lives in `data/site.ts`:

- Business name, tagline, address and contact details
- Brand colors
- Navigation labels
- Services and project cards
- About copy and SEO metadata

The shared page and styling read from this configuration. For a new customer, create a separate deployment and update this configuration with that customer's approved content and branding. Do not reuse another customer's private contact information, photographs, or copy.

## WhatsApp inquiries

Set `business.whatsappNumber` in `data/site.ts` to the customer's full international number using digits only (country code included, no plus sign, spaces, or dashes). The form validates the required fields and opens WhatsApp with a pre-filled message. The visitor must press **Send** in WhatsApp; opening the app does not mean the inquiry was submitted.

The number is intentionally blank until the customer confirms it.

## Content and imagery

Project panels are clearly labelled illustrative visuals. Replace them with real, customer-approved project photographs before publishing. Do not present generated or illustrative imagery as completed customer work.

## Product boundaries — Version 1

Included: responsive portfolio pages/sections, editable customer configuration, service and project presentation, contact information, SEO metadata, and WhatsApp inquiry handoff.

The current dashboard is a browser-connected preview for availability, announcement, and featured-service controls. It uses local browser storage and is not yet a secure multi-device CMS. A production dashboard still requires an authenticated backend and database.

## Deployment

Each customer website is deployed independently (for example, as a separate Vercel project connected to its own repository or deployment branch). Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain before launch; this controls canonical metadata, sitemap, and robots output.
