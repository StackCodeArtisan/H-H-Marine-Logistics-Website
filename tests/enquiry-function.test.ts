/**
 * Tests for the Cloudflare Pages Function (run: npm test).
 * Uses a mocked fetch so no real email is sent.
 */
import assert from "node:assert/strict";
import { test } from "node:test";

import { PassThrough } from "node:stream";
import type { IncomingMessage, ServerResponse } from "node:http";
import { onRequestPost } from "../functions/api/enquiry";
import netlifyHandler from "../netlify/functions/enquiry.mts";
import vercelHandler from "../api/enquiry";

const valid = {
  kind: "quote",
  fullName: "Ada Okafor",
  company: "Example Ltd",
  email: "ada@example.com",
  phone: "+234 801 234 5678",
  service: "barge-operations",
  subject: "Barge transport enquiry",
  message: "We would like support reviewing our cargo clearance process at Apapa.",
  consent: true,
  website: "",
  startedAt: Date.now() - 10_000,
};
const env = { RESEND_API_KEY: "re_test", ENQUIRY_TO_EMAIL: "info@example.com", ENQUIRY_FROM_EMAIL: "web@example.com" };
const req = (body: unknown) =>
  new Request("https://x/api/enquiry", { method: "POST", body: JSON.stringify(body), headers: { "content-type": "application/json" } });

function mockFetch(handler: (url: string, init?: RequestInit) => Response) {
  const calls: { url: string; body: string }[] = [];
  globalThis.fetch = (async (url: string, init?: RequestInit) => {
    calls.push({ url: String(url), body: String(init?.body ?? "") });
    return handler(String(url), init);
  }) as typeof fetch;
  return calls;
}

test("valid quote sends notification (all fields, subject, reply-to) + confirmation", async () => {
  const calls = mockFetch(() => new Response("{}", { status: 200 }));
  const res = await onRequestPost({ request: req(valid), env });
  assert.equal(res.status, 200);
  assert.equal(calls.length, 2);
  const mail = JSON.parse(calls[0].body);
  assert.deepEqual(mail.to, ["info@example.com"]);
  assert.equal(mail.reply_to, "ada@example.com");
  assert.equal(mail.subject, "New Request for Quotation – HH Marine Website");
  for (const v of ["Ada Okafor", "Example Ltd", "ada@example.com", "+234 801 234 5678", "Barge Operations", "Barge transport enquiry", "cargo clearance process"]) {
    assert.ok(mail.html.includes(v), `notification is missing ${v}`);
  }
  assert.deepEqual(JSON.parse(calls[1].body).to, ["ada@example.com"]);
});

test("contact messages use the enquiry subject", async () => {
  const calls = mockFetch(() => new Response("{}"));
  await onRequestPost({ request: req({ ...valid, kind: "contact", service: "" }), env });
  assert.equal(JSON.parse(calls[0].body).subject, "New Website Enquiry – HH Marine Website");
});

test("email provider failure returns an error (never a false success)", async () => {
  mockFetch(() => new Response("bad", { status: 500 }));
  const res = await onRequestPost({ request: req(valid), env });
  assert.equal(res.status, 502);
  assert.equal((await res.json()).ok, false);
});

test("Netlify adapter reads server env vars and serves the same handler", async () => {
  const calls = mockFetch(() => new Response("{}"));
  Object.assign(process.env, env);
  try {
    const res = await netlifyHandler(req(valid));
    assert.equal(res.status, 200);
    assert.deepEqual(JSON.parse(calls[0].body).to, ["info@example.com"]);
    assert.equal((await netlifyHandler(new Request("https://x/api/enquiry"))).status, 405);
  } finally {
    for (const k of Object.keys(env)) delete process.env[k];
  }
  const unconfigured = await netlifyHandler(req(valid));
  assert.equal(unconfigured.status, 503);
});

test("invalid fields are rejected with field errors", async () => {
  mockFetch(() => new Response("{}"));
  const res = await onRequestPost({ request: req({ ...valid, email: "nope", message: "short" }), env });
  assert.equal(res.status, 400);
  const data = await res.json();
  assert.ok(data.errors.email && data.errors.message);
});

