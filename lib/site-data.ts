// Central content for the marketing site. Edit copy here — the sections read from it.

// Every service we offer. `key` is stored with each contact-form lead, so it must
// match the backend enum in backend/app/Enums/Service.php.
export const services = [
  {
    key: "web",
    slug: "website-development",
    title: "Website development",
    short: "Business sites, web apps, portals",
    description:
      "Business websites, web apps and customer portals — fast, secure, mobile-friendly and easy to update.",
  },
  {
    key: "mobile",
    slug: "mobile-app-development",
    title: "Mobile apps",
    short: "iOS & Android, one codebase",
    description:
      "Native-feeling iOS and Android apps with offline mode, push notifications and smooth animations.",
  },
  {
    key: "games",
    slug: "game-development",
    title: "Game development",
    short: "2D & 3D games for mobile, web, PC",
    description:
      "Casual to mid-core 2D and 3D games — mechanics, art, sound and store launch handled end to end.",
  },
  {
    key: "ai",
    slug: "ai-automation",
    title: "AI & automation",
    short: "Chatbots, copilots, workflows",
    description:
      "Chatbots, document processing and internal copilots wired into the tools your team already uses.",
  },
  {
    key: "design",
    slug: "ui-ux-graphic-design",
    title: "UI/UX & graphic design",
    short: "Logos, branding, app interfaces",
    description:
      "Logos, brand identity, social media creatives and app interfaces that look sharp and convert.",
  },
  {
    key: "seo",
    slug: "seo-services",
    title: "SEO",
    short: "Rank higher on Google",
    description:
      "Technical SEO, keyword research and on-page optimisation that grows organic traffic month after month.",
  },
  {
    key: "ads",
    slug: "digital-advertising",
    title: "Digital ads",
    short: "Google, Meta & TikTok campaigns",
    description:
      "Paid campaigns on Google, Meta and TikTok with clear targets, tracked conversions and weekly reports.",
  },
  {
    key: "content",
    slug: "content-writing",
    title: "Content writing",
    short: "Web copy, blogs, scripts",
    description:
      "Website copy, blog articles, product descriptions and video scripts — original, researched and written to rank.",
  },
  {
    key: "ecommerce",
    slug: "ecommerce-development",
    title: "E-commerce stores",
    short: "Shopify or fully custom",
    description:
      "Online stores with secure checkout, inventory and order management — on Shopify or fully custom.",
  },
  {
    key: "cloud",
    slug: "hosting-maintenance",
    title: "Hosting & maintenance",
    short: "Cloud, backups, security updates",
    description:
      "Cloud hosting, daily backups, security updates and uptime monitoring so everything stays fast and online.",
  },
] as const;

export type ServiceKey = (typeof services)[number]["key"];

/** The 10 services grouped into 4 solution areas (homepage "Business solutions"). */
export const serviceGroups: {
  number: string;
  title: string;
  description: string;
  services: ServiceKey[];
}[] = [
  {
    number: "01",
    title: "Software engineering",
    description: "SaaS platforms, CRM & ERP systems, web applications, mobile apps and custom software.",
    services: ["web", "mobile", "cloud"],
  },
  {
    number: "02",
    title: "AI & automation",
    description: "AI agents, workflow automation, business integrations and intelligent assistants.",
    services: ["ai"],
  },
  {
    number: "03",
    title: "Product & experience design",
    description: "UI/UX, branding, product design and game development.",
    services: ["design", "games"],
  },
  {
    number: "04",
    title: "Growth & digital marketing",
    description: "SEO, Google & Meta ads, e-commerce and content that brings in customers.",
    services: ["seo", "ads", "ecommerce", "content"],
  },
];

/** Industries we build for (homepage "Industries we serve"). */
export const industries = [
  { name: "Logistics", body: "Fleet tracking, dispatch dashboards and carrier integrations." },
  { name: "Healthcare", body: "Booking, telehealth and patient portals built with privacy in mind." },
  { name: "E-commerce", body: "Online stores, inventory and order management that scale." },
  { name: "Finance", body: "Dashboards, reporting and secure internal tools." },
  { name: "SMEs & startups", body: "MVPs, CRMs and automation that save hours every week." },
];

