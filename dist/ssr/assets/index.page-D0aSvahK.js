import { Bn as signal, Gn as ɵɵrestoreView, Ht as ɵɵproperty, Lt as ɵɵlistener, Mt as ɵɵelementEnd, Nt as ɵɵelementStart, Ot as ɵɵelement, Pt as ɵɵgetCurrentView, T as computed, Ut as ɵɵpureFunction0, Wn as ɵɵresetView, Wt as ɵɵpureFunction1, Xt as ɵɵrepeaterCreate, Yt as ɵɵrepeater, Zt as ɵɵrepeaterTrackByIdentity, an as ɵɵtextInterpolate, ht as ɵɵconditionalCreate, in as ɵɵtext, mt as ɵɵconditional, on as ɵɵtextInterpolate1, p as input, pt as ɵɵclassProp, sn as ɵɵtextInterpolate2, ut as ɵɵadvance, vt as ɵɵdefineComponent, zt as ɵɵnextContext } from "./_platform_location-chunk-DjrY4ytM.js";
import { t as CommonModule } from "./_common_module-chunk-BegKfmlS.js";
import { t as RouterLink } from "../main.server.js";
import { a as parseIntent$1, c as NodeKind, t as fold } from "./runtime-DZ67xwhE.js";
import { n as demos, t as ValoricNodeComponent } from "./valoric-node.component-NG3eMSFw.js";
//#region src/app/lib/pipeline.ts
function parseIntent(input) {
	const raw = input.trim();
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
//#endregion
//#region src/app/components/pipeline-visualization.component.ts
var _PipelineVisualizationComponent;
var _forTrack0$1 = ($index, $item) => $item.id;
function PipelineVisualizationComponent_For_3_Conditional_5_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "span", 12);
}
function PipelineVisualizationComponent_For_3_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "button", 9);
		ɵɵlistener("click", function PipelineVisualizationComponent_For_3_Template_button_click_0_listener() {
			const ɵ$index_5_r2 = ɵɵrestoreView(_r1).$index;
			const ctx_r2 = ɵɵnextContext();
			return ɵɵresetView(ctx_r2.goToStage(ɵ$index_5_r2));
		});
		ɵɵelementStart(1, "span", 10);
		ɵɵtext(2);
		ɵɵelementEnd();
		ɵɵelementStart(3, "span", 11);
		ɵɵtext(4);
		ɵɵelementEnd();
		ɵɵconditionalCreate(5, PipelineVisualizationComponent_For_3_Conditional_5_Template, 1, 0, "span", 12);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const stage_r4 = ctx.$implicit;
		const ɵ$index_5_r2 = ctx.$index;
		const ctx_r2 = ɵɵnextContext();
		ɵɵclassProp("step-active", ctx_r2.activeStage() === ɵ$index_5_r2)("step-done", ctx_r2.activeStage() > ɵ$index_5_r2);
		ɵɵadvance(2);
		ɵɵtextInterpolate(stage_r4.icon);
		ɵɵadvance(2);
		ɵɵtextInterpolate(stage_r4.label);
		ɵɵadvance();
		ɵɵconditional(ɵ$index_5_r2 < ctx_r2.STAGES.length - 1 ? 5 : -1);
	}
}
function PipelineVisualizationComponent_Case_7_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5)(1, "div", 13)(2, "h3");
		ɵɵtext(3, "Raw Intent");
		ɵɵelementEnd();
		ɵɵelementStart(4, "p", 14);
		ɵɵtext(5, "Natural language input — what the user types.");
		ɵɵelementEnd()();
		ɵɵelementStart(6, "pre", 15);
		ɵɵtext(7);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r2 = ɵɵnextContext();
		ɵɵadvance(7);
		ɵɵtextInterpolate(ctx_r2.rawInput() || "—");
	}
}
function PipelineVisualizationComponent_Case_8_Conditional_6_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "pre", 15);
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r2 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵtextInterpolate(ctx_r2.stringify(ctx));
	}
}
function PipelineVisualizationComponent_Case_8_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 16);
		ɵɵtext(1, "Enter intent to parse");
		ɵɵelementEnd();
	}
}
function PipelineVisualizationComponent_Case_8_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5)(1, "div", 13)(2, "h3");
		ɵɵtext(3, "Parsed Intent");
		ɵɵelementEnd();
		ɵɵelementStart(4, "p", 14);
		ɵɵtext(5, "Archetype detection + entity extraction. Rule-based, deterministic, zero LLM cost.");
		ɵɵelementEnd()();
		ɵɵconditionalCreate(6, PipelineVisualizationComponent_Case_8_Conditional_6_Template, 2, 1, "pre", 15)(7, PipelineVisualizationComponent_Case_8_Conditional_7_Template, 2, 0, "div", 16);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		let tmp_1_0;
		const ctx_r2 = ɵɵnextContext();
		ɵɵadvance(6);
		ɵɵconditional((tmp_1_0 = ctx_r2.parsed()) ? 6 : 7, tmp_1_0);
	}
}
function PipelineVisualizationComponent_Case_9_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5)(1, "div", 13)(2, "h3");
		ɵɵtext(3, "Intermediate Representation");
		ɵɵelementEnd();
		ɵɵelementStart(4, "p", 14);
		ɵɵtext(5, "Typed document model. Cells (data), Edges (wiring), Nodes (tree). The substrate.");
		ɵɵelementEnd()();
		ɵɵelementStart(6, "div", 17)(7, "div", 18)(8, "h4");
		ɵɵtext(9, "Tree");
		ɵɵelementEnd();
		ɵɵelementStart(10, "pre", 19);
		ɵɵtext(11);
		ɵɵelementEnd()();
		ɵɵelementStart(12, "div", 18)(13, "h4");
		ɵɵtext(14, "Cells");
		ɵɵelementEnd();
		ɵɵelementStart(15, "pre", 19);
		ɵɵtext(16);
		ɵɵelementEnd()();
		ɵɵelementStart(17, "div", 18)(18, "h4");
		ɵɵtext(19, "Edges");
		ɵɵelementEnd();
		ɵɵelementStart(20, "pre", 19);
		ɵɵtext(21);
		ɵɵelementEnd()()()();
	}
	if (rf & 2) {
		const app_r5 = ctx;
		const ctx_r2 = ɵɵnextContext(2);
		ɵɵadvance(11);
		ɵɵtextInterpolate(ctx_r2.irTreeSummary(app_r5));
		ɵɵadvance(5);
		ɵɵtextInterpolate(ctx_r2.cellSummary(app_r5));
		ɵɵadvance(5);
		ɵɵtextInterpolate(ctx_r2.edgeSummary(app_r5));
	}
}
function PipelineVisualizationComponent_Case_9_Template(rf, ctx) {
	if (rf & 1) ɵɵconditionalCreate(0, PipelineVisualizationComponent_Case_9_Conditional_0_Template, 22, 3, "div", 5);
	if (rf & 2) {
		let tmp_1_0;
		const ctx_r2 = ɵɵnextContext();
		ɵɵconditional((tmp_1_0 = ctx_r2.irApp()) ? 0 : -1, tmp_1_0);
	}
}
function PipelineVisualizationComponent_Case_10_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5)(1, "div", 13)(2, "h3");
		ɵɵtext(3, "Runtime Snapshot");
		ɵɵelementEnd();
		ɵɵelementStart(4, "p", 14);
		ɵɵtext(5, "Evaluate IR → resolve edges → instantiate repeaters → slot values. Pure function: fold(App) → Rt.");
		ɵɵelementEnd()();
		ɵɵelementStart(6, "div", 17)(7, "div", 18)(8, "h4");
		ɵɵtext(9, "Cells");
		ɵɵelementEnd();
		ɵɵelementStart(10, "pre", 19);
		ɵɵtext(11);
		ɵɵelementEnd()();
		ɵɵelementStart(12, "div", 18)(13, "h4");
		ɵɵtext(14, "Resolved Slots");
		ɵɵelementEnd();
		ɵɵelementStart(15, "pre", 19);
		ɵɵtext(16);
		ɵɵelementEnd()()()();
	}
	if (rf & 2) {
		const rt_r6 = ctx;
		const ctx_r2 = ɵɵnextContext(2);
		ɵɵadvance(11);
		ɵɵtextInterpolate(ctx_r2.stringify(rt_r6.cells));
		ɵɵadvance(5);
		ɵɵtextInterpolate(ctx_r2.slotSummary(rt_r6));
	}
}
function PipelineVisualizationComponent_Case_10_Template(rf, ctx) {
	if (rf & 1) ɵɵconditionalCreate(0, PipelineVisualizationComponent_Case_10_Conditional_0_Template, 17, 2, "div", 5);
	if (rf & 2) {
		let tmp_1_0;
		const ctx_r2 = ɵɵnextContext();
		ɵɵconditional((tmp_1_0 = ctx_r2.rtResult()) ? 0 : -1, tmp_1_0);
	}
}
function PipelineVisualizationComponent_Case_11_Conditional_0_Conditional_27_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 24)(1, "div", 26);
		ɵɵelement(2, "app-valoric-node", 27);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const app_r7 = ctx;
		const ctx_r2 = ɵɵnextContext(3);
		ɵɵadvance(2);
		ɵɵproperty("node", app_r7.root)("rt", ctx_r2.rtResult())("editMode", false)("selectedId", null)("hoveredId", null)("nodeId", app_r7.root.id);
	}
}
function PipelineVisualizationComponent_Case_11_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5)(1, "div", 13)(2, "h3");
		ɵɵtext(3, "Render Output");
		ɵɵelementEnd();
		ɵɵelementStart(4, "p", 14);
		ɵɵtext(5, "IR + Rt → components. Each node kind maps to a render function. Style → utility classes.");
		ɵɵelementEnd()();
		ɵɵelementStart(6, "div", 20)(7, "div", 21)(8, "span", 22);
		ɵɵtext(9);
		ɵɵelementEnd();
		ɵɵelementStart(10, "span", 23);
		ɵɵtext(11, "nodes");
		ɵɵelementEnd()();
		ɵɵelementStart(12, "div", 21)(13, "span", 22);
		ɵɵtext(14);
		ɵɵelementEnd();
		ɵɵelementStart(15, "span", 23);
		ɵɵtext(16, "cells");
		ɵɵelementEnd()();
		ɵɵelementStart(17, "div", 21)(18, "span", 22);
		ɵɵtext(19);
		ɵɵelementEnd();
		ɵɵelementStart(20, "span", 23);
		ɵɵtext(21, "edges");
		ɵɵelementEnd()();
		ɵɵelementStart(22, "div", 21)(23, "span", 22);
		ɵɵtext(24);
		ɵɵelementEnd();
		ɵɵelementStart(25, "span", 23);
		ɵɵtext(26, "slots");
		ɵɵelementEnd()()();
		ɵɵconditionalCreate(27, PipelineVisualizationComponent_Case_11_Conditional_0_Conditional_27_Template, 3, 6, "div", 24);
		ɵɵelementStart(28, "p", 25);
		ɵɵtext(29, " The page you see is the output of this pipeline. Every element is a typed node in the IR. Edit anything — the change propagates back through the same substrate. ");
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		let tmp_7_0;
		const stats_r8 = ctx;
		const ctx_r2 = ɵɵnextContext(2);
		ɵɵadvance(9);
		ɵɵtextInterpolate(stats_r8.nodes);
		ɵɵadvance(5);
		ɵɵtextInterpolate(stats_r8.cells);
		ɵɵadvance(5);
		ɵɵtextInterpolate(stats_r8.edges);
		ɵɵadvance(5);
		ɵɵtextInterpolate(stats_r8.slots);
		ɵɵadvance(3);
		ɵɵconditional((tmp_7_0 = ctx_r2.irApp()) ? 27 : -1, tmp_7_0);
	}
}
function PipelineVisualizationComponent_Case_11_Template(rf, ctx) {
	if (rf & 1) ɵɵconditionalCreate(0, PipelineVisualizationComponent_Case_11_Conditional_0_Template, 30, 5, "div", 5);
	if (rf & 2) {
		let tmp_1_0;
		const ctx_r2 = ɵɵnextContext();
		ɵɵconditional((tmp_1_0 = ctx_r2.renderStats()) ? 0 : -1, tmp_1_0);
	}
}
var STAGES = [
	{
		id: "input",
		label: "Intent",
		icon: "⌘",
		desc: "Natural language input"
	},
	{
		id: "parse",
		label: "Parse",
		icon: "⧉",
		desc: "Archetype + entities"
	},
	{
		id: "ir",
		label: "IR",
		icon: "◇",
		desc: "Typed document model"
	},
	{
		id: "fold",
		label: "Fold",
		icon: "⊞",
		desc: "Evaluate + resolve"
	},
	{
		id: "render",
		label: "Render",
		icon: "◉",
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
			if (k.kind === NodeKind.NText) lines.push(`${indent}${kind}("${k.content.slice(0, 30)}${k.content.length > 30 ? "…" : ""}")`);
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
			return init?.items ? `${c.id}: List<${init.items.length}>` : `${c.id}: ${c.ty.kind}`;
		}).join("\n");
	}
	edgeSummary(app) {
		return app.edges.map((e) => {
			return `${e.src.kind === 0 ? `cell:${e.src.id}` : `field:${e.src.name}`} → ${e.dst}`;
		}).join("\n");
	}
	slotSummary(rt) {
		const lines = [];
		for (const [nodeId, slots] of Object.entries(rt.slots)) for (const [slot, val] of Object.entries(slots)) lines.push(`${nodeId}.${slot} = "${val.slice(0, 40)}${val.length > 40 ? "…" : ""}"`);
		return lines.join("\n");
	}
};
_PipelineVisualizationComponent = PipelineVisualizationComponent;
_PipelineVisualizationComponent.ɵfac = function PipelineVisualizationComponent_Factory(__ngFactoryType__) {
	return new (__ngFactoryType__ || _PipelineVisualizationComponent)();
};
_PipelineVisualizationComponent.ɵcmp = /*@__PURE__*/ ɵɵdefineComponent({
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
			ɵɵelementStart(0, "div", 0)(1, "nav", 1);
			ɵɵrepeaterCreate(2, PipelineVisualizationComponent_For_3_Template, 6, 7, "button", 2, _forTrack0$1);
			ɵɵelementEnd();
			ɵɵelementStart(4, "button", 3);
			ɵɵlistener("click", function PipelineVisualizationComponent_Template_button_click_4_listener() {
				return ctx.playFullPipeline();
			});
			ɵɵtext(5);
			ɵɵelementEnd();
			ɵɵelementStart(6, "div", 4);
			ɵɵconditionalCreate(7, PipelineVisualizationComponent_Case_7_Template, 8, 1, "div", 5)(8, PipelineVisualizationComponent_Case_8_Template, 8, 1, "div", 5)(9, PipelineVisualizationComponent_Case_9_Template, 1, 1)(10, PipelineVisualizationComponent_Case_10_Template, 1, 1)(11, PipelineVisualizationComponent_Case_11_Template, 1, 1);
			ɵɵelementEnd();
			ɵɵelementStart(12, "div", 6)(13, "button", 7);
			ɵɵlistener("click", function PipelineVisualizationComponent_Template_button_click_13_listener() {
				return ctx.prevStage();
			});
			ɵɵtext(14, "← Prev");
			ɵɵelementEnd();
			ɵɵelementStart(15, "span", 8);
			ɵɵtext(16);
			ɵɵelementEnd();
			ɵɵelementStart(17, "button", 7);
			ɵɵlistener("click", function PipelineVisualizationComponent_Template_button_click_17_listener() {
				return ctx.nextStage();
			});
			ɵɵtext(18, "Next →");
			ɵɵelementEnd()()();
		}
		if (rf & 2) {
			let tmp_3_0;
			ɵɵadvance(2);
			ɵɵrepeater(ctx.STAGES);
			ɵɵadvance(2);
			ɵɵproperty("disabled", ctx.isAnimating() || !ctx.intent().trim());
			ɵɵadvance();
			ɵɵtextInterpolate1(" ", ctx.isAnimating() ? "···" : "▶ Run pipeline", " ");
			ɵɵadvance(2);
			ɵɵconditional((tmp_3_0 = ctx.activeStage()) === 0 ? 7 : tmp_3_0 === 1 ? 8 : tmp_3_0 === 2 ? 9 : tmp_3_0 === 3 ? 10 : tmp_3_0 === 4 ? 11 : -1);
			ɵɵadvance(6);
			ɵɵproperty("disabled", ctx.activeStage() === 0);
			ɵɵadvance(3);
			ɵɵtextInterpolate2("", ctx.activeStage() + 1, " / ", ctx.STAGES.length);
			ɵɵadvance();
			ɵɵproperty("disabled", ctx.activeStage() === ctx.STAGES.length - 1);
		}
	},
	dependencies: [CommonModule, ValoricNodeComponent],
	encapsulation: 2
});
function kidsOf(k) {
	if ("kids" in k) return k.kids;
	return [];
}
//#endregion
//#region src/app/pages/index.page.ts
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
		ɵɵelementStart(0, "div", 33);
		ɵɵelement(1, "div", 43);
		ɵɵelementStart(2, "div", 44);
		ɵɵelement(3, "div", 45)(4, "div", 46);
		ɵɵelementEnd()();
	}
}
function Home_For_89_For_8_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "div", 45);
}
function Home_For_89_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "a", 40)(1, "div", 47)(2, "div", 48)(3, "div", 28);
		ɵɵelement(4, "div", 49)(5, "div", 50);
		ɵɵelementEnd();
		ɵɵelementStart(6, "div", 51);
		ɵɵrepeaterCreate(7, Home_For_89_For_8_Template, 1, 0, "div", 45, ɵɵrepeaterTrackByIdentity);
		ɵɵelementEnd()()();
		ɵɵelementStart(9, "div", 36)(10, "span", 37);
		ɵɵtext(11);
		ɵɵelementEnd();
		ɵɵelementStart(12, "span", 38);
		ɵɵtext(13);
		ɵɵelementEnd()()();
	}
	if (rf & 2) {
		const demo_r1 = ctx.$implicit;
		ɵɵproperty("queryParams", ɵɵpureFunction1(3, _c2, demo_r1.id));
		ɵɵadvance(7);
		ɵɵrepeater(ɵɵpureFunction0(5, _c3));
		ɵɵadvance(4);
		ɵɵtextInterpolate(demo_r1.name);
		ɵɵadvance(2);
		ɵɵtextInterpolate(demo_r1.archetype);
	}
}
var Home = class {
	constructor() {
		this.demos = demos;
		this.pipelineIntent = signal("a product studio called Axiom with typed IR, compile-time fold, edge wiring, role semantics", ...[]);
	}
};
_Home = Home;
_Home.ɵfac = function Home_Factory(__ngFactoryType__) {
	return new (__ngFactoryType__ || _Home)();
};
_Home.ɵcmp = /*@__PURE__*/ ɵɵdefineComponent({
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
			ɵɵelementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "span", 3);
			ɵɵtext(4, "◇");
			ɵɵelementEnd();
			ɵɵelementStart(5, "span", 4);
			ɵɵtext(6, "Valoric");
			ɵɵelementEnd()();
			ɵɵelementStart(7, "h1", 5);
			ɵɵtext(8, " Type a sentence.");
			ɵɵelement(9, "br");
			ɵɵelementStart(10, "span", 6);
			ɵɵtext(11, "Get a page. Every pixel intentional.");
			ɵɵelementEnd()();
			ɵɵelementStart(12, "p", 7);
			ɵɵtext(13, " Describe the page you need. A typed compiler turns intent into a structured document model, evaluates it, and renders a live page — or exports static HTML with zero runtime. ");
			ɵɵelementEnd();
			ɵɵelementStart(14, "div", 8)(15, "a", 9)(16, "span", 10);
			ɵɵtext(17, "Enter the CMS");
			ɵɵelementEnd();
			ɵɵelementStart(18, "span", 11);
			ɵɵtext(19, "→");
			ɵɵelementEnd()();
			ɵɵelementStart(20, "a", 12)(21, "span", 10);
			ɵɵtext(22, "View Generated Apps");
			ɵɵelementEnd();
			ɵɵelementStart(23, "span", 11);
			ɵɵtext(24, "→");
			ɵɵelementEnd()()();
			ɵɵelementStart(25, "div", 13)(26, "span", 14);
			ɵɵtext(27, "⚡ sub-second");
			ɵɵelementEnd();
			ɵɵelementStart(28, "span", 15);
			ɵɵtext(29, "·");
			ɵɵelementEnd();
			ɵɵelementStart(30, "span", 14);
			ɵɵtext(31, "typed IR");
			ɵɵelementEnd();
			ɵɵelementStart(32, "span", 15);
			ɵɵtext(33, "·");
			ɵɵelementEnd();
			ɵɵelementStart(34, "span", 14);
			ɵɵtext(35, "SSG export");
			ɵɵelementEnd();
			ɵɵelementStart(36, "span", 15);
			ɵɵtext(37, "·");
			ɵɵelementEnd();
			ɵɵelementStart(38, "span", 14);
			ɵɵtext(39, "zero runtime");
			ɵɵelementEnd();
			ɵɵelementStart(40, "span", 15);
			ɵɵtext(41, "·");
			ɵɵelementEnd();
			ɵɵelementStart(42, "span", 14);
			ɵɵtext(43, "pixel-precise");
			ɵɵelementEnd()()();
			ɵɵelementStart(44, "div", 16);
			ɵɵelement(45, "span", 17);
			ɵɵelementStart(46, "span", 18);
			ɵɵtext(47, "or explore first");
			ɵɵelementEnd();
			ɵɵelement(48, "span", 17);
			ɵɵelementEnd();
			ɵɵelementStart(49, "section", 19)(50, "div", 20)(51, "h2", 21);
			ɵɵtext(52, "The Pipeline");
			ɵɵelementEnd();
			ɵɵelementStart(53, "p", 22);
			ɵɵtext(54, "Five stages from sentence to page. Deterministic. No LLM required.");
			ɵɵelementEnd()();
			ɵɵelementStart(55, "div", 23);
			ɵɵelement(56, "app-pipeline-visualization", 24);
			ɵɵelementEnd()();
			ɵɵelementStart(57, "section", 19)(58, "div", 20)(59, "h2", 21);
			ɵɵtext(60, "Featured Demo");
			ɵɵelementEnd();
			ɵɵelementStart(61, "p", 22);
			ɵɵtext(62, "Axiom — a reference page where every pixel earns its place.");
			ɵɵelementEnd()();
			ɵɵelementStart(63, "a", 25)(64, "div", 26)(65, "div", 27)(66, "div", 28);
			ɵɵelement(67, "div", 29)(68, "div", 30)(69, "div", 31);
			ɵɵelementEnd();
			ɵɵelementStart(70, "div", 32);
			ɵɵrepeaterCreate(71, Home_For_72_Template, 5, 0, "div", 33, ɵɵrepeaterTrackByIdentity);
			ɵɵelementEnd()();
			ɵɵelementStart(73, "div", 34)(74, "span", 35);
			ɵɵtext(75, "Open in CMS →");
			ɵɵelementEnd()()();
			ɵɵelementStart(76, "div", 36)(77, "span", 37);
			ɵɵtext(78, "Axiom");
			ɵɵelementEnd();
			ɵɵelementStart(79, "span", 38);
			ɵɵtext(80, "saas");
			ɵɵelementEnd()()()();
			ɵɵelementStart(81, "section", 19)(82, "div", 20)(83, "h2", 21);
			ɵɵtext(84, "All Demos");
			ɵɵelementEnd();
			ɵɵelementStart(85, "p", 22);
			ɵɵtext(86, "Click any to open it in the CMS and start editing.");
			ɵɵelementEnd()();
			ɵɵelementStart(87, "div", 39);
			ɵɵrepeaterCreate(88, Home_For_89_Template, 14, 6, "a", 40, _forTrack0);
			ɵɵelementEnd()();
			ɵɵelementStart(90, "footer", 41)(91, "span");
			ɵɵtext(92, "Generative web builder");
			ɵɵelementEnd();
			ɵɵelementStart(93, "span", 42);
			ɵɵtext(94, "·");
			ɵɵelementEnd();
			ɵɵelementStart(95, "span");
			ɵɵtext(96, "Intent → IR → page");
			ɵɵelementEnd();
			ɵɵelementStart(97, "span", 42);
			ɵɵtext(98, "·");
			ɵɵelementEnd();
			ɵɵelementStart(99, "span");
			ɵɵtext(100, "Open substrate");
			ɵɵelementEnd()()();
		}
		if (rf & 2) {
			ɵɵadvance(56);
			ɵɵproperty("intent", ctx.pipelineIntent());
			ɵɵadvance(7);
			ɵɵproperty("queryParams", ɵɵpureFunction0(2, _c0));
			ɵɵadvance(8);
			ɵɵrepeater(ɵɵpureFunction0(3, _c1));
			ɵɵadvance(17);
			ɵɵrepeater(ctx.demos);
		}
	},
	dependencies: [
		CommonModule,
		RouterLink,
		PipelineVisualizationComponent
	],
	encapsulation: 2
});
//#endregion
export { Home as default };
