import { parseAppOrigin } from "./parse-app-origin";

/**
 * The Santan application's origin, fixed at build time from
 * PUBLIC_SANTAN_APP_ORIGIN (KAN-285; register 33 D191 rows 19, 20 and 25).
 * null when unset: Sign in, the header's Demo button and sign-up are not
 * shown. An invalid value throws here, so the build fails.
 */
export const appOrigin: string | null = parseAppOrigin(
  import.meta.env.PUBLIC_SANTAN_APP_ORIGIN,
  { allowLocal: import.meta.env.DEV },
);
