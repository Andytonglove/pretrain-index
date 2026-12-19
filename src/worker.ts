import bundle from "../.generated/worker-bundle.json" with { type: "json" };
import { createApp } from "./api.ts";
import { createBundleAssetProvider, MemoryCatalogStore, type WorkerBundle } from "./memory-store.ts";

const typedBundle = bundle as unknown as WorkerBundle;
const store = new MemoryCatalogStore(typedBundle);
const assets = createBundleAssetProvider(typedBundle);
const app = createApp(store, assets);

interface WorkerEnv {
  ASSETS?: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env?: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/og.png" && env?.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return app.fetch(request);
  },
};
