import { s as signal, ɵ as __defineComponent, b as __elementStart, j as __repeaterCreate, d as __elementEnd, o as __listener, c as __text, e as __conditionalCreate, f as __advance, l as __repeater, A as __property, t as __textInterpolate1, g as __conditional, h as __textInterpolate2, R as RouterLink, m as __element, S as __repeaterTrackByIdentity, U as __pureFunction0, M as input, u as computed, n as __getCurrentView, k as __nextContext, F as __classProp, r as __textInterpolate, V as __pureFunction1, p as __restoreView, q as __resetView } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
import { C as CommonModule } from './_common_module-chunk-BegKfmlS.mjs';
import { N as NodeKind, f as fold, p as parseIntent$1 } from './runtime-DZ67xwhE.mjs';
import { d as demos, V as ValoricNodeComponent } from './valoric-node.component-NG3eMSFw.mjs';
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

function parseIntent(input2) {
  const raw = input2.trim();
  const lower = raw.toLowerCase();
  let archetype = "landing";
  if (/(restaurant|cafe|pizza|burger|food|menu|dining)/.test(lower)) archetype = "restaurant";
  else if (/(portfolio|artist|designer|photographer|creative|studio)/.test(lower)) archetype = "portfolio";
  else if (/(shop|store|sell|product|commerce|buy|cart)/.test(lower)) archetype = "shop";
  else if (/(blog|article|write|journal|post|news)/.test(lower)) archetype = "blog";
  else if (/(saas|app|software|tool|platform|dashboard)/.test(lower)) archetype = "saas";
  else if (/(event|wedding|conference|meetup|festival|party)/.test(lower)) archetype = "event";
  else if (/(comic|book|library|read|story)/.test(lower)) archetype = "comic";
  else if (/(fitness|gym|health|workout|yoga)/.test(lower)) archetype = "fitness";
  let name = "Untitled";
  const nameMatch = raw.match(/(?:called|named|for)\s+["']?([A-Z][A-Za-z0-9' ]{1,40})["']?/);
  if (nameMatch) name = nameMatch[1].trim();
  else {
    const forMatch = raw.match(/^([A-Z][A-Za-z0-9' ]{1,30})\s+(is|has|with|—)/);
    if (forMatch) name = forMatch[1].trim();
  }
  const params = {};
  const itemsMatch = raw.match(/(?:with|featuring|including|offering)\s+(.+?)(?:\.|$)/i);
  if (itemsMatch) params["items"] = itemsMatch[1].trim();
  const taglineMatch = raw.match(/(?:tagline|slogan|about|description)[:\s]+["']?(.+?)["']?(?:\.|$)/i);
  if (taglineMatch) params["tagline"] = taglineMatch[1].trim();
  const emailMatch = raw.match(/([\w.+-]+@[\w-]+\.\w+)/);
  if (emailMatch) params["email"] = emailMatch[1];
  const phoneMatch = raw.match(/(\+?\d[\d\s-]{7,15}\d)/);
  if (phoneMatch) params["phone"] = phoneMatch[1].trim();
  return {
    archetype,
    name,
    params,
    raw
  };
}
function buildIR(intent) {
  return parseIntent$1(intent.raw);
}
var _PipelineVisualizationComponent;
var _forTrack0$1 = ($index, $item) => $item.id;
function PipelineVisualizationComponent_For_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) __element(0, "span", 12);
}
function PipelineVisualizationComponent_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementStart(0, "button", 9);
    __listener("click", function PipelineVisualizationComponent_For_3_Template_button_click_0_listener() {
      const \u0275$index_5_r2 = __restoreView(_r1).$index;
      const ctx_r2 = __nextContext();
      return __resetView(ctx_r2.goToStage(\u0275$index_5_r2));
    });
    __elementStart(1, "span", 10);
    __text(2);
    __elementEnd();
    __elementStart(3, "span", 11);
    __text(4);
    __elementEnd();
    __conditionalCreate(5, PipelineVisualizationComponent_For_3_Conditional_5_Template, 1, 0, "span", 12);
    __elementEnd();
  }
  if (rf & 2) {
    const stage_r4 = ctx.$implicit;
    const \u0275$index_5_r2 = ctx.$index;
    const ctx_r2 = __nextContext();
    __classProp("step-active", ctx_r2.activeStage() === \u0275$index_5_r2)("step-done", ctx_r2.activeStage() > \u0275$index_5_r2);
    __advance(2);
    __textInterpolate(stage_r4.icon);
    __advance(2);
    __textInterpolate(stage_r4.label);
    __advance();
    __conditional(\u0275$index_5_r2 < ctx_r2.STAGES.length - 1 ? 5 : -1);
  }
}
function PipelineVisualizationComponent_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 5)(1, "div", 13)(2, "h3");
    __text(3, "Raw Intent");
    __elementEnd();
    __elementStart(4, "p", 14);
    __text(5, "Natural language input \u2014 what the user types.");
    __elementEnd()();
    __elementStart(6, "pre", 15);
    __text(7);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext();
    __advance(7);
    __textInterpolate(ctx_r2.rawInput() || "\u2014");
  }
}
function PipelineVisualizationComponent_Case_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "pre", 15);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext(2);
    __advance();
    __textInterpolate(ctx_r2.stringify(ctx));
  }
}
function PipelineVisualizationComponent_Case_8_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 16);
    __text(1, "Enter intent to parse");
    __elementEnd();
  }
}
function PipelineVisualizationComponent_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 5)(1, "div", 13)(2, "h3");
    __text(3, "Parsed Intent");
    __elementEnd();
    __elementStart(4, "p", 14);
    __text(5, "Archetype detection + entity extraction. Rule-based, deterministic, zero LLM cost.");
    __elementEnd()();
    __conditionalCreate(6, PipelineVisualizationComponent_Case_8_Conditional_6_Template, 2, 1, "pre", 15)(7, PipelineVisualizationComponent_Case_8_Conditional_7_Template, 2, 0, "div", 16);
    __elementEnd();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r2 = __nextContext();
    __advance(6);
    __conditional((tmp_1_0 = ctx_r2.parsed()) ? 6 : 7, tmp_1_0);
  }
}
function PipelineVisualizationComponent_Case_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 5)(1, "div", 13)(2, "h3");
    __text(3, "Intermediate Representation");
    __elementEnd();
    __elementStart(4, "p", 14);
    __text(5, "Typed document model. Cells (data), Edges (wiring), Nodes (tree). The substrate.");
    __elementEnd()();
    __elementStart(6, "div", 17)(7, "div", 18)(8, "h4");
    __text(9, "Tree");
    __elementEnd();
    __elementStart(10, "pre", 19);
    __text(11);
    __elementEnd()();
    __elementStart(12, "div", 18)(13, "h4");
    __text(14, "Cells");
    __elementEnd();
    __elementStart(15, "pre", 19);
    __text(16);
    __elementEnd()();
    __elementStart(17, "div", 18)(18, "h4");
    __text(19, "Edges");
    __elementEnd();
    __elementStart(20, "pre", 19);
    __text(21);
    __elementEnd()()()();
  }
  if (rf & 2) {
    const app_r5 = ctx;
    const ctx_r2 = __nextContext(2);
    __advance(11);
    __textInterpolate(ctx_r2.irTreeSummary(app_r5));
    __advance(5);
    __textInterpolate(ctx_r2.cellSummary(app_r5));
    __advance(5);
    __textInterpolate(ctx_r2.edgeSummary(app_r5));
  }
}
function PipelineVisualizationComponent_Case_9_Template(rf, ctx) {
  if (rf & 1) __conditionalCreate(0, PipelineVisualizationComponent_Case_9_Conditional_0_Template, 22, 3, "div", 5);
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r2 = __nextContext();
    __conditional((tmp_1_0 = ctx_r2.irApp()) ? 0 : -1, tmp_1_0);
  }
}
function PipelineVisualizationComponent_Case_10_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 5)(1, "div", 13)(2, "h3");
    __text(3, "Runtime Snapshot");
    __elementEnd();
    __elementStart(4, "p", 14);
    __text(5, "Evaluate IR \u2192 resolve edges \u2192 instantiate repeaters \u2192 slot values. Pure function: fold(App) \u2192 Rt.");
    __elementEnd()();
    __elementStart(6, "div", 17)(7, "div", 18)(8, "h4");
    __text(9, "Cells");
    __elementEnd();
    __elementStart(10, "pre", 19);
    __text(11);
    __elementEnd()();
    __elementStart(12, "div", 18)(13, "h4");
    __text(14, "Resolved Slots");
    __elementEnd();
    __elementStart(15, "pre", 19);
    __text(16);
    __elementEnd()()()();
  }
  if (rf & 2) {
    const rt_r6 = ctx;
    const ctx_r2 = __nextContext(2);
    __advance(11);
    __textInterpolate(ctx_r2.stringify(rt_r6.cells));
    __advance(5);
    __textInterpolate(ctx_r2.slotSummary(rt_r6));
  }
}
function PipelineVisualizationComponent_Case_10_Template(rf, ctx) {
  if (rf & 1) __conditionalCreate(0, PipelineVisualizationComponent_Case_10_Conditional_0_Template, 17, 2, "div", 5);
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r2 = __nextContext();
    __conditional((tmp_1_0 = ctx_r2.rtResult()) ? 0 : -1, tmp_1_0);
  }
}
function PipelineVisualizationComponent_Case_11_Conditional_0_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 24)(1, "div", 26);
    __element(2, "app-valoric-node", 27);
    __elementEnd()();
  }
  if (rf & 2) {
    const app_r7 = ctx;
    const ctx_r2 = __nextContext(3);
    __advance(2);
    __property("node", app_r7.root)("rt", ctx_r2.rtResult())("editMode", false)("selectedId", null)("hoveredId", null)("nodeId", app_r7.root.id);
  }
}
function PipelineVisualizationComponent_Case_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 5)(1, "div", 13)(2, "h3");
    __text(3, "Render Output");
    __elementEnd();
    __elementStart(4, "p", 14);
    __text(5, "IR + Rt \u2192 components. Each node kind maps to a render function. Style \u2192 utility classes.");
    __elementEnd()();
    __elementStart(6, "div", 20)(7, "div", 21)(8, "span", 22);
    __text(9);
    __elementEnd();
    __elementStart(10, "span", 23);
    __text(11, "nodes");
    __elementEnd()();
    __elementStart(12, "div", 21)(13, "span", 22);
    __text(14);
    __elementEnd();
    __elementStart(15, "span", 23);
    __text(16, "cells");
    __elementEnd()();
    __elementStart(17, "div", 21)(18, "span", 22);
    __text(19);
    __elementEnd();
    __elementStart(20, "span", 23);
    __text(21, "edges");
    __elementEnd()();
    __elementStart(22, "div", 21)(23, "span", 22);
    __text(24);
    __elementEnd();
    __elementStart(25, "span", 23);
    __text(26, "slots");
    __elementEnd()()();
    __conditionalCreate(27, PipelineVisualizationComponent_Case_11_Conditional_0_Conditional_27_Template, 3, 6, "div", 24);
    __elementStart(28, "p", 25);
    __text(29, " The page you see is the output of this pipeline. Every element is a typed node in the IR. Edit anything \u2014 the change propagates back through the same substrate. ");
    __elementEnd()();
  }
  if (rf & 2) {
    let tmp_7_0;
    const stats_r8 = ctx;
    const ctx_r2 = __nextContext(2);
    __advance(9);
    __textInterpolate(stats_r8.nodes);
    __advance(5);
    __textInterpolate(stats_r8.cells);
    __advance(5);
    __textInterpolate(stats_r8.edges);
    __advance(5);
    __textInterpolate(stats_r8.slots);
    __advance(3);
    __conditional((tmp_7_0 = ctx_r2.irApp()) ? 27 : -1, tmp_7_0);
  }
}
function PipelineVisualizationComponent_Case_11_Template(rf, ctx) {
  if (rf & 1) __conditionalCreate(0, PipelineVisualizationComponent_Case_11_Conditional_0_Template, 30, 5, "div", 5);
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r2 = __nextContext();
    __conditional((tmp_1_0 = ctx_r2.renderStats()) ? 0 : -1, tmp_1_0);
  }
}
var STAGES = [
  {
    id: "input",
    label: "Intent",
    icon: "\u2318",
    desc: "Natural language input"
  },
  {
    id: "parse",
    label: "Parse",
    icon: "\u29C9",
    desc: "Archetype + entities"
  },
  {
    id: "ir",
    label: "IR",
    icon: "\u25C7",
    desc: "Typed document model"
  },
  {
    id: "fold",
    label: "Fold",
    icon: "\u229E",
    desc: "Evaluate + resolve"
  },
  {
    id: "render",
    label: "Render",
    icon: "\u25C9",
    desc: "Live page output"
  }
];
var PipelineVisualizationComponent = class {
  stringify(value) {
    return JSON.stringify(value, null, 2);
  }
  constructor() {
    this.STAGES = STAGES;
    this.NodeKind = NodeKind;
    this.intent = input("", ...[]);
    this.activeStage = signal(0, ...[]);
    this.isAnimating = signal(false, ...[]);
    this.autoPlayDone = false;
    this.autoPlayTimer = null;
    this.rawInput = computed(() => this.intent(), ...[]);
    this.parsed = computed(() => {
      if (!this.intent().trim()) return null;
      return parseIntent(this.intent());
    }, ...[]);
    this.irApp = computed(() => {
      const p = this.parsed();
      if (!p) return null;
      return buildIR(p);
    }, ...[]);
    this.rtResult = computed(() => {
      const app = this.irApp();
      if (!app) return null;
      return fold(app);
    }, ...[]);
    this.renderStats = computed(() => {
      const app = this.irApp();
      const rt = this.rtResult();
      if (!app || !rt) return null;
      let nodeCount = 0;
      const count = (k) => {
        nodeCount++;
        for (const c of kidsOf(k)) count(c.k);
      };
      count(app.root.k);
      return {
        nodes: nodeCount,
        cells: app.cells.length,
        edges: app.edges.length,
        slots: Object.keys(rt.slots).length
      };
    }, ...[]);
    queueMicrotask(() => {
      if (this.intent().trim()) setTimeout(() => this.playFullPipeline(), 400);
    });
  }
  nextStage() {
    if (this.activeStage() < STAGES.length - 1) this.activeStage.update((s) => s + 1);
  }
  prevStage() {
    if (this.activeStage() > 0) this.activeStage.update((s) => s - 1);
  }
  goToStage(i) {
    this.activeStage.set(i);
  }
  playFullPipeline() {
    if (this.isAnimating() || !this.intent().trim() || this.autoPlayDone) return;
    this.isAnimating.set(true);
    this.autoPlayDone = true;
    this.activeStage.set(0);
    let step = 0;
    this.autoPlayTimer = setInterval(() => {
      step++;
      this.activeStage.set(step);
      if (step >= STAGES.length - 1) {
        if (this.autoPlayTimer) clearInterval(this.autoPlayTimer);
        this.isAnimating.set(false);
      }
    }, 700);
  }
  irTreeSummary(app) {
    const lines = [];
    const walk = (k, depth) => {
      const indent = "  ".repeat(depth);
      const kind = NodeKind[k.kind];
      if (k.kind === NodeKind.NText) lines.push(`${indent}${kind}("${k.content.slice(0, 30)}${k.content.length > 30 ? "\u2026" : ""}")`);
      else if (k.kind === NodeKind.NButton) lines.push(`${indent}${kind}("${k.label}")`);
      else if (k.kind === NodeKind.NStack) lines.push(`${indent}${kind}(${k.dir === 0 ? "H" : "V"}, [${k.kids.length}])`);
      else if (k.kind === NodeKind.NGrid) lines.push(`${indent}${kind}(${k.c + 1}cols, [${k.kids.length}])`);
      else if (k.kind === NodeKind.NEach) lines.push(`${indent}${kind}(src:${k.src}, [${k.kids.length}])`);
      else lines.push(`${indent}${kind}`);
      for (const c of kidsOf(k)) walk(c.k, depth + 1);
    };
    walk(app.root.k, 0);
    return lines.join("\n");
  }
  cellSummary(app) {
    return app.cells.map((c) => {
      const init = c.init;
      return (init == null ? void 0 : init.items) ? `${c.id}: List<${init.items.length}>` : `${c.id}: ${c.ty.kind}`;
    }).join("\n");
  }
  edgeSummary(app) {
    return app.edges.map((e) => {
      return `${e.src.kind === 0 ? `cell:${e.src.id}` : `field:${e.src.name}`} \u2192 ${e.dst}`;
    }).join("\n");
  }
  slotSummary(rt) {
    const lines = [];
    for (const [nodeId, slots] of Object.entries(rt.slots)) for (const [slot, val] of Object.entries(slots)) lines.push(`${nodeId}.${slot} = "${val.slice(0, 40)}${val.length > 40 ? "\u2026" : ""}"`);
    return lines.join("\n");
  }
};
_PipelineVisualizationComponent = PipelineVisualizationComponent;
_PipelineVisualizationComponent.\u0275fac = function PipelineVisualizationComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _PipelineVisualizationComponent)();
};
_PipelineVisualizationComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({
  type: _PipelineVisualizationComponent,
  selectors: [["app-pipeline-visualization"]],
  inputs: { intent: [1, "intent"] },
  decls: 19,
  vars: 7,
  consts: [
    [1, "pipeline"],
    [1, "pipeline-nav"],
    [
      "type",
      "button",
      1,
      "pipeline-step",
      3,
      "step-active",
      "step-done"
    ],
    [
      "type",
      "button",
      1,
      "pipeline-play",
      3,
      "click",
      "disabled"
    ],
    [1, "pipeline-content"],
    [1, "stage-panel"],
    [1, "pipeline-controls"],
    [
      "type",
      "button",
      1,
      "ctrl-btn",
      3,
      "click",
      "disabled"
    ],
    [1, "ctrl-indicator"],
    [
      "type",
      "button",
      1,
      "pipeline-step",
      3,
      "click"
    ],
    [1, "step-icon"],
    [1, "step-label"],
    [1, "step-connector"],
    [1, "stage-header"],
    [1, "stage-desc"],
    [1, "stage-code"],
    [1, "stage-empty"],
    [1, "ir-sections"],
    [1, "ir-section"],
    [
      1,
      "stage-code",
      "stage-code-sm"
    ],
    [1, "render-stats"],
    [1, "stat"],
    [1, "stat-num"],
    [1, "stat-label"],
    [1, "render-mini-preview"],
    [1, "render-note"],
    [1, "mini-preview-scroll"],
    [
      3,
      "node",
      "rt",
      "editMode",
      "selectedId",
      "hoveredId",
      "nodeId"
    ]
  ],
  template: function PipelineVisualizationComponent_Template(rf, ctx) {
    if (rf & 1) {
      __elementStart(0, "div", 0)(1, "nav", 1);
      __repeaterCreate(2, PipelineVisualizationComponent_For_3_Template, 6, 7, "button", 2, _forTrack0$1);
      __elementEnd();
      __elementStart(4, "button", 3);
      __listener("click", function PipelineVisualizationComponent_Template_button_click_4_listener() {
        return ctx.playFullPipeline();
      });
      __text(5);
      __elementEnd();
      __elementStart(6, "div", 4);
      __conditionalCreate(7, PipelineVisualizationComponent_Case_7_Template, 8, 1, "div", 5)(8, PipelineVisualizationComponent_Case_8_Template, 8, 1, "div", 5)(9, PipelineVisualizationComponent_Case_9_Template, 1, 1)(10, PipelineVisualizationComponent_Case_10_Template, 1, 1)(11, PipelineVisualizationComponent_Case_11_Template, 1, 1);
      __elementEnd();
      __elementStart(12, "div", 6)(13, "button", 7);
      __listener("click", function PipelineVisualizationComponent_Template_button_click_13_listener() {
        return ctx.prevStage();
      });
      __text(14, "\u2190 Prev");
      __elementEnd();
      __elementStart(15, "span", 8);
      __text(16);
      __elementEnd();
      __elementStart(17, "button", 7);
      __listener("click", function PipelineVisualizationComponent_Template_button_click_17_listener() {
        return ctx.nextStage();
      });
      __text(18, "Next \u2192");
      __elementEnd()()();
    }
    if (rf & 2) {
      let tmp_3_0;
      __advance(2);
      __repeater(ctx.STAGES);
      __advance(2);
      __property("disabled", ctx.isAnimating() || !ctx.intent().trim());
      __advance();
      __textInterpolate1(" ", ctx.isAnimating() ? "\xB7\xB7\xB7" : "\u25B6 Run pipeline", " ");
      __advance(2);
      __conditional((tmp_3_0 = ctx.activeStage()) === 0 ? 7 : tmp_3_0 === 1 ? 8 : tmp_3_0 === 2 ? 9 : tmp_3_0 === 3 ? 10 : tmp_3_0 === 4 ? 11 : -1);
      __advance(6);
      __property("disabled", ctx.activeStage() === 0);
      __advance(3);
      __textInterpolate2("", ctx.activeStage() + 1, " / ", ctx.STAGES.length);
      __advance();
      __property("disabled", ctx.activeStage() === ctx.STAGES.length - 1);
    }
  },
  dependencies: [CommonModule, ValoricNodeComponent],
  encapsulation: 2
});
function kidsOf(k) {
  if ("kids" in k) return k.kids;
  return [];
}
var _Home;
var _c0 = () => ({ demo: "axiom" });
var _c1 = () => [
  1,
  2,
  3,
  4,
  5,
  6
];
var _c2 = (a0) => ({ demo: a0 });
var _c3 = () => [
  1,
  2,
  3
];
var _forTrack0 = ($index, $item) => $item.id;
function Home_For_72_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 33);
    __element(1, "div", 43);
    __elementStart(2, "div", 44);
    __element(3, "div", 45)(4, "div", 46);
    __elementEnd()();
  }
}
function Home_For_89_For_8_Template(rf, ctx) {
  if (rf & 1) __element(0, "div", 45);
}
function Home_For_89_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "a", 40)(1, "div", 47)(2, "div", 48)(3, "div", 28);
    __element(4, "div", 49)(5, "div", 50);
    __elementEnd();
    __elementStart(6, "div", 51);
    __repeaterCreate(7, Home_For_89_For_8_Template, 1, 0, "div", 45, __repeaterTrackByIdentity);
    __elementEnd()()();
    __elementStart(9, "div", 36)(10, "span", 37);
    __text(11);
    __elementEnd();
    __elementStart(12, "span", 38);
    __text(13);
    __elementEnd()()();
  }
  if (rf & 2) {
    const demo_r1 = ctx.$implicit;
    __property("queryParams", __pureFunction1(3, _c2, demo_r1.id));
    __advance(7);
    __repeater(__pureFunction0(5, _c3));
    __advance(4);
    __textInterpolate(demo_r1.name);
    __advance(2);
    __textInterpolate(demo_r1.archetype);
  }
}
var Home = class {
  constructor() {
    this.demos = demos;
    this.pipelineIntent = signal("a product studio called Axiom with typed IR, compile-time fold, edge wiring, role semantics", ...[]);
  }
};
_Home = Home;
_Home.\u0275fac = function Home_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Home)();
};
_Home.\u0275cmp = /* @__PURE__ */ __defineComponent({
  type: _Home,
  selectors: [["app-home"]],
  decls: 101,
  vars: 4,
  consts: [
    [1, "landing"],
    [1, "landing-hero"],
    [1, "hero-brand"],
    [1, "brand-mark"],
    [1, "brand-name"],
    [1, "hero-title"],
    [1, "hero-title-accent"],
    [1, "hero-sub"],
    [1, "hero-cta-group"],
    [
      "routerLink",
      "/cms",
      1,
      "hero-cta"
    ],
    [1, "cta-label"],
    [1, "cta-arrow"],
    [
      "routerLink",
      "/apps",
      1,
      "hero-cta",
      "hero-cta-secondary"
    ],
    [1, "hero-proof"],
    [1, "proof-pill"],
    [1, "proof-dot"],
    [1, "section-divider"],
    [1, "divider-line"],
    [1, "divider-label"],
    [1, "landing-section"],
    [1, "section-header"],
    [1, "section-title"],
    [1, "section-sub"],
    [1, "pipeline-container"],
    [3, "intent"],
    [
      "routerLink",
      "/cms",
      1,
      "demo-card",
      3,
      "queryParams"
    ],
    [1, "demo-preview"],
    [1, "mini-page"],
    [1, "mini-hero-block"],
    [
      1,
      "mini-line",
      "mini-line-lg",
      2,
      "width",
      "58%"
    ],
    [
      1,
      "mini-line",
      "mini-line-sm",
      2,
      "width",
      "40%"
    ],
    [1, "mini-hero-cta"],
    [1, "mini-feature-grid"],
    [1, "mini-feature"],
    [1, "card-overlay"],
    [1, "card-cta"],
    [1, "demo-meta"],
    [1, "demo-name"],
    [1, "demo-archetype"],
    [1, "demo-grid"],
    [
      "routerLink",
      "/cms",
      1,
      "demo-card",
      "demo-card-sm",
      3,
      "queryParams"
    ],
    [1, "landing-footer"],
    [1, "dot"],
    [1, "mini-feature-dot"],
    [1, "mini-feature-text"],
    [
      1,
      "mini-line",
      "mini-line-xs"
    ],
    [
      1,
      "mini-line",
      "mini-line-xs",
      "mini-line-fade"
    ],
    [
      1,
      "demo-preview",
      "demo-preview-sm"
    ],
    [
      1,
      "mini-page",
      "mini-page-sm"
    ],
    [
      1,
      "mini-line",
      "mini-line-lg",
      2,
      "width",
      "50%"
    ],
    [
      1,
      "mini-line",
      "mini-line-sm",
      2,
      "width",
      "60%"
    ],
    [1, "mini-archive-items"]
  ],
  template: function Home_Template(rf, ctx) {
    if (rf & 1) {
      __elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "span", 3);
      __text(4, "\u25C7");
      __elementEnd();
      __elementStart(5, "span", 4);
      __text(6, "Valoric");
      __elementEnd()();
      __elementStart(7, "h1", 5);
      __text(8, " Type a sentence.");
      __element(9, "br");
      __elementStart(10, "span", 6);
      __text(11, "Get a page. Every pixel intentional.");
      __elementEnd()();
      __elementStart(12, "p", 7);
      __text(13, " Describe the page you need. A typed compiler turns intent into a structured document model, evaluates it, and renders a live page \u2014 or exports static HTML with zero runtime. ");
      __elementEnd();
      __elementStart(14, "div", 8)(15, "a", 9)(16, "span", 10);
      __text(17, "Enter the CMS");
      __elementEnd();
      __elementStart(18, "span", 11);
      __text(19, "\u2192");
      __elementEnd()();
      __elementStart(20, "a", 12)(21, "span", 10);
      __text(22, "View Generated Apps");
      __elementEnd();
      __elementStart(23, "span", 11);
      __text(24, "\u2192");
      __elementEnd()()();
      __elementStart(25, "div", 13)(26, "span", 14);
      __text(27, "\u26A1 sub-second");
      __elementEnd();
      __elementStart(28, "span", 15);
      __text(29, "\xB7");
      __elementEnd();
      __elementStart(30, "span", 14);
      __text(31, "typed IR");
      __elementEnd();
      __elementStart(32, "span", 15);
      __text(33, "\xB7");
      __elementEnd();
      __elementStart(34, "span", 14);
      __text(35, "SSG export");
      __elementEnd();
      __elementStart(36, "span", 15);
      __text(37, "\xB7");
      __elementEnd();
      __elementStart(38, "span", 14);
      __text(39, "zero runtime");
      __elementEnd();
      __elementStart(40, "span", 15);
      __text(41, "\xB7");
      __elementEnd();
      __elementStart(42, "span", 14);
      __text(43, "pixel-precise");
      __elementEnd()()();
      __elementStart(44, "div", 16);
      __element(45, "span", 17);
      __elementStart(46, "span", 18);
      __text(47, "or explore first");
      __elementEnd();
      __element(48, "span", 17);
      __elementEnd();
      __elementStart(49, "section", 19)(50, "div", 20)(51, "h2", 21);
      __text(52, "The Pipeline");
      __elementEnd();
      __elementStart(53, "p", 22);
      __text(54, "Five stages from sentence to page. Deterministic. No LLM required.");
      __elementEnd()();
      __elementStart(55, "div", 23);
      __element(56, "app-pipeline-visualization", 24);
      __elementEnd()();
      __elementStart(57, "section", 19)(58, "div", 20)(59, "h2", 21);
      __text(60, "Featured Demo");
      __elementEnd();
      __elementStart(61, "p", 22);
      __text(62, "Axiom \u2014 a reference page where every pixel earns its place.");
      __elementEnd()();
      __elementStart(63, "a", 25)(64, "div", 26)(65, "div", 27)(66, "div", 28);
      __element(67, "div", 29)(68, "div", 30)(69, "div", 31);
      __elementEnd();
      __elementStart(70, "div", 32);
      __repeaterCreate(71, Home_For_72_Template, 5, 0, "div", 33, __repeaterTrackByIdentity);
      __elementEnd()();
      __elementStart(73, "div", 34)(74, "span", 35);
      __text(75, "Open in CMS \u2192");
      __elementEnd()()();
      __elementStart(76, "div", 36)(77, "span", 37);
      __text(78, "Axiom");
      __elementEnd();
      __elementStart(79, "span", 38);
      __text(80, "saas");
      __elementEnd()()()();
      __elementStart(81, "section", 19)(82, "div", 20)(83, "h2", 21);
      __text(84, "All Demos");
      __elementEnd();
      __elementStart(85, "p", 22);
      __text(86, "Click any to open it in the CMS and start editing.");
      __elementEnd()();
      __elementStart(87, "div", 39);
      __repeaterCreate(88, Home_For_89_Template, 14, 6, "a", 40, _forTrack0);
      __elementEnd()();
      __elementStart(90, "footer", 41)(91, "span");
      __text(92, "Generative web builder");
      __elementEnd();
      __elementStart(93, "span", 42);
      __text(94, "\xB7");
      __elementEnd();
      __elementStart(95, "span");
      __text(96, "Intent \u2192 IR \u2192 page");
      __elementEnd();
      __elementStart(97, "span", 42);
      __text(98, "\xB7");
      __elementEnd();
      __elementStart(99, "span");
      __text(100, "Open substrate");
      __elementEnd()()();
    }
    if (rf & 2) {
      __advance(56);
      __property("intent", ctx.pipelineIntent());
      __advance(7);
      __property("queryParams", __pureFunction0(2, _c0));
      __advance(8);
      __repeater(__pureFunction0(3, _c1));
      __advance(17);
      __repeater(ctx.demos);
    }
  },
  dependencies: [
    CommonModule,
    RouterLink,
    PipelineVisualizationComponent
  ],
  encapsulation: 2
});

export { Home as default };
//# sourceMappingURL=index.page-D0aSvahK.mjs.map
