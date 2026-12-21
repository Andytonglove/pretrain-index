import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createApp } from "../src/api.ts";
import { WORKER_BUNDLE_PATH } from "../src/build.ts";
import { createBundleAssetProvider, MemoryCatalogStore, type WorkerBundle } from "../src/memory-store.ts";
import { ROOT_DIR } from "../src/schema.ts";

async function main() {
  const workerJsPath = resolve(ROOT_DIR, ".cloudflare/output/v1/workers/default/bundle/index.js");
  if (!existsSync(workerJsPath)) {
    console.error(`Missing compiled worker bundle at ${workerJsPath}. Run 'npm run build:worker' first.`);
    process.exit(1);
  }
  if (!existsSync(WORKER_BUNDLE_PATH)) {
    console.error(`Missing worker data bundle at ${WORKER_BUNDLE_PATH}. Run 'npm run build' first.`);
    process.exit(1);
  }

  const distDir = resolve(ROOT_DIR, ".generated/pages-dist");
  rmSync(distDir, { recursive: true, force: true });
  mkdirSync(resolve(distDir, "api/v1"), { recursive: true });
  mkdirSync(resolve(distDir, "static/v1/techniques"), { recursive: true });
  mkdirSync(resolve(distDir, "static/v1/labs"), { recursive: true });

  // 1. Copy Pages Functions Worker bundle
  copyFileSync(workerJsPath, resolve(distDir, "_worker.js"));

  // 2. Copy static web UI + root agent fast-path files (served free with 0 Worker invocations)
  const staticRootCopies: Array<[string, string]> = [
    ["web/index.html", "index.html"],
    ["web/styles.css", "styles.css"],
    ["web/app.js", "app.js"],
    ["web/favicon.svg", "favicon.svg"],
    ["assets/social-preview.png", "og.png"],
    ["AGENTS.md", "AGENTS.md"],
    [".generated/static/llms.txt", "llms.txt"],
    [".generated/static/manifest.json", "api/v1/manifest.json"],
    [".generated/static/index.jsonl", "api/v1/index.jsonl"],
    [".generated/static/graph.json", "api/v1/graph.json"],
  ];
  for (const [src, dst] of staticRootCopies) {
    copyFileSync(resolve(ROOT_DIR, src), resolve(distDir, dst));
  }

  // 3. Load MemoryCatalogStore + Hono app to materialize exact static JSON endpoints
  const bundle = JSON.parse(readFileSync(WORKER_BUNDLE_PATH, "utf8")) as WorkerBundle;
  const store = new MemoryCatalogStore(bundle);
  const assets = createBundleAssetProvider(bundle);
  const app = createApp(store, assets);

  // OpenAPI 3.1 JSON (parameterless, safe to serve statically)
  const openApiRes = await app.request("/api/v1/openapi.json");
  if (!openApiRes.ok) {
    throw new Error(`Failed to generate openapi.json: HTTP ${openApiRes.status}`);
  }
  writeFileSync(resolve(distDir, "api/v1/openapi.json"), await openApiRes.text(), "utf8");

  // Parameterless API collection endpoints (exact-path excluded in _routes.json; /api/v1/recipes/diff stays on Worker!)
  writeFileSync(resolve(distDir, "api/v1/recipes"), JSON.stringify({ items: store.listRecipes() }), "utf8");
  writeFileSync(resolve(distDir, "api/v1/playbooks"), JSON.stringify({ items: store.listPlaybooks() }), "utf8");
  writeFileSync(resolve(distDir, "api/v1/open-problems"), JSON.stringify({ items: store.listOpenProblems() }), "utf8");

  // Static JSON snapshots under /static/v1/* for zero-Worker Web UI browsing & search
  writeFileSync(
    resolve(distDir, "static/v1/techniques.json"),
    JSON.stringify(store.searchTechniques({ limit: 1000 })),
    "utf8",
  );
  writeFileSync(resolve(distDir, "static/v1/labs.json"), JSON.stringify({ items: store.listLabs() }), "utf8");
  writeFileSync(resolve(distDir, "static/v1/sources.json"), JSON.stringify({ items: store.listSources() }), "utf8");

  // Per-item static detail JSONs so clicking any technique or lab uses 0 Worker invocations
  let techCount = 0;
  for (const t of bundle.techniques) {
    const detail = store.getTechnique(t.meta.id);
    if (detail) {
      writeFileSync(resolve(distDir, `static/v1/techniques/${t.meta.id}.json`), JSON.stringify(detail), "utf8");
      techCount++;
    }
  }
  let labCount = 0;
  for (const l of bundle.labs) {
    const detail = store.getLab(l.meta.id);
    if (detail) {
      writeFileSync(resolve(distDir, `static/v1/labs/${l.meta.id}.json`), JSON.stringify(detail), "utf8");
      labCount++;
    }
  }

  // 4. Cloudflare Pages _routes.json — ONLY dynamic API/MCP/docs routes invoke _worker.js
  // CRITICAL: Do NOT exclude /api/v1/techniques, /api/v1/labs, /api/v1/sources, or /api/v1/recipes/*
  // because they serve dynamic query params (?q=, ?accelerator=, /recipes/diff, JSON 404s on unknown IDs).
  const routesConfig = {
    version: 1,
    include: ["/*"],
    exclude: [
      "/",
      "/index.html",
      "/styles.css",
      "/app.js",
      "/favicon.svg",
      "/og.png",
      "/AGENTS.md",
      "/llms.txt",
      "/static/*",
      "/api/v1/manifest.json",
      "/api/v1/index.jsonl",
      "/api/v1/graph.json",
      "/api/v1/openapi.json",
      "/api/v1/recipes",
      "/api/v1/playbooks",
      "/api/v1/open-problems",
    ],
  };
  writeFileSync(resolve(distDir, "_routes.json"), JSON.stringify(routesConfig, null, 2) + "\n", "utf8");

  // 5. Cloudflare Pages _headers — exact Content-Type, CORS, and edge caching on all static assets
  const headersContent = `/api/v1/manifest.json
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300, s-maxage=3600

/api/v1/graph.json
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300, s-maxage=3600

/api/v1/openapi.json
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300, s-maxage=3600

/api/v1/index.jsonl
  Content-Type: application/x-ndjson; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300, s-maxage=3600

/api/v1/recipes
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300, s-maxage=3600

/api/v1/playbooks
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300, s-maxage=3600

/api/v1/open-problems
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300, s-maxage=3600

/static/*
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300, s-maxage=3600

/AGENTS.md
  Content-Type: text/markdown; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300, s-maxage=3600

/llms.txt
  Content-Type: text/plain; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300, s-maxage=3600

/styles.css
  Cache-Control: public, max-age=600, s-maxage=3600

/app.js
  Cache-Control: public, max-age=600, s-maxage=3600

/favicon.svg
  Cache-Control: public, max-age=86400, s-maxage=86400

/og.png
  Cache-Control: public, max-age=86400, s-maxage=86400
`;
  writeFileSync(resolve(distDir, "_headers"), headersContent, "utf8");

  console.log(
    `Built Cloudflare Pages static dist at ${distDir}: ${techCount} technique JSONs, ${labCount} lab JSONs, ${routesConfig.exclude.length} static _routes.json exclusions.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
