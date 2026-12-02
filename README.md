# Alvador Eagle — Phase 1 Foundation

Ye Phase 1 (Foundation) ka real scaffold hai — apni machine pe download karke seedha
kaam shuru kar sakte ho.

## Kya already ban chuka hai

- Next.js 15 (App Router) + React 19 + TypeScript, correct config
- Tailwind design system — `tailwind.config.ts` mein Alvador Eagle ke apne tokens
  (ink background, gold accent, signal blue/violet/teal, glass surfaces)
- Signature hero section (`components/sections/hero.tsx`) — generic aurora-blob
  template *nahi*, balke ek "flight-arc / global routing" motif jo Eagle + global
  delivery ka concept visually carry karta hai
- Reusable `Button` component with variants (primary/secondary/ghost) — yehi pattern
  baaki 150+ components ke liye follow karna hai
- Full Prisma schema (`prisma/schema.prisma`) — User, Client, Project, Invoice,
  Message, Lead, BlogPost, PortfolioItem, JobOpening — Phase 3 & 4 dono cover karta hai
- Clerk provider wired in root layout
- `.env.example` — Clerk, Cloudinary, Resend, Database, sab keys ki jagah

## Folder architecture (route groups se marketing/dashboard/admin alag)

```
app/
  (marketing)/        → public website: Home, About, Services, Pricing...
  (dashboard)/         → client portal: Projects, Invoices, Messages
  (admin)/              → admin panel: Manage Users, CMS, Analytics
  layout.tsx            → fonts, ClerkProvider
  globals.css           → design tokens, glass utility, reduced-motion

components/
  ui/                  → primitives: Button, Input, Card, Badge, Modal...
  sections/             → page sections: Hero, ServicesGrid, CaseStudies...

lib/
  utils.ts              → cn() helper
  (aage: auth.ts, email.ts, cloudinary.ts, prisma.ts yahan aayenge)

prisma/
  schema.prisma          → full data model
```

## Setup (apni machine pe)

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

Node_modules is sandbox mein install nahi kiya — wo har machine ke liye alag
compile hote hain aur zip mein daalna practical nahi. `npm install` local pe
2 minute ka kaam hai.

## Roadmap — agle phases (har ek apni session mein, quality maintain karne ke liye)

1. **Phase 2 — Marketing pages**: About, Services, Industries, Case Studies,
   Portfolio, Pricing, Blog, Careers, Contact (real content ke saath, placeholder nahi)
2. **Phase 3 — Client dashboard**: Clerk auth flows, Projects list, Invoices,
   Messages, Notifications
3. **Phase 4 — Admin panel**: CMS for Blog/Portfolio, Lead management, Analytics
4. **Phase 8 — Contact system**: form → Lead in DB → Resend email → CRM view
5. **Phase 9 — AI features**: chatbot + quote generator (yahi tumhara sabse bada
   differentiator ban sakta hai vs competitors)

## Tip

Har naya component isi pattern se banao: `ui/` primitives ko `sections/` mein
compose karo, `sections/` ko pages mein compose karo. 150-250 components ka target
isi discipline se realistically achieve hota hai — ek dum se nahi.
