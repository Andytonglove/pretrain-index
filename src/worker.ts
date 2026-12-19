import bundle from "../.generated/worker-bundle.json" with { type: "json" };
import { createApp } from "./api.ts";
import { createBundleAssetProvider, MemoryCatalogStore, type WorkerBundle } from "./memory-store.ts";

const typedBundle = bundle as unknown as WorkerBundle;
const store = new MemoryCatalogStore(typedBundle);
const assets = createBundleAssetProvider(typedBundle);
const app = createApp(store, assets);

export default {
  fetch(request: Request): Response | Promise<Response> {
    return app.fetch(request);
  },
};
