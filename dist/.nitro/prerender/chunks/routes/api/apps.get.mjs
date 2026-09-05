import { defineEventHandler, getQuery } from 'file:///data/valoric-analog/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import { g as getStorage } from '../../_/index.mjs';
import 'node:fs';
import 'node:path';
import 'node:sqlite';

const apps_get = defineEventHandler((event) => {
  const query = getQuery(event);
  const limit = Math.min(Number(query.limit) || 50, 100);
  const offset = Number(query.offset) || 0;
  const archetype = query.archetype;
  const storage = getStorage();
  if (archetype) {
    return storage.listByArchetype(archetype, limit);
  }
  return storage.listApps(limit, offset);
});

export { apps_get as default };
//# sourceMappingURL=apps.get.mjs.map
