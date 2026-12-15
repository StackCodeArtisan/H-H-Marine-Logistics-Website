/**
 * Netlify Function — POST /api/enquiry (client-review preview on Netlify).
 * All logic lives in src/lib/enquiry-handler.ts. Configure in Netlify → Project configuration →
 * Environment variables (scope: Functions): RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL,
 * [TURNSTILE_SECRET_KEY]. Values are read on the server only and never reach the browser.
 */
import { handleEnquiry, methodNotAllowed } from "../../src/lib/enquiry-handler";

export default async (request: Request) => {
  if (request.method !== "POST") return methodNotAllowed();
  const env = {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    ENQUIRY_TO_EMAIL: process.env.ENQUIRY_TO_EMAIL,
    ENQUIRY_FROM_EMAIL: process.env.ENQUIRY_FROM_EMAIL,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
  };
  // Netlify passes the visitor IP in this header; Turnstile verification reads CF-Connecting-IP.
  const headers = new Headers(request.headers);
  const ip = request.headers.get("x-nf-client-connection-ip");
  if (ip && !headers.has("CF-Connecting-IP")) headers.set("CF-Connecting-IP", ip);
  const body = await request.text();
  return handleEnquiry(new Request(request.url, { method: "POST", headers, body }), env);
};

export const config = { path: "/api/enquiry" };
