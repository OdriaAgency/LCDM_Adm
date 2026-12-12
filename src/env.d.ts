/// <reference types="vite/client" />

declare const __SITE_URL__: string
declare const __DEMO_MODE__: boolean

interface ImportMetaEnv {
  readonly VITE_CONTACT_ENDPOINT?: string
}
