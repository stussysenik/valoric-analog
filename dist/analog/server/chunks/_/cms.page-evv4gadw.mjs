import { i as inject, s as signal, u as computed, H as HttpClient, v as __defineInjectable, ɵ as __defineComponent, n as __getCurrentView, b as __elementStart, c as __text, d as __elementEnd, e as __conditionalCreate, j as __repeaterCreate, w as __repeaterTrackByIndex, o as __listener, x as __twoWayListener, y as __controlCreate, f as __advance, g as __conditional, l as __repeater, z as __twoWayProperty, A as __property, B as __control, C as __viewQuery, D as __queryRefresh, E as __loadQuery, F as __classProp, G as __projectionDef, I as __domElementStart, J as __domElement, K as __projection, L as __domElementEnd, m as __element, r as __textInterpolate, M as input, N as output, k as __nextContext, O as __classMap, p as __restoreView, q as __resetView, P as __domListener, Q as __styleProp, h as __textInterpolate2, t as __textInterpolate1, S as __repeaterTrackByIdentity, T as __twoWayBindingSet } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
import { C as CommonModule } from './_common_module-chunk-BegKfmlS.mjs';
import { f as fold, p as parseIntent, N as NodeKind, S as SpaceRank, C as Cols, D as Dir, R as Role } from './runtime-DZ67xwhE.mjs';
import { d as demos, g as getDemo, V as ValoricNodeComponent } from './valoric-node.component-NG3eMSFw.mjs';
import { c as compile, F as FormsModule, ɵ as _NgNoValidate, D as DefaultValueAccessor, N as NgControlStatus, a as NgControlStatusGroup, b as NgModel, d as NgForm } from './forms-OA_zr25l.mjs';
import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string';
import Ruler from '@scena/ruler';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'rxjs';
import 'rxjs/operators';
import 'node:module';
import 'node:async_hooks';

