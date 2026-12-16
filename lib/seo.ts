// Single source of truth for site-wide SEO values.

export const siteConfig = {
  name: "Alvador Eagle",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Alvador Eagle | AI & Custom Software Development",
  description:
    "Alvador Eagle builds AI automation, SaaS platforms, CRM & ERP systems, web and mobile apps for growing businesses — plus design, SEO and digital marketing, delivered by one team worldwide.",
  keywords: [
    "AI automation agency",
    "custom software development",
    "SaaS development company",
    "CRM and ERP development",
    "IT services company",
    "website development company",
    "mobile app development",
    "game development studio",
    "SEO services",
    "Google Ads management",
    "social media ads",
    "content writing services",
    "UI/UX design agency",
    "logo and graphic design",
    "e-commerce website development",
    "AI chatbot development",
    "web hosting and maintenance",
    "Laravel development",
  ],
  email: "muddasirbalouch89@gmail.com",
  locale: "en_US",
  // Optional contact channels — set these env vars on Vercel to show them on the site.
  // WhatsApp: number in international format, digits only, e.g. 923001234567.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  // Meeting booking link, e.g. https://calendly.com/your-name/discovery-call
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
};
