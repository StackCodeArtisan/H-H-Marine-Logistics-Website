// @ts-check
import sitemap from "@astrojs/sitemap";
import vue from "@astrojs/vue";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Set PUBLIC_SITE_URL once the client's domain is connected (used for canonical URLs + sitemap).
const site = process.env.PUBLIC_SITE_URL || "https://hh-marine.pages.dev";

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "never",
  build: { format: "directory" },
  integrations: [vue(), sitemap()],
  vite: { plugins: [tailwindcss()] },
  image: { responsiveStyles: true },
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
});
