// KAN-183: every page and redirect of the site has a route in infra/main.tf.
// Without one, the load balancer answers 404 for it.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import config from "../astro.config.ts";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");

test("hosting: infra/main.tf routes exactly the site's pages and redirects", () => {
  const tf = read("../infra/main.tf");
  const list = /\n  pages = \[([^\]]*)\]/.exec(tf)[1];
  const moved = /\n  redirects = \{([^}]*)\}/.exec(tf)[1];
  const routed = [...list.matchAll(/"([^"]+)"/g), ...moved.matchAll(/"([^"]+)" *=/g)].map((m) => m[1]);

  const pages = readdirSync(new URL("../src/pages", import.meta.url), { recursive: true })
    .map((f) => f.replaceAll("\\", "/"))
    .filter((f) => /\.(astro|md|mdx|html)$/.test(f))
    .map((f) => `/${f.replace(/\.\w+$/, "").replace(/(^|\/)index$/, "")}`)
    .filter((p) => p !== "/" && p !== "/404");
  const redirects = Object.keys(config.redirects);
  assert.ok(pages.length > 0 && redirects.length > 0);

  assert.deepEqual(routed.toSorted(), [...pages, ...redirects].toSorted());
});
