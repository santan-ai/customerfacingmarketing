// KAN-347: public/.well-known/security.txt (RFC 9116). The contact is checked
// against the site's (src/content/copy.ts). Santan's own file (register 33
// D126) is in another repository: the two are kept in step by hand.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const body = read("../public/.well-known/security.txt");
// Field names are case-insensitive (RFC 9116), so "expires:" is a second Expires.
const all = (name) => [...body.matchAll(new RegExp(`^${name}:\\s*(.+)$`, "gmi"))].map((m) => m[1]);

test("security.txt: the site's address, the canonical address, and only comments and fields", () => {
  const email = /contactEmail = "([^"]+)"/.exec(read("../src/content/copy.ts"))[1];
  assert.deepEqual(all("Contact"), [`mailto:${email}`]);
  assert.deepEqual(all("Canonical"), ["https://santan.ai/.well-known/security.txt"]);
  assert.ok(body.split("\n").every((l) => l === "" || l.startsWith("#") || /^[A-Za-z-]+: \S/.test(l)));
});

test("security.txt: Expires is given once, under a year away, and this fails 30 days before it passes", () => {
  assert.equal(all("Expires").length, 1);
  assert.match(all("Expires")[0], /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?Z$/, "an RFC 3339 instant");
  const days = (Date.parse(all("Expires")[0]) - Date.now()) / 86400000;
  assert.ok(days > 30, `security.txt expires in ${Math.floor(days)} days: check the contact, then move Expires (and Santan's SECURITY_TXT_EXPIRES)`);
  assert.ok(days < 366);
});
