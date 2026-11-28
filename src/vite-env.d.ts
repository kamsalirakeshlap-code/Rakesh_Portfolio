/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional real form endpoint (e.g. Formspree). Form renders only if set. */
  readonly VITE_CONTACT_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