/** "Why businesses choose us" points. Only list commitments we actually keep. */
export const trustPoints = [
  {
    title: "Code ownership",
    body: "Your code, your infrastructure and your intellectual property — from day one.",
  },
  {
    title: "Global delivery",
    body: "Remote collaboration with daily overlap with UK and EU hours, plus a window for North America.",
  },
  {
    title: "Direct communication",
    body: "Work directly with the engineers building your product — no middlemen.",
  },
  {
    title: "Long-term support",
    body: "Maintenance, updates and ongoing technical support after launch.",
  },
];

/** Homepage FAQ (also emitted as FAQPage structured data). */
export const homeFaqs = [
  {
    q: "How much does a project cost?",
    a: "It depends on scope. After a short discovery call we send a fixed quote or a monthly estimate, broken down by feature, so you know exactly what you're paying for.",
  },
  {
    q: "How long does it take?",
    a: "A business website usually takes 2–4 weeks, an MVP or mobile app 6–12 weeks. You get a working demo every week, so you see progress from the start.",
  },
  {
    q: "Who owns the code?",
    a: "You do. The repository, infrastructure accounts and documentation are yours from day one, and everything is handed over when the project ends.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. We offer monthly maintenance covering hosting, backups, security updates, bug fixes and small improvements.",
  },
  {
    q: "Can you work in my time zone?",
    a: "We overlap with UK and EU business hours every day and keep a dedicated window for North American clients.",
  },
];

/** Technologies shown in the scrolling strip under the hero. */
export const techStack = [
  "Next.js",
  "React",
  "Laravel",
  "PHP",
  "MySQL",
  "TypeScript",
  "Tailwind CSS",
  "React Native",
  "Flutter",
  "Unity",
  "WordPress",
  "Shopify",
  "Node.js",
  "Docker",
  "AWS",
  "Figma",
  "Adobe Illustrator",
  "Google Ads",
  "Meta Ads",
  "Search Console",
];

export type CoverVariant = "orbits" | "waves" | "dots" | "bars";
export type MockupKind = "map" | "health" | "finance" | "chat" | "menu" | "inbox" | "game" | "growth";
export type ProjectCategory = "Web" | "Mobile" | "AI" | "Games" | "Marketing";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  year: string;
  title: string;
  description: string;
  features: string[];
  stack: string[];
  mockup: MockupKind;
  cover: { variant: CoverVariant; seed: number; palette: [string, string, string] };
};

