<script setup lang="ts">
/**
 * Full-screen navigation for tablet and phone (hydrated below 1280px only).
 * Accessible dialog: focus moves into the menu, Tab is trapped, Esc closes,
 * focus returns to the trigger, page scroll is locked while open.
 */
import { Mail, Menu, Phone, X } from "lucide-vue-next";
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = defineProps<{
  items: { href: string; label: string }[];
  quote: { href: string; label: string };
  current: string;
  phones: readonly { display: string; href: string }[];
  email: string;
  whatsapp: string;
  legal: string;
}>();

const open = ref(false);
// The Teleport is created only after hydration: hydrating a Teleport against <body>
// (which the server never rendered into) makes Vue remove unrelated body nodes.
const mounted = ref(false);
onMounted(() => (mounted.value = true));
const trigger = ref<HTMLButtonElement | null>(null);
const panel = ref<HTMLElement | null>(null);
const links = [...props.items, props.quote];

const isActive = (href: string) => (href === "/" ? props.current === "/" : props.current.startsWith(href));
const pad = (n: number) => String(n).padStart(2, "0");

function onKeydown(e: KeyboardEvent) {
  if (!open.value) return;
  if (e.key === "Escape") {
    e.preventDefault();
    open.value = false;
    return;
  }
  if (e.key !== "Tab" || !panel.value) return;
  const focusable = panel.value.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last?.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first?.focus();
  }
}

watch(open, async (isOpen) => {
  const root = document.documentElement;
  root.dataset.menuOpen = String(isOpen);
  root.style.overflow = isOpen ? "hidden" : "";
  if (isOpen) {
    document.addEventListener("keydown", onKeydown);
    await nextTick();
    panel.value?.querySelector<HTMLElement>("button, a[href]")?.focus();
  } else {
    document.removeEventListener("keydown", onKeydown);
    trigger.value?.focus();
  }
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
  document.documentElement.style.overflow = "";
});
</script>

<template>
  <button
    ref="trigger"
    type="button"
    class="inline-flex size-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors group-data-[scrolled=true]/h:border-navy/15 group-data-[scrolled=true]/h:text-navy hover:bg-white/10 group-data-[scrolled=true]/h:hover:bg-mist xl:hidden"
    aria-haspopup="dialog"
    :aria-expanded="open"
    aria-controls="mobile-menu"
    aria-label="Open menu"
    @click="open = true"
  >
    <Menu class="size-5" aria-hidden="true" />
  </button>

  <Teleport v-if="mounted" to="body">
    <Transition
      enter-active-class="transition duration-500 ease-[cubic-bezier(0.22,0.7,0.18,1)]"
      enter-from-class="opacity-0 [clip-path:inset(0_0_100%_0)]"
      enter-to-class="opacity-100 [clip-path:inset(0_0_0_0)]"
      leave-active-class="transition duration-250 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        id="mobile-menu"
        ref="panel"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        class="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-navy-deep contours-light text-white"
      >
        <div
          class="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-deep/60 via-navy-deep/90 to-navy-deep"
        />

        <div class="relative container-site flex h-[72px] shrink-0 items-center justify-between">
          <a href="/" class="font-serif text-lg leading-tight" @click="open = false">
            H.H. Marine &amp; Logistics Ltd
          </a>
          <button
            type="button"
            class="inline-flex size-11 items-center justify-center rounded-full border border-white/25 hover:bg-white/10"
            aria-label="Close menu"
            @click="open = false"
          >
            <X class="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Main" class="relative container-site flex-1 pt-4 pb-8">
          <ul class="border-t border-white/10">
            <li
              v-for="(item, i) in links"
              :key="item.href"
              class="animate-rise border-b border-white/10"
              :style="{ animationDelay: `${100 + i * 50}ms` }"
            >
              <a
                :href="item.href"
                :aria-current="isActive(item.href) ? 'page' : undefined"
                class="group flex items-baseline gap-5 py-4 sm:py-5"
                @click="open = false"
              >
                <span class="w-6 font-mono text-xs text-cyan-soft/80 tabular-nums">{{ pad(i + 1) }}</span>
                <span
                  class="font-serif text-[1.9rem] leading-none transition-colors sm:text-[2.5rem]"
                  :class="isActive(item.href) ? 'text-white italic' : 'text-white/75 group-hover:text-white'"
                >
                  {{ item.label }}
                </span>
              </a>
            </li>
          </ul>
        </nav>

        <div class="relative container-site grid gap-6 border-t border-white/10 pt-7 pb-10 sm:grid-cols-2">
          <div class="space-y-3 text-sm text-on-dark">
            <a v-for="p in phones" :key="p.href" :href="p.href" class="flex items-center gap-3 hover:text-white">
              <Phone class="size-4 text-cyan" aria-hidden="true" /> {{ p.display }}
            </a>
            <a :href="`mailto:${email}`" class="flex items-center gap-3 break-all hover:text-white">
              <Mail class="size-4 text-cyan" aria-hidden="true" /> {{ email }}
            </a>
            <p class="pt-2 text-xs text-white/50">{{ legal }}</p>
          </div>
          <div class="flex sm:justify-end">
            <a
              :href="whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex h-12 items-center gap-2.5 rounded-full px-6 text-sm font-semibold glass hover:bg-white/15"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" class="size-4 text-[#25D366]" aria-hidden="true">
                <path
                  d="M12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9C23.94 5.34 18.6 0 12.05 0Zm0 21.78a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.88 9.88 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.89 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.25-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35Z"
                />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
