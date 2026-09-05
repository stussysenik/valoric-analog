import { defineEventHandler } from 'file:///data/valoric-analog/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import { g as getStorage } from '../../_/index.mjs';
import 'node:fs';
import 'node:path';
import 'node:sqlite';

const stats_get = defineEventHandler(() => {
  const storage = getStorage();
  return storage.getStats();
});

export { stats_get as default };
//# sourceMappingURL=stats.get.mjs.map
