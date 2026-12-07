# Deploy guide — free hosting

Teen free services istemal hongi. Teeno mein **"Sign up with GitHub"** chuno (account: `Muddasiritgithub`).

| Hissa | Service | Address milega |
|---|---|---|
| Database | [Aiven](https://aiven.io) — free PostgreSQL (Frankfurt) | (sirf backend use karega) |
| Laravel API | [Render](https://render.com) — free web service | `https://alvador-eagle-api.onrender.com` |
| Website + admin | [Vercel](https://vercel.com) — free Hobby plan | `https://alvador-eagle.vercel.app` |

> Order zaroori hai: **Database → Backend → Website**.

---

## Step 1 — Database (Aiven)

1. aiven.io → Sign up → **Create service**
   > Aiven ne free **MySQL** band kar diya hai, is liye free **PostgreSQL** use hota hai. Laravel dono ke saath same chalta hai.
2. Service type **PostgreSQL** · Plan: **Free** · Region: **DigitalOcean Frankfurt (do-fra)** → **Create service**
3. Service "Running" hone tak intezar karo (2–3 minute)
4. **Overview** page se ye cheezein kahin note kar lo:
   - **Host**, **Port**, **User** (`avnadmin`), **Password**, **Database name** (`defaultdb`)
   - **CA certificate → Download** (`ca.pem` file)

## Step 2 — APP_KEY banao (apne PC pe)

```
cd backend
php artisan key:generate --show
```
Jo line aaye (`base64:...`) use copy kar lo.

## Step 3 — Backend (Render)

1. render.com → Sign up with GitHub
2. **New → Blueprint** → repo `alvador-eagle` chuno (agar nazar na aaye: "Configure GitHub" se is repo ko access do)
3. Render `render.yaml` padh kar ye values maangega:

| Field | Kya daalna hai |
|---|---|
| `APP_KEY` | Step 2 wali line |
| `APP_URL` | `https://alvador-eagle-api.onrender.com` |
| `DB_HOST` / `DB_PORT` / `DB_DATABASE` / `DB_USERNAME` / `DB_PASSWORD` | Aiven se (Step 1) |
| `DB_CA_PEM` | `ca.pem` file Notepad mein kholo, **poora text** copy-paste karo |
| `FRONTEND_URL` | `https://alvador-eagle.vercel.app` (Step 5 mein confirm karenge) |
| `ADMIN_PASSWORD` | Admin panel ka mazboot password |
| `MAIL_PASSWORD` | Gmail App Password (neeche dekho). Abhi na ho to khaali chhor do — form phir bhi kaam karega, sirf email nahi jayegi |

4. **Apply** → build shuru (pehli dafa 5–10 minute)
5. Jab "Live" ho jaye, browser mein `https://alvador-eagle-api.onrender.com` kholo. Ye aana chahiye:
   ```
   {"name":"Alvador Eagle API","status":"ok", ...}
   ```
   Agar service ka naam alag mila ho (jaise `alvador-eagle-api-x1y2`), to wahi address aage har jagah use karo aur `APP_URL` bhi update karo.

## Step 4 — Website (Vercel)

1. vercel.com → Sign up with GitHub
2. **Add New… → Project** → `alvador-eagle` → **Import**
3. Framework: **Next.js** (khud detect hoga). Root Directory: `./` hi rehne do
4. **Environment Variables** mein ye 2 daalo:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://alvador-eagle.vercel.app` |
| `NEXT_PUBLIC_API_URL` | `https://alvador-eagle-api.onrender.com` |

5. **Deploy** → 2–3 minute → website live 🎉

## Step 5 — Dono ko aapas mein milao

Vercel jo **asli address** de (Project → Domains mein dikhta hai):
- Render → service → **Environment** → `FRONTEND_URL` = woh address → **Save** (khud redeploy hoga)
- Vercel → Project → **Settings → Environment Variables** → `NEXT_PUBLIC_SITE_URL` = woh address → **Deployments → … → Redeploy**

## Step 6 — Test karo

- Website kholo, pages aur links check karo
- Contact form bhejo → "Message received"
- `/admin` → `muddasirbalouch89@gmail.com` + Step 3 wala `ADMIN_PASSWORD` → Leads mein aapka message

---

## Gmail App Password (asli emails ke liye)

1. myaccount.google.com → **Security** → **2-Step Verification** on karo
2. Search karo **"App passwords"** → naam `Alvador Eagle` → **Create**
3. 16 letters ka password milega → Render mein `MAIL_PASSWORD` mein daalo (spaces ke baghair)

## Aage se updates

Bas `git push` karo — **Vercel aur Render dono khud** naya version deploy kar dete hain.

## Free plans ki hadood (zaroor parho)

- **Render free** backend 15 minute khaali rehne pe so jata hai; agli request pe jaagne mein ~1 minute lagta hai. Admin login ya contact form pehli dafa slow lag sakta hai — dobara try karo.
  *Optional:* [UptimeRobot](https://uptimerobot.com) (free) se har 5 minute `https://alvador-eagle-api.onrender.com/up` ping karwao to backend jaagta rehta hai.
- **Render free** pe cron jobs nahi chalte, is liye purane leads ka auto-delete abhi nahi chalega.
- **Vercel Hobby** sirf personal / non-commercial use ke liye hai. Business ke liye live karte waqt Pro plan ya apna server lena hoga.
- Free plans ki shartein badal sakti hain — sign up karte waqt current limits dekh lena.