test("quote without a service is rejected", async () => {
  const res = await onRequestPost({ request: req({ ...valid, service: "" }), env });
  assert.equal(res.status, 400);

  const emptyQuote = await onRequestPost({
    request: req({ kind: "quote", fullName: "", email: "", service: "", subject: "", message: "", consent: false, startedAt: Date.now() - 10_000 }),
    env,
  });
  assert.equal(emptyQuote.status, 400);
  const emptyErrors = (await emptyQuote.json()).errors;
  assert.ok(emptyErrors.fullName && emptyErrors.email && emptyErrors.service && emptyErrors.subject && emptyErrors.message && emptyErrors.consent);
});

test("honeypot submissions are silently dropped", async () => {
  const calls = mockFetch(() => new Response("{}"));
  const res = await onRequestPost({ request: req({ ...valid, website: "spam" }), env });
  assert.equal(res.status, 200);
  assert.equal(calls.length, 0);
});

test("instant submissions are rejected", async () => {
  const res = await onRequestPost({ request: req({ ...valid, startedAt: Date.now() }), env });
  assert.equal(res.status, 400);
});

test("missing email configuration returns 503 not_configured", async () => {
  const res = await onRequestPost({ request: req(valid), env: {} });
  assert.equal(res.status, 503);
  assert.equal((await res.json()).code, "not_configured");
});

test("failed Turnstile check is rejected", async () => {
  mockFetch((url) => (url.includes("turnstile") ? Response.json({ success: false }) : new Response("{}")));
  const res = await onRequestPost({ request: req({ ...valid, turnstileToken: "t" }), env: { ...env, TURNSTILE_SECRET_KEY: "s" } });
  assert.equal(res.status, 400);
});

test("HTML in the message is escaped in the email", async () => {
  const calls = mockFetch(() => new Response("{}"));
  await onRequestPost({ request: req({ ...valid, message: "<script>alert(1)</script> please review our process" }), env });
  assert.doesNotMatch(calls[0].body, /<script>/);
  assert.match(calls[0].body, /&lt;script&gt;/);
});

async function invokeVercel(method: string, body?: unknown) {
  const reqStream = new PassThrough() as unknown as IncomingMessage & { body?: unknown; push: (c: unknown) => void };
  reqStream.method = method;
  reqStream.headers = { "content-type": "application/json", host: "www.hhmarinelogistics.com.ng" };
  if (body !== undefined) {
    reqStream.push(JSON.stringify(body));
  }
  reqStream.push(null);

  const responseHeaders: Record<string, string> = {};
  let statusCode = 200;
  let responseBody = "";
  const res = {
    set statusCode(code: number) {
      statusCode = code;
    },
    get statusCode() {
      return statusCode;
    },
    setHeader(k: string, v: string) {
      responseHeaders[k.toLowerCase()] = String(v);
    },
    end(chunk?: string | Buffer) {
      if (chunk) responseBody += chunk.toString();
    },
  } as unknown as ServerResponse;

  await vercelHandler(reqStream, res);
  return { status: statusCode, headers: responseHeaders, json: () => JSON.parse(responseBody) };
}

test("Vercel adapter reads server env vars, includes location, and enforces method/config checks", async () => {
  const calls = mockFetch(() => new Response("{}"));
  Object.assign(process.env, env);
  try {
    const res = await invokeVercel("POST", { ...valid, location: "Apapa Port, Lagos" });
    assert.equal(res.status, 200);
    const mail = JSON.parse(calls[0].body);
    assert.ok(mail.html.includes("Project location"));
    assert.ok(mail.html.includes("Apapa Port, Lagos"));
    assert.equal((await invokeVercel("GET")).status, 405);
  } finally {
    for (const k of Object.keys(env)) delete process.env[k];
  }
  const unconfigured = await invokeVercel("POST", valid);
  assert.equal(unconfigured.status, 503);
});

test("invalid phone number and XSS in location are rejected/escaped", async () => {
  const calls = mockFetch(() => new Response("{}"));
  const badPhone = await onRequestPost({ request: req({ ...valid, phone: "not-a-phone" }), env });
  assert.equal(badPhone.status, 400);
  const badData = await badPhone.json();
  assert.ok(badData.errors.phone);

  await onRequestPost({ request: req({ ...valid, location: "<img src=x onerror=alert(1)>" }), env });
  assert.doesNotMatch(calls[0].body, /<img/);
  assert.match(calls[0].body, /&lt;img src=x onerror=alert\(1\)&gt;/);
});
