/**
 * Cloudflare Pages Function — POST /api/enquiry (intended production host).
 * All logic lives in src/lib/enquiry-handler.ts. Configure in Cloudflare Pages → Settings →
 * Variables and Secrets: RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL, [TURNSTILE_SECRET_KEY].
 */
import { handleEnquiry, methodNotAllowed, type EnquiryEnv } from "../../src/lib/enquiry-handler";

export const onRequestPost = ({ request, env }: { request: Request; env: EnquiryEnv }) => handleEnquiry(request, env);
export const onRequest = methodNotAllowed;
