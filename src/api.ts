import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { Scalar } from "@scalar/hono-api-reference";
import { cors } from "hono/cors";
import { STATIC_DIR } from "./build.ts";
import { CatalogDB } from "./db.ts";
import { ROOT_DIR } from "./schema.ts";

const WEB_DIR = resolve(ROOT_DIR, "web");

const AnyObjectSchema = z.record(z.string(), z.any());
const ErrorSchema = z.object({ error: z.string() });

export function createApp(db: CatalogDB) {
  const app = new OpenAPIHono();

  app.use("/api/*", cors());
  app.use("/AGENTS.md", cors());
  app.use("/llms.txt", cors());

  // --- Static Agent Fast-Paths ---
  app.get("/AGENTS.md", (c) => {
    const content = readFileSync(resolve(ROOT_DIR, "AGENTS.md"), "utf8");
    return c.text(content, 200, { "Content-Type": "text/markdown; charset=utf-8" });
  });

  app.get("/llms.txt", (c) => {
    const p = resolve(STATIC_DIR, "llms.txt");
    if (!existsSync(p)) return c.text("Run npm run build first.", 503);
    return c.text(readFileSync(p, "utf8"), 200, { "Content-Type": "text/plain; charset=utf-8" });
  });

  app.get("/api/v1/manifest.json", (c) => {
    const p = resolve(STATIC_DIR, "manifest.json");
    if (!existsSync(p)) return c.json({ error: "manifest not built" }, 503);
    return c.text(readFileSync(p, "utf8"), 200, { "Content-Type": "application/json; charset=utf-8" });
  });

  app.get("/api/v1/index.jsonl", (c) => {
    const p = resolve(STATIC_DIR, "index.jsonl");
    if (!existsSync(p)) return c.text("", 503);
    return c.text(readFileSync(p, "utf8"), 200, { "Content-Type": "application/x-ndjson; charset=utf-8" });
  });

  app.get("/api/v1/graph.json", (c) => {
    const p = resolve(STATIC_DIR, "graph.json");
    if (!existsSync(p)) return c.json({ error: "graph not built" }, 503);
    return c.text(readFileSync(p, "utf8"), 200, { "Content-Type": "application/json; charset=utf-8" });
  });

  // --- OpenAPI Routes ---
  const searchRoute = createRoute({
    method: "get",
    path: "/api/v1/techniques",
    tags: ["Techniques"],
    summary: "Search and filter pre-training techniques",
    description:
      "Ranked SQLite FTS5 full-text search combined with multi-facet filters (category, modality, scale regime, optimization axis, evidence tier, scaling verdict, blast radius, symptom, era range).",
    request: {
      query: z.object({
        q: z.string().optional().openapi({ description: "Full-text search query (FTS5 with stemming)", example: "logit explosion" }),
        category: z.string().optional().openapi({ example: "attention-mechanisms" }),
        modality: z.string().optional().openapi({ example: "text" }),
        scale: z.string().optional().openapi({ description: "Scale regime id", example: "frontier" }),
        axis: z.string().optional().openapi({ description: "Optimization axis id", example: "stability" }),
        tier: z.string().optional().openapi({ description: "Evidence tier id", example: "T1_replicated_ablation" }),
        verdict: z.string().optional().openapi({ description: "Scaling verdict id", example: "scales-up" }),
        blast_radius: z.string().optional().openapi({ example: "local-module" }),
        symptom: z.string().optional().openapi({ example: "loss-spike" }),
        era_min: z.coerce.number().int().optional(),
        era_max: z.coerce.number().int().optional(),
        sort: z.enum(["relevance", "newest", "oldest", "tier", "name"]).optional(),
        limit: z.coerce.number().int().min(1).max(200).optional(),
        offset: z.coerce.number().int().min(0).optional(),
      }),
    },
    responses: {
      200: {
        description: "Matching technique cards",
        content: {
          "application/json": {
            schema: z.object({
              total: z.number().int(),
              items: z.array(AnyObjectSchema),
            }),
          },
        },
      },
    },
  });

  app.openapi(searchRoute, (c) => {
    const query = c.req.valid("query");
    const result = db.searchTechniques(query);
    return c.json(result, 200);
  });

  const getTechRoute = createRoute({
    method: "get",
    path: "/api/v1/techniques/{id}",
    tags: ["Techniques"],
    summary: "Get full technique spec + 1-hop lite-graph neighborhood",
    request: {
      params: z.object({ id: z.string().openapi({ example: "qk-norm" }) }),
    },
    responses: {
      200: {
        description: "Full technique metadata, Markdown body, bidirectional 1-hop edges, and recipes",
        content: { "application/json": { schema: AnyObjectSchema } },
      },
      404: {
        description: "Technique not found",
        content: { "application/json": { schema: ErrorSchema } },
      },
    },
  });

  app.openapi(getTechRoute, (c) => {
    const { id } = c.req.valid("param");
    const item = db.getTechnique(id);
    if (!item) return c.json({ error: `technique "${id}" not found` }, 404);
    return c.json(item, 200);
  });

  const checkStackRoute = createRoute({
    method: "get",
    path: "/api/v1/graph/check",
    tags: ["Lite-Graph"],
    summary: "Check a proposed technique stack for conflicts, missing prerequisites, synergies, and scale warnings",
    request: {
      query: z.object({
        ids: z.string().openapi({
          description: "Comma-separated list of technique IDs",
          example: "muon-optimizer,qk-norm,fp8-blockwise-training",
        }),
      }),
    },
    responses: {
      200: {
        description: "Stack compatibility report",
        content: { "application/json": { schema: AnyObjectSchema } },
      },
    },
  });

  app.openapi(checkStackRoute, (c) => {
    const { ids } = c.req.valid("query");
    const list = ids.split(",").map((s) => s.trim()).filter(Boolean);
    return c.json(db.checkStack(list), 200);
  });

  const lineageRoute = createRoute({
    method: "get",
    path: "/api/v1/graph/lineage/{id}",
    tags: ["Lite-Graph"],
    summary: "Trace evolutionary lineage (ancestors & descendants via evolved_from edges)",
    request: {
      params: z.object({ id: z.string().openapi({ example: "qk-norm" }) }),
    },
    responses: {
      200: {
        description: "Lineage DAG",
        content: { "application/json": { schema: AnyObjectSchema } },
      },
      404: {
        description: "Technique not found",
        content: { "application/json": { schema: ErrorSchema } },
      },
    },
  });

  app.openapi(lineageRoute, (c) => {
    const { id } = c.req.valid("param");
    const lineage = db.traceLineage(id);
    if (!lineage) return c.json({ error: `technique "${id}" not found` }, 404);
    return c.json(lineage, 200);
  });

  const diagnoseRoute = createRoute({
    method: "get",
    path: "/api/v1/diagnose/{symptom}",
    tags: ["Diagnostics"],
    summary: "Diagnose a live training failure symptom and retrieve ranked interventions + playbooks",
    request: {
      params: z.object({ symptom: z.string().openapi({ example: "loss-spike" }) }),
      query: z.object({ scale: z.string().optional().openapi({ example: "large" }) }),
    },
    responses: {
      200: {
        description: "Ranked interventions and playbooks",
        content: { "application/json": { schema: AnyObjectSchema } },
      },
    },
  });

  app.openapi(diagnoseRoute, (c) => {
    const { symptom } = c.req.valid("param");
    const { scale } = c.req.valid("query");
    return c.json(db.diagnoseSymptom(symptom, scale), 200);
  });

  const listRecipesRoute = createRoute({
    method: "get",
    path: "/api/v1/recipes",
    tags: ["Recipes"],
    summary: "List composed end-to-end pre-training recipes",
    responses: {
      200: {
        description: "Recipes list",
        content: { "application/json": { schema: z.object({ items: z.array(AnyObjectSchema) }) } },
      },
    },
  });

  app.openapi(listRecipesRoute, (c) => {
    return c.json({ items: db.listRecipes() }, 200);
  });

  const diffRecipesRoute = createRoute({
    method: "get",
    path: "/api/v1/recipes/diff",
    tags: ["Recipes"],
    summary: "Diff two composed recipes to inspect shared techniques, deltas, and direct evolutionary leaps",
    request: {
      query: z.object({
        a: z.string().openapi({ example: "modded-nanogpt-speedrun" }),
        b: z.string().openapi({ example: "deepseek-v3-stack" }),
      }),
    },
    responses: {
      200: {
        description: "Recipe diff report",
        content: { "application/json": { schema: AnyObjectSchema } },
      },
      404: {
        description: "One or both recipes not found",
        content: { "application/json": { schema: ErrorSchema } },
      },
    },
  });

  app.openapi(diffRecipesRoute, (c) => {
    const { a, b } = c.req.valid("query");
    const diff = db.diffRecipes(a, b);
    if (!diff) return c.json({ error: `recipe "${a}" or "${b}" not found` }, 404);
    return c.json(diff, 200);
  });

  const getRecipeRoute = createRoute({
    method: "get",
    path: "/api/v1/recipes/{id}",
    tags: ["Recipes"],
    summary: "Get full composed recipe with automated lite-graph stack check",
    request: {
      params: z.object({ id: z.string().openapi({ example: "deepseek-v3-stack" }) }),
    },
    responses: {
      200: {
        description: "Full recipe",
        content: { "application/json": { schema: AnyObjectSchema } },
      },
      404: {
        description: "Recipe not found",
        content: { "application/json": { schema: ErrorSchema } },
      },
    },
  });

  app.openapi(getRecipeRoute, (c) => {
    const { id } = c.req.valid("param");
    const item = db.getRecipe(id);
    if (!item) return c.json({ error: `recipe "${id}" not found` }, 404);
    return c.json(item, 200);
  });

  const listPlaybooksRoute = createRoute({
    method: "get",
    path: "/api/v1/playbooks",
    tags: ["Diagnostics"],
    summary: "List all diagnostic & hill-climbing playbooks",
    responses: {
      200: {
        description: "Playbooks",
        content: { "application/json": { schema: z.object({ items: z.array(AnyObjectSchema) }) } },
      },
    },
  });

  app.openapi(listPlaybooksRoute, (c) => c.json({ items: db.listPlaybooks() }, 200));

  const listOpenProblemsRoute = createRoute({
    method: "get",
    path: "/api/v1/open-problems",
    tags: ["Innovation"],
    summary: "List open pre-training problems, expired bottlenecks, and high-value hypotheses",
    responses: {
      200: {
        description: "Open problems",
        content: { "application/json": { schema: z.object({ items: z.array(AnyObjectSchema) }) } },
      },
    },
  });

  app.openapi(listOpenProblemsRoute, (c) => c.json({ items: db.listOpenProblems() }, 200));

  const listSourcesRoute = createRoute({
    method: "get",
    path: "/api/v1/sources",
    tags: ["Sources"],
    summary: "List canonicalized external papers, repos, PRs, and blogs",
    request: {
      query: z.object({ q: z.string().optional() }),
    },
    responses: {
      200: {
        description: "Sources",
        content: { "application/json": { schema: z.object({ items: z.array(AnyObjectSchema) }) } },
      },
    },
  });

  app.openapi(listSourcesRoute, (c) => {
    const { q } = c.req.valid("query");
    return c.json({ items: db.listSources(q) }, 200);
  });

  // --- OpenAPI 3.1 JSON + Scalar Docs ---
  app.doc("/api/v1/openapi.json", {
    openapi: "3.1.0",
    info: {
      title: "pretrain-index API",
      version: "0.1.0",
      description:
        "Read-only, sub-10ms SQLite FTS5 + lite-graph API for foundation model pre-training techniques across all eras, scales, and modalities. Designed for both human engineers and autonomous research agents.",
    },
    servers: [{ url: "/" }],
  });

  const scalarMiddleware = Scalar({
    url: "/api/v1/openapi.json",
    pageTitle: "pretrain-index · API Reference",
    theme: "default",
    defaultHttpClient: { targetKey: "shell", clientKey: "curl" },
  });
  app.get("/docs", scalarMiddleware);
  app.get("/docs/", scalarMiddleware);

  // --- Static Vanilla Workbench UI ---
  const staticAssets: Record<string, { file: string; type: string }> = {
    "/": { file: "index.html", type: "text/html; charset=utf-8" },
    "/index.html": { file: "index.html", type: "text/html; charset=utf-8" },
    "/styles.css": { file: "styles.css", type: "text/css; charset=utf-8" },
    "/app.js": { file: "app.js", type: "text/javascript; charset=utf-8" },
    "/favicon.svg": { file: "favicon.svg", type: "image/svg+xml" },
  };

  for (const [routePath, asset] of Object.entries(staticAssets)) {
    app.get(routePath, (c) => {
      const fullPath = resolve(WEB_DIR, asset.file);
      if (!existsSync(fullPath)) return c.text("UI asset not found", 404);
      return c.body(readFileSync(fullPath), 200, { "Content-Type": asset.type });
    });
  }

  return app;
}
