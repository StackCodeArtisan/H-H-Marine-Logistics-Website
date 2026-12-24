<script setup lang="ts">
/**
 * Quote / contact form.
 * - Instant validation with the shared Zod schema (same rules as the server).
 * - Spam protection: hidden honeypot, minimum fill time, Cloudflare Turnstile when a site key is set.
 * - Honest states: if email delivery is not configured yet (or the endpoint is not deployed),
 *   the form says so and offers phone / email / WhatsApp — it never pretends to have sent.
 */
import { computed, nextTick, onMounted, reactive, ref } from "vue";

import { enquirySchema, fieldErrors } from "@/lib/enquiry-schema";

const props = defineProps<{
  kind: "quote" | "contact";
  services?: { slug: string; title: string }[];
  phones: readonly { display: string; href: string }[];
  email: string;
  whatsapp: string;
}>();

const turnstileSiteKey = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY as string | undefined;

const form = reactive({
  fullName: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  location: "",
  subject: "",
  message: "",
  consent: false,
  website: "",
});
const errors = ref<Record<string, string>>({});
const touched = reactive<Record<string, boolean>>({});
const status = ref<"idle" | "sending" | "sent" | "unavailable" | "error">("idle");
const startedAt = ref(Date.now());
const turnstileToken = ref<string | undefined>();
const formEl = ref<HTMLFormElement | null>(null);
const uid = `f-${props.kind}`;

const payload = () => ({
  kind: props.kind,
  ...form,
  service: props.kind === "quote" ? form.service : "",
  location: props.kind === "quote" ? form.location : "",
  startedAt: startedAt.value,
  turnstileToken: turnstileToken.value,
});

function validate(onlyTouched = false) {
  const result = enquirySchema.safeParse(payload());
  const all = result.success ? {} : fieldErrors(result.error);
  errors.value = onlyTouched ? Object.fromEntries(Object.entries(all).filter(([k]) => touched[k])) : all;
  return result.success;
}

function blur(field: string) {
  touched[field] = true;
  validate(true);
}

async function submit() {
  if (status.value === "sending") return;
  Object.keys(form).forEach((k) => (touched[k] = true));
  if (!validate()) {
    await nextTick();
    const first = formEl.value?.querySelector<HTMLElement>("[aria-invalid='true']");
    first?.focus();
    return;
  }
  status.value = "sending";
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload()),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) status.value = "sent";
    else if (res.status === 503 || res.status === 404 || res.status === 405) status.value = "unavailable";
    else if (data.code === "invalid" && data.errors) {
      errors.value = data.errors;
      status.value = "idle";
    } else status.value = "error";
  } catch {
    status.value = "unavailable";
  }
}

onMounted(() => {
  startedAt.value = Date.now();
  if (props.kind === "quote") {
    const pre = new URLSearchParams(window.location.search).get("service");
    if (pre && props.services?.some((s) => s.slug === pre)) form.service = pre;
  }
  if (turnstileSiteKey) {
    (window as unknown as Record<string, unknown>).onHHTurnstile = (t: string) => (turnstileToken.value = t);
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    s.async = true;
    s.defer = true;
    document.head.appendChild(s);
  }
});

const serviceTitle = computed(() => props.services?.find((s) => s.slug === form.service)?.title);

const input =
  "mt-2 block h-12 w-full rounded-xl border border-line bg-white px-4 text-[0.975rem] text-ink transition outline-none placeholder:text-slate/70 focus:border-blue focus:ring-4 focus:ring-cyan/20 aria-[invalid=true]:border-red-600 aria-[invalid=true]:ring-red-100";
const label = "text-sm font-medium text-navy";
const errorCls = "mt-1.5 text-sm text-red-700";
</script>

