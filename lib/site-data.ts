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
    title: "Build",
    body: "Weekly releases to a staging link you can try yourself. No black-box months.",
  },
  {
    step: "04",
    title: "Launch & scale",
    body: "Monitoring, support and a roadmap partner once you're live.",
  },
];

export const contactEmail = "muddasirbalouch89@gmail.com";
