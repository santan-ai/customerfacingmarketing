/**
 * The rule for PUBLIC_SANTAN_APP_ORIGIN (KAN-285). Pure, so `node --test`
 * can import it; src/lib/app-origin.ts applies it to the build's value.
 *
 * Empty or unset: null (no Sign in, no sign-up, the pricing card without
 * amounts). Otherwise an origin only: https, or http for localhost alone;
 * no user, path, query or fragment (a single trailing "/" is allowed).
 * Anything else throws, so a build with a bad value fails instead of
 * shipping links that go nowhere. The platform's domain is santanpc.com
 * (register 33 D134); it is never written into this repository.
 */
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

export function parseAppOrigin(raw: string | undefined | null): string | null {
  const value = (raw ?? "").trim();
  if (value === "") return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`PUBLIC_SANTAN_APP_ORIGIN is not a URL: ${JSON.stringify(value)}`);
  }
  const local = LOCAL_HOSTS.has(url.hostname);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) {
    throw new Error(
      `PUBLIC_SANTAN_APP_ORIGIN must be https (http only for localhost): ${JSON.stringify(value)}`,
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