// Portfolio projects. These are SAMPLE concept builds — swap them for real
// client work (or label them as concepts) before going live.
export const projects: Project[] = [
  {
    slug: "harbourline",
    name: "Harbourline",
    category: "Web",
    year: "2026",
    title: "Live freight & fleet tracking platform",
    description:
      "A dispatch control room for logistics teams: every truck on one live map, smart ETAs and a single hub for carrier APIs.",
    features: ["Live vehicle map", "ETA predictions", "Carrier API hub"],
    stack: ["Next.js", "Laravel", "MySQL", "WebSockets"],
    mockup: "map",
    cover: { variant: "orbits", seed: 7, palette: ["#0B1A33", "#2F7FE8", "#1FA55B"] },
  },
  {
    slug: "sky-courier",
    name: "Sky Courier",
    category: "Games",
    year: "2026",
    title: "Casual arcade game for iOS & Android",
    description:
      "Guide a courier eagle through storms, collect coins and deliver parcels across 60 hand-crafted sky levels.",
    features: ["60 levels", "Daily challenges", "Global leaderboards"],
    stack: ["Unity", "C#", "Laravel"],
    mockup: "game",
    cover: { variant: "dots", seed: 64, palette: ["#0A1A3A", "#2F7FE8", "#FFC94D"] },
  },
  {
    slug: "medora",
    name: "Medora",
    category: "Mobile",
    year: "2026",
    title: "Telehealth app with 90-second onboarding",
    description:
      "Book a doctor, join a secure video visit and receive prescriptions — all from one calm, accessible mobile app.",
    features: ["Video visits", "E-prescriptions", "Smart booking"],
    stack: ["React Native", "Laravel", "WebRTC"],
    mockup: "health",
    cover: { variant: "waves", seed: 21, palette: ["#062B1C", "#1FA55B", "#FFC94D"] },
  },
  {
    slug: "kestrel",
    name: "Kestrel",
    category: "Web",
    year: "2025",
    title: "Multi-currency finance dashboard",
    description:
      "Balances, cash flow and FX exposure across every account in real time, with exportable audit trails.",
    features: ["Multi-currency ledger", "Cash-flow forecasts", "Audit export"],
    stack: ["Next.js", "TypeScript", "MySQL"],
    mockup: "finance",
    cover: { variant: "dots", seed: 42, palette: ["#1F1300", "#F5A623", "#FF7A1A"] },
  },
  {
    slug: "brightsmile",
    name: "BrightSmile Clinics",
    category: "Marketing",
    year: "2026",
    title: "SEO, ads & content growth campaign",
    description:
      "A full growth engine for a dental clinic chain: technical SEO, local search, Google Ads and a weekly blog.",
    features: ["Local SEO", "Google Ads", "Content calendar"],
    stack: ["Search Console", "Google Ads", "WordPress"],
    mockup: "growth",
    cover: { variant: "bars", seed: 19, palette: ["#062B1C", "#1FA55B", "#2F7FE8"] },
  },
  {
    slug: "verdant",
    name: "Verdant Tutor",
    category: "AI",
    year: "2026",
    title: "AI tutor that gives feedback in seconds",
    description:
      "Students submit essays and get rubric-based feedback instantly, while teachers review and approve with one click.",
    features: ["Rubric-aware AI", "Teacher review loop", "Progress reports"],
    stack: ["LLM APIs", "Laravel", "Python"],
    mockup: "chat",
    cover: { variant: "bars", seed: 5, palette: ["#2A0B08", "#E8352B", "#FFC94D"] },
  },
  {
    slug: "saffron",
    name: "Saffron",
    category: "Mobile",
    year: "2025",
    title: "Restaurant ordering & loyalty app",
    description:
      "Browse the menu, customise dishes and reorder favourites in two taps — with rewards that bring customers back.",
    features: ["One-tap reorder", "Loyalty rewards", "Live order status"],
    stack: ["React Native", "Laravel", "MySQL"],
    mockup: "menu",
    cover: { variant: "waves", seed: 88, palette: ["#2B1100", "#FF7A1A", "#F5A623"] },
  },
  {
    slug: "beacon",
    name: "Beacon",
    category: "AI",
    year: "2026",
    title: "AI-powered support inbox",
    description:
      "Every email, chat and ticket in one inbox. AI drafts replies, tags urgency and routes each issue to the right person.",
    features: ["AI reply drafts", "Auto-triage", "Shared inbox"],
    stack: ["Next.js", "Laravel", "LLM APIs"],
    mockup: "inbox",
    cover: { variant: "orbits", seed: 31, palette: ["#0A1330", "#2F7FE8", "#E8352B"] },
  },
];

/**
 * Slugs of the sample concept builds above. They're labelled "Concept project" on the
 * site; real client projects added from the admin panel get new slugs and no label.
 */
const conceptSlugs = new Set(projects.map((p) => p.slug));
export const isConceptProject = (slug: string) => conceptSlugs.has(slug);

/** Working commitments (shown with count-up numbers). */
export const stats = [
  { value: 24, suffix: "h", label: "first reply to every enquiry" },
  { value: 100, suffix: "%", label: "code & IP ownership for you" },
  { value: 7, suffix: " days", label: "between progress demos" },
  { value: 10, suffix: "", label: "services under one roof" },
];

export const process = [
  {
    step: "01",
    title: "Discover",
    body: "We map your users, goals and constraints, then agree on the fastest path to value.",
  },
  {
    step: "02",
    title: "Design",
    body: "Clickable prototypes you can test with real users before any production code.",
  },
  {
    step: "03",
    title: "Develop",
    body: "Weekly releases to a staging link you can try yourself. No black-box months.",
  },
  {
    step: "04",
    title: "Deploy",
    body: "Launch on infrastructure you own, with monitoring and backups set up from day one.",
  },
  {
    step: "05",
    title: "Support",
    body: "Maintenance, updates and a roadmap partner once you're live.",
  },
];

export const contactEmail = "muddasirbalouch89@gmail.com";