var _BuilderService;
var BuilderService = class {
  constructor() {
    this.idCounter = 0;
  }
  createHistory(initial) {
    return {
      past: [],
      present: initial,
      future: []
    };
  }
  pushHistory(state, next) {
    return {
      past: [...state.past, state.present].slice(-50),
      present: next,
      future: []
    };
  }
  undo(state) {
    if (state.past.length === 0) return state;
    const previous = state.past[state.past.length - 1];
    return {
      past: state.past.slice(0, -1),
      present: previous,
      future: [state.present, ...state.future]
    };
  }
  redo(state) {
    if (state.future.length === 0) return state;
    const next = state.future[0];
    return {
      past: [...state.past, state.present],
      present: next,
      future: state.future.slice(1)
    };
  }
  canUndo(state) {
    return !!state && state.past.length > 0;
  }
  canRedo(state) {
    return !!state && state.future.length > 0;
  }
  findNode(app, id) {
    const walk = (node, parent, index) => {
      if (node.id === id) return {
        node,
        parent,
        index
      };
      const kids = this.kidsOf(node.k);
      for (let i = 0; i < kids.length; i++) {
        const childNode = {
          id: kids[i].id,
          k: kids[i].k,
          style: kids[i].style,
          role: kids[i].role
        };
        const found = walk(childNode, node.k, i);
        if (found) return found;
      }
      return null;
    };
    return walk(app.root, null, -1);
  }
  updateNode(app, id, fn) {
    const walk = (node) => {
      if (node.id === id) return fn(node);
      const kids = this.kidsOf(node.k);
      if (kids.length === 0) return node;
      let changed = false;
      const newKids = kids.map((c) => {
        const walked = walk({
          id: c.id,
          k: c.k,
          style: c.style,
          role: c.role
        });
        if (walked.k !== c.k) changed = true;
        return walked.k === c.k ? c : {
          ...c,
          k: walked.k
        };
      });
      if (!changed) return node;
      return {
        ...node,
        k: this.withKids(node.k, newKids)
      };
    };
    return {
      ...app,
      root: walk(app.root)
    };
  }
  removeNode(app, id) {
    const walk = (node) => {
      const kids = this.kidsOf(node.k);
      if (kids.length === 0) return node;
      const newKids = [];
      let changed = false;
      for (const c of kids) {
        if (c.id === id) {
          changed = true;
          continue;
        }
        const walked = walk({
          id: c.id,
          k: c.k,
          style: c.style,
          role: c.role
        });
        if (walked.k !== c.k) changed = true;
        newKids.push(walked.k === c.k ? c : {
          ...c,
          k: walked.k
        });
      }
      if (!changed) return node;
      return {
        ...node,
        k: this.withKids(node.k, newKids)
      };
    };
    const newRoot = walk(app.root);
    if (newRoot === app.root) return app;
    return {
      ...app,
      root: newRoot
    };
  }
  addChild(app, parentId, child, index) {
    return this.updateNode(app, parentId, (node) => {
      const kids = this.kidsOf(node.k);
      const entry = {
        id: child.id,
        pos: "a0",
        k: child.k,
        style: child.style,
        role: child.role
      };
      const newKids = index !== void 0 ? [
        ...kids.slice(0, index),
        entry,
        ...kids.slice(index)
      ] : [...kids, entry];
      return {
        ...node,
        k: this.withKids(node.k, newKids)
      };
    });
  }
  patchStyle(app, id, style) {
    return this.updateNode(app, id, (node) => ({
      ...node,
      style: {
        ...node.style,
        ...style
      }
    }));
  }
  patchContent(app, id, patch) {
    return this.updateNode(app, id, (node) => ({
      ...node,
      k: {
        ...node.k,
        ...patch
      }
    }));
  }
  countNodes(app) {
    let count = 0;
    const walk = (k) => {
      count++;
      for (const c of this.kidsOf(k)) walk(c.k);
    };
    walk(app.root.k);
    return count;
  }
  makeNode(kind, label) {
    switch (kind) {
      case NodeKind.NText:
        return {
          id: this.nextId("t"),
          k: {
            kind: NodeKind.NText,
            content: label || "New text"
          },
          style: {
            step: "1",
            fg: "ink-90"
          },
          role: Role.RBody
        };
      case NodeKind.NButton:
        return {
          id: this.nextId("b"),
          k: {
            kind: NodeKind.NButton,
            label: label || "Click",
            act: {
              kind: 0,
              cell: this.nextId("c"),
              to: {
                kind: 2,
                b: false
              }
            }
          },
          style: {
            bg: "ink-100",
            fg: "ink-10",
            pad: SpaceRank.Within,
            radius: "lg",
            weight: "600"
          }
        };
      case NodeKind.NInput:
        return {
          id: this.nextId("i"),
          k: {
            kind: NodeKind.NInput,
            cell: this.nextId("c"),
            placeholder: label || "Type here\u2026"
          },
          style: {
            pad: SpaceRank.Within,
            border: "strong",
            radius: "md"
          }
        };
      case NodeKind.NStack:
        return {
          id: this.nextId("s"),
          k: {
            kind: NodeKind.NStack,
            dir: Dir.DV,
            gap: SpaceRank.Within,
            kids: []
          },
          style: { pad: SpaceRank.Within }
        };
      case NodeKind.NGrid:
        return {
          id: this.nextId("g"),
          k: {
            kind: NodeKind.NGrid,
            c: Cols.C3,
            gap: SpaceRank.Within,
            kids: []
          },
          style: { pad: SpaceRank.Within }
        };
      case NodeKind.NImg:
        return {
          id: this.nextId("im"),
          k: {
            kind: NodeKind.NImg,
            src: "",
            alt: label || "Image"
          },
          style: {
            media: true,
            radius: "lg"
          }
        };
      case NodeKind.NTable:
        return {
          id: this.nextId("tb"),
          k: {
            kind: NodeKind.NTable,
            src: this.nextId("src"),
            columns: [{
              field: "name",
              label: "Name"
            }, {
              field: "value",
              label: "Value"
            }]
          },
          style: {
            border: "default",
            radius: "lg",
            pad: SpaceRank.Within
          }
        };
      case NodeKind.NMetric:
        return {
          id: this.nextId("m"),
          k: {
            kind: NodeKind.NMetric,
            label: label || "Metric",
            value: "0"
          },
          style: {
            border: "default",
            radius: "lg",
            pad: SpaceRank.Within
          }
        };
      case NodeKind.NSheet:
        return {
          id: this.nextId("sh"),
          k: {
            kind: NodeKind.NSheet,
            src: this.nextId("src"),
            fields: [{
              field: "name",
              label: "Name"
            }]
          },
          style: {
            border: "default",
            radius: "lg",
            pad: SpaceRank.Within
          }
        };
      default:
        return {
          id: this.nextId("t"),
          k: {
            kind: NodeKind.NText,
            content: label || "New text"
          },
          style: {
            step: "1",
            fg: "ink-90"
          }
        };
    }
  }
  kidsOf(k) {
    switch (k.kind) {
      case NodeKind.NStack:
      case NodeKind.NGrid:
      case NodeKind.NEach:
      case NodeKind.NScreen:
        return k.kids;
      default:
        return [];
    }
  }
  withKids(k, kids) {
    switch (k.kind) {
      case NodeKind.NStack:
      case NodeKind.NGrid:
      case NodeKind.NEach:
      case NodeKind.NScreen:
        return {
          ...k,
          kids
        };
      default:
        return k;
    }
  }
  nextId(prefix = "n") {
    this.idCounter += 1;
    return `${prefix}${Date.now().toString(36)}${this.idCounter.toString(36)}`;
  }
};
_BuilderService = BuilderService;
_BuilderService.\u0275fac = function BuilderService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BuilderService)();
};
_BuilderService.\u0275prov = /* @__PURE__ */ __defineInjectable({
  token: _BuilderService,
  factory: _BuilderService.\u0275fac,
  providedIn: "root"
});
var _UrlStateService;
var SHARE_PARAM = "d";
var INTENT_PARAM = "i";
var UrlStateService = class {
  encodeApp(app) {
    return compressToEncodedURIComponent(JSON.stringify(app));
  }
  decodeApp(encoded) {
    try {
      const json = decompressFromEncodedURIComponent(encoded);
      if (!json) return null;
      return JSON.parse(json);
    } catch {
      return null;
    }
  }
  buildShareUrl(app, intent) {
    const url = new URL(window.location.href);
    url.searchParams.set(SHARE_PARAM, this.encodeApp(app));
    if (intent) url.searchParams.set(INTENT_PARAM, intent.slice(0, 200));
    else url.searchParams.delete(INTENT_PARAM);
    url.hash = "";
    return url.toString();
  }
  parseShareFromUrl() {
    const url = new URL(window.location.href);
    const encoded = url.searchParams.get(SHARE_PARAM);
    if (!encoded) return null;
    const app = this.decodeApp(encoded);
    if (!app) return null;
    return {
      app,
      rt: fold(app),
      intent: url.searchParams.get(INTENT_PARAM) || "",
      ts: Date.now()
    };
  }
  updateUrlForApp(app, intent, replace = false) {
    const url = this.buildShareUrl(app, intent);
    if (replace) window.history.replaceState({}, "", url);
    else window.history.pushState({}, "", url);
  }
  async copyShareLink(app, intent) {
    const url = this.buildShareUrl(app, intent);
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      return false;
    }
  }
};
_UrlStateService = UrlStateService;
_UrlStateService.\u0275fac = function UrlStateService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _UrlStateService)();
};
_UrlStateService.\u0275prov = /* @__PURE__ */ __defineInjectable({
  token: _UrlStateService,
  factory: _UrlStateService.\u0275fac,
  providedIn: "root"
});
var _ValoricAppService;
var STORAGE_KEY = "valoric-generations";
var ValoricAppService = class {
  constructor() {
    this.intent = signal("", ...[]);
    this.mode = signal("intent", ...[]);
    this.currentApp = signal(null, ...[]);
    this.rt = signal(null, ...[]);
    this.showDemo = signal(true, ...[]);
    this.transitioning = signal(false, ...[]);
    this.inputFocused = signal(false, ...[]);
    this.generations = signal([], ...[]);
    this.showHistory = signal(true, ...[]);
    this.generating = signal(false, ...[]);
    this.generationError = signal(null, ...[]);
    this.viewMode = signal("edit", ...[]);
    this.selectedId = signal(null, ...[]);
    this.hoveredId = signal(null, ...[]);
    this.deviceWidth = signal(null, ...[]);
    this.historyState = signal(null, ...[]);
    this.canUndo = computed(() => this.builder.canUndo(this.historyState()), ...[]);
    this.canRedo = computed(() => this.builder.canRedo(this.historyState()), ...[]);
    this.activeDemo = signal(null, ...[]);
    this.shareUrl = signal("", ...[]);
    this.copiedLink = signal(false, ...[]);
    this.activeGenerationId = signal(null, ...[]);
    this.showExport = signal(false, ...[]);
    this.exportedHtml = signal("", ...[]);
    this.exportedCss = signal("", ...[]);
    this.exportStats = signal(null, ...[]);
    this.copyState = signal("Copy HTML", ...[]);
    this.activePlaceholder = signal("", ...[]);
    this.statusText = computed(() => {
      const app = this.currentApp();
      if (!app) return "ready";
      let nodeCount = 0;
      const count = (n) => {
        nodeCount++;
        for (const k of this.kidsOf(n)) count(k.k);
      };
      count(app.root.k);
      return `${nodeCount} nodes \xB7 ${app.cells.length} cells \xB7 ${app.edges.length} edges`;
    }, ...[]);
    this.demos = demos;
    this.devicePresets = [
      {
        label: "Desktop",
        width: null
      },
      {
        label: "Tablet",
        width: 768
      },
      {
        label: "Mobile",
        width: 375
      }
    ];
    this.urlUpdateTimer = null;
    this.lastIntentForUrl = "";
    this.phTimer = null;
    this.phIndex = 0;
    this.phChar = 0;
    this.phDeleting = false;
    this.placeholderExamples = [
      "a restaurant called Marios with pizza pasta salad",
      "a saas called Pulse with typed IR and edge runtime",
      "a shop called Goods with t-shirt hoodie cap mug",
      "a portfolio for Studio North with branding web app",
      "a fitness studio called Move with yoga HIIT strength",
      "an event called Merge 2025 with workshops talks"
    ];
    this.builder = inject(BuilderService);
    this.urlState = inject(UrlStateService);
    this.http = inject(HttpClient);
  }
  loadGenerations() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }
  saveGenerations() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.generations()));
  }
  addToHistory(app, folded, intentText) {
    this.generations.update((g) => {
      const next = [{
        id: `gen_${Date.now().toString(36)}`,
        intent: intentText,
        app,
        rt: folded,
        createdAt: Date.now()
      }, ...g];
      return next.length > 20 ? next.slice(0, 20) : next;
    });
    this.saveGenerations();
  }
  loadGeneration(gen) {
    this.transitioning.set(true);
    this.activeDemo.set(null);
    this.activeGenerationId.set(gen.id);
    const url = new URL(window.location.href);
    url.searchParams.delete("demo");
    window.history.pushState({}, "", url.toString());
    setTimeout(() => {
      this.currentApp.set(gen.app);
      this.rt.set(gen.rt);
      this.initHistory(gen.app);
      this.showDemo.set(true);
      this.viewMode.set("edit");
      this.selectedId.set(null);
      this.lastIntentForUrl = gen.intent;
      this.urlState.updateUrlForApp(gen.app, gen.intent, true);
      this.shareUrl.set(this.urlState.buildShareUrl(gen.app, gen.intent));
      this.transitioning.set(false);
    }, 150);
  }
  removeGeneration(id) {
    this.generations.update((g) => g.filter((gen) => gen.id !== id));
    this.saveGenerations();
  }
  initHistory(app) {
    this.historyState.set(this.builder.createHistory(app));
  }
  pushToHistory(app) {
    const state = this.historyState();
    if (state) this.historyState.set(this.builder.pushHistory(state, app));
  }
  undo() {
    const state = this.historyState();
    if (!state || !this.builder.canUndo(state)) return;
    const next = this.builder.undo(state);
    this.historyState.set(next);
    this.currentApp.set(next.present);
    this.rt.set(fold(next.present));
    this.scheduleUrlUpdate();
  }
  redo() {
    const state = this.historyState();
    if (!state || !this.builder.canRedo(state)) return;
    const next = this.builder.redo(state);
    this.historyState.set(next);
    this.currentApp.set(next.present);
    this.rt.set(fold(next.present));
    this.scheduleUrlUpdate();
  }
  startPlaceholderCycle() {
    this.stopPlaceholderCycle();
    this.phTimer = setTimeout(() => this.tickPlaceholder(), 800);
  }
  stopPlaceholderCycle() {
    if (this.phTimer) clearTimeout(this.phTimer);
    this.phTimer = null;
  }
  tickPlaceholder() {
    const full = this.placeholderExamples[this.phIndex];
    if (!this.inputFocused() && !this.intent()) {
      if (!this.phDeleting) {
        this.phChar++;
        this.activePlaceholder.set(full.slice(0, this.phChar));
        if (this.phChar === full.length) {
          this.phDeleting = true;
          this.phTimer = setTimeout(() => this.tickPlaceholder(), 1600);
          return;
        }
      } else {
        this.phChar--;
        this.activePlaceholder.set(full.slice(0, this.phChar));
        if (this.phChar === 0) {
          this.phDeleting = false;
          this.phIndex = (this.phIndex + 1) % this.placeholderExamples.length;
        }
      }
    }
    this.phTimer = setTimeout(() => this.tickPlaceholder(), this.phDeleting ? 28 : 46);
  }
  loadDemo(demo) {
    this.transitioning.set(true);
    this.activeDemo.set(demo);
    this.activeGenerationId.set(null);
    const url = new URL(window.location.href);
    url.searchParams.set("demo", demo.id);
    window.history.pushState({}, "", url.toString());
    setTimeout(() => {
      const app = demo.build();
      this.currentApp.set(app);
      this.rt.set(fold(app));
      this.initHistory(app);
      this.showDemo.set(true);
      this.viewMode.set("edit");
      this.selectedId.set(null);
      this.lastIntentForUrl = demo.name;
      this.urlState.updateUrlForApp(app, demo.name, true);
      this.shareUrl.set(this.urlState.buildShareUrl(app, demo.name));
      this.transitioning.set(false);
    }, 150);
  }
  backToShowcase() {
    this.transitioning.set(true);
    const url = new URL(window.location.href);
    url.searchParams.delete("demo");
    url.searchParams.delete("d");
    url.searchParams.delete("i");
    window.history.pushState({}, "", url.toString());
    this.shareUrl.set("");
    this.lastIntentForUrl = "";
    this.activeGenerationId.set(null);
    setTimeout(() => {
      this.currentApp.set(null);
      this.rt.set(null);
      this.activeDemo.set(null);
      this.showDemo.set(false);
      this.selectedId.set(null);
      this.transitioning.set(false);
    }, 200);
  }
  navigateDemo(direction) {
    const nextIdx = this.demos.findIndex((d) => {
      var _a;
      return d.id === ((_a = this.activeDemo()) == null ? void 0 : _a.id);
    }) + direction;
    if (nextIdx >= 0 && nextIdx < this.demos.length) this.loadDemo(this.demos[nextIdx]);
  }
  onDemoKeydown(e) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      this.navigateDemo(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      this.navigateDemo(-1);
    } else if (e.key === "Escape") this.selectedId.set(null);
  }
  async compileIntent(input2) {
    var _a;
    if (!input2.trim()) return;
    this.generating.set(true);
    this.generationError.set(null);
    const startTime = performance.now();
    try {
      const app = ((_a = await this.http.post("/api/generate", { intent: input2 }).toPromise().catch(() => null)) == null ? void 0 : _a.app) || parseIntent(input2);
      const folded = fold(app);
      const generatedMs = Math.round(performance.now() - startTime);
      this.currentApp.set(app);
      this.rt.set(folded);
      this.activeDemo.set(null);
      this.activeGenerationId.set(null);
      this.initHistory(app);
      this.addToHistory(app, folded, input2);
      const appId = `app_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
      this.http.post("/api/apps", {
        id: appId,
        name: this.extractName(input2),
        archetype: this.detectArchetype(input2),
        intent: input2,
        ir: app,
        generatedMs,
        tags: ["generated", this.detectArchetype(input2)]
      }).subscribe({ error: () => {
      } });
      this.showDemo.set(true);
      this.viewMode.set("edit");
      this.selectedId.set(null);
      this.intent.set("");
      this.lastIntentForUrl = input2;
      this.urlState.updateUrlForApp(app, input2, true);
      this.shareUrl.set(this.urlState.buildShareUrl(app, input2));
    } catch (e) {
      this.generationError.set(e instanceof Error ? e.message : "Generation failed");
    } finally {
      this.generating.set(false);
    }
  }
  async onSubmit() {
    if (this.mode() === "intent") await this.compileIntent(this.intent());
    else await this.ingestUrl(this.intent());
  }
  async ingestUrl(url) {
    try {
      const domain = new URL(url.startsWith("http") ? url : `https://${url}`).hostname;
      const name = domain.split(".")[0];
      await this.compileIntent(`a landing page for ${name.charAt(0).toUpperCase() + name.slice(1)} \u2014 imported from ${domain}`);
    } catch {
      await this.compileIntent(`a landing page for ${url}`);
    }
  }
  toggleMode() {
    this.mode.update((m) => m === "intent" ? "url" : "intent");
    this.intent.set("");
  }
  handleMutate(app) {
    this.currentApp.set(app);
    this.rt.set(fold(app));
    this.pushToHistory(app);
    this.scheduleUrlUpdate();
  }
  handleSelect(nodeId) {
    this.selectedId.set(nodeId);
  }
  handleDeleteSelected() {
    const app = this.currentApp();
    const id = this.selectedId();
    if (!app || !id) return;
    const newApp = this.builder.removeNode(app, id);
    if (newApp !== app) {
      this.currentApp.set(newApp);
      this.rt.set(fold(newApp));
      this.pushToHistory(newApp);
      this.selectedId.set(null);
    }
  }
  onTextEdit(nodeId, text) {
    const rt = this.rt();
    if (rt) {
      if (!rt.slots[nodeId]) rt.slots[nodeId] = {};
      rt.slots[nodeId]["text"] = text;
    }
  }
  getShareUrl() {
    const demo = this.activeDemo();
    return demo ? `${window.location.origin}?demo=${demo.id}` : "";
  }
  copyShareUrl() {
    const url = this.getShareUrl();
    if (url && navigator.clipboard) navigator.clipboard.writeText(url);
  }
  async copyLink() {
    const app = this.currentApp();
    if (!app) return;
    const ok = await this.urlState.copyShareLink(app, this.lastIntentForUrl);
    this.copiedLink.set(ok);
    setTimeout(() => this.copiedLink.set(false), 2e3);
  }
  exportHTML() {
    var _a;
    const app = this.currentApp();
    const rt = this.rt();
    if (!app || !rt) return;
    const result = compile(app, rt, {
      title: ((_a = this.activeDemo()) == null ? void 0 : _a.name) || "Valoric Page",
      inlineCss: true
    });
    this.exportedHtml.set(result.html);
    this.exportedCss.set(result.css);
    this.exportStats.set(result.stats);
    this.showExport.set(true);
  }
  closeExport() {
    this.showExport.set(false);
  }
  downloadHTML() {
    var _a;
    const html = this.exportedHtml();
    if (!html) return;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(((_a = this.activeDemo()) == null ? void 0 : _a.name) || "page").toLowerCase().replace(/\s+/g, "-")}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }
  copyExport() {
    const html = this.exportedHtml();
    if (html && navigator.clipboard) {
      navigator.clipboard.writeText(html);
      this.copyState.set("Copied!");
      setTimeout(() => this.copyState.set("Copy HTML"), 2e3);
    }
  }
  scheduleUrlUpdate() {
    if (this.urlUpdateTimer) clearTimeout(this.urlUpdateTimer);
    this.urlUpdateTimer = setTimeout(() => {
      const app = this.currentApp();
      if (app) {
        this.urlState.updateUrlForApp(app, this.lastIntentForUrl, false);
        this.shareUrl.set(this.urlState.buildShareUrl(app, this.lastIntentForUrl));
      }
    }, 600);
  }
  setIntentForUrl(intent) {
    this.lastIntentForUrl = intent;
  }
  setDevice(width) {
    this.deviceWidth.set(width);
  }
  formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  extractName(input2) {
    const match = input2.match(/(?:called|named|for)\s+["']?([A-Z][A-Za-z0-9'\s]{1,40})["']?/);
    return match ? match[1].trim() : "Untitled";
  }
  detectArchetype(input2) {
    const lower = input2.toLowerCase();
    if (/(restaurant|cafe|pizza|burger|food|menu)/.test(lower)) return "restaurant";
    if (/(portfolio|artist|designer|studio)/.test(lower)) return "portfolio";
    if (/(shop|store|sell|product)/.test(lower)) return "shop";
    if (/(saas|app|software|tool)/.test(lower)) return "saas";
    return "landing";
  }
  kidsOf(k) {
    return this.builder.kidsOf(k);
  }
  init() {
    this.generations.set(this.loadGenerations());
    if (!this.showDemo()) this.startPlaceholderCycle();
    window.addEventListener("keydown", this.onDemoKeydown.bind(this));
    const urlParams = new URLSearchParams(window.location.search);
    const demoId = urlParams.get("demo");
    if (demoId) {
      const demo = getDemo(demoId);
      if (demo) {
        this.loadDemo(demo);
        return;
      }
    }
    const appId = urlParams.get("app");
    if (appId) {
      this.http.get(`/api/apps/${appId}`).subscribe({
        next: (stored) => {
          if (stored == null ? void 0 : stored.ir_json) {
            const ir = JSON.parse(stored.ir_json);
            this.transitioning.set(true);
            this.activeDemo.set(null);
            this.currentApp.set(ir);
            this.rt.set(fold(ir));
            this.lastIntentForUrl = stored.intent || "";
            this.initHistory(ir);
            this.shareUrl.set(this.urlState.buildShareUrl(ir, stored.intent || ""));
            setTimeout(() => {
              this.showDemo.set(true);
              this.viewMode.set("edit");
              this.selectedId.set(null);
              this.transitioning.set(false);
            }, 150);
          }
        },
        error: () => {
        }
      });
      return;
    }
    const shared = this.urlState.parseShareFromUrl();
    if (shared) {
      this.transitioning.set(true);
      this.activeDemo.set(null);
      this.currentApp.set(shared.app);
      this.rt.set(shared.rt);
      this.lastIntentForUrl = shared.intent;
      this.initHistory(shared.app);
      this.shareUrl.set(this.urlState.buildShareUrl(shared.app, shared.intent));
      setTimeout(() => {
        this.showDemo.set(true);
        this.viewMode.set("edit");
        this.selectedId.set(null);
        this.transitioning.set(false);
      }, 150);
    }
    window.addEventListener("popstate", () => {
      const fromUrl = this.urlState.parseShareFromUrl();
      if (fromUrl) {
        this.currentApp.set(fromUrl.app);
        this.rt.set(fromUrl.rt);
        this.lastIntentForUrl = fromUrl.intent;
        this.initHistory(fromUrl.app);
        this.showDemo.set(true);
        this.shareUrl.set(this.urlState.buildShareUrl(fromUrl.app, fromUrl.intent));
      } else {
        this.currentApp.set(null);
        this.rt.set(null);
        this.showDemo.set(false);
        this.shareUrl.set("");
      }
    });
  }
  destroy() {
    window.removeEventListener("keydown", this.onDemoKeydown.bind(this));
    this.stopPlaceholderCycle();
    if (this.urlUpdateTimer) clearTimeout(this.urlUpdateTimer);
  }
};
_ValoricAppService = ValoricAppService;
_ValoricAppService.\u0275fac = function ValoricAppService_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ValoricAppService)();
};
_ValoricAppService.\u0275prov = /* @__PURE__ */ __defineInjectable({
  token: _ValoricAppService,
  factory: _ValoricAppService.\u0275fac,
  providedIn: "root"
});
var _AIChatPanelComponent;
var _c0$2 = ["chatRef"];
var _forTrack0$3 = ($index, $item) => $item.label;
function AIChatPanelComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = __getCurrentView();
    __elementStart(0, "button", 12);
    __listener("click", function AIChatPanelComponent_Conditional_4_Template_button_click_0_listener() {
      __restoreView(_r2);
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.clearChat());
    });
    __text(1, "\xD7");
    __elementEnd();
  }
}
function AIChatPanelComponent_Conditional_5_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = __getCurrentView();
    __elementStart(0, "button", 16);
    __listener("click", function AIChatPanelComponent_Conditional_5_For_5_Template_button_click_0_listener() {
      const action_r5 = __restoreView(_r4).$implicit;
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.send(action_r5.prompt));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const action_r5 = ctx.$implicit;
    __advance();
    __textInterpolate(action_r5.label);
  }
}
function AIChatPanelComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 5)(1, "span", 13);
    __text(2, "Quick edits");
    __elementEnd();
    __elementStart(3, "div", 14);
    __repeaterCreate(4, AIChatPanelComponent_Conditional_5_For_5_Template, 2, 1, "button", 15, _forTrack0$3);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext();
    __advance(4);
    __repeater(ctx_r2.quickActions);
  }
}
function AIChatPanelComponent_For_9_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 20);
    __text(1, "|");
    __elementEnd();
  }
}
function AIChatPanelComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 17)(1, "span", 18);
    __text(2);
    __elementEnd();
    __elementStart(3, "span", 19);
    __text(4);
    __conditionalCreate(5, AIChatPanelComponent_For_9_Conditional_5_Template, 2, 0, "span", 20);
    __elementEnd()();
  }
  if (rf & 2) {
    const msg_r6 = ctx.$implicit;
    __classMap(msg_r6.role === "user" ? "chat-user" : "chat-assistant");
    __advance(2);
    __textInterpolate(msg_r6.role === "user" ? "You" : "AI");
    __advance(2);
    __textInterpolate(msg_r6.content);
    __advance();
    __conditional(msg_r6.streaming ? 5 : -1);
  }
}
function AIChatPanelComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 8)(1, "span", 18);
    __text(2, "AI");
    __elementEnd();
    __elementStart(3, "span", 21);
    __element(4, "span")(5, "span")(6, "span");
    __elementEnd()();
  }
}
var AIChatPanelComponent = class {
  constructor() {
    this.app = input.required(...[]);
    this.selectedId = input(null, ...[]);
    this.mutate = output();
    this.select = output();
    this.messages = [];
    this.input = "";
    this.loading = false;
    this.quickActions = [
      {
        label: "Add pricing section",
        prompt: "add pricing section"
      },
      {
        label: "Make it minimal",
        prompt: "make it minimal"
      },
      {
        label: "Add testimonials",
        prompt: "add testimonials"
      },
      {
        label: "Add footer",
        prompt: "add footer"
      },
      {
        label: "Improve hero",
        prompt: "improve hero"
      },
      {
        label: "Add contact form",
        prompt: "add contact form"
      },
      {
        label: "Add features",
        prompt: "add features section"
      },
      {
        label: "Make spacious",
        prompt: "make it more spacious"
      }
    ];
    this.http = inject(HttpClient);
  }
  scrollToBottom() {
    setTimeout(() => {
      var _a;
      const el = (_a = this.chatRef) == null ? void 0 : _a.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }
  clearChat() {
    this.messages = [];
  }
  send(message) {
    const text = message || this.input.trim();
    if (!text || this.loading) return;
    this.messages.push({
      role: "user",
      content: text
    });
    this.input = "";
    this.loading = true;
    this.scrollToBottom();
    this.messages.push({
      role: "assistant",
      content: "",
      streaming: true
    });
    this.scrollToBottom();
    this.http.post("/api/edit", {
      app: this.app(),
      instruction: text,
      selectedId: this.selectedId()
    }).subscribe({
      next: (result) => {
        if (result.app) this.mutate.emit(result.app);
        const words = (result.reply || "Done").split(" ");
        let i = 0;
        const streamInterval = setInterval(() => {
          if (i < words.length) {
            const partial = words.slice(0, i + 1).join(" ");
            const existing = this.messages.find((m) => m.role === "assistant" && m.streaming);
            if (existing) existing.content = partial;
            i++;
            this.scrollToBottom();
          } else {
            clearInterval(streamInterval);
            const last = this.messages.find((m) => m.streaming);
            if (last) delete last.streaming;
            this.loading = false;
          }
        }, 40);
      },
      error: () => {
        const last = this.messages.find((m) => m.streaming);
        if (last) {
          last.content = "Sorry, couldn't reach the edit service. Try again.";
          delete last.streaming;
        }
        this.loading = false;
      }
    });
  }
};
_AIChatPanelComponent = AIChatPanelComponent;
_AIChatPanelComponent.\u0275fac = function AIChatPanelComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AIChatPanelComponent)();
};
_AIChatPanelComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({
  type: _AIChatPanelComponent,
  selectors: [["app-ai-chat-panel"]],
  viewQuery: function AIChatPanelComponent_Query(rf, ctx) {
    if (rf & 1) __viewQuery(_c0$2, 5);
    if (rf & 2) {
      let _t;
      __queryRefresh(_t = __loadQuery()) && (ctx.chatRef = _t.first);
    }
  },
  inputs: {
    app: [1, "app"],
    selectedId: [1, "selectedId"]
  },
  outputs: {
    mutate: "mutate",
    select: "select"
  },
  decls: 15,
  vars: 6,
  consts: [
    ["chatRef", ""],
    [1, "ai-chat"],
    [1, "chat-header"],
    [1, "chat-title"],
    [
      "title",
      "Clear",
      1,
      "chat-clear"
    ],
    [1, "chat-quick"],
    [1, "chat-messages"],
    [
      1,
      "chat-msg",
      3,
      "class"
    ],
    [
      1,
      "chat-msg",
      "chat-assistant"
    ],
    [
      1,
      "chat-input",
      3,
      "submit"
    ],
    [
      "name",
      "chatInput",
      "placeholder",
      "Describe what to change\u2026",
      1,
      "chat-input-field",
      3,
      "ngModelChange",
      "ngModel",
      "disabled"
    ],
    [
      "type",
      "submit",
      1,
      "chat-send",
      3,
      "disabled"
    ],
    [
      "title",
      "Clear",
      1,
      "chat-clear",
      3,
      "click"
    ],
    [1, "quick-label"],
    [1, "quick-grid"],
    [1, "quick-btn"],
    [
      1,
      "quick-btn",
      3,
      "click"
    ],
    [1, "chat-msg"],
    [1, "msg-role"],
    [1, "msg-text"],
    [1, "stream-cursor"],
    [1, "msg-typing"]
  ],
  template: function AIChatPanelComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = __getCurrentView();
      __elementStart(0, "div", 1)(1, "div", 2)(2, "span", 3);
      __text(3, "AI Edit");
      __elementEnd();
      __conditionalCreate(4, AIChatPanelComponent_Conditional_4_Template, 2, 0, "button", 4);
      __elementEnd();
      __conditionalCreate(5, AIChatPanelComponent_Conditional_5_Template, 6, 0, "div", 5);
      __elementStart(6, "div", 6, 0);
      __repeaterCreate(8, AIChatPanelComponent_For_9_Template, 6, 5, "div", 7, __repeaterTrackByIndex);
      __conditionalCreate(10, AIChatPanelComponent_Conditional_10_Template, 7, 0, "div", 8);
      __elementEnd();
      __elementStart(11, "form", 9);
      __listener("submit", function AIChatPanelComponent_Template_form_submit_11_listener($event) {
        __restoreView(_r1);
        ctx.send();
        return __resetView($event.preventDefault());
      });
      __elementStart(12, "input", 10);
      __twoWayListener("ngModelChange", function AIChatPanelComponent_Template_input_ngModelChange_12_listener($event) {
        __restoreView(_r1);
        __twoWayBindingSet(ctx.input, $event) || (ctx.input = $event);
        return __resetView($event);
      });
      __elementEnd();
      __controlCreate();
      __elementStart(13, "button", 11);
      __text(14, "\u2192");
      __elementEnd()()();
    }
    if (rf & 2) {
      __advance(4);
      __conditional(ctx.messages.length > 0 ? 4 : -1);
      __advance();
      __conditional(ctx.messages.length === 0 ? 5 : -1);
      __advance(3);
      __repeater(ctx.messages);
      __advance(2);
      __conditional(ctx.loading ? 10 : -1);
      __advance(2);
      __twoWayProperty("ngModel", ctx.input);
      __property("disabled", ctx.loading);
      __control();
      __advance();
      __property("disabled", !ctx.input.trim() || ctx.loading);
    }
  },
  dependencies: [
    CommonModule,
    FormsModule,
    _NgNoValidate,
    DefaultValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    NgModel,
    NgForm
  ],
  encapsulation: 2
});
var _BuilderPanelComponent;
var _forTrack0$2 = ($index, $item) => $item.id;
var _forTrack1$1 = ($index, $item) => $item.v;
function BuilderPanelComponent_Conditional_6_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementStart(0, "div", 11);
    __listener("click", function BuilderPanelComponent_Conditional_6_For_7_Template_div_click_0_listener() {
      const layer_r2 = __restoreView(_r1).$implicit;
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.select.emit(layer_r2.id));
    });
    __elementStart(1, "span", 12);
    __text(2);
    __elementEnd();
    __elementStart(3, "span", 13);
    __text(4);
    __elementEnd()();
  }
  if (rf & 2) {
    const layer_r2 = ctx.$implicit;
    const ctx_r2 = __nextContext(2);
    __styleProp("px", layer_r2.depth * 14 + 8, "paddingLeft");
    __classProp("layer-active", layer_r2.id === ctx_r2.selectedId());
    __advance(2);
    __textInterpolate(layer_r2.kind);
    __advance(2);
    __textInterpolate(layer_r2.label);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = __getCurrentView();
    __elementStart(0, "label", 19);
    __text(1, "Text");
    __elementEnd();
    __elementStart(2, "textarea", 20);
    __listener("input", function BuilderPanelComponent_Conditional_6_Conditional_8_Case_7_Template_textarea_input_2_listener($event) {
      __restoreView(_r5);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.updateContent("content", $event.target.value));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const sn_r6 = __nextContext();
    __advance(2);
    __property("value", sn_r6.k.content);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = __getCurrentView();
    __elementStart(0, "label", 19);
    __text(1, "Label");
    __elementEnd();
    __elementStart(2, "input", 21);
    __listener("input", function BuilderPanelComponent_Conditional_6_Conditional_8_Case_8_Template_input_input_2_listener($event) {
      __restoreView(_r7);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.updateContent("label", $event.target.value));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const sn_r6 = __nextContext();
    __advance(2);
    __property("value", sn_r6.k.label);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = __getCurrentView();
    __elementStart(0, "label", 19);
    __text(1, "Placeholder");
    __elementEnd();
    __elementStart(2, "input", 21);
    __listener("input", function BuilderPanelComponent_Conditional_6_Conditional_8_Case_9_Template_input_input_2_listener($event) {
      __restoreView(_r8);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.updateContent("placeholder", $event.target.value));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const sn_r6 = __nextContext();
    __advance(2);
    __property("value", sn_r6.k.placeholder);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = __getCurrentView();
    __elementStart(0, "label", 19);
    __text(1, "Alt text");
    __elementEnd();
    __elementStart(2, "input", 21);
    __listener("input", function BuilderPanelComponent_Conditional_6_Conditional_8_Case_10_Template_input_input_2_listener($event) {
      __restoreView(_r9);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.updateContent("alt", $event.target.value));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const sn_r6 = __nextContext();
    __advance(2);
    __property("value", sn_r6.k.alt);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_11_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = __getCurrentView();
    __elementStart(0, "button", 24);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_11_For_5_Template_button_click_0_listener() {
      const r_r11 = __restoreView(_r10).$implicit;
      const ctx_r2 = __nextContext(4);
      return __resetView(ctx_r2.setRole(r_r11.v));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const r_r11 = ctx.$implicit;
    const sn_r6 = __nextContext(2);
    __classProp("seg-active", sn_r6.role === r_r11.v);
    __advance();
    __textInterpolate(r_r11.label);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 15)(1, "label", 19);
    __text(2, "Role");
    __elementEnd();
    __elementStart(3, "div", 22);
    __repeaterCreate(4, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_11_For_5_Template, 2, 3, "button", 23, _forTrack1$1);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext(3);
    __advance(4);
    __repeater(ctx_r2.roleOptions);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = __getCurrentView();
    __elementStart(0, "div", 15)(1, "label", 19);
    __text(2, "Direction");
    __elementEnd();
    __elementStart(3, "div", 22)(4, "button", 24);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_12_Template_button_click_4_listener() {
      __restoreView(_r12);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.toggleDir());
    });
    __text(5, "Col");
    __elementEnd();
    __elementStart(6, "button", 24);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_12_Template_button_click_6_listener() {
      __restoreView(_r12);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.toggleDir());
    });
    __text(7, "Row");
    __elementEnd()()();
  }
  if (rf & 2) {
    const sn_r6 = __nextContext();
    const ctx_r2 = __nextContext(2);
    __advance(4);
    __classProp("seg-active", sn_r6.k.dir === ctx_r2.Dir.DV);
    __advance(2);
    __classProp("seg-active", sn_r6.k.dir === ctx_r2.Dir.DH);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_13_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = __getCurrentView();
    __elementStart(0, "button", 24);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_13_For_5_Template_button_click_0_listener() {
      const c_r14 = __restoreView(_r13).$implicit;
      const ctx_r2 = __nextContext(4);
      return __resetView(ctx_r2.setCols(c_r14.v));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const c_r14 = ctx.$implicit;
    const ctx_r2 = __nextContext(4);
    __classProp("seg-active", ctx_r2.gridCols() === c_r14.v);
    __advance();
    __textInterpolate(c_r14.label);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 15)(1, "label", 19);
    __text(2, "Columns");
    __elementEnd();
    __elementStart(3, "div", 22);
    __repeaterCreate(4, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_13_For_5_Template, 2, 3, "button", 23, _forTrack1$1);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext(3);
    __advance(4);
    __repeater(ctx_r2.colOptions);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_14_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = __getCurrentView();
    __elementStart(0, "button", 24);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_14_For_5_Template_button_click_0_listener() {
      const g_r16 = __restoreView(_r15).$implicit;
      const ctx_r2 = __nextContext(4);
      return __resetView(ctx_r2.setGap(g_r16.v));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const g_r16 = ctx.$implicit;
    const ctx_r2 = __nextContext(4);
    __classProp("seg-active", ctx_r2.nodeGap() === g_r16.v);
    __advance();
    __textInterpolate(g_r16.label);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 15)(1, "label", 19);
    __text(2, "Gap");
    __elementEnd();
    __elementStart(3, "div", 22);
    __repeaterCreate(4, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_14_For_5_Template, 2, 3, "button", 23, _forTrack1$1);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext(3);
    __advance(4);
    __repeater(ctx_r2.gapOptions);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_9_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    const _r17 = __getCurrentView();
    __elementStart(0, "button", 24);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_9_Template_button_click_0_listener() {
      const s_r18 = __restoreView(_r17).$implicit;
      const ctx_r2 = __nextContext(4);
      return __resetView(ctx_r2.updateStyle("step", s_r18.v));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const s_r18 = ctx.$implicit;
    const sn_r6 = __nextContext(2);
    __classProp("seg-active", ((_a = sn_r6.style) == null ? void 0 : _a.step) === s_r18.v);
    __advance();
    __textInterpolate(s_r18.label);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_15_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    const _r19 = __getCurrentView();
    __elementStart(0, "button", 27);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_15_Template_button_click_0_listener() {
      const c_r20 = __restoreView(_r19).$implicit;
      const ctx_r2 = __nextContext(4);
      return __resetView(ctx_r2.updateStyle("fg", c_r20));
    });
    __element(1, "span", 28);
    __text(2);
    __elementEnd();
  }
  if (rf & 2) {
    const c_r20 = ctx.$implicit;
    const sn_r6 = __nextContext(2);
    __classProp("seg-active", ((_a = sn_r6.style) == null ? void 0 : _a.fg) === c_r20);
    __advance(2);
    __textInterpolate1("", c_r20.replace("ink-", ""), " ");
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_21_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    const _r21 = __getCurrentView();
    __elementStart(0, "button", 24);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_21_Template_button_click_0_listener() {
      const w_r22 = __restoreView(_r21).$implicit;
      const ctx_r2 = __nextContext(4);
      return __resetView(ctx_r2.updateStyle("weight", w_r22));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const w_r22 = ctx.$implicit;
    const sn_r6 = __nextContext(2);
    __classProp("seg-active", ((_a = sn_r6.style) == null ? void 0 : _a.weight) === w_r22);
    __advance();
    __textInterpolate(w_r22);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_27_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    const _r23 = __getCurrentView();
    __elementStart(0, "button", 24);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_27_Template_button_click_0_listener() {
      const a_r24 = __restoreView(_r23).$implicit;
      const ctx_r2 = __nextContext(4);
      return __resetView(ctx_r2.updateStyle("align", a_r24.v));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const a_r24 = ctx.$implicit;
    const sn_r6 = __nextContext(2);
    __classProp("seg-active", ((_a = sn_r6.style) == null ? void 0 : _a.align) === a_r24.v);
    __advance();
    __textInterpolate(a_r24.label);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_33_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    const _r25 = __getCurrentView();
    __elementStart(0, "button", 24);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_33_Template_button_click_0_listener() {
      const p_r26 = __restoreView(_r25).$implicit;
      const ctx_r2 = __nextContext(4);
      return __resetView(ctx_r2.updateStyle("pad", p_r26.v));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const p_r26 = ctx.$implicit;
    const sn_r6 = __nextContext(2);
    __classProp("seg-active", ((_a = sn_r6.style) == null ? void 0 : _a.pad) === p_r26.v);
    __advance();
    __textInterpolate(p_r26.label);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_39_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    const _r27 = __getCurrentView();
    __elementStart(0, "button", 24);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_39_Template_button_click_0_listener() {
      const r_r28 = __restoreView(_r27).$implicit;
      const ctx_r2 = __nextContext(4);
      return __resetView(ctx_r2.updateStyle("radius", r_r28.v));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const r_r28 = ctx.$implicit;
    const sn_r6 = __nextContext(2);
    __classProp("seg-active", ((_a = sn_r6.style) == null ? void 0 : _a.radius) === r_r28.v);
    __advance();
    __textInterpolate(r_r28.label);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 5)(1, "div", 6)(2, "span", 7);
    __text(3, "Style");
    __elementEnd()();
    __elementStart(4, "div", 15)(5, "label", 19);
    __text(6, "Size");
    __elementEnd();
    __elementStart(7, "div", 22);
    __repeaterCreate(8, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_9_Template, 2, 3, "button", 23, _forTrack1$1);
    __elementEnd()();
    __elementStart(10, "div", 15)(11, "label", 19);
    __text(12, "Color");
    __elementEnd();
    __elementStart(13, "div", 25);
    __repeaterCreate(14, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_15_Template, 3, 3, "button", 26, __repeaterTrackByIdentity);
    __elementEnd()();
    __elementStart(16, "div", 15)(17, "label", 19);
    __text(18, "Weight");
    __elementEnd();
    __elementStart(19, "div", 22);
    __repeaterCreate(20, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_21_Template, 2, 3, "button", 23, __repeaterTrackByIdentity);
    __elementEnd()();
    __elementStart(22, "div", 15)(23, "label", 19);
    __text(24, "Align");
    __elementEnd();
    __elementStart(25, "div", 22);
    __repeaterCreate(26, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_27_Template, 2, 3, "button", 23, _forTrack1$1);
    __elementEnd()();
    __elementStart(28, "div", 15)(29, "label", 19);
    __text(30, "Padding");
    __elementEnd();
    __elementStart(31, "div", 22);
    __repeaterCreate(32, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_33_Template, 2, 3, "button", 23, _forTrack1$1);
    __elementEnd()();
    __elementStart(34, "div", 15)(35, "label", 19);
    __text(36, "Radius");
    __elementEnd();
    __elementStart(37, "div", 22);
    __repeaterCreate(38, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_For_39_Template, 2, 3, "button", 23, _forTrack1$1);
    __elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext(3);
    __advance(8);
    __repeater(ctx_r2.stepOptions);
    __advance(6);
    __repeater(ctx_r2.fgOptions);
    __advance(6);
    __repeater(ctx_r2.weightOptions);
    __advance(6);
    __repeater(ctx_r2.alignOptions);
    __advance(6);
    __repeater(ctx_r2.padOptions);
    __advance(6);
    __repeater(ctx_r2.radiusOptions);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = __getCurrentView();
    __elementStart(0, "div", 5)(1, "div", 6)(2, "span", 7);
    __text(3, "Add element");
    __elementEnd()();
    __elementStart(4, "div", 29)(5, "button", 30);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_16_Template_button_click_5_listener() {
      __restoreView(_r29);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.addChildKind(ctx_r2.NodeKind.NText));
    });
    __text(6, "Text");
    __elementEnd();
    __elementStart(7, "button", 30);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_16_Template_button_click_7_listener() {
      __restoreView(_r29);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.addChildKind(ctx_r2.NodeKind.NButton));
    });
    __text(8, "Button");
    __elementEnd();
    __elementStart(9, "button", 30);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_16_Template_button_click_9_listener() {
      __restoreView(_r29);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.addChildKind(ctx_r2.NodeKind.NInput));
    });
    __text(10, "Input");
    __elementEnd();
    __elementStart(11, "button", 30);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_16_Template_button_click_11_listener() {
      __restoreView(_r29);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.addChildKind(ctx_r2.NodeKind.NStack));
    });
    __text(12, "Column");
    __elementEnd();
    __elementStart(13, "button", 30);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_16_Template_button_click_13_listener() {
      __restoreView(_r29);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.addChildKind(ctx_r2.NodeKind.NGrid));
    });
    __text(14, "Grid");
    __elementEnd();
    __elementStart(15, "button", 30);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_16_Template_button_click_15_listener() {
      __restoreView(_r29);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.addChildKind(ctx_r2.NodeKind.NImg));
    });
    __text(16, "Image");
    __elementEnd()()();
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = __getCurrentView();
    __elementStart(0, "div", 5)(1, "div", 6)(2, "span", 7);
    __text(3);
    __elementEnd();
    __elementStart(4, "span", 14);
    __text(5);
    __elementEnd()();
    __elementStart(6, "div", 15);
    __conditionalCreate(7, BuilderPanelComponent_Conditional_6_Conditional_8_Case_7_Template, 3, 1)(8, BuilderPanelComponent_Conditional_6_Conditional_8_Case_8_Template, 3, 1)(9, BuilderPanelComponent_Conditional_6_Conditional_8_Case_9_Template, 3, 1)(10, BuilderPanelComponent_Conditional_6_Conditional_8_Case_10_Template, 3, 1);
    __elementEnd();
    __conditionalCreate(11, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_11_Template, 6, 0, "div", 15);
    __conditionalCreate(12, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_12_Template, 8, 4, "div", 15);
    __conditionalCreate(13, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_13_Template, 6, 0, "div", 15);
    __conditionalCreate(14, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_14_Template, 6, 0, "div", 15);
    __elementEnd();
    __conditionalCreate(15, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_15_Template, 40, 0, "div", 5);
    __conditionalCreate(16, BuilderPanelComponent_Conditional_6_Conditional_8_Conditional_16_Template, 17, 0, "div", 5);
    __elementStart(17, "div", 16)(18, "button", 17);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Template_button_click_18_listener() {
      __restoreView(_r4);
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.duplicateSelected());
    });
    __text(19, "\u2398 Duplicate");
    __elementEnd();
    __elementStart(20, "button", 18);
    __listener("click", function BuilderPanelComponent_Conditional_6_Conditional_8_Template_button_click_20_listener() {
      __restoreView(_r4);
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.deleteSelected());
    });
    __text(21, "Delete");
    __elementEnd()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const sn_r6 = ctx;
    const ctx_r2 = __nextContext(2);
    __advance(3);
    __textInterpolate(ctx_r2.kindShort(sn_r6.k));
    __advance(2);
    __textInterpolate(sn_r6.id);
    __advance(2);
    __conditional((tmp_5_0 = sn_r6.k.kind) === ctx_r2.NodeKind.NText ? 7 : tmp_5_0 === ctx_r2.NodeKind.NButton ? 8 : tmp_5_0 === ctx_r2.NodeKind.NInput ? 9 : tmp_5_0 === ctx_r2.NodeKind.NImg ? 10 : -1);
    __advance(4);
    __conditional(sn_r6.k.kind === ctx_r2.NodeKind.NText ? 11 : -1);
    __advance();
    __conditional(sn_r6.k.kind === ctx_r2.NodeKind.NStack ? 12 : -1);
    __advance();
    __conditional(sn_r6.k.kind === ctx_r2.NodeKind.NGrid ? 13 : -1);
    __advance();
    __conditional(sn_r6.k.kind === ctx_r2.NodeKind.NStack || sn_r6.k.kind === ctx_r2.NodeKind.NGrid ? 14 : -1);
    __advance();
    __conditional(sn_r6.style ? 15 : -1);
    __advance();
    __conditional(ctx_r2.isContainer() ? 16 : -1);
  }
}
function BuilderPanelComponent_Conditional_6_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 10)(1, "p");
    __text(2, "Click any element on the canvas to edit it.");
    __elementEnd();
    __elementStart(3, "p", 31);
    __text(4, "Use the layers list above to navigate.");
    __elementEnd();
    __elementStart(5, "p", 31);
    __text(6, "Or switch to AI Edit for conversational changes.");
    __elementEnd()();
  }
}
function BuilderPanelComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 3)(1, "div", 5)(2, "div", 6)(3, "span", 7);
    __text(4, "Layers");
    __elementEnd()();
    __elementStart(5, "div", 8);
    __repeaterCreate(6, BuilderPanelComponent_Conditional_6_For_7_Template, 5, 6, "div", 9, _forTrack0$2);
    __elementEnd()();
    __conditionalCreate(8, BuilderPanelComponent_Conditional_6_Conditional_8_Template, 22, 9)(9, BuilderPanelComponent_Conditional_6_Conditional_9_Template, 7, 0, "div", 10);
    __elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r2 = __nextContext();
    __advance(6);
    __repeater(ctx_r2.layers());
    __advance(2);
    __conditional((tmp_2_0 = ctx_r2.selectedNode()) ? 8 : 9, tmp_2_0);
  }
}
function BuilderPanelComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = __getCurrentView();
    __elementStart(0, "div", 4)(1, "app-ai-chat-panel", 32);
    __listener("mutate", function BuilderPanelComponent_Conditional_7_Template_app_ai_chat_panel_mutate_1_listener($event) {
      __restoreView(_r30);
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.mutate.emit($event));
    })("select", function BuilderPanelComponent_Conditional_7_Template_app_ai_chat_panel_select_1_listener($event) {
      __restoreView(_r30);
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.select.emit($event));
    });
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext();
    __advance();
    __property("app", ctx_r2.app())("selectedId", ctx_r2.selectedId());
  }
}
var BuilderPanelComponent = class {
  constructor() {
    this.app = input.required(...[]);
    this.selectedId = input(null, ...[]);
    this.mutate = output();
    this.select = output();
    this.activeTab = "properties";
    this.NodeKind = NodeKind;
    this.Dir = Dir;
    this.stepOptions = [
      {
        v: "-2",
        label: "XS"
      },
      {
        v: "-1",
        label: "S"
      },
      {
        v: "0",
        label: "M"
      },
      {
        v: "1",
        label: "L"
      },
      {
        v: "2",
        label: "XL"
      },
      {
        v: "3",
        label: "2XL"
      },
      {
        v: "4",
        label: "3XL"
      },
      {
        v: "5",
        label: "4XL"
      }
    ];
    this.fgOptions = [
      "ink-100",
      "ink-90",
      "ink-80",
      "ink-70",
      "ink-60",
      "ink-50",
      "ink-40",
      "ink-30"
    ];
    this.weightOptions = [
      "400",
      "500",
      "600",
      "700",
      "800"
    ];
    this.alignOptions = [
      {
        v: "left",
        label: "Left"
      },
      {
        v: "center",
        label: "Center"
      },
      {
        v: "right",
        label: "Right"
      }
    ];
    this.roleOptions = [
      {
        v: Role.RHead,
        label: "Heading"
      },
      {
        v: Role.RSub,
        label: "Subhead"
      },
      {
        v: Role.RBody,
        label: "Body"
      },
      {
        v: Role.RNote,
        label: "Caption"
      },
      {
        v: Role.RNone,
        label: "None"
      }
    ];
    this.gapOptions = [
      {
        v: SpaceRank.Micro,
        label: "0"
      },
      {
        v: SpaceRank.Inline,
        label: "1"
      },
      {
        v: SpaceRank.Within,
        label: "2"
      },
      {
        v: SpaceRank.GroupPad,
        label: "3"
      },
      {
        v: SpaceRank.Between,
        label: "4"
      },
      {
        v: SpaceRank.Sections,
        label: "5"
      }
    ];
    this.colOptions = [
      {
        v: Cols.C2,
        label: "2"
      },
      {
        v: Cols.C3,
        label: "3"
      },
      {
        v: Cols.C4,
        label: "4"
      },
      {
        v: Cols.C6,
        label: "6"
      }
    ];
    this.padOptions = [
      {
        v: SpaceRank.Micro,
        label: "XS"
      },
      {
        v: SpaceRank.Inline,
        label: "S"
      },
      {
        v: SpaceRank.Within,
        label: "M"
      },
      {
        v: SpaceRank.GroupPad,
        label: "L"
      },
      {
        v: SpaceRank.Between,
        label: "XL"
      },
      {
        v: SpaceRank.Sections,
        label: "2XL"
      },
      {
        v: SpaceRank.Page,
        label: "Page"
      }
    ];
    this.radiusOptions = [
      {
        v: "0",
        label: "None"
      },
      {
        v: "4px",
        label: "S"
      },
      {
        v: "6px",
        label: "M"
      },
      {
        v: "8px",
        label: "L"
      },
      {
        v: "12px",
        label: "XL"
      },
      {
        v: "9999px",
        label: "Full"
      }
    ];
    this.selectedNode = computed(() => {
      const id = this.selectedId();
      if (!id) return null;
      return this.findNodeById(this.app().root, id);
    }, ...[]);
    this.layers = computed(() => {
      const items = [];
      const walk = (node, depth) => {
        const k = node.k;
        const isContainer = k.kind === NodeKind.NStack || k.kind === NodeKind.NGrid || k.kind === NodeKind.NEach || k.kind === NodeKind.NScreen;
        let label = this.kindShort(k);
        if (k.kind === NodeKind.NText && k.content) label = k.content.slice(0, 28);
        else if (k.kind === NodeKind.NButton) label = k.label.slice(0, 28);
        items.push({
          id: node.id,
          kind: NodeKind[k.kind],
          label,
          depth,
          isContainer
        });
        for (const c of this.builder.kidsOf(k)) walk({
          id: c.id,
          k: c.k,
          style: c.style,
          role: c.role
        }, depth + 1);
      };
      walk(this.app().root, 0);
      return items;
    }, ...[]);
    this.isContainer = computed(() => {
      var _a;
      const k = (_a = this.selectedNode()) == null ? void 0 : _a.k;
      return !!k && (k.kind === NodeKind.NStack || k.kind === NodeKind.NGrid || k.kind === NodeKind.NScreen);
    }, ...[]);
    this.gridCols = computed(() => {
      var _a;
      const k = (_a = this.selectedNode()) == null ? void 0 : _a.k;
      return (k == null ? void 0 : k.kind) === NodeKind.NGrid ? k.c : void 0;
    }, ...[]);
    this.nodeGap = computed(() => {
      var _a;
      const k = (_a = this.selectedNode()) == null ? void 0 : _a.k;
      if ((k == null ? void 0 : k.kind) === NodeKind.NStack || (k == null ? void 0 : k.kind) === NodeKind.NGrid) return k.gap;
    }, ...[]);
    this.builder = inject(BuilderService);
  }
  findNodeById(node, id) {
    if (node.id === id) return node;
    for (const c of this.builder.kidsOf(node.k)) {
      const found = this.findNodeById({
        id: c.id,
        k: c.k,
        style: c.style,
        role: c.role
      }, id);
      if (found) return found;
    }
    return null;
  }
  kindShort(k) {
    switch (k.kind) {
      case NodeKind.NText:
        return "Text";
      case NodeKind.NButton:
        return "Button";
      case NodeKind.NInput:
        return "Input";
      case NodeKind.NStack:
        return k.dir === Dir.DH ? "Row" : "Column";
      case NodeKind.NGrid:
        return "Grid";
      case NodeKind.NEach:
        return "Repeat";
      case NodeKind.NImg:
        return "Image";
      case NodeKind.NScreen:
        return "Screen";
      case NodeKind.NCheckout:
        return "Checkout";
      case NodeKind.NTable:
        return "Table";
      case NodeKind.NMetric:
        return "Metric";
      case NodeKind.NSheet:
        return "Sheet";
      default:
        return "Node";
    }
  }
  emitMutate(fn) {
    this.mutate.emit(fn(this.app()));
  }
  updateContent(key, value) {
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) => this.builder.patchContent(app, id, { [key]: value }));
  }
  updateStyle(key, value) {
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) => this.builder.patchStyle(app, id, { [key]: value }));
  }
  setRole(role) {
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) => this.builder.updateNode(app, id, (n) => ({
      ...n,
      role
    })));
  }
  toggleDir() {
    const sn = this.selectedNode();
    if (!sn || sn.k.kind !== NodeKind.NStack) return;
    const stack = sn.k;
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) => this.builder.patchContent(app, id, { dir: stack.dir === Dir.DH ? Dir.DV : Dir.DH }));
  }
  setCols(c) {
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) => this.builder.patchContent(app, id, { c }));
  }
  setGap(gap) {
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) => this.builder.patchContent(app, id, { gap }));
  }
  addChildKind(kind) {
    const id = this.selectedId();
    if (!id) return;
    const child = this.builder.makeNode(kind);
    this.emitMutate((app) => this.builder.addChild(app, id, child));
  }
  deleteSelected() {
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) => this.builder.removeNode(app, id));
    this.select.emit(null);
  }
  duplicateSelected() {
    const id = this.selectedId();
    if (!id) return;
    const sn = this.selectedNode();
    if (!sn) return;
    const clone = {
      id: `d${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      k: { ...sn.k },
      style: sn.style ? { ...sn.style } : void 0,
      role: sn.role
    };
    this.emitMutate((app) => {
      var _a;
      return this.builder.addChild(app, (_a = this.findParentId(app, id)) != null ? _a : app.root.id, clone);
    });
  }
  findParentId(app, id) {
    const walk = (node) => {
      for (const c of this.builder.kidsOf(node.k)) if (c.id === id) return node.id;
      for (const c of this.builder.kidsOf(node.k)) {
        const found = walk({
          id: c.id,
          k: c.k,
          style: c.style,
          role: c.role
        });
        if (found) return found;
      }
      return null;
    };
    return walk(app.root);
  }
};
_BuilderPanelComponent = BuilderPanelComponent;
_BuilderPanelComponent.\u0275fac = function BuilderPanelComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BuilderPanelComponent)();
};
_BuilderPanelComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({
  type: _BuilderPanelComponent,
  selectors: [["app-builder-panel"]],
  inputs: {
    app: [1, "app"],
    selectedId: [1, "selectedId"]
  },
  outputs: {
    mutate: "mutate",
    select: "select"
  },
  decls: 8,
  vars: 5,
  consts: [
    [1, "builder-panel"],
    [1, "panel-tabs"],
    [
      1,
      "panel-tab",
      3,
      "click"
    ],
    [1, "panel-scroll"],
    [1, "panel-ai"],
    [1, "panel-section"],
    [1, "panel-head"],
    [1, "panel-title"],
    [1, "layer-tree"],
    [
      1,
      "layer-item",
      3,
      "layer-active",
      "px"
    ],
    [1, "panel-empty"],
    [
      1,
      "layer-item",
      3,
      "click"
    ],
    [1, "layer-kind"],
    [1, "layer-label"],
    [1, "panel-id"],
    [1, "prop-group"],
    [
      1,
      "panel-section",
      "panel-actions"
    ],
    [
      "title",
      "Duplicate element",
      1,
      "action-btn-dup",
      3,
      "click"
    ],
    [
      "title",
      "Delete element",
      1,
      "delete-btn",
      3,
      "click"
    ],
    [1, "prop-label"],
    [
      "rows",
      "3",
      1,
      "prop-textarea",
      3,
      "input",
      "value"
    ],
    [
      1,
      "prop-input",
      3,
      "input",
      "value"
    ],
    [1, "seg"],
    [
      1,
      "seg-btn",
      3,
      "seg-active"
    ],
    [
      1,
      "seg-btn",
      3,
      "click"
    ],
    [
      1,
      "seg",
      "seg-wrap"
    ],
    [
      1,
      "seg-btn",
      "seg-sm",
      3,
      "seg-active"
    ],
    [
      1,
      "seg-btn",
      "seg-sm",
      3,
      "click"
    ],
    [1, "swatch"],
    [1, "add-grid"],
    [
      1,
      "add-btn",
      3,
      "click"
    ],
    [1, "panel-hint"],
    [
      3,
      "mutate",
      "select",
      "app",
      "selectedId"
    ]
  ],
  template: function BuilderPanelComponent_Template(rf, ctx) {
    if (rf & 1) {
      __elementStart(0, "aside", 0)(1, "div", 1)(2, "button", 2);
      __listener("click", function BuilderPanelComponent_Template_button_click_2_listener() {
        return ctx.activeTab = "properties";
      });
      __text(3, "\u270E Design");
      __elementEnd();
      __elementStart(4, "button", 2);
      __listener("click", function BuilderPanelComponent_Template_button_click_4_listener() {
        return ctx.activeTab = "ai";
      });
      __text(5, "\u26A1 AI Edit");
      __elementEnd()();
      __conditionalCreate(6, BuilderPanelComponent_Conditional_6_Template, 10, 1, "div", 3)(7, BuilderPanelComponent_Conditional_7_Template, 2, 2, "div", 4);
      __elementEnd();
    }
    if (rf & 2) {
      __advance(2);
      __classProp("tab-active", ctx.activeTab === "properties");
      __advance(2);
      __classProp("tab-active", ctx.activeTab === "ai");
      __advance(2);
      __conditional(ctx.activeTab === "properties" ? 6 : 7);
    }
  },
  dependencies: [
    CommonModule,
    FormsModule,
    AIChatPanelComponent
  ],
  encapsulation: 2
});
var _RulerCanvasComponent;
var _c0$1 = ["container"];
var _c1 = ["*"];
var RulerCanvasComponent = class {
  constructor() {
    this.unit = 50;
    this.zoom = 1;
    this.horizontalRuler = null;
    this.verticalRuler = null;
  }
  ngAfterViewInit() {
    const host = this.containerRef.nativeElement;
    const rulerContainer = document.createElement("div");
    rulerContainer.style.position = "absolute";
    rulerContainer.style.top = "0";
    rulerContainer.style.left = "0";
    rulerContainer.style.width = "100%";
    rulerContainer.style.height = "100%";
    rulerContainer.style.pointerEvents = "none";
    host.appendChild(rulerContainer);
    const hRulerEl = document.createElement("div");
    hRulerEl.style.position = "absolute";
    hRulerEl.style.top = "0";
    hRulerEl.style.left = "20px";
    hRulerEl.style.right = "0";
    hRulerEl.style.height = "20px";
    hRulerEl.style.pointerEvents = "auto";
    rulerContainer.appendChild(hRulerEl);
    this.horizontalRuler = new Ruler(hRulerEl, {
      type: "horizontal",
      unit: this.unit,
      zoom: this.zoom,
      style: {
        width: "100%",
        height: "20px"
      }
    });
    const vRulerEl = document.createElement("div");
    vRulerEl.style.position = "absolute";
    vRulerEl.style.top = "20px";
    vRulerEl.style.left = "0";
    vRulerEl.style.width = "20px";
    vRulerEl.style.bottom = "0";
    vRulerEl.style.pointerEvents = "auto";
    rulerContainer.appendChild(vRulerEl);
    this.verticalRuler = new Ruler(vRulerEl, {
      type: "vertical",
      unit: this.unit,
      zoom: this.zoom,
      style: {
        width: "20px",
        height: "100%"
      }
    });
    const canvasEl = host.querySelector(".ruler-canvas-area");
    if (canvasEl) canvasEl.addEventListener("scroll", () => {
      var _a, _b;
      (_a = this.horizontalRuler) == null ? void 0 : _a.scroll(canvasEl.scrollLeft);
      (_b = this.verticalRuler) == null ? void 0 : _b.scroll(canvasEl.scrollTop);
    });
  }
  ngOnDestroy() {
    var _a, _b, _c, _d;
    try {
      (_b = (_a = this.horizontalRuler) == null ? void 0 : _a.destroy) == null ? void 0 : _b.call(_a);
    } catch {
    }
    try {
      (_d = (_c = this.verticalRuler) == null ? void 0 : _c.destroy) == null ? void 0 : _d.call(_c);
    } catch {
    }
  }
};
_RulerCanvasComponent = RulerCanvasComponent;
_RulerCanvasComponent.\u0275fac = function RulerCanvasComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _RulerCanvasComponent)();
};
_RulerCanvasComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({
  type: _RulerCanvasComponent,
  selectors: [["app-ruler-canvas"]],
  viewQuery: function RulerCanvasComponent_Query(rf, ctx) {
    if (rf & 1) __viewQuery(_c0$1, 7);
    if (rf & 2) {
      let _t;
      __queryRefresh(_t = __loadQuery()) && (ctx.containerRef = _t.first);
    }
  },
  inputs: {
    unit: "unit",
    zoom: "zoom"
  },
  ngContentSelectors: _c1,
  decls: 5,
  vars: 0,
  consts: [
    ["container", ""],
    [1, "ruler-canvas-wrapper"],
    [1, "ruler-corner"],
    [1, "ruler-canvas-area"]
  ],
  template: function RulerCanvasComponent_Template(rf, ctx) {
    if (rf & 1) {
      __projectionDef();
      __domElementStart(0, "div", 1, 0);
      __domElement(2, "div", 2);
      __domElementStart(3, "div", 3);
      __projection(4);
      __domElementEnd()();
    }
  },
  encapsulation: 2
});
var _PageExplorerComponent;
var _c0 = ["track"];
var _forTrack0$1 = ($index, $item) => $item.id;
function PageExplorerComponent_Conditional_0_For_8_For_4_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) __domElement(0, "div", 22);
  if (rf & 2) {
    const child_r5 = ctx.$implicit;
    __classMap("thumb-child-" + child_r5.kind);
    __styleProp("width", child_r5.width, "%")("height", child_r5.height, "px");
  }
}
function PageExplorerComponent_Conditional_0_For_8_For_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 20);
    __repeaterCreate(1, PageExplorerComponent_Conditional_0_For_8_For_4_Conditional_1_For_2_Template, 1, 6, "div", 21, __repeaterTrackByIndex);
    __domElementEnd();
  }
  if (rf & 2) {
    const node_r6 = __nextContext().$implicit;
    __advance();
    __repeater(node_r6.children);
  }
}
function PageExplorerComponent_Conditional_0_For_8_For_4_Template(rf, ctx) {
  if (rf & 1) {
    __domElementStart(0, "div", 19);
    __conditionalCreate(1, PageExplorerComponent_Conditional_0_For_8_For_4_Conditional_1_Template, 3, 0, "div", 20);
    __domElementEnd();
  }
  if (rf & 2) {
    const node_r6 = ctx.$implicit;
    __classMap("thumb-" + node_r6.kind);
    __styleProp("width", node_r6.width, "%")("height", node_r6.height, "px");
    __advance();
    __conditional(node_r6.children ? 1 : -1);
  }
}
function PageExplorerComponent_Conditional_0_For_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) __domElement(0, "div", 10);
}
function PageExplorerComponent_Conditional_0_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = __getCurrentView();
    __domElementStart(0, "div", 6);
    __domListener("click", function PageExplorerComponent_Conditional_0_For_8_Template_div_click_0_listener() {
      const gen_r4 = __restoreView(_r3).$implicit;
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.load.emit(gen_r4));
    });
    __domElementStart(1, "div", 7)(2, "div", 8);
    __repeaterCreate(3, PageExplorerComponent_Conditional_0_For_8_For_4_Template, 2, 7, "div", 9, __repeaterTrackByIndex);
    __domElementEnd();
    __conditionalCreate(5, PageExplorerComponent_Conditional_0_For_8_Conditional_5_Template, 1, 0, "div", 10);
    __domElementEnd();
    __domElementStart(6, "div", 11)(7, "span", 12);
    __text(8);
    __domElementEnd();
    __domElementStart(9, "span", 13)(10, "span", 14);
    __text(11);
    __domElementEnd();
    __domElementStart(12, "span", 15);
    __text(13, "\xB7");
    __domElementEnd();
    __domElementStart(14, "span", 16);
    __text(15);
    __domElementEnd();
    __domElementStart(16, "span", 15);
    __text(17, "\xB7");
    __domElementEnd();
    __domElementStart(18, "span", 17);
    __text(19);
    __domElementEnd()()();
    __domElementStart(20, "button", 18);
    __domListener("click.stop", function PageExplorerComponent_Conditional_0_For_8_Template_button_click_stop_20_listener() {
      const gen_r4 = __restoreView(_r3).$implicit;
      const ctx_r1 = __nextContext(2);
      return __resetView(ctx_r1.remove.emit(gen_r4.id));
    });
    __text(21, "\xD7");
    __domElementEnd()();
  }
  if (rf & 2) {
    const gen_r4 = ctx.$implicit;
    const ctx_r1 = __nextContext(2);
    __classProp("page-active", gen_r4.id === ctx_r1.activeId());
    __advance();
    __styleProp("background", ctx_r1.pageColor(gen_r4.app));
    __advance(2);
    __repeater(ctx_r1.buildMiniPreview(gen_r4.app));
    __advance(2);
    __conditional(gen_r4.id === ctx_r1.activeId() ? 5 : -1);
    __advance(3);
    __textInterpolate2("", gen_r4.intent.slice(0, 42), "", gen_r4.intent.length > 42 ? "\u2026" : "");
    __advance(3);
    __textInterpolate(ctx_r1.archetypeLabel(gen_r4.app));
    __advance(4);
    __textInterpolate1("", ctx_r1.nodeCount(gen_r4.app), "n");
    __advance(4);
    __textInterpolate(ctx_r1.formatTime(gen_r4.createdAt));
  }
}
function PageExplorerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __domElementStart(0, "div", 1)(1, "button", 2);
    __domListener("click", function PageExplorerComponent_Conditional_0_Template_button_click_1_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.scrollBy(-1));
    });
    __text(2, "\u27E8");
    __domElementEnd();
    __domElementStart(3, "button", 3);
    __domListener("click", function PageExplorerComponent_Conditional_0_Template_button_click_3_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.scrollBy(1));
    });
    __text(4, "\u27E9");
    __domElementEnd();
    __domElementStart(5, "div", 4, 0);
    __repeaterCreate(7, PageExplorerComponent_Conditional_0_For_8_Template, 22, 10, "div", 5, _forTrack0$1);
    __domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __advance(7);
    __repeater(ctx_r1.generations());
  }
}
var PageExplorerComponent = class {
  constructor() {
    this.generations = input.required(...[]);
    this.activeId = input(null, ...[]);
    this.load = output();
    this.remove = output();
  }
  scrollBy(direction) {
    var _a;
    (_a = this.trackRef) == null ? void 0 : _a.nativeElement.scrollBy({
      left: direction * 280,
      behavior: "smooth"
    });
  }
  nodeCount(app) {
    let count = 0;
    const walk = (k) => {
      count++;
      if ("kids" in k) for (const c of k.kids) walk(c.k);
    };
    walk(app.root.k);
    return count;
  }
  archetypeLabel(app) {
    const k = app.root.k;
    if (k.kind === 0) {
      const kids = k.kids;
      if (kids.length > 6) return "landing";
      if (kids.some((c) => c.id.includes("pricing"))) return "saas";
      if (kids.some((c) => c.id.includes("menu"))) return "restaurant";
      if (kids.some((c) => c.id.includes("product"))) return "shop";
    }
    return "page";
  }
  formatTime(ts) {
    const diff = Date.now() - ts;
    if (diff < 6e4) return "now";
    if (diff < 36e5) return `${Math.floor(diff / 6e4)}m`;
    if (diff < 864e5) return `${Math.floor(diff / 36e5)}h`;
    return new Date(ts).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric"
    });
  }
  pageColor(app) {
    return `hsl(${(app.cells.length * 37 + app.edges.length * 73) % 360}, 12%, 94%)`;
  }
  getKindName(k) {
    return {
      0: "stack",
      1: "text",
      2: "button",
      3: "input",
      4: "grid",
      5: "each",
      6: "img",
      7: "screen",
      8: "checkout"
    }[k.kind] || "node";
  }
  buildMiniPreview(app) {
    var _a;
    const walk = (k, depth) => {
      if (depth > 3) return null;
      const kind = this.getKindName(k);
      const node = {
        kind,
        width: kind === "text" ? 60 + Math.random() * 30 : 100,
        height: kind === "text" ? 6 : kind === "button" ? 22 : 10
      };
      if ("kids" in k && k.kids.length > 0 && depth < 3) node.children = k.kids.slice(0, 4).map((c) => walk(c.k, depth + 1)).filter(Boolean);
      return node;
    };
    return ((_a = walk(app.root.k, 0)) == null ? void 0 : _a.children) || [];
  }
};
_PageExplorerComponent = PageExplorerComponent;
_PageExplorerComponent.\u0275fac = function PageExplorerComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PageExplorerComponent)();
};
_PageExplorerComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({
  type: _PageExplorerComponent,
  selectors: [["app-page-explorer"]],
  viewQuery: function PageExplorerComponent_Query(rf, ctx) {
    if (rf & 1) __viewQuery(_c0, 5);
    if (rf & 2) {
      let _t;
      __queryRefresh(_t = __loadQuery()) && (ctx.trackRef = _t.first);
    }
  },
  inputs: {
    generations: [1, "generations"],
    activeId: [1, "activeId"]
  },
  outputs: {
    load: "load",
    remove: "remove"
  },
  decls: 1,
  vars: 1,
  consts: [
    ["track", ""],
    [1, "page-explorer"],
    [
      "title",
      "Scroll left",
      1,
      "explorer-scroll",
      "explorer-scroll-left",
      3,
      "click"
    ],
    [
      "title",
      "Scroll right",
      1,
      "explorer-scroll",
      "explorer-scroll-right",
      3,
      "click"
    ],
    [1, "explorer-track"],
    [
      1,
      "page-card",
      3,
      "page-active"
    ],
    [
      1,
      "page-card",
      3,
      "click"
    ],
    [1, "page-thumb"],
    [1, "thumb-inner"],
    [
      1,
      "thumb-node",
      3,
      "class",
      "width",
      "height"
    ],
    [1, "page-active-dot"],
    [1, "page-info"],
    [1, "page-intent"],
    [1, "page-meta"],
    [1, "page-archetype"],
    [1, "page-dot"],
    [1, "page-nodes"],
    [1, "page-time"],
    [
      "title",
      "Remove",
      1,
      "page-remove",
      3,
      "click.stop"
    ],
    [1, "thumb-node"],
    [1, "thumb-children"],
    [
      1,
      "thumb-child",
      3,
      "class",
      "width",
      "height"
    ],
    [1, "thumb-child"]
  ],
  template: function PageExplorerComponent_Template(rf, ctx) {
    if (rf & 1) __conditionalCreate(0, PageExplorerComponent_Conditional_0_Template, 9, 0, "div", 1);
    if (rf & 2) __conditional(ctx.generations().length > 0 ? 0 : -1);
  },
  dependencies: [CommonModule],
  encapsulation: 2
});
var _BuilderViewComponent;
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.id;
function BuilderViewComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 5);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    __advance();
    __textInterpolate(ctx.archetype);
  }
}
function BuilderViewComponent_For_22_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span");
    __text(1, "\u25A3");
    __elementEnd();
  }
}
function BuilderViewComponent_For_22_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span");
    __text(1, "\u25AD");
    __elementEnd();
  }
}
function BuilderViewComponent_For_22_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span");
    __text(1, "\u25AF");
    __elementEnd();
  }
}
function BuilderViewComponent_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementStart(0, "button", 23);
    __listener("click", function BuilderViewComponent_For_22_Template_button_click_0_listener() {
      const preset_r2 = __restoreView(_r1).$implicit;
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.svc.setDevice(preset_r2.width));
    });
    __conditionalCreate(1, BuilderViewComponent_For_22_Case_1_Template, 2, 0, "span")(2, BuilderViewComponent_For_22_Case_2_Template, 2, 0, "span")(3, BuilderViewComponent_For_22_Case_3_Template, 2, 0, "span");
    __elementEnd();
  }
  if (rf & 2) {
    let tmp_12_0;
    const preset_r2 = ctx.$implicit;
    const ctx_r2 = __nextContext();
    __classProp("device-active", ctx_r2.svc.deviceWidth() === preset_r2.width);
    __property("title", preset_r2.label);
    __advance();
    __conditional((tmp_12_0 = preset_r2.label) === "Desktop" ? 1 : tmp_12_0 === "Tablet" ? 2 : 3);
  }
}
function BuilderViewComponent_Conditional_31_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = __getCurrentView();
    __elementStart(0, "app-builder-panel", 25);
    __listener("mutate", function BuilderViewComponent_Conditional_31_Conditional_0_Template_app_builder_panel_mutate_0_listener($event) {
      __restoreView(_r4);
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.svc.handleMutate($event));
    })("select", function BuilderViewComponent_Conditional_31_Conditional_0_Template_app_builder_panel_select_0_listener($event) {
      __restoreView(_r4);
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.svc.handleSelect($event));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext(2);
    __property("app", ctx)("selectedId", ctx_r2.svc.selectedId());
  }
}
function BuilderViewComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) __conditionalCreate(0, BuilderViewComponent_Conditional_31_Conditional_0_Template, 1, 2, "app-builder-panel", 24);
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r2 = __nextContext();
    __conditional((tmp_1_0 = ctx_r2.svc.currentApp()) ? 0 : -1, tmp_1_0);
  }
}
function BuilderViewComponent_Conditional_32_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 27)(1, "span");
    __text(2, "Click to edit \xB7 \u2318Z undo \xB7 \u2318\u21E7Z redo \xB7 Del remove");
    __elementEnd()();
  }
}
function BuilderViewComponent_Conditional_32_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = __getCurrentView();
    __elementStart(0, "app-valoric-node", 32);
    __listener("select", function BuilderViewComponent_Conditional_32_Conditional_5_Template_app_valoric_node_select_0_listener($event) {
      __restoreView(_r5);
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.svc.handleSelect($event));
    })("hover", function BuilderViewComponent_Conditional_32_Conditional_5_Template_app_valoric_node_hover_0_listener($event) {
      __restoreView(_r5);
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.svc.handleSelect($event));
    })("textEdit", function BuilderViewComponent_Conditional_32_Conditional_5_Template_app_valoric_node_textEdit_0_listener($event) {
      __restoreView(_r5);
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.svc.onTextEdit($event.nodeId, $event.text));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext(2);
    __property("node", ctx_r2.svc.currentApp().root)("rt", ctx)("editMode", true)("selectedId", ctx_r2.svc.selectedId())("hoveredId", ctx_r2.svc.hoveredId())("nodeId", ctx_r2.svc.currentApp().root.id);
  }
}
function BuilderViewComponent_Conditional_32_Conditional_6_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = __getCurrentView();
    __elementStart(0, "div", 33)(1, "div", 36);
    __text(2, "\u25C7");
    __elementEnd();
    __elementStart(3, "p", 37);
    __text(4, "Start building");
    __elementEnd();
    __elementStart(5, "p", 38);
    __text(6, "Describe something new, or start from a template.");
    __elementEnd();
    __elementStart(7, "div", 39)(8, "button", 40);
    __listener("click", function BuilderViewComponent_Conditional_32_Conditional_6_Case_1_Template_button_click_8_listener() {
      __restoreView(_r6);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.emptyStateMode.set("describe"));
    });
    __elementStart(9, "span", 41);
    __text(10, "\u270E");
    __elementEnd();
    __elementStart(11, "span", 42);
    __text(12, "Describe a page");
    __elementEnd();
    __elementStart(13, "span", 43);
    __text(14, "Type a sentence, get a page. Fully custom.");
    __elementEnd();
    __elementStart(15, "span", 44);
    __text(16, "Start describing \u2192");
    __elementEnd()();
    __elementStart(17, "button", 40);
    __listener("click", function BuilderViewComponent_Conditional_32_Conditional_6_Case_1_Template_button_click_17_listener() {
      __restoreView(_r6);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.emptyStateMode.set("template"));
    });
    __elementStart(18, "span", 41);
    __text(19, "\u25A6");
    __elementEnd();
    __elementStart(20, "span", 42);
    __text(21, "Use a template");
    __elementEnd();
    __elementStart(22, "span", 43);
    __text(23, "Start from a curated example. Edit anything.");
    __elementEnd();
    __elementStart(24, "span", 44);
    __text(25, "Browse templates \u2192");
    __elementEnd()()()();
  }
}
function BuilderViewComponent_Conditional_32_Conditional_6_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = __getCurrentView();
    __elementStart(0, "div", 34)(1, "button", 45);
    __listener("click", function BuilderViewComponent_Conditional_32_Conditional_6_Case_2_Template_button_click_1_listener() {
      __restoreView(_r7);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.emptyStateMode.set("choose"));
    });
    __text(2, "\u2190 Back");
    __elementEnd();
    __elementStart(3, "div", 36);
    __text(4, "\u270E");
    __elementEnd();
    __elementStart(5, "p", 37);
    __text(6, "Describe your page");
    __elementEnd();
    __elementStart(7, "p", 38);
    __text(8, "What do you want to build? Be specific.");
    __elementEnd();
    __elementStart(9, "div", 46)(10, "input", 47);
    __listener("ngModelChange", function BuilderViewComponent_Conditional_32_Conditional_6_Case_2_Template_input_ngModelChange_10_listener($event) {
      __restoreView(_r7);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.svc.intent.set($event));
    })("keydown.enter", function BuilderViewComponent_Conditional_32_Conditional_6_Case_2_Template_input_keydown_enter_10_listener() {
      __restoreView(_r7);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.svc.onSubmit());
    });
    __elementEnd();
    __controlCreate();
    __elementStart(11, "button", 48);
    __listener("click", function BuilderViewComponent_Conditional_32_Conditional_6_Case_2_Template_button_click_11_listener() {
      __restoreView(_r7);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.svc.onSubmit());
    });
    __text(12);
    __elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext(3);
    __advance(10);
    __property("ngModel", ctx_r2.svc.intent())("placeholder", ctx_r2.svc.activePlaceholder())("disabled", ctx_r2.svc.generating());
    __control();
    __advance();
    __property("disabled", !ctx_r2.svc.intent().trim() || ctx_r2.svc.generating());
    __advance();
    __textInterpolate1(" ", ctx_r2.svc.generating() ? "\xB7\xB7\xB7" : "Generate \u2192", " ");
  }
}
function BuilderViewComponent_Conditional_32_Conditional_6_Case_3_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = __getCurrentView();
    __elementStart(0, "button", 51);
    __listener("click", function BuilderViewComponent_Conditional_32_Conditional_6_Case_3_For_11_Template_button_click_0_listener() {
      const demo_r10 = __restoreView(_r9).$implicit;
      const ctx_r2 = __nextContext(4);
      return __resetView(ctx_r2.selectDemo(demo_r10.id));
    });
    __elementStart(1, "div", 52)(2, "div", 53);
    __element(3, "div", 54)(4, "div", 55)(5, "div", 56);
    __elementEnd()();
    __elementStart(6, "div", 57)(7, "span", 58);
    __text(8);
    __elementEnd();
    __elementStart(9, "span", 59);
    __text(10);
    __elementEnd()()();
  }
  if (rf & 2) {
    const demo_r10 = ctx.$implicit;
    __advance(8);
    __textInterpolate(demo_r10.name);
    __advance(2);
    __textInterpolate(demo_r10.archetype);
  }
}
function BuilderViewComponent_Conditional_32_Conditional_6_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = __getCurrentView();
    __elementStart(0, "div", 35)(1, "button", 45);
    __listener("click", function BuilderViewComponent_Conditional_32_Conditional_6_Case_3_Template_button_click_1_listener() {
      __restoreView(_r8);
      const ctx_r2 = __nextContext(3);
      return __resetView(ctx_r2.emptyStateMode.set("choose"));
    });
    __text(2, "\u2190 Back");
    __elementEnd();
    __elementStart(3, "div", 36);
    __text(4, "\u25A6");
    __elementEnd();
    __elementStart(5, "p", 37);
    __text(6, "Choose a template");
    __elementEnd();
    __elementStart(7, "p", 38);
    __text(8, "Click any to load it into the editor.");
    __elementEnd();
    __elementStart(9, "div", 49);
    __repeaterCreate(10, BuilderViewComponent_Conditional_32_Conditional_6_Case_3_For_11_Template, 11, 2, "button", 50, _forTrack1);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext(3);
    __advance(10);
    __repeater(ctx_r2.svc.demos);
  }
}
function BuilderViewComponent_Conditional_32_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 31);
    __conditionalCreate(1, BuilderViewComponent_Conditional_32_Conditional_6_Case_1_Template, 26, 0, "div", 33)(2, BuilderViewComponent_Conditional_32_Conditional_6_Case_2_Template, 13, 5, "div", 34)(3, BuilderViewComponent_Conditional_32_Conditional_6_Case_3_Template, 12, 0, "div", 35);
    __elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r2 = __nextContext(2);
    __advance();
    __conditional((tmp_2_0 = ctx_r2.emptyStateMode()) === "choose" ? 1 : tmp_2_0 === "describe" ? 2 : tmp_2_0 === "template" ? 3 : -1);
  }
}
function BuilderViewComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "app-ruler-canvas", 20)(1, "div", 26);
    __conditionalCreate(2, BuilderViewComponent_Conditional_32_Conditional_2_Template, 3, 0, "div", 27);
    __elementStart(3, "div", 28)(4, "div", 29);
    __conditionalCreate(5, BuilderViewComponent_Conditional_32_Conditional_5_Template, 1, 6, "app-valoric-node", 30)(6, BuilderViewComponent_Conditional_32_Conditional_6_Template, 4, 1, "div", 31);
    __elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    const ctx_r2 = __nextContext();
    __property("unit", 50)("zoom", 1);
    __advance(2);
    __conditional(ctx_r2.svc.currentApp() ? 2 : -1);
    __advance();
    __styleProp("width", ctx_r2.svc.deviceWidth(), "px");
    __advance(2);
    __conditional((tmp_5_0 = ctx_r2.svc.currentApp() && ctx_r2.svc.rt()) ? 5 : 6, tmp_5_0);
  }
}
function BuilderViewComponent_Conditional_33_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = __getCurrentView();
    __elementStart(0, "app-valoric-node", 32);
    __listener("select", function BuilderViewComponent_Conditional_33_Conditional_3_Template_app_valoric_node_select_0_listener($event) {
      __restoreView(_r11);
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.svc.handleSelect($event));
    })("hover", function BuilderViewComponent_Conditional_33_Conditional_3_Template_app_valoric_node_hover_0_listener($event) {
      __restoreView(_r11);
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.svc.handleSelect($event));
    })("textEdit", function BuilderViewComponent_Conditional_33_Conditional_3_Template_app_valoric_node_textEdit_0_listener($event) {
      __restoreView(_r11);
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.svc.onTextEdit($event.nodeId, $event.text));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext(2);
    __property("node", ctx_r2.svc.currentApp().root)("rt", ctx)("editMode", false)("selectedId", null)("hoveredId", null)("nodeId", ctx_r2.svc.currentApp().root.id);
  }
}
function BuilderViewComponent_Conditional_33_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 31)(1, "div", 60);
    __text(2, "\u25C7");
    __elementEnd();
    __elementStart(3, "p", 61);
    __text(4, "No page loaded");
    __elementEnd();
    __elementStart(5, "p", 62);
    __text(6, "Type a sentence and hit generate, or pick a demo above.");
    __elementEnd()();
  }
}
function BuilderViewComponent_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 21)(1, "div", 28)(2, "div", 29);
    __conditionalCreate(3, BuilderViewComponent_Conditional_33_Conditional_3_Template, 1, 6, "app-valoric-node", 30)(4, BuilderViewComponent_Conditional_33_Conditional_4_Template, 7, 0, "div", 31);
    __elementEnd()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r2 = __nextContext();
    __advance();
    __styleProp("width", ctx_r2.svc.deviceWidth(), "px");
    __advance(2);
    __conditional((tmp_2_0 = ctx_r2.svc.currentApp() && ctx_r2.svc.rt()) ? 3 : 4, tmp_2_0);
  }
}
function BuilderViewComponent_Conditional_34_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 69)(1, "div", 78)(2, "span", 79);
    __text(3);
    __elementEnd();
    __elementStart(4, "span", 80);
    __text(5, "nodes");
    __elementEnd()();
    __elementStart(6, "div", 78)(7, "span", 79);
    __text(8);
    __elementEnd();
    __elementStart(9, "span", 80);
    __text(10, "cells");
    __elementEnd()();
    __elementStart(11, "div", 78)(12, "span", 79);
    __text(13);
    __elementEnd();
    __elementStart(14, "span", 80);
    __text(15, "edges");
    __elementEnd()();
    __elementStart(16, "div", 78)(17, "span", 79);
    __text(18);
    __elementEnd();
    __elementStart(19, "span", 80);
    __text(20, "slots");
    __elementEnd()();
    __elementStart(21, "div", 78)(22, "span", 79);
    __text(23);
    __elementEnd();
    __elementStart(24, "span", 80);
    __text(25, "self-contained");
    __elementEnd()()();
  }
  if (rf & 2) {
    const stats_r13 = ctx;
    const ctx_r2 = __nextContext(2);
    __advance(3);
    __textInterpolate(stats_r13.nodes);
    __advance(5);
    __textInterpolate(stats_r13.cells);
    __advance(5);
    __textInterpolate(stats_r13.edges);
    __advance(5);
    __textInterpolate(stats_r13.slots);
    __advance(5);
    __textInterpolate(ctx_r2.svc.formatBytes(stats_r13.bytes));
  }
}
function BuilderViewComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = __getCurrentView();
    __elementStart(0, "div", 63);
    __listener("click", function BuilderViewComponent_Conditional_34_Template_div_click_0_listener() {
      __restoreView(_r12);
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.svc.closeExport());
    });
    __elementStart(1, "div", 64);
    __listener("click", function BuilderViewComponent_Conditional_34_Template_div_click_1_listener($event) {
      return $event.stopPropagation();
    });
    __elementStart(2, "div", 65)(3, "div", 66)(4, "span", 67);
    __text(5, "\u25C7");
    __elementEnd();
    __elementStart(6, "span");
    __text(7, "Static HTML Export");
    __elementEnd()();
    __elementStart(8, "button", 68);
    __listener("click", function BuilderViewComponent_Conditional_34_Template_button_click_8_listener() {
      __restoreView(_r12);
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.svc.closeExport());
    });
    __text(9, "\xD7");
    __elementEnd()();
    __conditionalCreate(10, BuilderViewComponent_Conditional_34_Conditional_10_Template, 26, 5, "div", 69);
    __elementStart(11, "div", 70)(12, "div", 71)(13, "span", 72);
    __text(14, "index.html");
    __elementEnd();
    __elementStart(15, "span", 73);
    __text(16, "IR \u2192 HTML. No runtime. No JS.");
    __elementEnd()();
    __elementStart(17, "pre", 74)(18, "code");
    __text(19);
    __elementEnd()()();
    __elementStart(20, "div", 75)(21, "button", 76);
    __listener("click", function BuilderViewComponent_Conditional_34_Template_button_click_21_listener() {
      __restoreView(_r12);
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.svc.downloadHTML());
    });
    __text(22, "\u2193 Download .html");
    __elementEnd();
    __elementStart(23, "button", 77);
    __listener("click", function BuilderViewComponent_Conditional_34_Template_button_click_23_listener() {
      __restoreView(_r12);
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.svc.copyExport());
    });
    __text(24);
    __elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r2 = __nextContext();
    __advance(10);
    __conditional((tmp_1_0 = ctx_r2.svc.exportStats()) ? 10 : -1, tmp_1_0);
    __advance(9);
    __textInterpolate2("", ctx_r2.svc.exportedHtml().slice(0, 6e3), "", ctx_r2.svc.exportedHtml().length > 6e3 ? "\n\u2026" : "");
    __advance(5);
    __textInterpolate(ctx_r2.svc.copyState());
  }
}
var BuilderViewComponent = class {
  constructor() {
    this.svc = inject(ValoricAppService);
    this.emptyStateMode = signal("choose", ...[]);
  }
  selectDemo(id) {
    const demo = this.svc.demos.find((d) => d.id === id);
    if (demo) this.svc.loadDemo(demo);
  }
};
_BuilderViewComponent = BuilderViewComponent;
_BuilderViewComponent.\u0275fac = function BuilderViewComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _BuilderViewComponent)();
};
_BuilderViewComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({
  type: _BuilderViewComponent,
  selectors: [["app-builder-view"]],
  decls: 35,
  vars: 20,
  consts: [
    [1, "builder-view"],
    [1, "builder-topbar"],
    [
      1,
      "back-btn",
      3,
      "click"
    ],
    [1, "builder-title"],
    [1, "title-name"],
    [1, "demo-badge"],
    [1, "topbar-spacer"],
    [1, "mode-switch"],
    [1, "mode-indicator"],
    [
      1,
      "mode-switch-btn",
      3,
      "click"
    ],
    [1, "topbar-actions"],
    [
      "title",
      "Undo",
      1,
      "action-btn-icon",
      3,
      "click",
      "disabled"
    ],
    [
      "title",
      "Redo",
      1,
      "action-btn-icon",
      3,
      "click",
      "disabled"
    ],
    [1, "device-switcher"],
    [
      1,
      "device-btn",
      3,
      "device-active",
      "title"
    ],
    [
      1,
      "action-btn",
      3,
      "click",
      "title"
    ],
    [1, "status-pill"],
    [
      1,
      "action-btn",
      "action-btn-accent",
      3,
      "click"
    ],
    [
      3,
      "load",
      "remove",
      "generations",
      "activeId"
    ],
    [1, "builder-body"],
    [
      3,
      "unit",
      "zoom"
    ],
    [
      1,
      "builder-canvas-wrap",
      "preview-full"
    ],
    [1, "export-overlay"],
    [
      1,
      "device-btn",
      3,
      "click",
      "title"
    ],
    [
      3,
      "app",
      "selectedId"
    ],
    [
      3,
      "mutate",
      "select",
      "app",
      "selectedId"
    ],
    [
      "data-edit",
      "true",
      1,
      "builder-canvas-wrap"
    ],
    [1, "canvas-hint"],
    [1, "device-frame"],
    [1, "builder-canvas"],
    [
      3,
      "node",
      "rt",
      "editMode",
      "selectedId",
      "hoveredId",
      "nodeId"
    ],
    [1, "canvas-empty"],
    [
      3,
      "select",
      "hover",
      "textEdit",
      "node",
      "rt",
      "editMode",
      "selectedId",
      "hoveredId",
      "nodeId"
    ],
    [1, "empty-choose"],
    [1, "empty-describe"],
    [1, "empty-template"],
    [1, "empty-choose-icon"],
    [1, "empty-choose-title"],
    [1, "empty-choose-sub"],
    [1, "empty-choice-cards"],
    [
      1,
      "empty-choice-card",
      3,
      "click"
    ],
    [1, "choice-icon"],
    [1, "choice-label"],
    [1, "choice-desc"],
    [1, "choice-cta"],
    [
      1,
      "empty-back",
      3,
      "click"
    ],
    [1, "cms-intent-wrap"],
    [
      1,
      "cms-intent-input",
      3,
      "ngModelChange",
      "keydown.enter",
      "ngModel",
      "placeholder",
      "disabled"
    ],
    [
      1,
      "cms-intent-btn",
      3,
      "click",
      "disabled"
    ],
    [1, "empty-template-grid"],
    [1, "template-card"],
    [
      1,
      "template-card",
      3,
      "click"
    ],
    [1, "template-card-preview"],
    [1, "template-mini-lines"],
    [
      1,
      "tmpl-line",
      "tmpl-line-lg"
    ],
    [
      1,
      "tmpl-line",
      "tmpl-line-sm"
    ],
    [
      1,
      "tmpl-line",
      "tmpl-line-xs"
    ],
    [1, "template-card-meta"],
    [1, "template-card-name"],
    [1, "template-card-archetype"],
    [1, "canvas-empty-icon"],
    [1, "canvas-empty-title"],
    [1, "canvas-empty-sub"],
    [
      1,
      "export-overlay",
      3,
      "click"
    ],
    [
      1,
      "export-modal",
      3,
      "click"
    ],
    [1, "export-header"],
    [1, "export-title"],
    [1, "export-icon"],
    [
      1,
      "export-close",
      3,
      "click"
    ],
    [1, "export-stats"],
    [1, "export-code-wrap"],
    [1, "export-code-header"],
    [1, "export-filename"],
    [1, "export-note"],
    [1, "export-code"],
    [1, "export-actions"],
    [
      1,
      "export-btn",
      "export-btn-primary",
      3,
      "click"
    ],
    [
      1,
      "export-btn",
      3,
      "click"
    ],
    [1, "export-stat"],
    [1, "export-stat-num"],
    [1, "export-stat-label"]
  ],
  template: function BuilderViewComponent_Template(rf, ctx) {
    if (rf & 1) {
      __elementStart(0, "div", 0)(1, "header", 1)(2, "button", 2);
      __listener("click", function BuilderViewComponent_Template_button_click_2_listener() {
        return ctx.svc.backToShowcase();
      });
      __text(3, "\u2190 Home");
      __elementEnd();
      __elementStart(4, "div", 3)(5, "span", 4);
      __text(6);
      __elementEnd();
      __conditionalCreate(7, BuilderViewComponent_Conditional_7_Template, 2, 1, "span", 5);
      __elementEnd();
      __element(8, "div", 6);
      __elementStart(9, "div", 7);
      __element(10, "span", 8);
      __elementStart(11, "button", 9);
      __listener("click", function BuilderViewComponent_Template_button_click_11_listener() {
        return ctx.svc.viewMode.set("edit");
      });
      __text(12, "\u270E Edit");
      __elementEnd();
      __elementStart(13, "button", 9);
      __listener("click", function BuilderViewComponent_Template_button_click_13_listener() {
        return ctx.svc.viewMode.set("preview");
      });
      __text(14, "\u25C9 Preview");
      __elementEnd()();
      __elementStart(15, "div", 10)(16, "button", 11);
      __listener("click", function BuilderViewComponent_Template_button_click_16_listener() {
        return ctx.svc.undo();
      });
      __text(17, "\u21A9");
      __elementEnd();
      __elementStart(18, "button", 12);
      __listener("click", function BuilderViewComponent_Template_button_click_18_listener() {
        return ctx.svc.redo();
      });
      __text(19, "\u21AA");
      __elementEnd();
      __elementStart(20, "div", 13);
      __repeaterCreate(21, BuilderViewComponent_For_22_Template, 4, 4, "button", 14, _forTrack0);
      __elementEnd();
      __elementStart(23, "button", 15);
      __listener("click", function BuilderViewComponent_Template_button_click_23_listener() {
        return ctx.svc.copyLink();
      });
      __text(24);
      __elementEnd();
      __elementStart(25, "span", 16);
      __text(26);
      __elementEnd();
      __elementStart(27, "button", 17);
      __listener("click", function BuilderViewComponent_Template_button_click_27_listener() {
        return ctx.svc.exportHTML();
      });
      __text(28, "Export");
      __elementEnd()()();
      __elementStart(29, "app-page-explorer", 18);
      __listener("load", function BuilderViewComponent_Template_app_page_explorer_load_29_listener($event) {
        return ctx.svc.loadGeneration($event);
      })("remove", function BuilderViewComponent_Template_app_page_explorer_remove_29_listener($event) {
        return ctx.svc.removeGeneration($event);
      });
      __elementEnd();
      __elementStart(30, "div", 19);
      __conditionalCreate(31, BuilderViewComponent_Conditional_31_Template, 1, 1);
      __conditionalCreate(32, BuilderViewComponent_Conditional_32_Template, 7, 6, "app-ruler-canvas", 20)(33, BuilderViewComponent_Conditional_33_Template, 5, 3, "div", 21);
      __elementEnd();
      __conditionalCreate(34, BuilderViewComponent_Conditional_34_Template, 25, 4, "div", 22);
      __elementEnd();
    }
    if (rf & 2) {
      let tmp_2_0;
      __classProp("transitioning", ctx.svc.transitioning());
      __advance(6);
      __textInterpolate(ctx.svc.activeDemo() ? ctx.svc.activeDemo().name : "CMS");
      __advance();
      __conditional((tmp_2_0 = ctx.svc.activeDemo()) ? 7 : -1, tmp_2_0);
      __advance(3);
      __classProp("mode-right", ctx.svc.viewMode() === "preview");
      __advance();
      __classProp("mode-active", ctx.svc.viewMode() === "edit");
      __advance(2);
      __classProp("mode-active", ctx.svc.viewMode() === "preview");
      __advance(3);
      __property("disabled", !ctx.svc.canUndo());
      __advance(2);
      __property("disabled", !ctx.svc.canRedo());
      __advance(3);
      __repeater(ctx.svc.devicePresets);
      __advance(2);
      __property("title", ctx.svc.copiedLink() ? "Copied!" : "Copy shareable link");
      __advance();
      __textInterpolate(ctx.svc.copiedLink() ? "\u2713 Link copied" : "\u21D7 Share");
      __advance(2);
      __textInterpolate(ctx.svc.statusText());
      __advance(3);
      __property("generations", ctx.svc.generations())("activeId", ctx.svc.activeGenerationId());
      __advance(2);
      __conditional(ctx.svc.viewMode() === "edit" ? 31 : -1);
      __advance();
      __conditional(ctx.svc.viewMode() === "edit" ? 32 : 33);
      __advance(2);
      __conditional(ctx.svc.showExport() ? 34 : -1);
    }
  },
  dependencies: [
    CommonModule,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    ValoricNodeComponent,
    BuilderPanelComponent,
    RulerCanvasComponent,
    PageExplorerComponent
  ],
  encapsulation: 2
});
var _CmsPage;
var CmsPage = class {
  constructor() {
    this.svc = inject(ValoricAppService);
  }
  ngOnInit() {
    this.svc.init();
  }
  ngOnDestroy() {
    this.svc.destroy();
  }
};
_CmsPage = CmsPage;
_CmsPage.\u0275fac = function CmsPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _CmsPage)();
};
_CmsPage.\u0275cmp = /* @__PURE__ */ __defineComponent({
  type: _CmsPage,
  selectors: [["app-cms"]],
  decls: 1,
  vars: 0,
  template: function CmsPage_Template(rf, ctx) {
    if (rf & 1) __element(0, "app-builder-view");
  },
  dependencies: [BuilderViewComponent],
  encapsulation: 2
});

export { CmsPage as default };
//# sourceMappingURL=cms.page-evv4gadw.mjs.map
