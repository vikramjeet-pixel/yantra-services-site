/**
 * Cloud Firestore (Firebase / Google Cloud) lead storage, server-side only.
 *
 * Writes go through the Firestore REST API using the project's public web
 * API key. Firestore security rules allow CREATE only on the demoRequests
 * collection, with strict field/type/size validation, and deny all reads,
 * updates and deletes — so no private key or service account is needed and
 * leads can only be read in the Firebase console.
 *
 * Required env vars (see README):
 *  - FIREBASE_PROJECT_ID
 *  - FIREBASE_API_KEY  (public web config apiKey, not a secret)
 */

export interface DemoLead {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
  receivedAt: string;
  source: string;
}

export function isFirestoreConfigured(): boolean {
  return Boolean(process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_API_KEY);
}

export async function saveDemoLead(lead: DemoLead): Promise<void> {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const apiKey = process.env.FIREBASE_API_KEY;
  if (!projectId || !apiKey) {
    throw new Error("not-configured");
  }

  const url =
    `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}` +
    `/databases/(default)/documents/demoRequests?key=${encodeURIComponent(apiKey)}`;

  const fields: Record<string, { stringValue: string } | { timestampValue: string }> = {
    name: { stringValue: lead.name },
    email: { stringValue: lead.email },
    company: { stringValue: lead.company },
    service: { stringValue: lead.service },
    message: { stringValue: lead.message },
    receivedAt: { stringValue: lead.receivedAt },
    source: { stringValue: lead.source },
    status: { stringValue: "new" },
    createdAt: { timestampValue: new Date().toISOString() },
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fields }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`firestore-rest-${res.status}:${detail.slice(0, 300)}`);
  }
}
