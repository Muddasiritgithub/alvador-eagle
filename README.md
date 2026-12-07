# Alvador Eagle — Website + API

Software agency ki marketing website (Next.js) aur uska backend (Laravel + MySQL).

```
alvador-eagle/
├── app/                         → Next.js pages (App Router)
│   ├── (marketing)/             → public website (navbar + footer)
│   │   ├── page.tsx             → homepage  /
│   │   ├── services/[slug]/     → 10 service pages  /services/seo-services ...
│   │   ├── privacy/, terms/     → legal pages
│   ├── admin/                   → admin panel  /admin  (login, dashboard, leads, projects)
│   ├── api/admin/               → login/logout + secure proxy to Laravel (token in httpOnly cookie)
│   ├── layout.tsx               → fonts + site-wide SEO metadata
│   ├── opengraph-image.tsx      → social-share image, code se generate
│   ├── sitemap.ts, robots.ts, not-found.tsx, icon.png (logo se bana favicon)
├── middleware.ts                → /admin ko bina login ke block karta hai
├── components/
│   ├── site/                    → navbar, footer, logo, page hero, legal layout
│   ├── sections/                → homepage sections (hero, services, work, contact...)
│   ├── portfolio/               → projects ke code-drawn product mockups
│   ├── admin/                   → admin panel ke components (sidebar, project form...)
│   └── ui/                      → reusable parts (Reveal, GradientCanvas, GenerativeCover)
├── lib/
│   ├── site-data.ts             → website content (services, projects, stats...)
│   ├── service-details.ts       → har service page ka detailed content + FAQs
│   ├── seo.ts                   → site name, description, keywords, email
│   ├── api.ts                   → public Laravel API calls
│   └── admin/                   → admin panel ke types aur API helpers
├── public/brand/logo.png        → aapka logo (yahan rakhna hai)
└── backend/                     → Laravel 12 API (MySQL)
```

## Admin panel

`http://localhost:3000/admin` → `backend/.env` wale `ADMIN_EMAIL` / `ADMIN_PASSWORD` se login.

- **Dashboard** — total leads, last 30 days, pipeline, latest enquiries
- **Leads** — status filter, search, detail panel (status badlo, notes likho, email reply, delete)
- **Projects** — portfolio add/edit/hide/delete, live preview ke saath. Save karte hi website pe update.

## Content kahan badlein?

| Kya badalna hai                    | File                               |
|------------------------------------|------------------------------------|
| Services, stats, process, tech list| `lib/site-data.ts`                 |
| Portfolio projects                 | Admin API se, ya `backend/database/seeders/ProjectSeeder.php` |
| SEO title / description / email    | `lib/seo.ts`                       |
| Brand colors                       | `tailwind.config.ts` → `brand`     |
| Hero ki heading                    | `components/sections/hero.tsx`     |

Saari images **code se generate** hoti hain (SVG/Canvas) — koi stock photo nahi, koi copyright issue nahi.

## Setup

### 1. Backend (Laravel + MySQL)

1. XAMPP Control Panel kholo → **MySQL → Start**
2. phpMyAdmin (http://localhost/phpmyadmin) mein `alvador_eagle` naam ka database banao (utf8mb4_unicode_ci)
3. `backend/.env` mein `ADMIN_PASSWORD=` ke aage apna mazboot password likho
4. Terminal:

```bash
cd backend
php artisan migrate --seed     # tables + admin account + portfolio projects
php artisan serve              # API → http://localhost:8000
```

Tests: `php artisan test`

Server pe (production) ek cron entry lagani hai taake purane leads (24 mahine) aur expired login tokens khud delete hote rahein:

```
* * * * * cd /path/to/backend && php artisan schedule:run >> /dev/null 2>&1
```

### 2. Frontend (Next.js)

```bash
yarn install
cp .env.example .env.local
yarn dev                       # website → http://localhost:3000
```

| Command            | Kab use karna hai                                                        |
|--------------------|--------------------------------------------------------------------------|
| `yarn dev`         | Code likhte waqt (Turbopack). Har page pehli dafa compile hota hai, isliye thoda slow |
| `yarn dev:webpack` | Agar Turbopack mein koi masla aaye                                       |
| `yarn preview`     | Asli speed dekhni ho — production build + server (pages ~10ms mein)      |

## Online deploy karna

Live: **https://alvador-eagle.vercel.app** (website) · **https://alvador-eagle-api.vercel.app** (API). Setup, secrets aur update ka tareeqa: **[DEPLOY.md](DEPLOY.md)**

## API

| Method | URL                           | Kaam                                   |
|--------|-------------------------------|----------------------------------------|
| GET    | `/api/admin/stats`            | Dashboard numbers (admin)              |
| POST   | `/api/leads`                  | Contact form (3/min per IP, honeypot)  |
| GET    | `/api/projects`               | Published portfolio projects           |
| GET    | `/api/projects/{slug}`        | Ek project                             |
| POST   | `/api/auth/login`             | Admin login → Bearer token             |
| GET    | `/api/auth/me`                | Logged-in user                         |
| POST   | `/api/auth/logout`            | Token revoke                           |
| CRUD   | `/api/admin/leads`            | Leads dekhna / status badalna (admin)  |
| CRUD   | `/api/admin/projects`         | Portfolio manage karna (admin)         |

## Emails

Har naye lead pe 2 emails jaati hain: aapko (`OWNER_EMAIL`) notification, aur client ko confirmation.
Abhi `MAIL_MAILER=log` hai — emails `backend/storage/logs/laravel.log` mein likhi jaati hain.
Asli email bhejne ke liye `backend/.env` mein SMTP set karo (e.g. Gmail App Password ke saath):

```
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=muddasirbalouch89@gmail.com
MAIL_PASSWORD=<gmail app password>
```
