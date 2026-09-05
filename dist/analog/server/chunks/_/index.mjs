import { existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, key + "" , value);
const SCHEMA = `
CREATE TABLE IF NOT EXISTS apps (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  archetype TEXT NOT NULL,
  intent TEXT NOT NULL,
  ir_json NOT NULL,
  ir_version INTEGER DEFAULT 0,
  ssg_html TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  generated_ms INTEGER,
  node_count INTEGER,
  cell_count INTEGER,
  edge_count INTEGER,
  byte_size INTEGER
);

CREATE TABLE IF NOT EXISTS generations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  app_id TEXT REFERENCES apps(id),
  intent TEXT NOT NULL,
  archetype TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  generated_ms INTEGER,
  node_count INTEGER
);

CREATE TABLE IF NOT EXISTS cells (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  app_id TEXT REFERENCES apps(id),
  cell_id TEXT NOT NULL,
  cell_type TEXT NOT NULL,
  init_kind TEXT,
  init_value TEXT,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS edges (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  app_id TEXT REFERENCES apps(id),
  src_kind TEXT NOT NULL,
  src_value TEXT NOT NULL,
  fn_kind TEXT NOT NULL,
  dst_node TEXT NOT NULL,
  slot TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS app_tags (
  app_id TEXT REFERENCES apps(id),
  tag TEXT NOT NULL,
  PRIMARY KEY (app_id, tag)
);

CREATE INDEX IF NOT EXISTS idx_apps_archetype ON apps(archetype);
CREATE INDEX IF NOT EXISTS idx_apps_created ON apps(created_at);
CREATE INDEX IF NOT EXISTS idx_generations_created ON generations(created_at);
CREATE INDEX IF NOT EXISTS idx_cells_app ON cells(app_id);
CREATE INDEX IF NOT EXISTS idx_edges_app ON edges(app_id);
`;
class ValoricStorage {
  constructor(dbPath) {
    __publicField(this, "db");
    const path = dbPath || resolve(process.cwd(), "data", "valoric.db");
    const dir = resolve(path, "..");
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    this.db = new DatabaseSync(path);
    this.init();
  }
  init() {
    this.db.exec("PRAGMA journal_mode = WAL;");
    this.db.exec("PRAGMA synchronous = NORMAL;");
    this.db.exec("PRAGMA foreign_keys = ON;");
    this.db.exec(SCHEMA);
  }
  saveApp(app) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
    const now = Date.now();
    const irJson = JSON.stringify(app.ir);
    const ir = app.ir;
    const nodeCount = countNodes((_b = (_a = ir.root) == null ? void 0 : _a.k) != null ? _b : ir.root);
    const cellCount = (_d = (_c = ir.cells) == null ? void 0 : _c.length) != null ? _d : 0;
    const edgeCount = (_f = (_e = ir.edges) == null ? void 0 : _e.length) != null ? _f : 0;
    const byteSize = app.ssgHtml ? new Blob([app.ssgHtml]).size : 0;
    this.db.prepare(`
      INSERT INTO apps (id, name, archetype, intent, ir_json, ssg_html, created_at, updated_at, generated_ms, node_count, cell_count, edge_count, byte_size)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        name=excluded.name, ir_json=excluded.ir_json, ssg_html=excluded.ssg_html,
        updated_at=excluded.updated_at, ir_version=ir_version+1
    `).run(
      app.id,
      app.name,
      app.archetype,
      app.intent,
      irJson,
      app.ssgHtml || null,
      now,
      now,
      app.generatedMs || null,
      nodeCount,
      cellCount,
      edgeCount,
      byteSize
    );
    this.db.prepare(`
      INSERT INTO generations (app_id, intent, archetype, created_at, generated_ms, node_count)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      app.id,
      app.intent,
      app.archetype,
      now,
      app.generatedMs || null,
      nodeCount
    );
    if ((_g = ir.cells) == null ? void 0 : _g.length) {
      const stmt = this.db.prepare(`
        INSERT INTO cells (app_id, cell_id, cell_type, init_kind, init_value, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
      `);
      for (const cell of ir.cells) {
        stmt.run(
          app.id,
          cell.id,
          ((_h = cell.ty) == null ? void 0 : _h.kind) != null ? String(cell.ty.kind) : "unknown",
          ((_i = cell.init) == null ? void 0 : _i.kind) != null ? String(cell.init.kind) : null,
          cell.init ? JSON.stringify(cell.init) : null,
          now
        );
      }
    }
    if ((_j = ir.edges) == null ? void 0 : _j.length) {
      const stmt = this.db.prepare(`
        INSERT INTO edges (app_id, src_kind, src_value, fn_kind, dst_node, slot, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);
      for (const edge of ir.edges) {
        const srcKind = edge.src.kind === 0 ? "SCell" : "SField";
        const srcVal = edge.src.kind === 0 ? (_k = edge.src.id) != null ? _k : "" : (_l = edge.src.name) != null ? _l : "";
        stmt.run(
          app.id,
          srcKind,
          String(srcVal || ""),
          `F${edge.fn.kind}`,
          edge.dst,
          edge.slot === 0 ? "SText" : "SLabel",
          now
        );
      }
    }
    if ((_m = app.tags) == null ? void 0 : _m.length) {
      const stmt = this.db.prepare(
        "INSERT OR IGNORE INTO app_tags (app_id, tag) VALUES (?, ?)"
      );
      for (const tag of app.tags) stmt.run(app.id, tag);
    }
    return app.id;
  }
  getApp(id) {
    return this.db.prepare("SELECT * FROM apps WHERE id = ?").get(id);
  }
  listApps(limit = 50, offset = 0) {
    return this.db.prepare("SELECT * FROM apps ORDER BY created_at DESC LIMIT ? OFFSET ?").all(limit, offset);
  }
  listByArchetype(archetype, limit = 20) {
    return this.db.prepare(
      "SELECT * FROM apps WHERE archetype = ? ORDER BY created_at DESC LIMIT ?"
    ).all(archetype, limit);
  }
  deleteApp(id) {
    this.db.prepare("DELETE FROM app_tags WHERE app_id = ?").run(id);
    this.db.prepare("DELETE FROM edges WHERE app_id = ?").run(id);
    this.db.prepare("DELETE FROM cells WHERE app_id = ?").run(id);
    this.db.prepare("DELETE FROM generations WHERE app_id = ?").run(id);
    const result = this.db.prepare("DELETE FROM apps WHERE id = ?").run(id);
    return result.changes > 0;
  }
  getStats() {
    const total = this.db.prepare("SELECT COUNT(*) as c FROM apps").get().c;
    const byArchetype = this.db.prepare("SELECT archetype, COUNT(*) as c FROM apps GROUP BY archetype").all();
    const avgNodes = this.db.prepare("SELECT AVG(node_count) as avg FROM apps").get().avg || 0;
    const avgBytes = this.db.prepare("SELECT AVG(byte_size) as avg FROM apps").get().avg || 0;
    const recent = this.db.prepare(
      "SELECT id, name, archetype, created_at, node_count FROM apps ORDER BY created_at DESC LIMIT 10"
    ).all();
    const archetypeMap = {};
    for (const row of byArchetype) archetypeMap[row.archetype] = row.c;
    return {
      total,
      byArchetype: archetypeMap,
      avgNodes: Math.round(avgNodes),
      avgBytes: Math.round(avgBytes),
      recentGenerations: recent
    };
  }
  getCellAnalytics() {
    return this.db.prepare(`
      SELECT cell_id, COUNT(DISTINCT app_id) as app_count, GROUP_CONCAT(DISTINCT cell_type) as types
      FROM cells GROUP BY cell_id ORDER BY app_count DESC LIMIT 20
    `).all();
  }
  query(sql, params = []) {
    return this.db.prepare(sql).all(...params);
  }
  checkpoint() {
    this.db.exec("PRAGMA wal_checkpoint(TRUNCATE);");
  }
  close() {
    this.checkpoint();
    this.db.close();
  }
}
function countNodes(k) {
  if (!k || typeof k !== "object") return 0;
  let count = 1;
  const kids = k.kids;
  if (kids) for (const kid of kids) count += countNodes(kid.k);
  return count;
}
let _storage = null;
function getStorage(dbPath) {
  if (!_storage) _storage = new ValoricStorage(dbPath);
  return _storage;
}

export { getStorage as g };
//# sourceMappingURL=index.mjs.map
