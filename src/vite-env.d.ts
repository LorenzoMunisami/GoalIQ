/// <reference types="vite/client" />

declare module '*.css';

interface ImportMetaEnv {
  readonly VITE_API_FOOTBALL_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
