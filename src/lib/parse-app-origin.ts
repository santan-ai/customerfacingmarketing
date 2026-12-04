/**
 * The rule for PUBLIC_SANTAN_APP_ORIGIN (KAN-285). Pure, so `node --test`
 * can import it; src/lib/app-origin.ts applies it to the build's value.
 *
 * Empty or unset: null (no Sign in, no sign-up, the pricing card without
 * amounts). Otherwise an origin only: https to a DNS name (letters, digits
 * and hyphens, at least two labels, not an IP address); no user, path,
 * query or fragment (a single trailing "/" is allowed). http://localhost
 * (or 127.0.0.1, [::1]) only when `allowLocal` is set, which app-origin.ts
 * does for `astro dev` alone: a built site that runs a script from the
 * visitor's own machine would run whatever listens there. For the same
 * reason a built site refuses the names that resolve to the visitor's own
 * machine or a private network (*.localhost, *.local, *.internal,
 * *.localdomain, *.home.arpa). The list is best-effort, not complete.
 * Anything else throws, so a build with a bad value fails instead of
 * shipping links that go nowhere. The value is set at deploy, not written
 * into this repository's code.
 */
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

const DNS_NAME = /^(?!-)[a-z0-9-]{1,63}(?<!-)(\.(?!-)[a-z0-9-]{1,63}(?<!-))+$/;
const IPV4ISH = /^[0-9.]+$/;
const PRIVATE_NAME = /(^|\.)(localhost|local|internal|localdomain|home\.arpa)$/;

export function parseAppOrigin(
  raw: string | undefined | null,
  { allowLocal = false }: { allowLocal?: boolean } = {},
): string | null {
  const value = (raw ?? "").trim();
  if (value === "") return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`PUBLIC_SANTAN_APP_ORIGIN is not a URL: ${JSON.stringify(value)}`);
  }
  const local = allowLocal && LOCAL_HOSTS.has(url.hostname);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) {
    throw new Error(
      `PUBLIC_SANTAN_APP_ORIGIN must be https (http only for localhost under astro dev): ${JSON.stringify(value)}`,
    );
  }
  const host = url.hostname;
  if (!local && (!DNS_NAME.test(host) || IPV4ISH.test(host) || PRIVATE_NAME.test(host))) {
    throw new Error(
      `PUBLIC_SANTAN_APP_ORIGIN must name a DNS host, not an IP address or localhost: ${JSON.stringify(value)}`,
    );
  }
  if (url.username || url.password) {
    throw new Error("PUBLIC_SANTAN_APP_ORIGIN must not carry a user name or password.");
  }
  if (url.pathname !== "/" || url.search || url.hash || /[?#]/.test(value)) {
    throw new Error(
      `PUBLIC_SANTAN_APP_ORIGIN must be an origin with no path, query or fragment: ${JSON.stringify(value)}`,
    );
  }
  return url.origin;
}
