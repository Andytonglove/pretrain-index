// Cloudflare CLI (`cf`) configuration for pretrain-index
// Deploy via `npm run build && cf deploy` (requires `npm install -g cf` and `cf auth login`)
export default {
  worker: {
    name: "pretrain-index",
    entrypoint: "./src/worker.ts",
    compatibilityDate: "2026-12-19",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.05 },
      issues: { enabled: true },
    },
  },
};
