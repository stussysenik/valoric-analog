import { defineEventHandler, getRouterParam } from 'file:///data/valoric-analog/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import { g as getStorage } from '../../../_/index.mjs';
import 'node:fs';
import 'node:path';
import 'node:sqlite';

const _id__get = defineEventHandler((event) => {
  const id = getRouterParam(event, "id");
  if (!id) return { error: "No id provided" };
  const storage = getStorage();
  const app = storage.getApp(id);
  if (!app) return { error: "App not found" };
  return app;
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
