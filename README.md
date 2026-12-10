# Yantra — AI Services Website

Storytelling marketing site for Vikramjeet Singh's AI services: voice calling agents,
WhatsApp agents, business automations, websites & online stores, AI chatbots &
document AI, and internal systems. Worldwide audience, no pricing, one CTA:
**Book a free demo**.

## Stack

- Next.js (App Router) + TypeScript
- Firebase / Google Cloud for database + APIs (Cloud Firestore via REST API, create-only security rules)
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
collection `demoRequests`, via the Firestore REST API from the server.

**Current setup (10 Dec 2026): connected to Firebase project
`vikram-480113`. The `demoRequests` collection has validated create-only
rules (no public read/update/delete), the existing collections in that
project keep their previous access, and the Vercel env vars below are set.
Leads appear in Firebase console → Firestore Database → `demoRequests`
with `status: "new"`.**

If the env vars are ever removed, leads fall back to server logs only
(Vercel → Project → Logs) and the API returns `delivered:false`.

### Step by step

1. Go to the [Firebase console](https://console.firebase.google.com/) and
   **Create a project** (e.g. `yantra-services`). Google Analytics is optional.
   Stay on the free Spark plan.
2. In the project, open **Build → Firestore Database → Create database**.
   Pick a location near your customers (e.g. `europe-west2` / London) and
   start in **production mode**.
3. Open **Firestore Database → Rules** and publish create-only validated
   rules for the `demoRequests` collection: allow `create` only when the
   document has exactly the fields `name, email, company, service, message,
   receivedAt, source, status, createdAt` with the same size limits the API
   enforces, `source == "website-demo-form"` and `status == "new"`;
   deny all reads, updates and deletes, and deny everything else.
   Leads are then readable only in the Firebase console.
4. Open **Project settings → General → Your apps → Add app → Web**
   (nickname e.g. `Yantra website`; no Firebase Hosting needed) and copy
   the web config values.
5. In Vercel → Project → Settings → Environment Variables, add:

   ```
   FIREBASE_PROJECT_ID=<projectId from the web config>
   FIREBASE_API_KEY=<apiKey from the web config>
   ```

   The API key is a public identifier, not a secret — protection comes
   from the Firestore rules above. No private key is used anywhere.
6. Also set:

   ```
   NEXT_PUBLIC_SITE_URL=https://your-live-domain
   ```

   Used for SEO metadata, sitemap and robots.
7. Redeploy (Vercel → Deployments → Redeploy) so the new env vars take effect.
8. Submit the demo form once, then check Firebase console → Firestore
   Database → `demoRequests` — your test lead should be there with
   `status: "new"`.

### Lead email notifications (live)

`LEAD_WEBHOOK_URL` is set in Vercel and points at the Google Apps Script
web app **"Yantra lead notifications"** (script.google.com, Vikramjeet's
account), which emails every new lead to him with reply-to set to the
lead's email. The webhook URL carries a private token query parameter —
keep it in Vercel env vars only, never in this repo.

To point notifications somewhere else, set:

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
