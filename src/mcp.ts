#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CatalogDB } from "./db.ts";
import { createMcpServer } from "./mcp-server.ts";
import { createNodeAssetProvider } from "./node-assets.ts";

async function main() {
  const db = new CatalogDB();
  const assets = createNodeAssetProvider();
  const server = createMcpServer(db, assets);
  const transport = new StdioServerTransport();

  await server.connect(transport);

  const shutdown = async () => {
    await server.close().catch(() => {});
    db.close();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

main().catch((err) => {
  console.error("pretrain-index MCP fatal error:", err);
  process.exit(1);
});
