/**
 * Kept for backwards compatibility — Firestore access now lives in
 * ./firestore.ts (REST API + create-only security rules, no private key).
 */
export { isFirestoreConfigured, saveDemoLead, type DemoLead } from "./firestore";
