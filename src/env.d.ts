/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL base da API. Padrão: '/api' (servido pelo proxy do Vite). */
  readonly VITE_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
