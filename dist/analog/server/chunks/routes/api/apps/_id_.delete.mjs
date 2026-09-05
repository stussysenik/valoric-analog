import { d as defineEventHandler, a as getRouterParam } from '../../../nitro/nitro.mjs';
import { g as getStorage } from '../../../_/index.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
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
