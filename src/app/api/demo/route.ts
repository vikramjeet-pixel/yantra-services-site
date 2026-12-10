import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getDb } from "@/lib/firebase-admin";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max = 2000): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * Demo-request lead capture.
 *
 * Primary store: Cloud Firestore (Firebase / Google Cloud), collection
 * `demoRequests`, written server-side with the Firebase Admin SDK.
 * Configure FIREBASE_PROJECT_ID + FIREBASE_CLIENT_EMAIL +
 * FIREBASE_PRIVATE_KEY (see README).
 *
 * Optional extra: LEAD_WEBHOOK_URL POSTs the same lead JSON to any
 * webhook (n8n / Zapier / Make) as a notification hook.
 *
 * If Firebase env vars are not set (local dev / preview), the request is
 * still accepted and logged server-side, and the response reports
 * delivered:false so it is visible in logs/monitoring.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field.
  if (clean(body.website)) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const lead = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    company: clean(body.company, 200),
    service: clean(body.service, 120),
    message: clean(body.message, 4000),
    receivedAt: new Date().toISOString(),
    source: "website-demo-form",
  };

  if (!lead.name || !lead.company || !lead.service || !lead.message) {
    return NextResponse.json({ error: "Please fill in every field." }, { status: 400 });
  }
  if (!EMAIL_RE.test(lead.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  let delivered = false;
  const errors: string[] = [];

  // Primary store: Cloud Firestore.
  const db = getDb();
  if (db) {
    try {
      await db.collection("demoRequests").add({
        ...lead,
        createdAt: FieldValue.serverTimestamp(),
        status: "new",
      });
      delivered = true;
    } catch (err) {
      errors.push(`firestore:${err instanceof Error ? err.message : "write-failed"}`);
    }
  } else {
    errors.push("firestore:not-configured");
  }

  // Optional notification hook.
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (res.ok) delivered = true;
      else errors.push(`webhook:${res.status}`);
    } catch {
      errors.push("webhook:fetch-failed");
    }
  }

  if (!delivered) {
    // Visible in Vercel function logs until Firebase env vars are configured.
    console.log("[demo-lead] not delivered (configure Firebase env vars, see README):", lead, errors);
  } else if (errors.length) {
    console.log("[demo-lead] delivered with warnings:", errors);
  }

  return NextResponse.json({ ok: true, delivered });
}
