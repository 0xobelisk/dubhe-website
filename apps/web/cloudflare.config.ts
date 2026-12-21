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
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      SITE_DEPLOYMENT: bindings.text(production ? "production" : "preview"),
    },
  }),
});
