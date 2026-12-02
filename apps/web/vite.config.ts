import { createRequire } from "node:module";
import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";

const resolve = createRequire(import.meta.url).resolve;

export default defineConfig({
  resolve: { alias: { "@workspace/ui/globals.css": resolve("@workspace/ui/globals.css") } },
  plugins: [
    vinext(),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
