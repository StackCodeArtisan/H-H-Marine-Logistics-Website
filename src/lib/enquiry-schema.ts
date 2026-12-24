/**
 * Enquiry validation — shared by the browser form (instant feedback) and the
 * Cloudflare Pages Function (authoritative server-side check).
 */
import { z } from "zod";

const optionalText = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

export const enquirySchema = z
  .object({
    kind: z.enum(["quote", "contact"]),
    fullName: z.string().trim().min(2, "Please enter your full name.").max(120, "Name is too long."),
    company: optionalText(160),
    email: z.string().trim().max(254).pipe(z.email("Please enter a valid email address.")),
    phone: z
      .string()
      .trim()
      .max(40)
      .regex(/^$|^[+()\d][\d\s()+-]{6,}$/, "Please enter a valid phone number.")
      .optional(),
    service: optionalText(80),
    location: optionalText(160),
    subject: z.string().trim().min(3, "Please add a short subject.").max(200, "Subject is too long."),
    message: z
      .string()
      .trim()
      .min(20, "Please add a little more detail (at least 20 characters).")
      .max(5000, "Message is too long (5,000 characters maximum)."),
    consent: z.literal(true, { error: "Please confirm you have read the privacy notice." }),
    /** Honeypot — must stay empty (hidden from people, filled by bots). */
    website: z.string().max(0).optional(),
    /** Time the form was first shown (ms since epoch) — rejects instant bot submissions. */
    startedAt: z.number().int().positive(),
    turnstileToken: z.string().max(4096).optional(),
  })
  .superRefine((d, ctx) => {
    if (d.kind === "quote" && !d.service) {
      ctx.addIssue({ code: "custom", path: ["service"], message: "Please choose the service you are interested in." });
    }
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

/** Minimum seconds between the form appearing and being submitted. */
export const MIN_FILL_SECONDS = 3;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
