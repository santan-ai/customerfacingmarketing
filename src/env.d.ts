/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** The Santan application's origin, e.g. https://app.example.invalid. Unset: no Sign in, no sign-up. */
  readonly PUBLIC_SANTAN_APP_ORIGIN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
