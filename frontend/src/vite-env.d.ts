/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string;
  readonly VITE_APP_TAGLINE: string;
  readonly VITE_COMPANY_NAME: string;
  readonly VITE_FOUNDER_CEO: string;
  readonly VITE_CONTACT_PHONE: string;
  readonly VITE_WHATSAPP_PHONE: string;
  readonly VITE_CONTACT_EMAIL: string;
  readonly VITE_GRAPHQL_ENDPOINT: string;
  readonly VITE_GRAPHQL_ENABLE_MOCKS: string;
  readonly VITE_STAKEHOLDER_RESOURCES_DIR: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
