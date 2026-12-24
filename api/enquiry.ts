/**
 * Vercel Serverless Function — POST /api/enquiry.
 * Uses the standard Node.js (IncomingMessage, ServerResponse) handler signature
 * for universal compatibility across Vercel runtimes while delegating all logic
 * to src/lib/enquiry-handler.ts.
 *
 * Configure in Vercel -> Project Settings -> Environment Variables:
 *   RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL, [TURNSTILE_SECRET_KEY].
 * Values are read on the server only and never reach the browser.
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { handleEnquiry, methodNotAllowed } from "../src/lib/enquiry-handler.js";

type VercelIncomingMessage = IncomingMessage & { body?: unknown };

async function readRequestBody(req: VercelIncomingMessage): Promise<string> {
  if (typeof req.body === "string") return req.body;
  if (Buffer.isBuffer(req.body)) return req.body.toString("utf8");
  if (req.body !== undefined) return JSON.stringify(req.body);

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function writeWebResponse(res: ServerResponse, response: Response): Promise<void> {
  res.statusCode = response.status;
  response.headers.forEach((value, key) => res.setHeader(key, value));
  res.end(await response.text());
}

export default async function handler(req: VercelIncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== "POST") {
    await writeWebResponse(res, methodNotAllowed());
    return;
  }

  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (Array.isArray(value)) headers.set(key, value.join(", "));
    else if (typeof value === "string") headers.set(key, value);
  }

  const forwardedIp =
    headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwardedIp && !headers.has("CF-Connecting-IP")) {
    headers.set("CF-Connecting-IP", forwardedIp);
  }

  const body = await readRequestBody(req);
  const host = headers.get("host") ?? "localhost";
  const webRequest = new Request(`https://${host}/api/enquiry`, {
    method: "POST",
    headers,
    body,
  });

  const env = {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    ENQUIRY_TO_EMAIL: process.env.ENQUIRY_TO_EMAIL,
    ENQUIRY_FROM_EMAIL: process.env.ENQUIRY_FROM_EMAIL,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
  };

  await writeWebResponse(res, await handleEnquiry(webRequest, env));
}
