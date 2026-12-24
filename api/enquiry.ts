/**
 * Vercel Serverless Function — POST /api/enquiry.
 * All validation, spam checks, and Resend email delivery live in src/lib/enquiry-handler.ts.
 * Configure in Vercel -> Project Settings -> Environment Variables:
 *   RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL, [TURNSTILE_SECRET_KEY].
 * Values are read on the server only and never reach the browser.
 */
import { handleEnquiry, methodNotAllowed } from "../src/lib/enquiry-handler";

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "POST") return methodNotAllowed();

    const env = {
      RESEND_API_KEY: process.env.RESEND_API_KEY,
      ENQUIRY_TO_EMAIL: process.env.ENQUIRY_TO_EMAIL,
      ENQUIRY_FROM_EMAIL: process.env.ENQUIRY_FROM_EMAIL,
      TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
    };

    const headers = new Headers(request.headers);
    const forwardedIp =
      request.headers.get("x-real-ip") ??
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (forwardedIp && !headers.has("CF-Connecting-IP")) {
      headers.set("CF-Connecting-IP", forwardedIp);
    }

    const body = await request.text();
    return handleEnquiry(new Request(request.url, { method: "POST", headers, body }), env);
  },
};
