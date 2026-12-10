import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

/**
 * Firebase Admin (server-side only) — Google Cloud / Firebase is the
 * database + API stack for this site. Leads are stored in Cloud Firestore.
 *
 * Required env vars (see README for step-by-step setup):
 *  - FIREBASE_PROJECT_ID
 *  - FIREBASE_CLIENT_EMAIL
 *  - FIREBASE_PRIVATE_KEY  (paste as-is; \n escapes are handled below)
 *
 * Returns null when the env vars are not set, so local dev / preview
 * still works — the API route then logs the lead and reports
 * delivered:false instead of failing.
 *
 * The Admin SDK bypasses Firestore security rules, so the rules can stay
 * fully locked down (no client access needed or wanted).
 */
let cachedApp: App | null | undefined;

function getAdminApp(): App | null {
  if (cachedApp !== undefined) return cachedApp;

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    cachedApp = null;
    return cachedApp;
  }

  try {
    cachedApp =
      getApps()[0] ??
      initializeApp({
        credential: cert({ projectId, clientEmail, privateKey }),
        projectId,
      });
  } catch (err) {
    // Bad credentials shouldn't take the form down — log and fall back
    // to delivered:false so the lead is at least in the server logs.
    console.error("[firebase-admin] init failed, check env vars:", err);
    cachedApp = null;
  }
  return cachedApp;
}

export function getDb(): Firestore | null {
  const app = getAdminApp();
  return app ? getFirestore(app) : null;
}
