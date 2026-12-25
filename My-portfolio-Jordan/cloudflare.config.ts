import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "my-portfolio-jordan",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-25",
    workersDev: true,
    domains: ["jordan-valencia.com", "www.jordan-valencia.com"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
