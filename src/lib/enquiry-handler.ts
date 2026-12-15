/**
 * Enquiry handling — shared by every hosting adapter:
 *   netlify/functions/enquiry.mts   (Netlify — current client-review preview)
 *   functions/api/enquiry.ts        (Cloudflare Pages — intended production host)
 *
 * 1. Validates the submission with the same Zod schema as the browser form.
 * 2. Rejects bots: honeypot field, minimum fill time, Cloudflare Turnstile (when configured).
 * 3. Emails the enquiry to ENQUIRY_TO_EMAIL (Reply-To = the sender) and a confirmation to the
 *    sender, via Resend. Nothing is stored.
 * If the email variables are missing it answers 503 "not_configured" and the form tells the
 * visitor to call, email or WhatsApp instead — it never reports a false success.
 * Credentials are read from server-side environment variables only.
 */
import { services } from "../data/services";
import { enquirySchema, fieldErrors, MIN_FILL_SECONDS, type Enquiry } from "./enquiry-schema";

export interface EnquiryEnv {
  RESEND_API_KEY?: string;
  ENQUIRY_TO_EMAIL?: string;
  ENQUIRY_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function verifyTurnstile(secret: string, token: string | undefined, ip: string | null) {
  if (!token) return false;
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

async function sendEmail(env: EnquiryEnv, payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

/** Human-readable service name for emails (the form submits the service slug). */
export function serviceLabel(slug?: string) {
  if (!slug) return undefined;
  if (slug === "not-sure") return "Not sure yet, please advise";
  return services.find((s) => s.slug === slug)?.title ?? slug;
}

export function notificationSubject(e: Enquiry) {
  return e.kind === "quote"
    ? "New Request for Quotation – HH Marine Website"
    : "New Website Enquiry – HH Marine Website";
}

function notificationHtml(e: Enquiry) {
  const rows: [string, string | undefined][] = [
    ["Type", e.kind === "quote" ? "Quote request" : "Contact message"],
    ["Name", e.fullName],
    ["Company", e.company],
    ["Email", e.email],
    ["Phone", e.phone],
    ["Service", serviceLabel(e.service)],
    ["Subject", e.subject],
  ];
  return `<h2 style="font-family:Georgia,serif;color:#071B33">${e.kind === "quote" ? "New request for quotation" : "New website enquiry"}</h2>
<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="color:#667085">${k}</td><td style="color:#152536"><strong>${escape(v!)}</strong></td></tr>`)
    .join("")}</table>
<h3 style="font-family:Arial,sans-serif;font-size:14px;color:#667085;margin-top:20px">${e.kind === "quote" ? "Project / enquiry details" : "Message"}</h3>
<p style="font-family:Arial,sans-serif;font-size:14px;color:#152536;white-space:pre-wrap">${escape(e.message)}</p>
<p style="font-family:Arial,sans-serif;font-size:12px;color:#667085">Reply to this email to respond directly to the sender.</p>`;
}

function confirmationHtml(e: Enquiry) {
  return `<p style="font-family:Arial,sans-serif;font-size:15px;color:#152536">Dear ${escape(e.fullName)},</p>
<p style="font-family:Arial,sans-serif;font-size:15px;color:#152536">Thank you for contacting H.H. Marine &amp; Logistics Ltd. We have received your ${
    e.kind === "quote" ? "quote request" : "message"
  } (“${escape(e.subject)}”) and a member of our team will respond as soon as possible.</p>
<p style="font-family:Arial,sans-serif;font-size:15px;color:#152536">Kind regards,<br/>H.H. Marine &amp; Logistics Ltd<br/><em>Strategy &amp; Execution</em></p>`;
}

export async function handleEnquiry(request: Request, env: EnquiryEnv): Promise<Response> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, code: "bad_request" }, 400);
  }

  // Honeypot: pretend success so bots learn nothing.
  if (raw && typeof raw === "object" && (raw as { website?: string }).website) return json({ ok: true });

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) return json({ ok: false, code: "invalid", errors: fieldErrors(parsed.error) }, 400);
  const enquiry = parsed.data;

  if (Date.now() - enquiry.startedAt < MIN_FILL_SECONDS * 1000) return json({ ok: false, code: "too_fast" }, 400);

  if (!env.RESEND_API_KEY || !env.ENQUIRY_TO_EMAIL || !env.ENQUIRY_FROM_EMAIL) {
    return json({ ok: false, code: "not_configured" }, 503);
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const ok = await verifyTurnstile(env.TURNSTILE_SECRET_KEY, enquiry.turnstileToken, request.headers.get("CF-Connecting-IP"));
    if (!ok) return json({ ok: false, code: "spam_check_failed" }, 400);
  }

  try {
    await sendEmail(env, {
      from: env.ENQUIRY_FROM_EMAIL,
      to: [env.ENQUIRY_TO_EMAIL],
      reply_to: enquiry.email,
      subject: notificationSubject(enquiry),
      html: notificationHtml(enquiry),
    });
    // Confirmation to the sender is best-effort: the company has already received the enquiry.
    await sendEmail(env, {
      from: env.ENQUIRY_FROM_EMAIL,
      to: [enquiry.email],
      subject: "Thank you for contacting H.H. Marine & Logistics Ltd",
      html: confirmationHtml(enquiry),
    }).catch((err) => console.error("confirmation email failed", err));
  } catch (err) {
    console.error("enquiry email failed", err);
    return json({ ok: false, code: "delivery_failed" }, 502);
  }

  return json({ ok: true });
}

export const methodNotAllowed = () => json({ ok: false, code: "method_not_allowed" }, 405);
