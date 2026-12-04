import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://santan.ai",
  output: "static",
  trailingSlash: "never",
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
