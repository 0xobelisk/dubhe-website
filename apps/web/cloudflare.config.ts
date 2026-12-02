import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "dubhe-website-preview",
    entrypoint: "./worker/index.ts",
    compatibilityDate: "2026-12-02",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      SITE_DEPLOYMENT: bindings.text("preview"),
    },
  }),
});
