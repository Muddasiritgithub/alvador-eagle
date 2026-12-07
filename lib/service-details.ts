// Long-form content for each /services/[slug] page.
// Short card text lives in lib/site-data.ts; this file adds the detail.

import type { ProjectCategory, ServiceKey } from "./site-data";

export type ServiceDetail = {
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  deliverables: { title: string; body: string }[];
  tools: string[];
  faqs: { q: string; a: string }[];
  /** Portfolio categories shown as related work on the page. */
  related: ProjectCategory[];
};

export const serviceDetails: Record<ServiceKey, ServiceDetail> = {
  web: {
    metaTitle: "Website Development Services",
    metaDescription:
      "Custom website and web app development — fast, secure, SEO-ready sites built with Next.js, React and Laravel. Get a free estimate from Alvador Eagle.",
    headline: "Websites that load fast, rank well and turn visitors into customers.",
    intro:
      "From a five-page business site to a full customer portal, we design and build websites that are quick on every device, easy for your team to update and ready to grow with your business.",
    deliverables: [
      { title: "Business & company websites", body: "Professional sites that explain what you do and make it easy to get in touch." },
      { title: "Web applications", body: "Dashboards, booking systems, portals and SaaS products with secure logins." },
      { title: "Landing pages", body: "High-converting pages for launches, campaigns and ads." },
      { title: "CMS integration", body: "Edit text, images and blog posts yourself — no developer needed." },
      { title: "Speed & Core Web Vitals", body: "Optimised images, caching and code so pages load in about a second." },
      { title: "Accessibility & SEO basics", body: "Semantic markup, meta tags and structured data built in from day one." },
    ],
    tools: ["Next.js", "React", "Laravel", "PHP", "MySQL", "WordPress", "Tailwind CSS"],
    faqs: [
      { q: "How long does a website take?", a: "A business website usually takes 2–4 weeks. Web applications depend on features and typically take 6–12 weeks, delivered in weekly milestones." },
      { q: "Will I be able to update the site myself?", a: "Yes. We connect a simple content editor so you can change text, images and blog posts without touching code." },
      { q: "Do you redesign existing websites?", a: "Yes — we can refresh the design, move you to a faster platform, or both, while keeping your existing Google rankings safe." },
      { q: "Is hosting included?", a: "We can set up and manage hosting for you, or deploy to your own server. See our Hosting & maintenance service." },
    ],
    related: ["Web"],
  },
  mobile: {
    metaTitle: "Mobile App Development (iOS & Android)",
    metaDescription:
      "iOS and Android app development with React Native and Flutter — one codebase, native performance, App Store and Play Store launch included.",
    headline: "Mobile apps your customers keep on their home screen.",
    intro:
      "We build iOS and Android apps from a single codebase, so you launch on both stores faster and for less — without sacrificing the smooth, native feel users expect.",
    deliverables: [
      { title: "iOS & Android apps", body: "One shared codebase with platform-specific polish where it matters." },
      { title: "App UI/UX design", body: "Flows and screens designed and tested before development starts." },
      { title: "Backend & APIs", body: "Secure accounts, data sync and admin panels to manage your app." },
      { title: "Push notifications", body: "Targeted messages that bring users back at the right moment." },
      { title: "Payments & subscriptions", body: "In-app purchases, Stripe and local payment gateways." },
      { title: "Store launch", body: "App Store and Play Store listings, screenshots and review submission." },
    ],
    tools: ["React Native", "Flutter", "Laravel", "Firebase", "Expo"],
    faqs: [
      { q: "Native or cross-platform?", a: "For most products, cross-platform (React Native or Flutter) gives you both stores at roughly the cost of one. We recommend fully native only when an app needs very specialised device features." },
      { q: "How much does an app cost?", a: "It depends on features. After a short call we send a fixed-scope estimate broken into milestones, so you always know what you're paying for." },
      { q: "Will you publish the app for me?", a: "Yes. We prepare the store listings and handle submission, review feedback and release." },
      { q: "Do you maintain apps after launch?", a: "Yes — OS updates, bug fixes and new features through a monthly support plan." },
    ],
    related: ["Mobile"],
  },
  games: {
    metaTitle: "Game Development Studio — Mobile, Web & PC Games",
    metaDescription:
      "2D and 3D game development for mobile, web and PC with Unity — game design, art, sound, monetisation and store launch from one team.",
    headline: "Games that are easy to pick up and hard to put down.",
    intro:
      "From hyper-casual mobile games to story-driven 3D adventures, we handle the full journey: game design, art, programming, sound, monetisation and launch.",
    deliverables: [
      { title: "Game design", body: "Core loop, levels, progression and economy designed to keep players engaged." },
      { title: "2D & 3D art", body: "Characters, environments, UI and animation in a style that is yours alone." },
      { title: "Game programming", body: "Smooth controls, physics and performance tuned for low-end phones too." },
      { title: "Multiplayer & leaderboards", body: "Online play, cloud saves, achievements and global rankings." },
      { title: "Monetisation", body: "Ads, in-app purchases and battle passes balanced to respect players." },
      { title: "Launch & live ops", body: "Store release, analytics, events and regular content updates." },
    ],
    tools: ["Unity", "C#", "Blender", "Photoshop", "Firebase", "Laravel"],
    faqs: [
      { q: "Which platforms do you build for?", a: "Android, iOS, web browsers (WebGL) and PC. Unity lets us ship to several platforms from one project." },
      { q: "Can you work from my game idea?", a: "Absolutely. We start with a short prototype so you can play the core idea within a few weeks before committing to full production." },
      { q: "Do I own the game and its assets?", a: "Yes. All source code, art and audio created for your game belong to you." },
      { q: "Can you help us earn money from the game?", a: "Yes — we design ads and in-app purchases into the game economy and set up analytics to optimise revenue after launch." },
    ],
    related: ["Games"],
  },
  ai: {
    metaTitle: "AI Development & Business Automation",
    metaDescription:
      "Custom AI chatbots, document processing and workflow automation built on leading LLMs and connected to your existing tools.",
    headline: "Put AI to work on the tasks that slow your team down.",
    intro:
      "We build practical AI tools — chatbots that know your business, assistants that draft and summarise, and automations that move data between your apps — with clear guardrails and measurable time savings.",
    deliverables: [
      { title: "AI chatbots", body: "Website and WhatsApp assistants trained on your own documents and FAQs." },
      { title: "Document processing", body: "Extract data from invoices, forms and PDFs automatically." },
      { title: "Internal copilots", body: "Assistants that search your knowledge base and draft replies or reports." },
      { title: "Workflow automation", body: "Connect your CRM, email, sheets and apps so repetitive work runs itself." },
      { title: "AI content tools", body: "On-brand drafts for product descriptions, emails and social posts." },
      { title: "Safety & review", body: "Human-in-the-loop approval, logging and data privacy controls." },
    ],
    tools: ["LLM APIs", "Python", "Laravel", "Vector databases", "Zapier", "n8n"],
    faqs: [
      { q: "Is my data safe?", a: "We use providers that do not train on your data, keep sensitive information on your own servers where possible, and add access controls and logs." },
      { q: "Will the chatbot give wrong answers?", a: "We ground answers in your own content, tell the bot to say \"I don't know\" when unsure, and add human hand-off for anything important." },
      { q: "How quickly can we see results?", a: "Most automations show value within 2–4 weeks. We start with one high-impact task and expand from there." },
      { q: "Do we need technical staff to run it?", a: "No. We deliver simple dashboards and handle updates and monitoring for you." },
    ],
    related: ["AI"],
  },
  design: {
    metaTitle: "UI/UX Design, Logo & Graphic Design Services",
    metaDescription:
      "Logo design, brand identity, social media creatives and UI/UX design for websites and apps — modern, original and built to convert.",
    headline: "Design that makes people trust you at first glance.",
    intro:
      "Your brand is judged in seconds. We create logos, brand identities, marketing graphics and app interfaces that look professional, feel consistent everywhere and guide people to take action.",
    deliverables: [
      { title: "Logo & brand identity", body: "Logo, colours, typography and a simple brand guide for consistent use." },
      { title: "UI/UX for apps & websites", body: "Wireframes, user flows and pixel-perfect screens in Figma." },
      { title: "Social media creatives", body: "Post and story templates, ad creatives and cover images." },
      { title: "Marketing materials", body: "Brochures, business cards, presentations and banners." },
      { title: "Design systems", body: "Reusable components so every new screen stays on-brand." },
      { title: "Usability testing", body: "Prototype tests with real users to fix problems before launch." },
    ],
    tools: ["Figma", "Adobe Illustrator", "Photoshop", "After Effects", "Canva"],
    faqs: [
      { q: "How many logo concepts do I get?", a: "We present three distinct directions, then refine your favourite through up to three revision rounds." },
      { q: "Which files will I receive?", a: "Vector (SVG, AI, PDF) and image (PNG, JPG) files in all colour versions, plus a brand guide." },
      { q: "Do you design for apps we build elsewhere?", a: "Yes. We deliver developer-ready Figma files and can review the build to keep it true to the design." },
      { q: "Is the design original?", a: "Always. Every logo and graphic is created from scratch for you, with full rights transferred on completion." },
    ],
    related: ["Web", "Mobile"],
  },
  seo: {
    metaTitle: "SEO Services — Rank Higher on Google",
    metaDescription:
      "Technical SEO, keyword research, on-page optimisation and local SEO that grow organic traffic and leads. Transparent monthly reporting.",
    headline: "Get found on Google by customers who are ready to buy.",
    intro:
      "We fix the technical issues holding your site back, target the keywords your customers actually search, and build content and authority month after month — with clear reports on rankings, traffic and leads.",
    deliverables: [
      { title: "SEO audit", body: "A full health check of speed, indexing, structure and content gaps." },
      { title: "Keyword research", body: "Find high-intent searches your customers use, and what it takes to rank." },
      { title: "On-page optimisation", body: "Titles, headings, internal links and content tuned for each target page." },
      { title: "Technical SEO", body: "Site speed, structured data, sitemaps and crawl fixes." },
      { title: "Local SEO", body: "Google Business Profile, local citations and map-pack visibility." },
      { title: "Monthly reporting", body: "Rankings, traffic and conversions in plain language, with next steps." },
    ],
    tools: ["Google Search Console", "Google Analytics", "Ahrefs", "Screaming Frog", "Semrush"],
    faqs: [
      { q: "How long does SEO take to work?", a: "Technical fixes can help within weeks; meaningful ranking and traffic growth usually takes 3–6 months of consistent work." },
      { q: "Can you guarantee the #1 spot?", a: "No honest agency can guarantee rankings — Google decides. We guarantee the work, transparency and a clear strategy." },
      { q: "Do you build backlinks?", a: "Yes, through genuine outreach, digital PR and useful content. We never use spammy link schemes that risk penalties." },
      { q: "Do I need content writing too?", a: "Usually yes. Fresh, helpful content is one of the strongest ranking signals, which is why we offer both together." },
    ],
    related: ["Marketing"],
  },
  ads: {
    metaTitle: "Google Ads, Meta & TikTok Ads Management",
    metaDescription:
      "Paid advertising on Google, Facebook, Instagram and TikTok — campaign strategy, creatives, conversion tracking and weekly optimisation.",
    headline: "Ads that pay for themselves — and show you the proof.",
    intro:
      "We plan, launch and optimise campaigns on Google, Meta and TikTok with proper conversion tracking, so every rupee and dollar is tied to real enquiries and sales.",
    deliverables: [
      { title: "Google Search & Shopping ads", body: "Capture people actively searching for what you sell." },
      { title: "Facebook & Instagram ads", body: "Reach new audiences and retarget visitors with scroll-stopping creatives." },
      { title: "TikTok & YouTube ads", body: "Short-form video campaigns that build awareness fast." },
      { title: "Conversion tracking", body: "Pixels, events and analytics set up correctly from day one." },
      { title: "Ad creatives & copy", body: "Images, videos and copy variations tested to find winners." },
      { title: "Weekly optimisation", body: "Budget shifts, A/B tests and clear weekly performance reports." },
    ],
    tools: ["Google Ads", "Meta Ads Manager", "TikTok Ads", "Google Tag Manager", "GA4"],
    faqs: [
      { q: "What budget do I need?", a: "You can start small. We recommend a test budget for the first month to learn what works, then scale the winning campaigns." },
      { q: "Is the ad spend included in your fee?", a: "No. Ad spend is paid directly to Google/Meta/TikTok from your account, so you keep full control and transparency." },
      { q: "When will I see results?", a: "Ads can bring traffic on day one; the first 2–4 weeks are used to optimise towards your best cost per lead or sale." },
      { q: "Do you create the ad designs?", a: "Yes — our design team produces the images and videos, and we test multiple versions." },
    ],
    related: ["Marketing"],
  },
  content: {
    metaTitle: "Content Writing Services — Website Copy, Blogs & More",
    metaDescription:
      "SEO content writing: website copy, blog articles, product descriptions and video scripts — original, researched and written for your audience.",
    headline: "Words that explain clearly, rank on Google and make people act.",
    intro:
      "Good content does three jobs at once: it answers your customers' questions, helps you rank in search, and nudges readers to get in touch. Every piece we write is original, researched and edited by a human.",
    deliverables: [
      { title: "Website copy", body: "Clear, persuasive text for home, about, service and landing pages." },
      { title: "Blog articles", body: "SEO-optimised posts that answer real customer questions." },
      { title: "Product descriptions", body: "Benefit-led descriptions that help shoppers decide." },
      { title: "Social media captions", body: "On-brand posts and content calendars for every platform." },
      { title: "Email & newsletters", body: "Welcome sequences, promotions and regular updates." },
      { title: "Video scripts", body: "Scripts for ads, explainers and YouTube content." },
    ],
    tools: ["Google Docs", "Surfer SEO", "Grammarly", "Search Console", "WordPress"],
    faqs: [
      { q: "Is the content original?", a: "Yes. Every piece is written for you, checked for plagiarism and edited by a human before delivery." },
      { q: "Do you use AI to write?", a: "We may use AI for research and outlines, but final content is written and fact-checked by our writers to match your voice." },
      { q: "Can you write for my industry?", a: "Yes. We research your market and competitors first, and you review an outline before we write." },
      { q: "Will you upload the content to my site?", a: "We can publish directly to WordPress or your CMS, with images, formatting and SEO settings done." },
    ],
    related: ["Marketing"],
  },
  ecommerce: {
    metaTitle: "E-commerce Website Development — Shopify & Custom Stores",
    metaDescription:
      "Online store development on Shopify, WooCommerce or fully custom — secure checkout, local payment gateways, inventory and order management.",
    headline: "Online stores that make buying feel effortless.",
    intro:
      "We build e-commerce stores that load fast, look great on phones and make checkout simple — on Shopify, WooCommerce or a fully custom platform when you need more control.",
    deliverables: [
      { title: "Store design & build", body: "Branded storefronts with clear product pages and fast search." },
      { title: "Payments", body: "Cards, wallets, cash on delivery and local payment gateways." },
      { title: "Inventory & orders", body: "Stock tracking, order management and shipping integrations." },
      { title: "Product migration", body: "Move products, customers and orders from your old platform." },
      { title: "Marketing integrations", body: "Email, Google Shopping, Meta catalogue and analytics." },
      { title: "Conversion optimisation", body: "Checkout fixes and A/B tests that lift sales." },
    ],
    tools: ["Shopify", "WooCommerce", "Next.js", "Laravel", "Stripe"],
    faqs: [
      { q: "Shopify or custom?", a: "Shopify is fastest for most stores. Custom makes sense for unusual pricing, marketplaces or deep integrations. We'll recommend honestly after a short call." },
      { q: "Can customers pay with local methods?", a: "Yes — we integrate the payment gateways that work in your country, including cash on delivery if you need it." },
      { q: "Can I manage products myself?", a: "Yes. You'll get an easy admin to add products, update prices and handle orders." },
      { q: "Do you help with marketing after launch?", a: "Yes — our SEO, ads and content teams can help you get your first customers and grow from there." },
    ],
    related: ["Web", "Mobile"],
  },
  cloud: {
    metaTitle: "Web Hosting, Cloud & Website Maintenance",
    metaDescription:
      "Managed cloud hosting, daily backups, security updates, uptime monitoring and website maintenance plans for businesses of every size.",
    headline: "Fast, secure and always online — without you thinking about it.",
    intro:
      "We host, monitor and maintain your websites and apps so they stay fast, secure and up to date. If something goes wrong, we know about it before your customers do.",
    deliverables: [
      { title: "Managed hosting", body: "Fast cloud servers sized for your traffic, with SSL included." },
      { title: "Daily backups", body: "Automatic off-site backups with one-click restore." },
      { title: "Security updates", body: "Regular patches for frameworks, plugins and servers." },
      { title: "Uptime monitoring", body: "24/7 checks with instant alerts and quick response." },
      { title: "CI/CD pipelines", body: "Automated testing and zero-downtime deployments." },
      { title: "Monthly maintenance", body: "Small changes, content updates and performance checks." },
    ],
    tools: ["AWS", "DigitalOcean", "Docker", "Cloudflare", "GitHub Actions", "Vercel"],
    faqs: [
      { q: "Can you host a site you didn't build?", a: "Yes. We review it first, then migrate it to a faster, more secure setup with no downtime." },
      { q: "What happens if my site goes down?", a: "Our monitoring alerts us immediately and we start fixing it right away. Backups mean nothing important is ever lost." },
      { q: "Do I keep access to my server?", a: "Always. Accounts are in your name and you have full access at all times." },
      { q: "What does a maintenance plan include?", a: "Updates, backups, monitoring, security checks and a set number of hours each month for small changes." },
    ],
    related: ["Web", "AI"],
  },
};