<template>
  <!-- Success -->
  <div v-if="status === 'sent'" class="rounded-[1.5rem] border border-line bg-white p-8 sm:p-10" role="status" aria-live="polite">
    <span class="flex size-14 items-center justify-center rounded-full bg-cyan/15 text-cyan-ink">
      <svg viewBox="0 0 24 24" class="size-7" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
    </span>
    <h2 class="text-h3 mt-6 text-navy">{{ kind === "quote" ? "Quote request received" : "Thank you. Your message has been sent." }}</h2>
    <p v-if="kind === 'quote'" class="mt-3 leading-relaxed text-ink/75">
      Thank you for contacting H.H. Marine &amp; Logistics Ltd. Your quote request has been received successfully. Our team will review your enquiry and get back to you shortly.
    </p>
    <p v-else class="mt-3 leading-relaxed text-ink/75">
      A confirmation has been emailed to <strong class="text-navy">{{ form.email }}</strong>. Our team will respond as soon as possible.
    </p>
  </div>

  <!-- Not yet configured / endpoint unavailable -->
  <div v-else-if="status === 'unavailable'" class="rounded-[1.5rem] border border-amber-200 bg-amber-50 p-8 sm:p-10" role="alert">
    <h2 class="text-h3 text-navy">Online enquiries are not available yet.</h2>
    <p class="mt-3 leading-relaxed text-ink/80">
      Your message has <strong>not</strong> been sent. Please contact us directly and we will be glad to help:
    </p>
    <ul class="mt-6 space-y-3 text-navy">
      <li v-for="p in phones" :key="p.href"><a :href="p.href" class="font-semibold underline decoration-cyan underline-offset-4">Call {{ p.display }}</a></li>
      <li><a :href="`mailto:${email}?subject=${encodeURIComponent(form.subject || 'Website enquiry')}`" class="font-semibold underline decoration-cyan underline-offset-4">Email {{ email }}</a></li>
      <li><a :href="whatsapp" target="_blank" rel="noopener noreferrer" class="font-semibold underline decoration-cyan underline-offset-4">Chat on WhatsApp</a></li>
    </ul>
    <button type="button" class="mt-8 text-sm font-semibold text-slate underline underline-offset-4" @click="status = 'idle'">Back to the form</button>
  </div>

  <!-- Form -->
  <form v-else ref="formEl" novalidate class="grid gap-5 sm:grid-cols-2" :aria-busy="status === 'sending'" @submit.prevent="submit">
    <p v-if="status === 'error'" class="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2" role="alert">
      Something went wrong and your message was not sent. Please try again, or call {{ phones.map((p) => p.display).join(' or ') }}.
    </p>

    <!-- Honeypot (hidden from people and assistive tech) -->
    <div class="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
      <label :for="`${uid}-website`">Website</label>
      <input :id="`${uid}-website`" v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" />
    </div>

    <div>
      <label :for="`${uid}-name`" :class="label">Full name <span class="text-cyan-ink" aria-hidden="true">*</span></label>
      <input :id="`${uid}-name`" v-model="form.fullName" :class="input" type="text" name="fullName" autocomplete="name" required
        :aria-invalid="!!errors.fullName" :aria-describedby="errors.fullName ? `${uid}-name-e` : undefined" @blur="blur('fullName')" />
      <p v-if="errors.fullName" :id="`${uid}-name-e`" :class="errorCls">{{ errors.fullName }}</p>
    </div>

    <div>
      <label :for="`${uid}-company`" :class="label">Company / organisation <span class="font-normal text-slate">(optional)</span></label>
      <input :id="`${uid}-company`" v-model="form.company" :class="input" type="text" name="company" autocomplete="organization" @blur="blur('company')" />
    </div>

    <div>
      <label :for="`${uid}-email`" :class="label">Email address <span class="text-cyan-ink" aria-hidden="true">*</span></label>
      <input :id="`${uid}-email`" v-model="form.email" :class="input" type="email" name="email" autocomplete="email" inputmode="email" required
        :aria-invalid="!!errors.email" :aria-describedby="errors.email ? `${uid}-email-e` : undefined" @blur="blur('email')" />
      <p v-if="errors.email" :id="`${uid}-email-e`" :class="errorCls">{{ errors.email }}</p>
    </div>

    <div>
      <label :for="`${uid}-phone`" :class="label">Phone number <span class="font-normal text-slate">(optional)</span></label>
      <input :id="`${uid}-phone`" v-model="form.phone" :class="input" type="tel" name="phone" autocomplete="tel" inputmode="tel" placeholder="+234 …"
        :aria-invalid="!!errors.phone" :aria-describedby="errors.phone ? `${uid}-phone-e` : undefined" @blur="blur('phone')" />
      <p v-if="errors.phone" :id="`${uid}-phone-e`" :class="errorCls">{{ errors.phone }}</p>
    </div>

    <div v-if="kind === 'quote'" class="sm:col-span-2">
      <label :for="`${uid}-service`" :class="label">Service of interest <span class="text-cyan-ink" aria-hidden="true">*</span></label>
      <div class="relative">
        <select :id="`${uid}-service`" v-model="form.service" :class="[input, 'appearance-none pr-10']" name="service" required
          :aria-invalid="!!errors.service" :aria-describedby="errors.service ? `${uid}-service-e` : undefined" @blur="blur('service')">
          <option value="" disabled>Select a service</option>
          <option v-for="s in services" :key="s.slug" :value="s.slug">{{ s.title }}</option>
          <option value="not-sure">Not sure yet, please advise</option>
        </select>
        <svg class="pointer-events-none absolute top-1/2 right-4 mt-1 size-4 -translate-y-1/2 text-slate" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </div>
      <p v-if="errors.service" :id="`${uid}-service-e`" :class="errorCls">{{ errors.service }}</p>
    </div>

    <div v-if="kind === 'quote'" class="sm:col-span-2">
      <label :for="`${uid}-location`" :class="label">Project location <span class="font-normal text-slate">(optional)</span></label>
      <input :id="`${uid}-location`" v-model="form.location" :class="input" type="text" name="location"
        placeholder="e.g. Apapa, Lagos or offshore port location"
        :aria-invalid="!!errors.location" :aria-describedby="errors.location ? `${uid}-location-e` : undefined" @blur="blur('location')" />
      <p v-if="errors.location" :id="`${uid}-location-e`" :class="errorCls">{{ errors.location }}</p>
    </div>

    <div class="sm:col-span-2">
      <label :for="`${uid}-subject`" :class="label">Subject <span class="text-cyan-ink" aria-hidden="true">*</span></label>
      <input :id="`${uid}-subject`" v-model="form.subject" :class="input" type="text" name="subject" required
        :placeholder="kind === 'quote' && serviceTitle ? `e.g. ${serviceTitle} enquiry` : ''"
        :aria-invalid="!!errors.subject" :aria-describedby="errors.subject ? `${uid}-subject-e` : undefined" @blur="blur('subject')" />
      <p v-if="errors.subject" :id="`${uid}-subject-e`" :class="errorCls">{{ errors.subject }}</p>
    </div>

    <div class="sm:col-span-2">
      <label :for="`${uid}-message`" :class="label">{{ kind === "quote" ? "Project or enquiry description" : "Message" }} <span class="text-cyan-ink" aria-hidden="true">*</span></label>
      <textarea :id="`${uid}-message`" v-model="form.message" :class="[input, 'h-auto min-h-40 py-3']" name="message" rows="6" required
        :placeholder="kind === 'quote' ? 'Tell us about the requirement, location, timelines and any relevant background.' : ''"
        :aria-invalid="!!errors.message" :aria-describedby="`${uid}-message-h${errors.message ? ` ${uid}-message-e` : ''}`" @blur="blur('message')" />
      <p :id="`${uid}-message-h`" class="mt-1.5 text-xs text-slate">{{ form.message.trim().length }} / 5,000 characters</p>
      <p v-if="errors.message" :id="`${uid}-message-e`" :class="errorCls">{{ errors.message }}</p>
    </div>

    <div class="sm:col-span-2">
      <label class="flex items-start gap-3 text-sm leading-relaxed text-ink/80">
        <input v-model="form.consent" type="checkbox" name="consent" class="mt-1 size-4 shrink-0 accent-navy"
          :aria-invalid="!!errors.consent" :aria-describedby="errors.consent ? `${uid}-consent-e` : undefined" @change="blur('consent')" />
        <span>I agree that H.H. Marine &amp; Logistics Ltd may use these details to respond to my enquiry, as described in the
          <a href="/privacy" class="font-medium text-navy underline decoration-cyan underline-offset-2">privacy notice</a>.</span>
      </label>
      <p v-if="errors.consent" :id="`${uid}-consent-e`" :class="errorCls">{{ errors.consent }}</p>
    </div>

    <div v-if="turnstileSiteKey" class="sm:col-span-2">
      <div class="cf-turnstile" :data-sitekey="turnstileSiteKey" data-callback="onHHTurnstile" data-theme="light"></div>
    </div>

    <div class="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
      <p class="text-xs text-slate"><span class="text-cyan-ink">*</span> Required fields</p>
      <button type="submit" :disabled="status === 'sending'"
        class="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-navy px-8 text-base font-medium text-white transition-colors hover:bg-blue disabled:opacity-60">
        <span v-if="status === 'sending'">Sending…</span>
        <template v-else>{{ kind === "quote" ? "Send quote request" : "Send message" }}
          <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </template>
      </button>
    </div>
  </form>
</template>
