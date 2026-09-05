import { defineEventHandler, getRouterParam } from 'file:///data/valoric-analog/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import { g as getStorage } from '../../../_/index.mjs';
import 'node:fs';
import 'node:path';
import 'node:sqlite';

const _id__delete = defineEventHandler((event) => {
  const id = getRouterParam(event, "id");
  if (!id) return { error: "No id provided" };
  const storage = getStorage();
  const deleted = storage.deleteApp(id);
  return { id, deleted };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
