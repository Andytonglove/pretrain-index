import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { build } from "esbuild";
import { GENERATED_DIR } from "./build.ts";
import { ROOT_DIR } from "./schema.ts";

export const WORKER_OUTFILE = resolve(GENERATED_DIR, "worker.mjs");

async function main() {
  await build({
    entryPoints: [resolve(ROOT_DIR, "src/worker.ts")],
    outfile: WORKER_OUTFILE,
    bundle: true,
    format: "esm",
    platform: "neutral",
    target: "es2022",
    mainFields: ["browser", "module", "main"],
    conditions: ["workerd", "worker", "browser", "import", "default"],
    external: ["node:*"],
    minify: true,
    sourcemap: "external",
    logLevel: "info",
  });

  const raw = readFileSync(WORKER_OUTFILE);
  const gz = gzipSync(raw);
  console.log(
    `Built Cloudflare Worker bundle: ${(raw.byteLength / 1024).toFixed(1)} KB raw, ${(gz.byteLength / 1024).toFixed(1)} KB gzipped (${WORKER_OUTFILE})`,
  );
}

main().catch((err) => {
  console.error("Failed to build worker bundle:", err);
  process.exit(1);
});
