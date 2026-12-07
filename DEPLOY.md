# Deployment — live setup (free)

| Hissa | Kahan | Address |
|---|---|---|
| Website + admin panel | Vercel project `alvador-eagle` (Next.js) | https://alvador-eagle.vercel.app |
| Laravel API | Vercel project `alvador-eagle-api` (PHP runtime `vercel-php`, folder `backend/`) | https://alvador-eagle-api.vercel.app |
| Database | Aiven free **PostgreSQL**, Frankfurt (`alvador-eagle-db`) | (sirf API use karta hai) |

> Aiven ne free MySQL band kar diya aur Render free plan ke liye bhi card maangta hai, isliye
> API bhi Vercel pe chalti hai aur database PostgreSQL hai. Laravel dono ke saath same chalta hai;
> apne PC pe aap MySQL (XAMPP) hi use kar sakte ho.

## Secrets kahan hain?

- Sab production secrets Vercel ke **Environment Variables** mein encrypted hain
  (Vercel → project → Settings → Environment Variables).
- Unki local copy **`.deploy.env`** mein hai (git-ignored, GitHub pe kabhi nahi jati):
  tokens, `APP_KEY`, `ADMIN_PASSWORD` (admin login), `DB_PASSWORD`.
- Database se SSL connection server certificate verify karke hota hai (`sslmode=verify-full`,
  certificate: `backend/certs/aiven-ca.pem` — public certificate hai, secret nahi).

## Update kaise deploy hota hai

**Option A — automatic (recommended):** Vercel GitHub App ko repo ka access do:
1. https://github.com/apps/vercel/installations/new → account `Muddasiritgithub`
2. **Only select repositories** → `alvador-eagle` → **Install**
3. Vercel → har project → Settings → Git → repo connect karo
   (`alvador-eagle-api` ka Root Directory `backend` pehle se set hai)

Uske baad har `git push` pe dono khud deploy honge.

**Option B — CLI se (abhi yahi chal raha hai):**
```bash
# website (project root se)
npx vercel deploy --prod --token <VERCEL_TOKEN> --scope muddasiritgithubs-projects
# API
cd backend && npx vercel deploy --prod --token <VERCEL_TOKEN> --scope muddasiritgithubs-projects
```

## Database migrations

Naya migration ho to apne PC se production DB pe chalao (env vars `.deploy.env` aur Aiven se):
`DB_CONNECTION=pgsql`, `DB_HOST/DB_PORT/DB_DATABASE/DB_USERNAME` (Aiven), `DB_PASSWORD`,
`DB_SSLMODE=verify-full`, `DB_SSLROOTCERT=<path to aiven-ca.pem without spaces>` → `php -d extension=pdo_pgsql artisan migrate --force`.

## Emails

Abhi `MAIL_MAILER=log` hai — contact form kaam karta hai, leads admin panel mein aate hain,
lekin email nahi jati. Gmail App Password (https://myaccount.google.com/apppasswords) bana kar
API project mein `MAIL_MAILER=smtp`, `MAIL_HOST=smtp.gmail.com`, `MAIL_PORT=587`,
`MAIL_USERNAME`, `MAIL_PASSWORD` set karo aur redeploy karo.

## Free plans ki hadood

- **Vercel Hobby** personal / non-commercial use ke liye hai — business ke liye live karte waqt Pro plan.
- **Aiven free** PostgreSQL: 1 GB, ek node; lambi inactivity pe Aiven service ko power-off kar sakta hai
  (console se dobara on hoti hai).
- Serverless pe cron nahi chalta, is liye purane leads ka auto-delete (24 months) abhi nahi chalta.

## Docker / Render (optional, future)

`backend/Dockerfile`, `backend/docker/start.sh` aur `render.yaml` kisi bhi Docker host
(Render paid/card ke saath, VPS, etc.) ke liye tayyar hain.
