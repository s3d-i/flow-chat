/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DEV_PRESERVE_STATE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
