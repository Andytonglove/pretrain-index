import { existsSync } from "node:fs";
import { serve } from "@hono/node-server";
import { createApp } from "./api.ts";
import { buildCatalog, DB_PATH } from "./build.ts";
import { CatalogDB } from "./db.ts";
import { createNodeAssetProvider } from "./node-assets.ts";

if (!existsSync(DB_PATH)) {
  console.log("catalog.sqlite missing — building automatically...");
  buildCatalog();
}

const db = new CatalogDB(DB_PATH);
const app = createApp(db, createNodeAssetProvider());

const host = process.env.HOST ?? "127.0.0.1";
const port = Number(process.env.PORT ?? 4174);

const server = serve({ fetch: app.fetch, hostname: host, port }, (info) => {
  console.log(`pretrain-index listening on http://${info.address}:${info.port}`);
  console.log(`  Workbench UI : http://${info.address}:${info.port}/`);
  console.log(`  Scalar Docs  : http://${info.address}:${info.port}/docs/`);
  console.log(`  MCP Endpoint : http://${info.address}:${info.port}/mcp`);
  console.log(`  Agent Guide  : http://${info.address}:${info.port}/AGENTS.md`);
  console.log(`  Index JSONL  : http://${info.address}:${info.port}/api/v1/index.jsonl`);
});

process.on("SIGINT", () => {
  db.close();
  server.close();
  process.exit(0);
});
