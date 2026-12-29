// KAN-347: public/.well-known/security.txt (RFC 9116), with the same contact
// as the site's (src/content/copy.ts) and as Santan's own (register 33 D126).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const body = read("../public/.well-known/security.txt");
const all = (name) => [...body.matchAll(new RegExp(`^${name}: (.+)$`, "gm"))].map((m) => m[1]);

test("security.txt: the site's address, the canonical address, and only comments and fields", () => {
  const email = /contactEmail = "([^"]+)"/.exec(read("../src/content/copy.ts"))[1];
  assert.deepEqual(all("Contact"), [`mailto:${email}`]);
  assert.deepEqual(all("Canonical"), ["https://santan.ai/.well-known/security.txt"]);
  assert.ok(body.split("\n").every((l) => l === "" || l.startsWith("#") || /^[A-Za-z-]+: \S/.test(l)));
});

test("security.txt: Expires is given once, under a year away, and this fails 30 days before it passes", () => {
  assert.equal(all("Expires").length, 1);
  const days = (Date.parse(all("Expires")[0]) - Date.now()) / 86400000;
  assert.ok(days > 30, `security.txt expires in ${Math.floor(days)} days: check the contact, then move Expires (and Santan's SECURITY_TXT_EXPIRES)`);
  assert.ok(days < 366);
});
