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
import { services } from "../data/services.js";
import { enquirySchema, fieldErrors, MIN_FILL_SECONDS, type Enquiry } from "./enquiry-schema.js";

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
    ["Type", e.kind === "quote" ? "Request for Quotation" : "Website Enquiry"],
    ["Full name", e.fullName],
    ["Company", e.company],
    ["Email", e.email],
    ["Phone", e.phone],
    ["Service required", serviceLabel(e.service)],
    ["Project location", e.location],
    ["Subject", e.subject],
  ];
  const heading = e.kind === "quote" ? "New Request for Quotation" : "New Website Enquiry";
  const bodyLabel = e.kind === "quote" ? "Project Details / Message" : "Message";
  const tableRows = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #E4EAF1;color:#526173;width:160px;vertical-align:top;">${k}</td><td style="padding:8px 12px;border-bottom:1px solid #E4EAF1;color:#071B33;font-weight:600;">${escape(v!)}</td></tr>`,
    )
    .join("");

  return `<div style="background:#F4F7FA;padding:24px 16px;font-family:Arial,Helvetica,sans-serif;color:#152536;">
  <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #DDE5EE;border-radius:12px;overflow:hidden;">
    <div style="background:#071B33;padding:22px 24px;">
      <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#20C4D8;font-weight:700;">H.H. Marine &amp; Logistics Ltd</p>
      <h1 style="margin:6px 0 0;font-family:Georgia,serif;font-size:22px;font-weight:600;color:#FFFFFF;">${heading}</h1>
    </div>
    <div style="padding:24px;">
      <table cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;font-size:14px;">${tableRows}</table>
      <h2 style="margin:22px 0 8px;font-size:13px;letter-spacing:0.06em;text-transform:uppercase;color:#526173;">${bodyLabel}</h2>
      <div style="background:#F8FAFC;border:1px solid #E4EAF1;border-radius:8px;padding:14px 16px;font-size:14px;line-height:1.6;color:#152536;white-space:pre-wrap;">${escape(e.message)}</div>
      <p style="margin:18px 0 0;font-size:12px;color:#526173;">Reply directly to this email to respond to <strong>${escape(e.fullName)}</strong> (${escape(e.email)}).</p>
    </div>
  </div>
</div>`;
}

function confirmationHtml(e: Enquiry) {
  return `<div style="background:#F4F7FA;padding:24px 16px;font-family:Arial,Helvetica,sans-serif;color:#152536;">
  <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #DDE5EE;border-radius:12px;overflow:hidden;">
    <div style="background:#071B33;padding:20px 24px;">
      <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#20C4D8;font-weight:700;">H.H. Marine &amp; Logistics Ltd</p>
    </div>
    <div style="padding:24px;font-size:15px;line-height:1.6;">
      <p style="margin:0 0 14px;">Dear ${escape(e.fullName)},</p>
      <p style="margin:0 0 14px;">Thank you for contacting H.H. Marine &amp; Logistics Ltd. Your ${
        e.kind === "quote" ? "quote request" : "enquiry"
      } (<strong>“${escape(e.subject)}”</strong>) has been received successfully. Our team will review your details and respond shortly.</p>
      <p style="margin:20px 0 0;color:#071B33;">Kind regards,<br/><strong>H.H. Marine &amp; Logistics Ltd</strong><br/><span style="color:#526173;font-size:13px;">Strategy &amp; Execution</span></p>
    </div>
  </div>
</div>`;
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
    const clientIp =
      request.headers.get("CF-Connecting-IP") ??
      request.headers.get("x-real-ip") ??
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      null;
    const ok = await verifyTurnstile(env.TURNSTILE_SECRET_KEY, enquiry.turnstileToken, clientIp);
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
