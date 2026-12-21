import { bindings, defineConfig, defineWorker } from "cf/config";

const production = process.env.CLOUDFLARE_SITE_STAGE === "production";

export default defineConfig({
  worker: defineWorker({
    name: production ? "dubhe-website-production" : "dubhe-website-preview",
    entrypoint: "./worker/index.ts",
    compatibilityDate: "2026-12-02",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*", "!/brand/*", "!/mediakit/*", "!/og-card.png"],
    },
    env: {
      ASSETS: bindings.assets(),
      ...(production ? {
        NEXT_CONFIG_ENV: bindings.secret(),
        RESEND_API_KEY: bindings.secret(),
        RESEND_FROM_EMAIL: bindings.secret(),
        RESEND_TO_EMAIL: bindings.secret(),
        NEXT_PUBLIC_API_URL: bindings.text(process.env.NEXT_PUBLIC_API_URL ?? ""),
        NEXT_PUBLIC_SENTRY_DSN: bindings.text(process.env.NEXT_PUBLIC_SENTRY_DSN ?? ""),
      } : {}),
      SITE_DEPLOYMENT: bindings.text(production ? "production" : "preview"),
    },
  }),
});
