import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://santan.ai",
  output: "static",
  trailingSlash: "never",
  // No inline scripts (KAN-285): every script is a file under /_astro/, so the
  // content security policy's script-src needs no hash or 'unsafe-inline'
  // (docs/implementation-plan.md).
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, "") || "/";
        return path !== "/contact/thanks" && path !== "/404";
      },
    }),
  ],
  redirects: {
    "/buying": {
      status: 301,
      destination: "/pricing",
    },
    "/demo": {
      status: 301,
      destination: "/contact?intent=walkthrough",
    },
    "/quote": {
      status: 301,
      destination: "/contact?intent=quote",
    },
  },
});
