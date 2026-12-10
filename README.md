# Yantra — AI Services Website

Storytelling marketing site for Vikramjeet Singh's AI services: voice calling agents,
WhatsApp agents, business automations, websites & online stores, AI chatbots &
document AI, and internal systems. Worldwide audience, no pricing, one CTA:
**Book a free demo**.

## Stack

- Next.js (App Router) + TypeScript
- Firebase / Google Cloud for database + APIs (Cloud Firestore via Firebase Admin SDK)
- Tailwind CSS v4
- GSAP ScrollTrigger scroll reveals + original canvas ASCII motif
- Space Grotesk (display) + Inter (body) via `next/font`
- Bright, Apple-style palette with a warm amber accent

## Run locally

```bash
npm install
npm run dev
```

## Rename the brand

The brand name lives in **one file**: `src/config/brand.ts`.
Change `name` (and tagline/founder details if needed) and the whole site updates.
Also update `NEXT_PUBLIC_SITE_URL` if the domain changes.

## Demo form — Firebase setup (IMPORTANT)

The form posts to `POST /api/demo` with server-side validation and a honeypot.
Each valid lead is stored in **Cloud Firestore** (Firebase / Google Cloud),
collection `demoRequests`, using the Firebase Admin SDK on the server.

**Until the three Firebase env vars below are set, leads are only written to
the server logs (Vercel → Project → Logs) and the API returns
`delivered:false` — they will not be saved.**

### Step by step

1. Go to the [Firebase console](https://console.firebase.google.com/) and
   **Create a project** (e.g. `yantra-services`). Google Analytics is optional.
2. In the project, open **Build → Firestore Database → Create database**.
   Pick a location near your customers (e.g. `eur3` / London) and start in
   **production mode**. Leave the security rules locked — the server uses the
   Admin SDK, which bypasses rules, and no browser/client access is needed.
3. Open **Project settings (gear icon) → Service accounts** tab.
4. Click **Generate new private key → Generate key**. A JSON file downloads.
   Keep it private — never commit it to GitHub.
5. In Vercel → Project → Settings → Environment Variables, add these three
   values from that JSON file:

   ```
   FIREBASE_PROJECT_ID=<project_id from the JSON>
   FIREBASE_CLIENT_EMAIL=<client_email from the JSON>
   FIREBASE_PRIVATE_KEY=<private_key from the JSON, pasted as-is with its \n escapes>
   ```

   Paste the private key exactly as it appears in the JSON (including the
   `\n` sequences and the BEGIN/END lines) — the code converts `\n` back to
   real newlines. If Vercel's UI strips the quotes, that's fine.
6. Also set:

   ```
   NEXT_PUBLIC_SITE_URL=https://your-live-domain
   ```

   Used for SEO metadata, sitemap and robots.
7. Redeploy (Vercel → Deployments → Redeploy) so the new env vars take effect.
8. Submit the demo form once, then check Firebase console → Firestore
   Database → `demoRequests` — your test lead should be there with
   `status: "new"`.

### Optional: webhook notification

To also get pinged on every lead, set:

```
LEAD_WEBHOOK_URL=https://your-webhook-url
```

The lead is POSTed as JSON:
`{ name, email, company, service, message, receivedAt, source }`.
Point it at an n8n/Zapier/Make workflow that emails or WhatsApps you.
Firestore stays the primary store either way.

## Deploy

Connected to Vercel. Push to `main` on GitHub and Vercel deploys production
automatically (once the GitHub repo is connected in the Vercel project).
