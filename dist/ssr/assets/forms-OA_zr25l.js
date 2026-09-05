import { Bn as signal, Cn as Injector, Ct as ɵɵdirectiveInject, D as untracked, Ft as ɵɵgetInheritedFactory, Hn as ɵɵdefineInjector, Kn as _defineProperty, Lt as ɵɵlistener, N as ElementRef, Nn as forwardRef, Pn as inject, Sn as InjectionToken, St as ɵɵdefineService, T as computed, X as afterNextRender, a as ChangeDetectorRef, bt as ɵɵdefineNgModule, ct as ɵɵNgOnChangesFeature, dt as ɵɵattribute, hn as DestroyRef, jn as effect, k as ApplicationRef, kn as RuntimeError, lt as ɵɵProvidersFeature, nt as isPromise, ot as ɵɵControlFeature, pt as ɵɵclassProp, r as getDOM, st as ɵɵInheritDefinitionFeature, u as booleanAttribute, yn as EventEmitter, yt as ɵɵdefineDirective, z as Renderer2 } from "./_platform_location-chunk-DjrY4ytM.js";
import { c as NodeKind, d as SpaceRank, f as ValKind, i as valToStr, l as Role, n as getCell, o as Cols, r as resolveSlot, s as Dir } from "./runtime-DZ67xwhE.js";
import { Subject, Subscription, forkJoin, from } from "rxjs";
import { map } from "rxjs/operators";
//#region packages/ssg/src/index.ts
function compile(app, rt, options = {}) {
	const inlineCss = options.inlineCss ?? true;
	const showGrid = options.showGrid ?? false;
	const title = options.title ?? "Valoric Page";
	const viewport = options.viewport ?? "width=device-width, initial-scale=1";
	let nodeCount = 0;
	const cssParts = [
		CSS_RESET,
		CSS_TOKENS,
		CSS_UTILITIES,
		CSS_ROLES,
		CSS_NODES,
		CSS_EDITORIAL
	];
	if (showGrid) cssParts.push(CSS_GRID_OVERLAY);
	function walk(entry, depth, prefix) {
		nodeCount++;
		return renderEntry(entry, depth, prefix, rt, walk);
	}
	const rootHtml = renderEntry({
		id: app.root.id,
		pos: "root",
		k: app.root.k,
		style: app.root.style,
		role: app.root.role
	}, 0, void 0, rt, walk);
	const css = cssParts.join("\n");
	const html = inlineCss ? `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="${viewport}" />
<title>${esc(title)}</title>
<style>
${css}
</style>
</head>
<body>
${rootHtml}
</body>
</html>` : `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="${viewport}" />
<title>${esc(title)}</title>
<link rel="stylesheet" href="./styles.css" />
</head>
<body>
${rootHtml}
</body>
</html>`;
	return {
		html,
		css,
		stats: {
			nodes: nodeCount,
			cells: app.cells.length,
			edges: app.edges.length,
			slots: Object.keys(rt.slots).length,
			bytes: new Blob([html]).size
		}
	};
}
function renderEntry(entry, depth, prefix, rt, walk) {
	const { k, id, style, role } = entry;
	const nid = prefix ? `${prefix}__${id}` : id;
	switch (k.kind) {
		case NodeKind.NText: {
			const content = resolveSlot(rt, nid, "text") || k.content;
			if (!content) return "";
			const tag = roleToTag(role);
			const cls = styleToClass(style);
			const roleAttr = `data-tag="${tag}"`;
			return `  <${tag}${cls ? ` class="${cls}"` : ""} ${roleAttr}>${esc(content)}</${tag}>`;
		}
		case NodeKind.NButton: {
			const label = resolveSlot(rt, nid, "label") || k.label;
			const cls = styleToClass(style);
			return `  <button${cls ? ` class="${cls}"` : ""}>${esc(label)}</button>`;
		}
		case NodeKind.NInput: {
			const cls = styleToClass(style);
			return `  <input${cls ? ` class="${cls}"` : ""} placeholder="${esc(k.placeholder)}" />`;
		}
		case NodeKind.NImg: {
			const cls = styleToClass(style);
			return `  <img src="${esc(k.src)}" alt="${esc(k.alt)}"${cls ? ` class="${cls}"` : ""} />`;
		}
		case NodeKind.NStack: {
			const fullCls = mergeClasses(`${k.dir === Dir.DH ? "v-row" : "v-col"} ${gapToClass(k.gap)}`, styleToClass(style));
			const kids = [];
			for (const child of k.kids) kids.push(walk(child, depth + 1, nid));
			return `  <div class="${fullCls}">\n${kids.join("\n")}\n  </div>`;
		}
		case NodeKind.NGrid: {
			const colsClass = colsToClass(k.c);
			const gapClass = gapToClass(k.gap);
			const styleClasses = styleToClass(style);
			const fullCls = mergeClasses(`v-grid ${colsClass} ${gapClass}`, styleClasses);
			const kids = [];
			for (const child of k.kids) kids.push(walk(child, depth + 1, nid));
			return `  <div class="${fullCls}">\n${kids.join("\n")}\n  </div>`;
		}
		case NodeKind.NEach: {
			const cell = getCell(rt, k.src);
			if (cell.kind !== ValKind.VList) return `  <div class="v-each"></div>`;
			const fullCls = mergeClasses("v-each v-each-cols g6", styleToClass(style));
			const kids = [];
			cell.items.forEach((_item, i) => {
				for (const tmpl of k.kids) kids.push(walk(tmpl, depth + 1, `${nid}__${i}`));
			});
			return `  <div class="${fullCls}">\n${kids.join("\n")}\n  </div>`;
		}
		case NodeKind.NScreen: {
			const fullCls = mergeClasses("v-screen", styleToClass(style));
			const kids = [];
			for (const child of k.kids) kids.push(walk(child, depth + 1, nid));
			return `  <div class="${fullCls}">\n${kids.join("\n")}\n  </div>`;
		}
		case NodeKind.NCheckout: {
			const cls = styleToClass(style);
			return `  <div class="v-checkout${cls ? ` ${cls}` : ""}">\n    <span>${esc(k.label)}</span>\n  </div>`;
		}
		case NodeKind.NTable: {
			const cls = styleToClass(style);
			const cell = getCell(rt, k.src);
			const rows = cell.kind === ValKind.VList ? cell.items : [];
			const ths = k.columns.map((c) => `<th data-align="${c.align ?? "left"}">${esc(c.label)}</th>`).join("");
			const trs = rows.map((row) => {
				const fields = row.kind === ValKind.VRec ? row.fields : { value: row };
				return `    <tr>${k.columns.map((c) => {
					const v = fields[c.field] ?? {
						kind: ValKind.VStr,
						s: ""
					};
					return `<td data-align="${c.align ?? "left"}">${esc(valToStr(v))}</td>`;
				}).join("")}</tr>`;
			}).join("\n");
			return `  <div class="v-table${cls ? ` ${cls}` : ""}">\n  <table>\n    <thead>\n      <tr>${ths}</tr>\n    </thead>\n    <tbody>\n${trs}\n    </tbody>\n  </table>\n  </div>`;
		}
		case NodeKind.NMetric: {
			const cls = styleToClass(style);
			const value = resolveSlot(rt, nid, "text") || k.value;
			const trendCls = k.trend === "up" ? "metric-up" : k.trend === "down" ? "metric-down" : "";
			const deltaHtml = k.delta ? `<span class="metric-delta ${trendCls}">${esc(k.delta)}</span>` : "";
			return `  <div class="v-metric${cls ? ` ${cls}` : ""}">\n    <span class="metric-label">${esc(k.label)}</span>\n    <span class="metric-value">${esc(value)}</span>\n    ${deltaHtml}\n  </div>`;
		}
		case NodeKind.NSheet: {
			const cls = styleToClass(style);
			const cell = getCell(rt, k.src);
			const fields = cell.kind === ValKind.VRec ? cell.fields : {};
			const rows = k.fields.map((f) => {
				const v = fields[f.field] ?? {
					kind: ValKind.VStr,
					s: ""
				};
				return `    <div class="sheet-row"><span class="sheet-key">${esc(f.label)}</span><span class="sheet-val">${esc(valToStr(v))}</span></div>`;
			}).join("\n");
			return `  <div class="v-sheet${cls ? ` ${cls}` : ""}">\n${rows}\n  </div>`;
		}
		default: return "";
	}
}
function styleToClass(style) {
	if (!style) return "";
	const classes = [];
	if (style.step) {
		const stepMap = {
			"-2": "step-xs",
			"-1": "step-sm",
			"0": "step-base",
			"1": "step-lg",
			"2": "step-xl",
			"3": "step-2xl",
			"4": "step-3xl",
			"5": "step-4xl",
			mono0: "step-sm mono",
			mono1: "step-base mono"
		};
		if (stepMap[style.step]) classes.push(stepMap[style.step]);
	}
	if (style.fg) {
		const fgMap = {
			"ink-100": "c-i100",
			"ink-90": "c-i90",
			"ink-80": "c-i80",
			"ink-70": "c-i70",
			"ink-60": "c-i60",
			"ink-50": "c-i50",
			"ink-40": "c-i40",
			"ink-30": "c-i30"
		};
		if (fgMap[style.fg]) classes.push(fgMap[style.fg]);
	}
	if (style.bg) {
		const bgMap = {
			"paper-10": "bg-p10",
			"paper-20": "bg-p20",
			"ink-100": "bg-i100"
		};
		if (bgMap[style.bg]) classes.push(bgMap[style.bg]);
	}
	if (style.pad !== void 0) {
		const padClass = padToClass(style.pad);
		if (padClass) classes.push(padClass);
	}
	if (style.weight) {
		const wMap = {
			"400": "fw400",
			"500": "fw500",
			"600": "fw600",
			"700": "fw700",
			"800": "fw800"
		};
		if (wMap[style.weight]) classes.push(wMap[style.weight]);
	}
	if (style.align) {
		const aMap = {
			left: "ta-left",
			center: "ta-center",
			right: "ta-right"
		};
		if (aMap[style.align]) classes.push(aMap[style.align]);
	}
	if (style.radius) {
		const rMap = {
			"4px": "r-sm",
			"6px": "r-sm",
			"8px": "r-md",
			"12px": "r-lg",
			"9999px": "r-full"
		};
		if (rMap[style.radius]) classes.push(rMap[style.radius]);
	}
	if (style.family === "mono") classes.push("mono");
	if (style.label) classes.push("label");
	if (style.media) classes.push("v-media");
	if (style.measure === "text") classes.push("max-w-text w-full mx-auto");
	if (style.border) {
		if (style.border.includes("1px")) classes.push("border-hair");
		else classes.push(`border ${style.border}`);
	}
	if (style.track) classes.push(`tracking-${style.track}`);
	if (style.shadow) classes.push(`shadow-${style.shadow}`);
	return classes.join(" ");
}
function padToClass(pad) {
	return {
		[SpaceRank.Micro]: "p1",
		[SpaceRank.Inline]: "p2",
		[SpaceRank.Within]: "p3",
		[SpaceRank.GroupPad]: "p4",
		[SpaceRank.Between]: "p6",
		[SpaceRank.Sections]: "py12",
		[SpaceRank.Page]: "p16"
	}[pad] ?? "";
}
function gapToClass(gap) {
	const map = {
		[SpaceRank.Micro]: "g1",
		[SpaceRank.Inline]: "g2",
		[SpaceRank.Within]: "g3",
		[SpaceRank.GroupPad]: "g4",
		[SpaceRank.Between]: "g6",
		[SpaceRank.Sections]: "g12",
		[SpaceRank.Page]: "g16"
	};
	return gap !== void 0 ? map[gap] ?? "g4" : "g4";
}
function colsToClass(c) {
	switch (c) {
		case Cols.C2: return "cols2";
		case Cols.C3: return "cols3";
		case Cols.C4: return "cols4";
		case Cols.C6: return "cols6";
		default: return "cols3";
	}
}
function roleToTag(role) {
	switch (role) {
		case Role.RHead: return "h1";
		case Role.RSub: return "h2";
		case Role.RBody: return "p";
		case Role.RNote: return "span";
		case Role.RNav: return "nav";
		case Role.RItem: return "div";
		case Role.RMedia: return "figure";
		case Role.RVal: return "data";
		default: return "div";
	}
}
function mergeClasses(layout, style) {
	if (!style) return layout;
	return `${layout} ${style}`.trim();
}
function esc(s) {
	return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
var CSS_RESET = `*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
body{margin:0;font-family:"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:var(--p10);color:var(--i100);line-height:1.5}
img{max-width:100%;display:block}
button,input{font:inherit}
h1,h2,h3,h4,h5,h6,p{margin:0;padding:0}`;
var CSS_TOKENS = `:root{
  --i100:#0a0a0a;--i90:#1a1a1a;--i80:#2a2a2a;--i70:#4a4a4a;
  --i60:#6a6a6a;--i50:#8a8a8a;--i40:#a0a0a0;--i30:#c0c0c0;--i25:#d0d0d0;
  --i20:#e0e0e0;--i15:#e8e8e8;--i12:#ececec;--i10:#f0f0f0;--i8:#f4f4f4;
  --p10:#ffffff;--p20:#fafafa;
  --accent:#2563eb;
  --t-xs:0.75rem;--t-sm:0.875rem;--t-base:1rem;--t-lg:1.125rem;
  --t-xl:1.25rem;--t-2xl:1.5rem;--t-3xl:1.875rem;--t-4xl:2.25rem;--t-5xl:3rem;
  --s1:4px;--s2:8px;--s3:12px;--s4:16px;--s6:24px;--s12:48px;--s16:64px
}`;
var CSS_UTILITIES = `.v-col{display:flex;flex-direction:column}
.v-row{display:flex;flex-direction:row;flex-wrap:wrap}
.v-grid,.v-each{display:grid}
.cols2{grid-template-columns:repeat(2,1fr)}
.cols3{grid-template-columns:repeat(3,1fr)}
.cols4{grid-template-columns:repeat(4,1fr)}
.cols6{grid-template-columns:repeat(6,1fr)}
.v-each-cols{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}
.g1{gap:var(--s1)}.g2{gap:var(--s2)}.g3{gap:var(--s3)}.g4{gap:var(--s4)}
.g6{gap:var(--s6)}.g12{gap:var(--s12)}.g16{gap:var(--s16)}
.jc-start{justify-content:flex-start}.jc-center{justify-content:center}
.jc-end{justify-content:flex-end}.jc-between{justify-content:space-between}
.jc-around{justify-content:space-around}
.ai-start{align-items:flex-start}.ai-center{align-items:center}
.ai-end{align-items:flex-end}.ai-stretch{align-items:stretch}.ai-baseline{align-items:baseline}
.ta-left{text-align:left}.ta-center{text-align:center}.ta-right{text-align:right}
.p1{padding:var(--s1)}.p2{padding:var(--s2)}.p3{padding:var(--s3)}.p4{padding:var(--s4)}
.p6{padding:var(--s6)}.p12{padding:var(--s12)}.p16{padding:var(--s16)}
.py12{padding-top:var(--s12);padding-bottom:var(--s12)}
.mx-auto{margin-left:auto;margin-right:auto}
.w-full{width:100%}.max-w-text{max-width:65ch}
.border-hair{border:1px solid var(--i12)}
.r-sm{border-radius:6px}.r-md{border-radius:8px}.r-lg{border-radius:12px}.r-full{border-radius:9999px}`;
var CSS_ROLES = `[data-tag="h1"]{font-size:var(--t-5xl);line-height:1.05;font-weight:800;letter-spacing:-.04em;color:var(--i100)}
[data-tag="h2"]{font-size:var(--t-3xl);line-height:1.15;font-weight:700;letter-spacing:-.02em;color:var(--i100)}
[data-tag="h3"]{font-size:var(--t-xl);line-height:1.3;font-weight:600;letter-spacing:-.01em;color:var(--i100)}
[data-tag="p"]{font-size:var(--t-base);line-height:1.6;font-weight:400}
[data-tag="span"]{font-size:var(--t-sm);line-height:1.5}
.fw400{font-weight:400}.fw500{font-weight:500}.fw600{font-weight:600}
.fw700{font-weight:700}.fw800{font-weight:800}
.c-i100{color:var(--i100)}.c-i90{color:var(--i90)}.c-i80{color:var(--i80)}
.c-i70{color:var(--i70)}.c-i60{color:var(--i60)}.c-i50{color:var(--i50)}
.c-i40{color:var(--i40)}.c-i30{color:var(--i30)}
.bg-p10{background:var(--p10)}.bg-p20{background:var(--p20)}.bg-i100{background:var(--i100)}
.step-xs{font-size:var(--t-xs);line-height:1.4}
.step-sm{font-size:var(--t-sm);line-height:1.45}
.step-base{font-size:var(--t-base);line-height:1.5}
.step-lg{font-size:var(--t-lg);line-height:1.5}
.step-xl{font-size:var(--t-xl);line-height:1.35}
.step-2xl{font-size:var(--t-2xl);line-height:1.2}
.step-3xl{font-size:var(--t-3xl);line-height:1.1}
.step-4xl{font-size:var(--t-4xl);line-height:1.05}
.mono{font-family:ui-monospace,"SF Mono","Cascadia Code","Menlo",monospace}
.label{font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--i40)}`;
var CSS_NODES = `button,.ssg-btn{display:inline-flex;align-items:center;justify-content:center;
  border:none;cursor:pointer;font-family:inherit;font-size:var(--t-sm);
  padding:var(--s2) var(--s4);border-radius:8px;transition:opacity .15s,transform .15s}
button:hover{opacity:.85;transform:translateY(-1px)}
input{width:100%;border:1px solid var(--i20);border-radius:6px;
  padding:var(--s2) var(--s3);font-size:var(--t-base);background:var(--p10);color:var(--i100);outline:none}
input::placeholder{color:var(--i40)}
.v-media{display:flex;align-items:center;justify-content:center;aspect-ratio:1;
  background:repeating-linear-gradient(45deg,var(--i8),var(--i8) 6px,var(--i10) 6px,var(--i10) 12px);
  border-radius:8px;color:var(--i25);font-weight:700;font-size:var(--t-4xl)}
.v-screen{min-height:60vh}
.v-table{overflow-x:auto;border:1px solid var(--i12);border-radius:12px}
.v-table table{width:100%;border-collapse:collapse;font-size:var(--t-sm)}
.v-table th,.v-table td{padding:var(--s2) var(--s3);text-align:left;border-bottom:1px solid var(--i10)}
.v-table th{font-weight:600;color:var(--i50);font-size:var(--t-xs);text-transform:uppercase;letter-spacing:.04em}
.v-table td[data-align="center"],.v-table th[data-align="center"]{text-align:center}
.v-table td[data-align="right"],.v-table th[data-align="right"]{text-align:right}
.v-table tbody tr:last-child td{border-bottom:none}
.v-metric{display:flex;flex-direction:column;gap:2px;padding:var(--s4);background:var(--p10);
  border:1px solid var(--i12);border-radius:12px;min-width:140px}
.metric-label{font-size:var(--t-xs);font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:var(--i50)}
.metric-value{font-size:var(--t-2xl);font-weight:700;color:var(--i100);line-height:1.1}
.metric-delta{font-size:var(--t-sm);font-weight:600}
.metric-up{color:#16a34a}.metric-down{color:#dc2626}
.v-sheet{display:flex;flex-direction:column;border:1px solid var(--i12);border-radius:12px;overflow:hidden}
.sheet-row{display:flex;justify-content:space-between;gap:var(--s4);padding:var(--s2) var(--s3);
  border-bottom:1px solid var(--i10);font-size:var(--t-sm)}
.sheet-row:last-child{border-bottom:none}
.sheet-key{color:var(--i50);font-weight:500;flex-shrink:0}
.sheet-val{color:var(--i100);font-weight:600;text-align:right}`;
var CSS_EDITORIAL = `.v-root{max-width:1200px;margin:0 auto;padding:var(--s16) var(--s6)}
.v-section{padding:var(--s12) 0}
.v-section:nth-child(even){background:var(--p20)}
.v-card{background:var(--p10);border:1px solid var(--i12);border-radius:12px;
  padding:var(--s4);transition:transform .18s,box-shadow .18s,border-color .18s}
.v-card:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(0,0,0,.06);border-color:var(--i20)}
.v-hero{background:radial-gradient(120% 80% at 50% -10%,var(--i8),transparent 60%),var(--p10);
  position:relative;overflow:hidden}
.v-hero::before{content:"";position:absolute;inset:0;
  background-image:radial-gradient(var(--i10) 1px,transparent 1px);background-size:16px 16px;
  opacity:.5;pointer-events:none;
  -webkit-mask-image:radial-gradient(80% 60% at 50% 40%,#000,transparent);
  mask-image:radial-gradient(80% 60% at 50% 40%,#000,transparent)}
.dot-leader{flex:1;border-bottom:1.5px dotted var(--i30);margin:0 var(--s2);align-self:flex-end;margin-bottom:.3em;min-width:24px}
@media(max-width:768px){
  .v-root{padding:var(--s12) var(--s4)}
  .v-row{flex-direction:column}
  .cols2,.cols3,.cols4,.cols6,.v-each-cols{grid-template-columns:1fr}
}`;
var CSS_GRID_OVERLAY = `body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:9999;
  background-image:linear-gradient(to bottom,rgba(37,99,235,.06) 1px,transparent 1px);
  background-size:100% 8px}`;
//#endregion
//#region node_modules/.pnpm/@angular+forms@22.1.5_@angular+common@22.1.5_@angular+core@22.1.5_@angular+compiler@22._fe78ef2e6e5aa4511482347461c70a46/node_modules/@angular/forms/fesm2022/forms.mjs
/**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
var BaseControlValueAccessor = /*#__PURE__*/ (() => {
	var _BaseControlValueAccessor;
	class BaseControlValueAccessor {
		constructor(_renderer, _elementRef) {
			_defineProperty(this, "_renderer", void 0);
			_defineProperty(this, "_elementRef", void 0);
			_defineProperty(this, "onChange", (_) => {});
			_defineProperty(this, "onTouched", () => {});
			this._renderer = _renderer;
			this._elementRef = _elementRef;
		}
		setProperty(key, value) {
			this._renderer.setProperty(this._elementRef.nativeElement, key, value);
		}
		registerOnTouched(fn) {
			this.onTouched = fn;
		}
		registerOnChange(fn) {
			this.onChange = fn;
		}
		setDisabledState(isDisabled) {
			this.setProperty("disabled", isDisabled);
		}
	}
	_BaseControlValueAccessor = BaseControlValueAccessor;
	_defineProperty(BaseControlValueAccessor, "ɵfac", function BaseControlValueAccessor_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _BaseControlValueAccessor)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef));
	});
	_defineProperty(BaseControlValueAccessor, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({ type: _BaseControlValueAccessor }));
	return BaseControlValueAccessor;
})();
var BuiltInControlValueAccessor = /*#__PURE__*/ (() => {
	var _BuiltInControlValueAccessor;
	class BuiltInControlValueAccessor extends BaseControlValueAccessor {}
	_BuiltInControlValueAccessor = BuiltInControlValueAccessor;
	_defineProperty(BuiltInControlValueAccessor, "ɵfac", /* @__PURE__ */ (() => {
		let ɵBuiltInControlValueAccessor_BaseFactory;
		return function BuiltInControlValueAccessor_Factory(__ngFactoryType__) {
			return (ɵBuiltInControlValueAccessor_BaseFactory || (ɵBuiltInControlValueAccessor_BaseFactory = ɵɵgetInheritedFactory(_BuiltInControlValueAccessor)))(__ngFactoryType__ || _BuiltInControlValueAccessor);
		};
	})());
	_defineProperty(BuiltInControlValueAccessor, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _BuiltInControlValueAccessor,
		features: [ɵɵInheritDefinitionFeature]
	}));
	return BuiltInControlValueAccessor;
})();
var NG_VALUE_ACCESSOR = /*#__PURE__*/ new InjectionToken("");
var CHECKBOX_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: /*#__PURE__*/ forwardRef(() => CheckboxControlValueAccessor),
	multi: true
};
var CheckboxControlValueAccessor = /*#__PURE__*/ (() => {
	var _CheckboxControlValueAccessor;
	class CheckboxControlValueAccessor extends BuiltInControlValueAccessor {
		writeValue(value) {
			this.setProperty("checked", value);
		}
	}
	_CheckboxControlValueAccessor = CheckboxControlValueAccessor;
	_defineProperty(CheckboxControlValueAccessor, "ɵfac", /* @__PURE__ */ (() => {
		let ɵCheckboxControlValueAccessor_BaseFactory;
		return function CheckboxControlValueAccessor_Factory(__ngFactoryType__) {
			return (ɵCheckboxControlValueAccessor_BaseFactory || (ɵCheckboxControlValueAccessor_BaseFactory = ɵɵgetInheritedFactory(_CheckboxControlValueAccessor)))(__ngFactoryType__ || _CheckboxControlValueAccessor);
		};
	})());
	_defineProperty(CheckboxControlValueAccessor, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _CheckboxControlValueAccessor,
		selectors: [
			[
				"input",
				"type",
				"checkbox",
				"formControlName",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"input",
				"type",
				"checkbox",
				"formControl",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"input",
				"type",
				"checkbox",
				"ngModel",
				"",
				3,
				"ngNoCva",
				""
			]
		],
		hostBindings: function CheckboxControlValueAccessor_HostBindings(rf, ctx) {
			if (rf & 1) ɵɵlistener("change", function CheckboxControlValueAccessor_change_HostBindingHandler($event) {
				return ctx.onChange($event.target.checked);
			})("blur", function CheckboxControlValueAccessor_blur_HostBindingHandler() {
				return ctx.onTouched();
			});
		},
		standalone: false,
		features: [ɵɵProvidersFeature([CHECKBOX_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
	}));
	return CheckboxControlValueAccessor;
})();
var DEFAULT_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: /*#__PURE__*/ forwardRef(() => DefaultValueAccessor),
	multi: true
};
function _isAndroid() {
	const userAgent = getDOM() ? getDOM().getUserAgent() : "";
	return /android (\d+)/.test(userAgent.toLowerCase());
}
var COMPOSITION_BUFFER_MODE = /*#__PURE__*/ new InjectionToken("");
var DefaultValueAccessor = /*#__PURE__*/ (() => {
	var _DefaultValueAccessor;
	class DefaultValueAccessor extends BaseControlValueAccessor {
		constructor(renderer, elementRef, _compositionMode) {
			super(renderer, elementRef);
			_defineProperty(this, "_compositionMode", void 0);
			_defineProperty(this, "_composing", false);
			this._compositionMode = _compositionMode;
			if (this._compositionMode == null) this._compositionMode = !_isAndroid();
		}
		writeValue(value) {
			const normalizedValue = value == null ? "" : value;
			this.setProperty("value", normalizedValue);
		}
		_handleInput(value) {
			if (!this._compositionMode || this._compositionMode && !this._composing) this.onChange(value);
		}
		_compositionStart() {
			this._composing = true;
		}
		_compositionEnd(value) {
			this._composing = false;
			this._compositionMode && this.onChange(value);
		}
	}
	_DefaultValueAccessor = DefaultValueAccessor;
	_defineProperty(DefaultValueAccessor, "ɵfac", function DefaultValueAccessor_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _DefaultValueAccessor)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(COMPOSITION_BUFFER_MODE, 8));
	});
	_defineProperty(DefaultValueAccessor, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _DefaultValueAccessor,
		selectors: [
			[
				"input",
				"formControlName",
				"",
				3,
				"type",
				"checkbox",
				3,
				"ngNoCva",
				""
			],
			[
				"textarea",
				"formControlName",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"input",
				"formControl",
				"",
				3,
				"type",
				"checkbox",
				3,
				"ngNoCva",
				""
			],
			[
				"textarea",
				"formControl",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"input",
				"ngModel",
				"",
				3,
				"type",
				"checkbox",
				3,
				"ngNoCva",
				""
			],
			[
				"textarea",
				"ngModel",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"",
				"ngDefaultControl",
				""
			]
		],
		hostBindings: function DefaultValueAccessor_HostBindings(rf, ctx) {
			if (rf & 1) ɵɵlistener("input", function DefaultValueAccessor_input_HostBindingHandler($event) {
				return ctx._handleInput($event.target.value);
			})("blur", function DefaultValueAccessor_blur_HostBindingHandler() {
				return ctx.onTouched();
			})("compositionstart", function DefaultValueAccessor_compositionstart_HostBindingHandler() {
				return ctx._compositionStart();
			})("compositionend", function DefaultValueAccessor_compositionend_HostBindingHandler($event) {
				return ctx._compositionEnd($event.target.value);
			});
		},
		standalone: false,
		features: [ɵɵProvidersFeature([DEFAULT_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
	}));
	return DefaultValueAccessor;
})();
function isEmptyInputValue(value) {
	return value == null || lengthOrSize(value) === 0;
}
function lengthOrSize(value) {
	if (value == null) return null;
	else if (Array.isArray(value) || typeof value === "string") return value.length;
	else if (value instanceof Set) return value.size;
	return null;
}
var NG_VALIDATORS = /*#__PURE__*/ new InjectionToken("");
var NG_ASYNC_VALIDATORS = /*#__PURE__*/ new InjectionToken("");
var EMAIL_REGEXP = /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
var Validators = class {
	static min(min) {
		return minValidator(min);
	}
	static max(max) {
		return maxValidator(max);
	}
	static required(control) {
		return requiredValidator(control);
	}
	static requiredTrue(control) {
		return requiredTrueValidator(control);
	}
	static email(control) {
		return emailValidator(control);
	}
	static minLength(minLength) {
		return minLengthValidator(minLength);
	}
	static maxLength(maxLength) {
		return maxLengthValidator(maxLength);
	}
	static pattern(pattern) {
		return patternValidator(pattern);
	}
	static nullValidator(control) {
		return nullValidator();
	}
	static compose(validators) {
		return compose(validators);
	}
	static composeAsync(validators) {
		return composeAsync(validators);
	}
};
function minValidator(min) {
	return (control) => {
		if (control.value == null || min == null) return null;
		const value = parseFloat(control.value);
		return !isNaN(value) && value < min ? { "min": {
			"min": min,
			"actual": control.value
		} } : null;
	};
}
function maxValidator(max) {
	return (control) => {
		if (control.value == null || max == null) return null;
		const value = parseFloat(control.value);
		return !isNaN(value) && value > max ? { "max": {
			"max": max,
			"actual": control.value
		} } : null;
	};
}
function requiredValidator(control) {
	return isEmptyInputValue(control.value) ? { "required": true } : null;
}
function requiredTrueValidator(control) {
	return control.value === true ? null : { "required": true };
}
function emailValidator(control) {
	if (isEmptyInputValue(control.value)) return null;
	return EMAIL_REGEXP.test(control.value) ? null : { "email": true };
}
function minLengthValidator(minLength) {
	return (control) => {
		const length = control.value?.length ?? lengthOrSize(control.value);
		if (length === null || length === 0) return null;
		return length < minLength ? { "minlength": {
			"requiredLength": minLength,
			"actualLength": length
		} } : null;
	};
}
function maxLengthValidator(maxLength) {
	return (control) => {
		const length = control.value?.length ?? lengthOrSize(control.value);
		if (length !== null && length > maxLength) return { "maxlength": {
			"requiredLength": maxLength,
			"actualLength": length
		} };
		return null;
	};
}
function patternValidator(pattern) {
	if (!pattern) return nullValidator;
	let regex;
	let regexStr;
	if (typeof pattern === "string") {
		regexStr = "";
		if (pattern.charAt(0) !== "^") regexStr += "^";
		regexStr += pattern;
		if (pattern.charAt(pattern.length - 1) !== "$") regexStr += "$";
		regex = new RegExp(regexStr);
	} else {
		regexStr = pattern.toString();
		regex = pattern;
	}
	return (control) => {
		if (isEmptyInputValue(control.value)) return null;
		const value = control.value;
		return regex.test(value) ? null : { "pattern": {
			"requiredPattern": regexStr,
			"actualValue": value
		} };
	};
}
function nullValidator(control) {
	return null;
}
function isPresent(o) {
	return o != null;
}
function toObservable(value) {
	return isPromise(value) ? from(value) : value;
}
function mergeErrors(arrayOfErrors) {
	let res = {};
	arrayOfErrors.forEach((errors) => {
		res = errors != null ? {
			...res,
			...errors
		} : res;
	});
	return Object.keys(res).length === 0 ? null : res;
}
function executeValidators(control, validators) {
	return validators.map((validator) => validator(control));
}
function isValidatorFn(validator) {
	return !validator.validate;
}
function normalizeValidators(validators) {
	return validators.map((validator) => {
		return isValidatorFn(validator) ? validator : (c) => validator.validate(c);
	});
}
function compose(validators) {
	if (!validators) return null;
	const presentValidators = validators.filter(isPresent);
	if (presentValidators.length == 0) return null;
	return function(control) {
		return mergeErrors(executeValidators(control, presentValidators));
	};
}
function composeValidators(validators) {
	return validators != null ? compose(normalizeValidators(validators)) : null;
}
function composeAsync(validators) {
	if (!validators) return null;
	const presentValidators = validators.filter(isPresent);
	if (presentValidators.length == 0) return null;
	return function(control) {
		const observables = executeValidators(control, presentValidators).map(toObservable);
		return forkJoin(observables).pipe(map(mergeErrors));
	};
}
function composeAsyncValidators(validators) {
	return validators != null ? composeAsync(normalizeValidators(validators)) : null;
}
function mergeValidators(controlValidators, dirValidator) {
	if (controlValidators === null) return [dirValidator];
	return Array.isArray(controlValidators) ? [...controlValidators, dirValidator] : [controlValidators, dirValidator];
}
function getControlValidators(control) {
	return control._rawValidators;
}
function getControlAsyncValidators(control) {
	return control._rawAsyncValidators;
}
function makeValidatorsArray(validators) {
	if (!validators) return [];
	return Array.isArray(validators) ? validators : [validators];
}
function hasValidator(validators, validator) {
	return Array.isArray(validators) ? validators.includes(validator) : validators === validator;
}
function addValidators(validators, currentValidators) {
	const current = makeValidatorsArray(currentValidators);
	makeValidatorsArray(validators).forEach((v) => {
		if (!hasValidator(current, v)) current.push(v);
	});
	return current;
}
function removeValidators(validators, currentValidators) {
	return makeValidatorsArray(currentValidators).filter((v) => !hasValidator(validators, v));
}
var AbstractControlDirective = class {
	constructor() {
		_defineProperty(this, "_composedValidatorFn", void 0);
		_defineProperty(this, "_composedAsyncValidatorFn", void 0);
		_defineProperty(this, "_rawValidators", []);
		_defineProperty(this, "_rawAsyncValidators", []);
		_defineProperty(this, "_onDestroyCallbacks", []);
	}
	get value() {
		return this.control ? this.control.value : null;
	}
	get valid() {
		return this.control ? this.control.valid : null;
	}
	get invalid() {
		return this.control ? this.control.invalid : null;
	}
	get pending() {
		return this.control ? this.control.pending : null;
	}
	get disabled() {
		return this.control ? this.control.disabled : null;
	}
	get enabled() {
		return this.control ? this.control.enabled : null;
	}
	get errors() {
		return this.control ? this.control.errors : null;
	}
	get pristine() {
		return this.control ? this.control.pristine : null;
	}
	get dirty() {
		return this.control ? this.control.dirty : null;
	}
	get touched() {
		return this.control ? this.control.touched : null;
	}
	get status() {
		return this.control ? this.control.status : null;
	}
	get untouched() {
		return this.control ? this.control.untouched : null;
	}
	get statusChanges() {
		return this.control ? this.control.statusChanges : null;
	}
	get valueChanges() {
		return this.control ? this.control.valueChanges : null;
	}
	get path() {
		return null;
	}
	_setValidators(validators) {
		this._rawValidators = validators || [];
		this._composedValidatorFn = composeValidators(this._rawValidators);
	}
	_setAsyncValidators(validators) {
		this._rawAsyncValidators = validators || [];
		this._composedAsyncValidatorFn = composeAsyncValidators(this._rawAsyncValidators);
	}
	get validator() {
		return this._composedValidatorFn || null;
	}
	get asyncValidator() {
		return this._composedAsyncValidatorFn || null;
	}
	_registerOnDestroy(fn) {
		this._onDestroyCallbacks.push(fn);
	}
	_invokeOnDestroyCallbacks() {
		this._onDestroyCallbacks.forEach((fn) => fn());
		this._onDestroyCallbacks = [];
	}
	reset(value = void 0) {
		this.control?.reset(value);
	}
	hasError(errorCode, path) {
		return this.control ? this.control.hasError(errorCode, path) : false;
	}
	getError(errorCode, path) {
		return this.control ? this.control.getError(errorCode, path) : null;
	}
};
var ControlContainer = class extends AbstractControlDirective {
	constructor(..._args) {
		super(..._args);
		_defineProperty(this, "name", void 0);
	}
	get formDirective() {
		return null;
	}
	get path() {
		return null;
	}
};
var VALID = "VALID";
var INVALID = "INVALID";
var PENDING = "PENDING";
var DISABLED = "DISABLED";
var ControlEvent = class {};
var ValueChangeEvent = class extends ControlEvent {
	constructor(value, source) {
		super();
		_defineProperty(this, "value", void 0);
		_defineProperty(this, "source", void 0);
		this.value = value;
		this.source = source;
	}
};
var PristineChangeEvent = class extends ControlEvent {
	constructor(pristine, source) {
		super();
		_defineProperty(this, "pristine", void 0);
		_defineProperty(this, "source", void 0);
		this.pristine = pristine;
		this.source = source;
	}
};
var TouchedChangeEvent = class extends ControlEvent {
	constructor(touched, source) {
		super();
		_defineProperty(this, "touched", void 0);
		_defineProperty(this, "source", void 0);
		this.touched = touched;
		this.source = source;
	}
};
var StatusChangeEvent = class extends ControlEvent {
	constructor(status, source) {
		super();
		_defineProperty(this, "status", void 0);
		_defineProperty(this, "source", void 0);
		this.status = status;
		this.source = source;
	}
};
var FormSubmittedEvent = class extends ControlEvent {
	constructor(source) {
		super();
		_defineProperty(this, "source", void 0);
		this.source = source;
	}
};
var FormResetEvent = class extends ControlEvent {
	constructor(source) {
		super();
		_defineProperty(this, "source", void 0);
		this.source = source;
	}
};
function pickValidators(validatorOrOpts) {
	return (isOptionsObj(validatorOrOpts) ? validatorOrOpts.validators : validatorOrOpts) || null;
}
function coerceToValidator(validator) {
	return Array.isArray(validator) ? composeValidators(validator) : validator || null;
}
function pickAsyncValidators(asyncValidator, validatorOrOpts) {
	return (isOptionsObj(validatorOrOpts) ? validatorOrOpts.asyncValidators : asyncValidator) || null;
}
function coerceToAsyncValidator(asyncValidator) {
	return Array.isArray(asyncValidator) ? composeAsyncValidators(asyncValidator) : asyncValidator || null;
}
function isOptionsObj(validatorOrOpts) {
	return validatorOrOpts != null && !Array.isArray(validatorOrOpts) && typeof validatorOrOpts === "object";
}
function assertControlPresent(parent, isGroup, key) {
	const controls = parent.controls;
	if (!(isGroup ? Object.keys(controls) : controls).length) throw new RuntimeError(1e3, "");
	if (!hasOwnControl(controls, key)) throw new RuntimeError(1001, "");
}
function assertAllValuesPresent(control, isGroup, value) {
	control._forEachChild((_, key) => {
		if (value[key] === void 0) throw new RuntimeError(-1002, "");
	});
}
var AbstractControl = class {
	constructor(validators, asyncValidators) {
		_defineProperty(this, "_pendingDirty", false);
		_defineProperty(this, "_hasOwnPendingAsyncValidator", null);
		_defineProperty(this, "_pendingTouched", false);
		_defineProperty(this, "_onCollectionChange", () => {});
		_defineProperty(this, "_updateOn", void 0);
		_defineProperty(this, "_hasRequired", signal(false, ...[]));
		_defineProperty(this, "_parent", null);
		_defineProperty(this, "_asyncValidationSubscription", void 0);
		_defineProperty(this, "_composedValidatorFn", void 0);
		_defineProperty(this, "_composedAsyncValidatorFn", void 0);
		_defineProperty(this, "_rawValidators", void 0);
		_defineProperty(this, "_rawAsyncValidators", void 0);
		_defineProperty(this, "value", void 0);
		_defineProperty(this, "_status", computed(() => this.statusReactive(), ...[]));
		_defineProperty(this, "statusReactive", signal(void 0, ...[]));
		_defineProperty(this, "errors", void 0);
		_defineProperty(this, "_pristine", computed(() => this.pristineReactive(), ...[]));
		_defineProperty(this, "pristineReactive", signal(true, ...[]));
		_defineProperty(this, "_touched", computed(() => this.touchedReactive(), ...[]));
		_defineProperty(this, "touchedReactive", signal(false, ...[]));
		_defineProperty(this, "_events", new Subject());
		_defineProperty(this, "events", this._events.asObservable());
		_defineProperty(this, "valueChanges", void 0);
		_defineProperty(this, "statusChanges", void 0);
		_defineProperty(this, "_onDisabledChange", []);
		this._assignValidators(validators);
		this._assignAsyncValidators(asyncValidators);
	}
	get validator() {
		return this._composedValidatorFn;
	}
	set validator(validatorFn) {
		this._rawValidators = this._composedValidatorFn = validatorFn;
		this._updateHasRequiredValidator();
	}
	get asyncValidator() {
		return this._composedAsyncValidatorFn;
	}
	set asyncValidator(asyncValidatorFn) {
		this._rawAsyncValidators = this._composedAsyncValidatorFn = asyncValidatorFn;
	}
	get parent() {
		return this._parent;
	}
	get status() {
		return untracked(this.statusReactive);
	}
	set status(v) {
		untracked(() => this.statusReactive.set(v));
	}
	get valid() {
		return this.status === VALID;
	}
	get invalid() {
		return this.status === INVALID;
	}
	get pending() {
		return this.status === PENDING;
	}
	get disabled() {
		return this.status === DISABLED;
	}
	get enabled() {
		return this.status !== DISABLED;
	}
	get pristine() {
		return untracked(this.pristineReactive);
	}
	set pristine(v) {
		untracked(() => this.pristineReactive.set(v));
	}
	get dirty() {
		return !this.pristine;
	}
	get touched() {
		return untracked(this.touchedReactive);
	}
	set touched(v) {
		untracked(() => this.touchedReactive.set(v));
	}
	get untouched() {
		return !this.touched;
	}
	get updateOn() {
		return this._updateOn ? this._updateOn : this.parent ? this.parent.updateOn : "change";
	}
	setValidators(validators) {
		this._assignValidators(validators);
	}
	setAsyncValidators(validators) {
		this._assignAsyncValidators(validators);
	}
	addValidators(validators) {
		this.setValidators(addValidators(validators, this._rawValidators));
	}
	addAsyncValidators(validators) {
		this.setAsyncValidators(addValidators(validators, this._rawAsyncValidators));
	}
	removeValidators(validators) {
		this.setValidators(removeValidators(validators, this._rawValidators));
	}
	removeAsyncValidators(validators) {
		this.setAsyncValidators(removeValidators(validators, this._rawAsyncValidators));
	}
	hasValidator(validator) {
		return hasValidator(this._rawValidators, validator);
	}
	hasAsyncValidator(validator) {
		return hasValidator(this._rawAsyncValidators, validator);
	}
	clearValidators() {
		this.validator = null;
	}
	clearAsyncValidators() {
		this.asyncValidator = null;
	}
	markAsTouched(opts = {}) {
		const changed = this.touched === false;
		this.touched = true;
		const sourceControl = opts.sourceControl ?? this;
		if (!opts.onlySelf) this._parent?.markAsTouched({
			...opts,
			sourceControl
		});
		if (changed && opts.emitEvent !== false) this._events.next(new TouchedChangeEvent(true, sourceControl));
	}
	markAllAsDirty(opts = {}) {
		this.markAsDirty({
			onlySelf: true,
			emitEvent: opts.emitEvent,
			sourceControl: this
		});
		this._forEachChild((control) => control.markAllAsDirty(opts));
	}
	markAllAsTouched(opts = {}) {
		this.markAsTouched({
			onlySelf: true,
			emitEvent: opts.emitEvent,
			sourceControl: this
		});
		this._forEachChild((control) => control.markAllAsTouched(opts));
	}
	markAsUntouched(opts = {}) {
		const changed = this.touched === true;
		this.touched = false;
		this._pendingTouched = false;
		const sourceControl = opts.sourceControl ?? this;
		this._forEachChild((control) => {
			control.markAsUntouched({
				onlySelf: true,
				emitEvent: opts.emitEvent,
				sourceControl
			});
		});
		if (!opts.onlySelf) this._parent?._updateTouched(opts, sourceControl);
		if (changed && opts.emitEvent !== false) this._events.next(new TouchedChangeEvent(false, sourceControl));
	}
	markAsDirty(opts = {}) {
		const changed = this.pristine === true;
		this.pristine = false;
		const sourceControl = opts.sourceControl ?? this;
		if (!opts.onlySelf) this._parent?.markAsDirty({
			...opts,
			sourceControl
		});
		if (changed && opts.emitEvent !== false) this._events.next(new PristineChangeEvent(false, sourceControl));
	}
	markAsPristine(opts = {}) {
		const changed = this.pristine === false;
		this.pristine = true;
		this._pendingDirty = false;
		const sourceControl = opts.sourceControl ?? this;
		this._forEachChild((control) => {
			control.markAsPristine({
				onlySelf: true,
				emitEvent: opts.emitEvent
			});
		});
		if (!opts.onlySelf) this._parent?._updatePristine(opts, sourceControl);
		if (changed && opts.emitEvent !== false) this._events.next(new PristineChangeEvent(true, sourceControl));
	}
	markAsPending(opts = {}) {
		this.status = PENDING;
		const sourceControl = opts.sourceControl ?? this;
		if (opts.emitEvent !== false) {
			this._events.next(new StatusChangeEvent(this.status, sourceControl));
			this.statusChanges.emit(this.status);
		}
		if (!opts.onlySelf) this._parent?.markAsPending({
			...opts,
			sourceControl
		});
	}
	disable(opts = {}) {
		const skipPristineCheck = this._parentMarkedDirty(opts.onlySelf);
		this.status = DISABLED;
		this.errors = null;
		this._forEachChild((control) => {
			control.disable({
				...opts,
				onlySelf: true
			});
		});
		this._updateValue();
		const sourceControl = opts.sourceControl ?? this;
		if (opts.emitEvent !== false) {
			this._events.next(new ValueChangeEvent(this.value, sourceControl));
			this._events.next(new StatusChangeEvent(this.status, sourceControl));
			this.valueChanges.emit(this.value);
			this.statusChanges.emit(this.status);
		}
		this._updateAncestors({
			...opts,
			skipPristineCheck
		}, this);
		this._onDisabledChange.forEach((changeFn) => changeFn(true));
	}
	enable(opts = {}) {
		const skipPristineCheck = this._parentMarkedDirty(opts.onlySelf);
		this.status = VALID;
		this._forEachChild((control) => {
			control.enable({
				...opts,
				onlySelf: true
			});
		});
		this.updateValueAndValidity({
			onlySelf: true,
			emitEvent: opts.emitEvent
		});
		this._updateAncestors({
			...opts,
			skipPristineCheck
		}, this);
		this._onDisabledChange.forEach((changeFn) => changeFn(false));
	}
	_updateAncestors(opts, sourceControl) {
		if (!opts.onlySelf) {
			this._parent?.updateValueAndValidity(opts);
			if (!opts.skipPristineCheck) this._parent?._updatePristine({}, sourceControl);
			this._parent?._updateTouched({}, sourceControl);
		}
	}
	setParent(parent) {
		this._parent = parent;
	}
	getRawValue() {
		return this.value;
	}
	updateValueAndValidity(opts = {}) {
		this._setInitialStatus();
		this._updateValue();
		if (this.enabled) {
			const shouldHaveEmitted = this._cancelExistingSubscription();
			this.errors = this._runValidator();
			this.status = this._calculateStatus();
			if (this.status === VALID || this.status === PENDING) this._runAsyncValidator(shouldHaveEmitted, opts.emitEvent);
		}
		const sourceControl = opts.sourceControl ?? this;
		if (opts.emitEvent !== false) {
			this._events.next(new ValueChangeEvent(this.value, sourceControl));
			this._events.next(new StatusChangeEvent(this.status, sourceControl));
			this.valueChanges.emit(this.value);
			this.statusChanges.emit(this.status);
		}
		if (!opts.onlySelf) this._parent?.updateValueAndValidity({
			...opts,
			sourceControl
		});
	}
	_updateTreeValidity(opts = { emitEvent: true }) {
		this._forEachChild((ctrl) => ctrl._updateTreeValidity(opts));
		this.updateValueAndValidity({
			onlySelf: true,
			emitEvent: opts.emitEvent
		});
	}
	_setInitialStatus() {
		this.status = this._allControlsDisabled() ? DISABLED : VALID;
	}
	_runValidator() {
		return this.validator ? this.validator(this) : null;
	}
	_runAsyncValidator(shouldHaveEmitted, emitEvent) {
		if (this.asyncValidator) {
			this.status = PENDING;
			this._hasOwnPendingAsyncValidator = {
				emitEvent: emitEvent !== false,
				shouldHaveEmitted: shouldHaveEmitted !== false
			};
			const obs = toObservable(this.asyncValidator(this));
			this._asyncValidationSubscription = obs.subscribe((errors) => {
				this._hasOwnPendingAsyncValidator = null;
				this.setErrors(errors, {
					emitEvent,
					shouldHaveEmitted
				});
			});
		}
	}
	_cancelExistingSubscription() {
		if (this._asyncValidationSubscription) {
			this._asyncValidationSubscription.unsubscribe();
			const shouldHaveEmitted = (this._hasOwnPendingAsyncValidator?.emitEvent || this._hasOwnPendingAsyncValidator?.shouldHaveEmitted) ?? false;
			this._hasOwnPendingAsyncValidator = null;
			return shouldHaveEmitted;
		}
		return false;
	}
	setErrors(errors, opts = {}) {
		this.errors = errors;
		this._updateControlsErrors(opts.emitEvent !== false, this, opts.shouldHaveEmitted);
	}
	get(path) {
		let currPath = path;
		if (currPath == null) return null;
		if (!Array.isArray(currPath)) currPath = currPath.split(".");
		if (currPath.length === 0) return null;
		return currPath.reduce((control, name) => control && control._find(name), this);
	}
	getError(errorCode, path) {
		const control = path ? this.get(path) : this;
		return control?.errors ? control.errors[errorCode] : null;
	}
	hasError(errorCode, path) {
		return !!this.getError(errorCode, path);
	}
	get root() {
		let x = this;
		while (x._parent) x = x._parent;
		return x;
	}
	_updateControlsErrors(emitEvent, changedControl, shouldHaveEmitted) {
		this.status = this._calculateStatus();
		if (emitEvent) this.statusChanges.emit(this.status);
		if (emitEvent || shouldHaveEmitted) this._events.next(new StatusChangeEvent(this.status, changedControl));
		if (this._parent) this._parent._updateControlsErrors(emitEvent, changedControl, shouldHaveEmitted);
	}
	_initObservables() {
		this.valueChanges = new EventEmitter();
		this.statusChanges = new EventEmitter();
	}
	_calculateStatus() {
		if (this._allControlsDisabled()) return DISABLED;
		if (this.errors) return INVALID;
		if (this._hasOwnPendingAsyncValidator || this._anyControlsHaveStatus(PENDING)) return PENDING;
		if (this._anyControlsHaveStatus(INVALID)) return INVALID;
		return VALID;
	}
	_anyControlsHaveStatus(status) {
		return this._anyControls((control) => control.status === status);
	}
	_anyControlsDirty() {
		return this._anyControls((control) => control.dirty);
	}
	_anyControlsTouched() {
		return this._anyControls((control) => control.touched);
	}
	_updatePristine(opts, changedControl) {
		const newPristine = !this._anyControlsDirty();
		const changed = this.pristine !== newPristine;
		this.pristine = newPristine;
		if (!opts.onlySelf) this._parent?._updatePristine(opts, changedControl);
		if (changed) this._events.next(new PristineChangeEvent(this.pristine, changedControl));
	}
	_updateTouched(opts = {}, changedControl) {
		this.touched = this._anyControlsTouched();
		this._events.next(new TouchedChangeEvent(this.touched, changedControl));
		if (!opts.onlySelf) this._parent?._updateTouched(opts, changedControl);
	}
	_registerOnCollectionChange(fn) {
		this._onCollectionChange = fn;
	}
	_setUpdateStrategy(opts) {
		if (isOptionsObj(opts) && opts.updateOn != null) this._updateOn = opts.updateOn;
	}
	_parentMarkedDirty(onlySelf) {
		return !onlySelf && !!this._parent?.dirty && !this._parent._anyControlsDirty();
	}
	_find(name) {
		return null;
	}
	_assignValidators(validators) {
		this._rawValidators = Array.isArray(validators) ? validators.slice() : validators;
		this._composedValidatorFn = coerceToValidator(this._rawValidators);
		this._updateHasRequiredValidator();
	}
	_assignAsyncValidators(validators) {
		this._rawAsyncValidators = Array.isArray(validators) ? validators.slice() : validators;
		this._composedAsyncValidatorFn = coerceToAsyncValidator(this._rawAsyncValidators);
	}
	_updateHasRequiredValidator() {
		untracked(() => this._hasRequired.set(this.hasValidator(Validators.required)));
	}
};
function hasOwnControl(controls, name) {
	return Object.hasOwn(controls, name);
}
function isNativeFormElement(element) {
	return element.tagName === "INPUT" || element.tagName === "SELECT" || element.tagName === "TEXTAREA";
}
function setNativeDomProperty(renderer, element, name, value) {
	switch (name) {
		case "name":
			renderer.setAttribute(element, name, value);
			break;
		case "disabled":
		case "readonly":
		case "required":
			if (value) renderer.setAttribute(element, name, "");
			else renderer.removeAttribute(element, name);
			break;
		case "max":
		case "min":
		case "minLength":
		case "maxLength": if (value !== void 0) renderer.setAttribute(element, name, value.toString());
		else renderer.removeAttribute(element, name);
	}
}
var ReactiveValidationError = class {
	constructor({ kind, context, control }) {
		_defineProperty(this, "kind", void 0);
		_defineProperty(this, "context", void 0);
		_defineProperty(this, "control", void 0);
		_defineProperty(this, "message", void 0);
		this.kind = kind;
		this.context = context;
		this.control = control;
	}
};
function toInteger(value) {
	return typeof value === "number" ? value : parseInt(value, 10);
}
function toFloat(value) {
	return typeof value === "number" ? value : parseFloat(value);
}
var AbstractValidatorDirective = /*#__PURE__*/ (() => {
	var _AbstractValidatorDirective;
	class AbstractValidatorDirective {
		constructor() {
			_defineProperty(this, "_validator", nullValidator);
			_defineProperty(this, "_onChange", void 0);
			_defineProperty(this, "_enabled", void 0);
		}
		ngOnChanges(changes) {
			if (this.inputName in changes) {
				const input = this.normalizeInput(changes[this.inputName].currentValue);
				this._enabled = this.enabled(input);
				this._validator = this._enabled ? this.createValidator(input) : nullValidator;
				this._onChange?.();
			}
		}
		validate(control) {
			return this._validator(control);
		}
		registerOnValidatorChange(fn) {
			this._onChange = fn;
		}
		enabled(input) {
			return input != null;
		}
	}
	_AbstractValidatorDirective = AbstractValidatorDirective;
	_defineProperty(AbstractValidatorDirective, "ɵfac", function AbstractValidatorDirective_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _AbstractValidatorDirective)();
	});
	_defineProperty(AbstractValidatorDirective, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _AbstractValidatorDirective,
		features: [ɵɵNgOnChangesFeature]
	}));
	return AbstractValidatorDirective;
})();
var MAX_VALIDATOR = {
	provide: NG_VALIDATORS,
	useExisting: /*#__PURE__*/ forwardRef(() => MaxValidator),
	multi: true
};
var MaxValidator = /*#__PURE__*/ (() => {
	var _MaxValidator;
	class MaxValidator extends AbstractValidatorDirective {
		constructor(..._args2) {
			super(..._args2);
			_defineProperty(this, "max", void 0);
			_defineProperty(this, "inputName", "max");
			_defineProperty(this, "normalizeInput", (input) => toFloat(input));
			_defineProperty(this, "createValidator", (max) => maxValidator(max));
		}
	}
	_MaxValidator = MaxValidator;
	_defineProperty(MaxValidator, "ɵfac", /* @__PURE__ */ (() => {
		let ɵMaxValidator_BaseFactory;
		return function MaxValidator_Factory(__ngFactoryType__) {
			return (ɵMaxValidator_BaseFactory || (ɵMaxValidator_BaseFactory = ɵɵgetInheritedFactory(_MaxValidator)))(__ngFactoryType__ || _MaxValidator);
		};
	})());
	_defineProperty(MaxValidator, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _MaxValidator,
		selectors: [
			[
				"input",
				"type",
				"number",
				"max",
				"",
				"formControlName",
				""
			],
			[
				"input",
				"type",
				"number",
				"max",
				"",
				"formControl",
				""
			],
			[
				"input",
				"type",
				"number",
				"max",
				"",
				"ngModel",
				""
			]
		],
		hostVars: 1,
		hostBindings: function MaxValidator_HostBindings(rf, ctx) {
			if (rf & 2) ɵɵattribute("max", ctx._enabled ? ctx.max : null);
		},
		inputs: { max: "max" },
		standalone: false,
		features: [ɵɵProvidersFeature([MAX_VALIDATOR]), ɵɵInheritDefinitionFeature]
	}));
	return MaxValidator;
})();
var MIN_VALIDATOR = {
	provide: NG_VALIDATORS,
	useExisting: /*#__PURE__*/ forwardRef(() => MinValidator),
	multi: true
};
var MinValidator = /*#__PURE__*/ (() => {
	var _MinValidator;
	class MinValidator extends AbstractValidatorDirective {
		constructor(..._args3) {
			super(..._args3);
			_defineProperty(this, "min", void 0);
			_defineProperty(this, "inputName", "min");
			_defineProperty(this, "normalizeInput", (input) => toFloat(input));
			_defineProperty(this, "createValidator", (min) => minValidator(min));
		}
	}
	_MinValidator = MinValidator;
	_defineProperty(MinValidator, "ɵfac", /* @__PURE__ */ (() => {
		let ɵMinValidator_BaseFactory;
		return function MinValidator_Factory(__ngFactoryType__) {
			return (ɵMinValidator_BaseFactory || (ɵMinValidator_BaseFactory = ɵɵgetInheritedFactory(_MinValidator)))(__ngFactoryType__ || _MinValidator);
		};
	})());
	_defineProperty(MinValidator, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _MinValidator,
		selectors: [
			[
				"input",
				"type",
				"number",
				"min",
				"",
				"formControlName",
				""
			],
			[
				"input",
				"type",
				"number",
				"min",
				"",
				"formControl",
				""
			],
			[
				"input",
				"type",
				"number",
				"min",
				"",
				"ngModel",
				""
			]
		],
		hostVars: 1,
		hostBindings: function MinValidator_HostBindings(rf, ctx) {
			if (rf & 2) ɵɵattribute("min", ctx._enabled ? ctx.min : null);
		},
		inputs: { min: "min" },
		standalone: false,
		features: [ɵɵProvidersFeature([MIN_VALIDATOR]), ɵɵInheritDefinitionFeature]
	}));
	return MinValidator;
})();
var REQUIRED_VALIDATOR = {
	provide: NG_VALIDATORS,
	useExisting: /*#__PURE__*/ forwardRef(() => RequiredValidator),
	multi: true
};
var CHECKBOX_REQUIRED_VALIDATOR = {
	provide: NG_VALIDATORS,
	useExisting: /*#__PURE__*/ forwardRef(() => CheckboxRequiredValidator),
	multi: true
};
var RequiredValidator = /*#__PURE__*/ (() => {
	var _RequiredValidator;
	class RequiredValidator extends AbstractValidatorDirective {
		constructor(..._args4) {
			super(..._args4);
			_defineProperty(this, "required", void 0);
			_defineProperty(this, "inputName", "required");
			_defineProperty(this, "normalizeInput", booleanAttribute);
			_defineProperty(this, "createValidator", (input) => requiredValidator);
		}
		enabled(input) {
			return input;
		}
	}
	_RequiredValidator = RequiredValidator;
	_defineProperty(RequiredValidator, "ɵfac", /* @__PURE__ */ (() => {
		let ɵRequiredValidator_BaseFactory;
		return function RequiredValidator_Factory(__ngFactoryType__) {
			return (ɵRequiredValidator_BaseFactory || (ɵRequiredValidator_BaseFactory = ɵɵgetInheritedFactory(_RequiredValidator)))(__ngFactoryType__ || _RequiredValidator);
		};
	})());
	_defineProperty(RequiredValidator, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _RequiredValidator,
		selectors: [
			[
				"",
				"required",
				"",
				"formControlName",
				"",
				3,
				"type",
				"checkbox"
			],
			[
				"",
				"required",
				"",
				"formControl",
				"",
				3,
				"type",
				"checkbox"
			],
			[
				"",
				"required",
				"",
				"ngModel",
				"",
				3,
				"type",
				"checkbox"
			]
		],
		hostVars: 1,
		hostBindings: function RequiredValidator_HostBindings(rf, ctx) {
			if (rf & 2) ɵɵattribute("required", ctx._enabled ? "" : null);
		},
		inputs: { required: "required" },
		standalone: false,
		features: [ɵɵProvidersFeature([REQUIRED_VALIDATOR]), ɵɵInheritDefinitionFeature]
	}));
	return RequiredValidator;
})();
var CheckboxRequiredValidator = /*#__PURE__*/ (() => {
	var _CheckboxRequiredValidator;
	class CheckboxRequiredValidator extends RequiredValidator {
		constructor(..._args5) {
			super(..._args5);
			_defineProperty(this, "createValidator", (input) => requiredTrueValidator);
		}
	}
	_CheckboxRequiredValidator = CheckboxRequiredValidator;
	_defineProperty(CheckboxRequiredValidator, "ɵfac", /* @__PURE__ */ (() => {
		let ɵCheckboxRequiredValidator_BaseFactory;
		return function CheckboxRequiredValidator_Factory(__ngFactoryType__) {
			return (ɵCheckboxRequiredValidator_BaseFactory || (ɵCheckboxRequiredValidator_BaseFactory = ɵɵgetInheritedFactory(_CheckboxRequiredValidator)))(__ngFactoryType__ || _CheckboxRequiredValidator);
		};
	})());
	_defineProperty(CheckboxRequiredValidator, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _CheckboxRequiredValidator,
		selectors: [
			[
				"input",
				"type",
				"checkbox",
				"required",
				"",
				"formControlName",
				""
			],
			[
				"input",
				"type",
				"checkbox",
				"required",
				"",
				"formControl",
				""
			],
			[
				"input",
				"type",
				"checkbox",
				"required",
				"",
				"ngModel",
				""
			]
		],
		hostVars: 1,
		hostBindings: function CheckboxRequiredValidator_HostBindings(rf, ctx) {
			if (rf & 2) ɵɵattribute("required", ctx._enabled ? "" : null);
		},
		standalone: false,
		features: [ɵɵProvidersFeature([CHECKBOX_REQUIRED_VALIDATOR]), ɵɵInheritDefinitionFeature]
	}));
	return CheckboxRequiredValidator;
})();
var EMAIL_VALIDATOR = {
	provide: NG_VALIDATORS,
	useExisting: /*#__PURE__*/ forwardRef(() => EmailValidator),
	multi: true
};
var EmailValidator = /*#__PURE__*/ (() => {
	var _EmailValidator;
	class EmailValidator extends AbstractValidatorDirective {
		constructor(..._args6) {
			super(..._args6);
			_defineProperty(this, "email", void 0);
			_defineProperty(this, "inputName", "email");
			_defineProperty(this, "normalizeInput", booleanAttribute);
			_defineProperty(this, "createValidator", (input) => emailValidator);
		}
		enabled(input) {
			return input;
		}
	}
	_EmailValidator = EmailValidator;
	_defineProperty(EmailValidator, "ɵfac", /* @__PURE__ */ (() => {
		let ɵEmailValidator_BaseFactory;
		return function EmailValidator_Factory(__ngFactoryType__) {
			return (ɵEmailValidator_BaseFactory || (ɵEmailValidator_BaseFactory = ɵɵgetInheritedFactory(_EmailValidator)))(__ngFactoryType__ || _EmailValidator);
		};
	})());
	_defineProperty(EmailValidator, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _EmailValidator,
		selectors: [
			[
				"",
				"email",
				"",
				"formControlName",
				""
			],
			[
				"",
				"email",
				"",
				"formControl",
				""
			],
			[
				"",
				"email",
				"",
				"ngModel",
				""
			]
		],
		inputs: { email: "email" },
		standalone: false,
		features: [ɵɵProvidersFeature([EMAIL_VALIDATOR]), ɵɵInheritDefinitionFeature]
	}));
	return EmailValidator;
})();
var MIN_LENGTH_VALIDATOR = {
	provide: NG_VALIDATORS,
	useExisting: /*#__PURE__*/ forwardRef(() => MinLengthValidator),
	multi: true
};
var MinLengthValidator = /*#__PURE__*/ (() => {
	var _MinLengthValidator;
	class MinLengthValidator extends AbstractValidatorDirective {
		constructor(..._args7) {
			super(..._args7);
			_defineProperty(this, "minlength", void 0);
			_defineProperty(this, "inputName", "minlength");
			_defineProperty(this, "normalizeInput", (input) => toInteger(input));
			_defineProperty(this, "createValidator", (minlength) => minLengthValidator(minlength));
		}
	}
	_MinLengthValidator = MinLengthValidator;
	_defineProperty(MinLengthValidator, "ɵfac", /* @__PURE__ */ (() => {
		let ɵMinLengthValidator_BaseFactory;
		return function MinLengthValidator_Factory(__ngFactoryType__) {
			return (ɵMinLengthValidator_BaseFactory || (ɵMinLengthValidator_BaseFactory = ɵɵgetInheritedFactory(_MinLengthValidator)))(__ngFactoryType__ || _MinLengthValidator);
		};
	})());
	_defineProperty(MinLengthValidator, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _MinLengthValidator,
		selectors: [
			[
				"",
				"minlength",
				"",
				"formControlName",
				""
			],
			[
				"",
				"minlength",
				"",
				"formControl",
				""
			],
			[
				"",
				"minlength",
				"",
				"ngModel",
				""
			]
		],
		hostVars: 1,
		hostBindings: function MinLengthValidator_HostBindings(rf, ctx) {
			if (rf & 2) ɵɵattribute("minlength", ctx._enabled ? ctx.minlength : null);
		},
		inputs: { minlength: "minlength" },
		standalone: false,
		features: [ɵɵProvidersFeature([MIN_LENGTH_VALIDATOR]), ɵɵInheritDefinitionFeature]
	}));
	return MinLengthValidator;
})();
var MAX_LENGTH_VALIDATOR = {
	provide: NG_VALIDATORS,
	useExisting: /*#__PURE__*/ forwardRef(() => MaxLengthValidator),
	multi: true
};
var MaxLengthValidator = /*#__PURE__*/ (() => {
	var _MaxLengthValidator;
	class MaxLengthValidator extends AbstractValidatorDirective {
		constructor(..._args8) {
			super(..._args8);
			_defineProperty(this, "maxlength", void 0);
			_defineProperty(this, "inputName", "maxlength");
			_defineProperty(this, "normalizeInput", (input) => toInteger(input));
			_defineProperty(this, "createValidator", (maxlength) => maxLengthValidator(maxlength));
		}
	}
	_MaxLengthValidator = MaxLengthValidator;
	_defineProperty(MaxLengthValidator, "ɵfac", /* @__PURE__ */ (() => {
		let ɵMaxLengthValidator_BaseFactory;
		return function MaxLengthValidator_Factory(__ngFactoryType__) {
			return (ɵMaxLengthValidator_BaseFactory || (ɵMaxLengthValidator_BaseFactory = ɵɵgetInheritedFactory(_MaxLengthValidator)))(__ngFactoryType__ || _MaxLengthValidator);
		};
	})());
	_defineProperty(MaxLengthValidator, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _MaxLengthValidator,
		selectors: [
			[
				"",
				"maxlength",
				"",
				"formControlName",
				""
			],
			[
				"",
				"maxlength",
				"",
				"formControl",
				""
			],
			[
				"",
				"maxlength",
				"",
				"ngModel",
				""
			]
		],
		hostVars: 1,
		hostBindings: function MaxLengthValidator_HostBindings(rf, ctx) {
			if (rf & 2) ɵɵattribute("maxlength", ctx._enabled ? ctx.maxlength : null);
		},
		inputs: { maxlength: "maxlength" },
		standalone: false,
		features: [ɵɵProvidersFeature([MAX_LENGTH_VALIDATOR]), ɵɵInheritDefinitionFeature]
	}));
	return MaxLengthValidator;
})();
var PATTERN_VALIDATOR = {
	provide: NG_VALIDATORS,
	useExisting: /*#__PURE__*/ forwardRef(() => PatternValidator),
	multi: true
};
var PatternValidator = /*#__PURE__*/ (() => {
	var _PatternValidator;
	class PatternValidator extends AbstractValidatorDirective {
		constructor(..._args9) {
			super(..._args9);
			_defineProperty(this, "pattern", void 0);
			_defineProperty(this, "inputName", "pattern");
			_defineProperty(this, "normalizeInput", (input) => input);
			_defineProperty(this, "createValidator", (input) => patternValidator(input));
		}
	}
	_PatternValidator = PatternValidator;
	_defineProperty(PatternValidator, "ɵfac", /* @__PURE__ */ (() => {
		let ɵPatternValidator_BaseFactory;
		return function PatternValidator_Factory(__ngFactoryType__) {
			return (ɵPatternValidator_BaseFactory || (ɵPatternValidator_BaseFactory = ɵɵgetInheritedFactory(_PatternValidator)))(__ngFactoryType__ || _PatternValidator);
		};
	})());
	_defineProperty(PatternValidator, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _PatternValidator,
		selectors: [
			[
				"",
				"pattern",
				"",
				"formControlName",
				""
			],
			[
				"",
				"pattern",
				"",
				"formControl",
				""
			],
			[
				"",
				"pattern",
				"",
				"ngModel",
				""
			]
		],
		hostVars: 1,
		hostBindings: function PatternValidator_HostBindings(rf, ctx) {
			if (rf & 2) ɵɵattribute("pattern", ctx._enabled ? ctx.pattern : null);
		},
		inputs: { pattern: "pattern" },
		standalone: false,
		features: [ɵɵProvidersFeature([PATTERN_VALIDATOR]), ɵɵInheritDefinitionFeature]
	}));
	return PatternValidator;
})();
var ɵFORM_CONTROL_INTEGRATION = /*#__PURE__*/ new InjectionToken("");
var CALL_SET_DISABLED_STATE = /*#__PURE__*/ new InjectionToken("", { factory: () => setDisabledStateDefault });
var setDisabledStateDefault = "always";
function controlPath(name, parent) {
	return [...parent.path, name];
}
function setUpControlValueAccessor(control, dir, callSetDisabledState = setDisabledStateDefault) {
	setUpValidators(control, dir);
	dir.valueAccessor.writeValue(control.value);
	if (control.disabled || callSetDisabledState === "always") dir.valueAccessor.setDisabledState?.(control.disabled);
	setUpViewChangePipeline(control, dir);
	setUpModelChangePipeline(control, dir);
	setUpBlurPipeline(control, dir);
	setUpDisabledChangeHandler(control, dir);
}
function registerOnValidatorChange(validators, onChange) {
	validators.forEach((validator) => {
		if (validator.registerOnValidatorChange) validator.registerOnValidatorChange(onChange);
	});
}
function setUpDisabledChangeHandler(control, dir) {
	if (dir.valueAccessor.setDisabledState) {
		const onDisabledChange = (isDisabled) => {
			dir.valueAccessor.setDisabledState(isDisabled);
		};
		control.registerOnDisabledChange(onDisabledChange);
		dir._registerOnDestroy(() => {
			control._unregisterOnDisabledChange(onDisabledChange);
		});
	}
}
function setUpValidators(control, dir) {
	const validators = getControlValidators(control);
	if (dir.validator !== null) control.setValidators(mergeValidators(validators, dir.validator));
	else if (typeof validators === "function") control.setValidators([validators]);
	const asyncValidators = getControlAsyncValidators(control);
	if (dir.asyncValidator !== null) control.setAsyncValidators(mergeValidators(asyncValidators, dir.asyncValidator));
	else if (typeof asyncValidators === "function") control.setAsyncValidators([asyncValidators]);
	const onValidatorChange = () => control.updateValueAndValidity();
	registerOnValidatorChange(dir._rawValidators, onValidatorChange);
	registerOnValidatorChange(dir._rawAsyncValidators, onValidatorChange);
}
function setUpViewChangePipeline(control, dir) {
	dir.valueAccessor.registerOnChange((newValue) => {
		control._pendingValue = newValue;
		control._pendingChange = true;
		control._pendingDirty = true;
		if (control.updateOn === "change") updateControl(control, dir);
	});
}
function setUpBlurPipeline(control, dir) {
	dir.valueAccessor.registerOnTouched(() => {
		control._pendingTouched = true;
		if (control.updateOn === "blur" && control._pendingChange) updateControl(control, dir);
		if (control.updateOn !== "submit") control.markAsTouched();
	});
}
function updateControl(control, dir) {
	if (control._pendingDirty) control.markAsDirty();
	control.setValue(control._pendingValue, { emitModelToViewChange: false });
	dir.viewToModelUpdate(control._pendingValue);
	control._pendingChange = false;
}
function setUpModelChangePipeline(control, dir) {
	const onChange = (newValue, emitModelEvent) => {
		dir.valueAccessor.writeValue(newValue);
		if (emitModelEvent) dir.viewToModelUpdate(newValue);
	};
	control.registerOnChange(onChange);
	dir._registerOnDestroy(() => {
		control._unregisterOnChange(onChange);
	});
}
function setUpFormContainer(control, dir) {
	setUpValidators(control, dir);
}
function isPropertyUpdated(changes, viewModel) {
	if (!Object.hasOwn(changes, "model")) return false;
	const change = changes["model"];
	if (change.isFirstChange()) return true;
	return !Object.is(viewModel, change.currentValue);
}
function isBuiltInAccessor(valueAccessor) {
	return Object.getPrototypeOf(valueAccessor.constructor) === BuiltInControlValueAccessor;
}
function syncPendingControls(form, directives) {
	form._syncPendingControls();
	directives.forEach((dir) => {
		const control = dir.control;
		if (control.updateOn === "submit" && control._pendingChange) {
			dir.viewToModelUpdate(control._pendingValue);
			control._pendingChange = false;
		}
	});
}
function selectValueAccessor(dir, valueAccessors) {
	if (!valueAccessors) return null;
	let defaultAccessor = void 0;
	let builtinAccessor = void 0;
	let customAccessor = void 0;
	valueAccessors.forEach((v) => {
		if (v.constructor === DefaultValueAccessor) defaultAccessor = v;
		else if (isBuiltInAccessor(v)) builtinAccessor = v;
		else customAccessor = v;
	});
	if (customAccessor) return customAccessor;
	if (builtinAccessor) return builtinAccessor;
	if (defaultAccessor) return defaultAccessor;
	return null;
}
var NG_CONTROL_INTEGRATION_PROVIDER = {
	provide: ɵFORM_CONTROL_INTEGRATION,
	useFactory: () => {
		const control = inject(NgControl, { self: true });
		return {
			setParseErrors: (source) => {
				control.setParseErrorSource(source);
			},
			set onReset(callback) {
				control.onReset = callback;
			}
		};
	}
};
var NgControl = class extends AbstractControlDirective {
	set onReset(callback) {
		this.userOnReset = callback;
		this.resetSubscription?.unsubscribe();
		this.resetSubscription = void 0;
		if (this.control) {
			this.resetSubscription = this.control.events.subscribe((event) => {
				if (event instanceof FormResetEvent && this.control) this.userOnReset?.(this.control.value);
			});
			this.subscription?.add(this.resetSubscription);
		}
	}
	get selectedValueAccessor() {
		return this._selectedValueAccessor ?? (this._selectedValueAccessor = selectValueAccessor(this, this.rawValueAccessors));
	}
	constructor(injector, renderer, rawValueAccessors) {
		super();
		_defineProperty(this, "_parent", null);
		_defineProperty(this, "name", null);
		_defineProperty(this, "valueAccessor", null);
		_defineProperty(this, "isCustomControlBased", false);
		_defineProperty(this, "userOnReset", void 0);
		_defineProperty(this, "resetSubscription", void 0);
		_defineProperty(this, "isNativeFormElement", false);
		_defineProperty(this, "rawValueAccessors", void 0);
		_defineProperty(this, "_selectedValueAccessor", null);
		_defineProperty(this, "parseErrorsValidator", null);
		_defineProperty(this, "renderer", void 0);
		_defineProperty(this, "injector", void 0);
		_defineProperty(this, "requiredValidatorViaDi", void 0);
		_defineProperty(this, "subscription", void 0);
		_defineProperty(this, "customControlBindings", null);
		this.injector = injector;
		this.renderer = renderer;
		this.rawValueAccessors = rawValueAccessors;
		this.injector?.get(DestroyRef)?.onDestroy(() => {
			this.removeParseErrorsValidator(this.control);
			this.subscription?.unsubscribe();
		});
	}
	setupCustomControl() {
		this.subscription?.unsubscribe();
		const cdr = this.injector?.get(ChangeDetectorRef);
		if (!this.control || !cdr) return;
		const markForCheck = cdr.markForCheck.bind(cdr);
		this.subscription = new Subscription();
		this.subscription.add(this.control.valueChanges.subscribe(markForCheck));
		this.subscription.add(this.control.statusChanges.subscribe(markForCheck));
		this.resetSubscription?.unsubscribe();
		this.resetSubscription = void 0;
		if (this.userOnReset) {
			this.resetSubscription = this.control.events.subscribe((event) => {
				if (event instanceof FormResetEvent && this.control) this.userOnReset?.(this.control.value);
			});
			this.subscription.add(this.resetSubscription);
		}
		if (this.parseErrorsValidator) this.control.addValidators(this.parseErrorsValidator);
	}
	ngControlCreate(host) {
		if (!host.nativeElement.hasAttribute?.("ngNoCva") && (this.rawValueAccessors && this.rawValueAccessors.length > 0 || this.valueAccessor !== null) || !host.customControl) return;
		this.isCustomControlBased = true;
		host.listenToCustomControlModel((value) => {
			this.control?.setValue(value, { emitModelToViewChange: false });
			this.control?.markAsDirty();
			this.viewToModelUpdate(value);
		});
		host.listenToCustomControlOutput("touch", () => {
			this.control?.markAsTouched();
		});
		this.customControlBindings = {};
		this.isNativeFormElement = isNativeFormElement(host.nativeElement);
		this.requiredValidatorViaDi = this._rawValidators.find((v) => v instanceof RequiredValidator);
	}
	ngControlUpdate(host, bindRequired) {
		if (!this.isCustomControlBased) return;
		const control = this.control;
		const bindings = this.customControlBindings;
		if (!Object.is(bindings.value, control.value)) {
			bindings.value = control.value;
			host.setCustomControlModelInput(control.value);
		}
		this.bindControlProperty(host, bindings, "touched", control.touched);
		this.bindControlProperty(host, bindings, "dirty", control.dirty);
		this.bindControlProperty(host, bindings, "valid", control.valid);
		this.bindControlProperty(host, bindings, "invalid", control.invalid);
		this.bindControlProperty(host, bindings, "pending", control.pending);
		this.bindControlProperty(host, bindings, "disabled", control.disabled);
		if (this.shouldBindRequired) this.bindControlProperty(host, bindings, "required", this.isRequired);
		const errorObject = control.errors;
		if (bindings.errors !== errorObject) {
			bindings.errors = errorObject;
			const errorArray = this._convertErrors(errorObject);
			host.setInputOnDirectives("errors", errorArray);
		}
	}
	get isRequired() {
		return (this.requiredValidatorViaDi?._enabled || this.control?._hasRequired()) ?? false;
	}
	get shouldBindRequired() {
		return true;
	}
	bindControlProperty(host, bindings, name, value) {
		if (bindings[name] === value) return;
		bindings[name] = value;
		const wasSet = host.setInputOnDirectives(name, value);
		if (this.isNativeFormElement && !wasSet && (name === "disabled" || name === "required") && this.renderer) setNativeDomProperty(this.renderer, host.nativeElement, name, value);
	}
	_convertErrors(errors) {
		if (errors === null) return [];
		const control = this.control;
		return Object.entries(errors).map(([kind, context]) => {
			return new ReactiveValidationError({
				context,
				kind,
				control
			});
		});
	}
	setParseErrorSource(parseErrors) {
		if (parseErrors === void 0) return;
		let convertedErrors = null;
		const convertedParseErrors = computed(() => {
			const rawErrors = parseErrors();
			if (rawErrors.length === 0) return null;
			return rawErrors.reduce((acc, err) => {
				acc[err.kind] = err;
				return acc;
			}, {});
		}, ...[]);
		this.parseErrorsValidator = (() => convertedErrors).bind(this);
		effect(() => {
			convertedErrors = convertedParseErrors();
			this.control?.updateValueAndValidity({ emitEvent: false });
		}, { injector: this.injector });
	}
	removeParseErrorsValidator(control) {
		if (this.parseErrorsValidator) {
			control?.removeValidators(this.parseErrorsValidator);
			control?.updateValueAndValidity({ emitEvent: false });
		}
	}
};
var AbstractControlStatus = class {
	constructor(cd) {
		_defineProperty(this, "_cd", void 0);
		this._cd = cd;
	}
	get isTouched() {
		this._cd?.control?._touched?.();
		return !!this._cd?.control?.touched;
	}
	get isUntouched() {
		return !!this._cd?.control?.untouched;
	}
	get isPristine() {
		this._cd?.control?._pristine?.();
		return !!this._cd?.control?.pristine;
	}
	get isDirty() {
		return !!this._cd?.control?.dirty;
	}
	get isValid() {
		this._cd?.control?._status?.();
		return !!this._cd?.control?.valid;
	}
	get isInvalid() {
		return !!this._cd?.control?.invalid;
	}
	get isPending() {
		return !!this._cd?.control?.pending;
	}
	get isSubmitted() {
		this._cd?._submitted?.();
		return !!this._cd?.submitted;
	}
};
var NgControlStatus = /*#__PURE__*/ (() => {
	var _NgControlStatus;
	class NgControlStatus extends AbstractControlStatus {
		constructor(cd) {
			super(cd);
		}
	}
	_NgControlStatus = NgControlStatus;
	_defineProperty(NgControlStatus, "ɵfac", function NgControlStatus_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _NgControlStatus)(ɵɵdirectiveInject(NgControl, 2));
	});
	_defineProperty(NgControlStatus, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _NgControlStatus,
		selectors: [
			[
				"",
				"formControlName",
				""
			],
			[
				"",
				"ngModel",
				""
			],
			[
				"",
				"formControl",
				""
			]
		],
		hostVars: 14,
		hostBindings: function NgControlStatus_HostBindings(rf, ctx) {
			if (rf & 2) ɵɵclassProp("ng-untouched", ctx.isUntouched)("ng-touched", ctx.isTouched)("ng-pristine", ctx.isPristine)("ng-dirty", ctx.isDirty)("ng-valid", ctx.isValid)("ng-invalid", ctx.isInvalid)("ng-pending", ctx.isPending);
		},
		standalone: false,
		features: [ɵɵInheritDefinitionFeature]
	}));
	return NgControlStatus;
})();
var NgControlStatusGroup = /*#__PURE__*/ (() => {
	var _NgControlStatusGroup;
	class NgControlStatusGroup extends AbstractControlStatus {
		constructor(cd) {
			super(cd);
		}
	}
	_NgControlStatusGroup = NgControlStatusGroup;
	_defineProperty(NgControlStatusGroup, "ɵfac", function NgControlStatusGroup_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _NgControlStatusGroup)(ɵɵdirectiveInject(ControlContainer, 10));
	});
	_defineProperty(NgControlStatusGroup, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _NgControlStatusGroup,
		selectors: [
			[
				"",
				"formGroupName",
				""
			],
			[
				"",
				"formArrayName",
				""
			],
			[
				"",
				"ngModelGroup",
				""
			],
			[
				"",
				"formGroup",
				""
			],
			[
				"",
				"formArray",
				""
			],
			[
				"form",
				3,
				"ngNoForm",
				""
			],
			[
				"",
				"ngForm",
				""
			]
		],
		hostVars: 16,
		hostBindings: function NgControlStatusGroup_HostBindings(rf, ctx) {
			if (rf & 2) ɵɵclassProp("ng-untouched", ctx.isUntouched)("ng-touched", ctx.isTouched)("ng-pristine", ctx.isPristine)("ng-dirty", ctx.isDirty)("ng-valid", ctx.isValid)("ng-invalid", ctx.isInvalid)("ng-pending", ctx.isPending)("ng-submitted", ctx.isSubmitted);
		},
		standalone: false,
		features: [ɵɵInheritDefinitionFeature]
	}));
	return NgControlStatusGroup;
})();
var FormGroup = class extends AbstractControl {
	constructor(controls, validatorOrOpts, asyncValidator) {
		super(pickValidators(validatorOrOpts), pickAsyncValidators(asyncValidator, validatorOrOpts));
		_defineProperty(this, "controls", void 0);
		this.controls = controls;
		this._initObservables();
		this._setUpdateStrategy(validatorOrOpts);
		this._setUpControls();
		this.updateValueAndValidity({
			onlySelf: true,
			emitEvent: !!this.asyncValidator
		});
	}
	registerControl(name, control) {
		const existingControl = this._find(name);
		if (existingControl) return existingControl;
		this.controls[name] = control;
		control.setParent(this);
		control._registerOnCollectionChange(this._onCollectionChange);
		return control;
	}
	addControl(name, control, options = {}) {
		this.registerControl(name, control);
		this.updateValueAndValidity({ emitEvent: options.emitEvent });
		this._onCollectionChange();
	}
	removeControl(name, options = {}) {
		const existingControl = this._find(name);
		if (existingControl) existingControl._registerOnCollectionChange(() => {});
		delete this.controls[name];
		this.updateValueAndValidity({ emitEvent: options.emitEvent });
		this._onCollectionChange();
	}
	setControl(name, control, options = {}) {
		const existingControl = this._find(name);
		if (existingControl) existingControl._registerOnCollectionChange(() => {});
		delete this.controls[name];
		if (control) this.registerControl(name, control);
		this.updateValueAndValidity({ emitEvent: options.emitEvent });
		this._onCollectionChange();
	}
	contains(controlName) {
		return this._find(controlName)?.enabled === true;
	}
	setValue(value, options = {}) {
		untracked(() => {
			assertAllValuesPresent(this, true, value);
			Object.keys(value).forEach((name) => {
				assertControlPresent(this, true, name);
				this.controls[name].setValue(value[name], {
					onlySelf: true,
					emitEvent: options.emitEvent
				});
			});
			this.updateValueAndValidity(options);
		});
	}
	patchValue(value, options = {}) {
		if (value == null) return;
		Object.keys(value).forEach((name) => {
			const existingControl = this._find(name);
			if (existingControl) existingControl.patchValue(value[name], {
				onlySelf: true,
				emitEvent: options.emitEvent
			});
		});
		this.updateValueAndValidity(options);
	}
	reset(value = {}, options = {}) {
		this._forEachChild((control, name) => {
			control.reset(value ? value[name] : null, {
				...options,
				onlySelf: true
			});
		});
		this._updatePristine(options, this);
		this._updateTouched(options, this);
		this.updateValueAndValidity(options);
		if (options?.emitEvent !== false) this._events.next(new FormResetEvent(this));
	}
	getRawValue() {
		return this._reduceChildren({}, (acc, control, name) => {
			acc[name] = control.getRawValue();
			return acc;
		});
	}
	_syncPendingControls() {
		let subtreeUpdated = this._reduceChildren(false, (updated, child) => {
			return child._syncPendingControls() ? true : updated;
		});
		if (subtreeUpdated) this.updateValueAndValidity({ onlySelf: true });
		return subtreeUpdated;
	}
	_forEachChild(cb) {
		Object.keys(this.controls).forEach((key) => {
			const control = this.controls[key];
			control && cb(control, key);
		});
	}
	_setUpControls() {
		this._forEachChild((control) => {
			control.setParent(this);
			control._registerOnCollectionChange(this._onCollectionChange);
		});
	}
	_updateValue() {
		this.value = this._reduceValue();
	}
	_anyControls(condition) {
		for (const [controlName, control] of Object.entries(this.controls)) if (this.contains(controlName) && condition(control)) return true;
		return false;
	}
	_reduceValue() {
		return this._reduceChildren({}, (acc, control, name) => {
			if (control.enabled || this.disabled) acc[name] = control.value;
			return acc;
		});
	}
	_reduceChildren(initValue, fn) {
		let res = initValue;
		this._forEachChild((control, name) => {
			res = fn(res, control, name);
		});
		return res;
	}
	_allControlsDisabled() {
		for (const controlName of Object.keys(this.controls)) if (this.controls[controlName].enabled) return false;
		return Object.keys(this.controls).length > 0 || this.disabled;
	}
	_find(name) {
		return hasOwnControl(this.controls, name) ? this.controls[name] : null;
	}
};
var formDirectiveProvider$2 = {
	provide: ControlContainer,
	useExisting: /*#__PURE__*/ forwardRef(() => NgForm)
};
var resolvedPromise$1 = /*#__PURE__*/ (() => Promise.resolve())();
var NgForm = /*#__PURE__*/ (() => {
	var _NgForm;
	class NgForm extends ControlContainer {
		get submitted() {
			return untracked(this.submittedReactive);
		}
		constructor(validators, asyncValidators, callSetDisabledState) {
			super();
			_defineProperty(this, "callSetDisabledState", void 0);
			_defineProperty(this, "_submitted", computed(() => this.submittedReactive(), ...[]));
			_defineProperty(this, "submittedReactive", signal(false, ...[]));
			_defineProperty(this, "_directives", /* @__PURE__ */ new Set());
			_defineProperty(this, "form", void 0);
			_defineProperty(this, "ngSubmit", new EventEmitter());
			_defineProperty(this, "options", void 0);
			this.callSetDisabledState = callSetDisabledState;
			this.form = new FormGroup({}, composeValidators(validators), composeAsyncValidators(asyncValidators));
		}
		ngAfterViewInit() {
			this._setUpdateStrategy();
		}
		get formDirective() {
			return this;
		}
		get control() {
			return this.form;
		}
		get path() {
			return [];
		}
		get controls() {
			return this.form.controls;
		}
		addControl(dir) {
			resolvedPromise$1.then(() => {
				dir.control = this._findContainer(dir.path).registerControl(dir.name, dir.control);
				dir._setupWithForm(this.callSetDisabledState);
				dir.control.updateValueAndValidity({ emitEvent: false });
				this._directives.add(dir);
			});
		}
		getControl(dir) {
			return this.form.get(dir.path);
		}
		removeControl(dir) {
			resolvedPromise$1.then(() => {
				this._findContainer(dir.path)?.removeControl(dir.name);
				this._directives.delete(dir);
			});
		}
		addFormGroup(dir) {
			resolvedPromise$1.then(() => {
				const container = this._findContainer(dir.path);
				const group = new FormGroup({});
				setUpFormContainer(group, dir);
				container.registerControl(dir.name, group);
				group.updateValueAndValidity({ emitEvent: false });
			});
		}
		removeFormGroup(dir) {
			resolvedPromise$1.then(() => {
				this._findContainer(dir.path)?.removeControl?.(dir.name);
			});
		}
		getFormGroup(dir) {
			return this.form.get(dir.path);
		}
		updateModel(dir, value) {
			resolvedPromise$1.then(() => {
				this.form.get(dir.path).setValue(value);
			});
		}
		setValue(value) {
			this.control.setValue(value);
		}
		onSubmit($event) {
			this.submittedReactive.set(true);
			syncPendingControls(this.form, this._directives);
			this.ngSubmit.emit($event);
			this.form._events.next(new FormSubmittedEvent(this.control));
			return $event?.target?.method === "dialog";
		}
		onReset() {
			this.resetForm();
		}
		resetForm(value = void 0) {
			this.form.reset(value);
			this.submittedReactive.set(false);
		}
		_setUpdateStrategy() {
			if (this.options && this.options.updateOn != null) this.form._updateOn = this.options.updateOn;
		}
		_findContainer(path) {
			path.pop();
			return path.length ? this.form.get(path) : this.form;
		}
	}
	_NgForm = NgForm;
	_defineProperty(NgForm, "ɵfac", function NgForm_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _NgForm)(ɵɵdirectiveInject(NG_VALIDATORS, 10), ɵɵdirectiveInject(NG_ASYNC_VALIDATORS, 10), ɵɵdirectiveInject(CALL_SET_DISABLED_STATE, 8));
	});
	_defineProperty(NgForm, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _NgForm,
		selectors: [
			[
				"form",
				3,
				"ngNoForm",
				"",
				3,
				"formGroup",
				"",
				3,
				"formArray",
				""
			],
			["ng-form"],
			[
				"",
				"ngForm",
				""
			]
		],
		hostBindings: function NgForm_HostBindings(rf, ctx) {
			if (rf & 1) ɵɵlistener("submit", function NgForm_submit_HostBindingHandler($event) {
				return ctx.onSubmit($event);
			})("reset", function NgForm_reset_HostBindingHandler() {
				return ctx.onReset();
			});
		},
		inputs: { options: [
			0,
			"ngFormOptions",
			"options"
		] },
		outputs: { ngSubmit: "ngSubmit" },
		exportAs: ["ngForm"],
		standalone: false,
		features: [ɵɵProvidersFeature([formDirectiveProvider$2]), ɵɵInheritDefinitionFeature]
	}));
	return NgForm;
})();
function removeListItem(list, el) {
	const index = list.indexOf(el);
	if (index > -1) list.splice(index, 1);
}
function isFormControlState(formState) {
	return typeof formState === "object" && formState !== null && Object.keys(formState).length === 2 && "value" in formState && "disabled" in formState;
}
var FormControl = class FormControl extends AbstractControl {
	constructor(formState = null, validatorOrOpts, asyncValidator) {
		super(pickValidators(validatorOrOpts), pickAsyncValidators(asyncValidator, validatorOrOpts));
		_defineProperty(this, "defaultValue", null);
		_defineProperty(this, "_onChange", []);
		_defineProperty(this, "_pendingValue", void 0);
		_defineProperty(this, "_pendingChange", false);
		this._applyFormState(formState);
		this._setUpdateStrategy(validatorOrOpts);
		this._initObservables();
		this.updateValueAndValidity({
			onlySelf: true,
			emitEvent: !!this.asyncValidator
		});
		if (isOptionsObj(validatorOrOpts) && (validatorOrOpts.nonNullable || validatorOrOpts.initialValueIsDefault)) {
			if (isFormControlState(formState)) this.defaultValue = formState.value;
			else this.defaultValue = formState;
		}
	}
	setValue(value, options = {}) {
		untracked(() => {
			this.value = this._pendingValue = value;
			if (this._onChange.length && options.emitModelToViewChange !== false) this._onChange.forEach((changeFn) => changeFn(this.value, options.emitViewToModelChange !== false));
			this.updateValueAndValidity(options);
		});
	}
	patchValue(value, options = {}) {
		this.setValue(value, options);
	}
	reset(formState = this.defaultValue, options = {}) {
		this._applyFormState(formState);
		this.markAsPristine(options);
		this.markAsUntouched(options);
		this.setValue(this.value, options);
		if (options.overwriteDefaultValue) this.defaultValue = this.value;
		this._pendingChange = false;
		if (options?.emitEvent !== false) this._events.next(new FormResetEvent(this));
	}
	_updateValue() {}
	_anyControls(condition) {
		return false;
	}
	_allControlsDisabled() {
		return this.disabled;
	}
	registerOnChange(fn) {
		this._onChange.push(fn);
	}
	_unregisterOnChange(fn) {
		removeListItem(this._onChange, fn);
	}
	registerOnDisabledChange(fn) {
		this._onDisabledChange.push(fn);
	}
	_unregisterOnDisabledChange(fn) {
		removeListItem(this._onDisabledChange, fn);
	}
	_forEachChild(cb) {}
	_syncPendingControls() {
		if (this.updateOn === "submit") {
			if (this._pendingDirty) this.markAsDirty();
			if (this._pendingTouched) this.markAsTouched();
			if (this._pendingChange) {
				this.setValue(this._pendingValue, {
					onlySelf: true,
					emitModelToViewChange: false
				});
				return true;
			}
		}
		return false;
	}
	_applyFormState(formState) {
		if (isFormControlState(formState)) {
			this.value = this._pendingValue = formState.value;
			formState.disabled ? this.disable({
				onlySelf: true,
				emitEvent: false
			}) : this.enable({
				onlySelf: true,
				emitEvent: false
			});
		} else this.value = this._pendingValue = formState;
	}
};
var AbstractFormGroupDirective = /*#__PURE__*/ (() => {
	var _AbstractFormGroupDirective;
	class AbstractFormGroupDirective extends ControlContainer {
		constructor(..._args10) {
			super(..._args10);
			_defineProperty(this, "_parent", void 0);
		}
		ngOnInit() {
			this._checkParentType();
			this.formDirective.addFormGroup(this);
		}
		ngOnDestroy() {
			this.formDirective?.removeFormGroup(this);
		}
		get control() {
			return this.formDirective.getFormGroup(this);
		}
		get path() {
			return controlPath(this.name == null ? this.name : this.name.toString(), this._parent);
		}
		get formDirective() {
			return this._parent ? this._parent.formDirective : null;
		}
		_checkParentType() {}
	}
	_AbstractFormGroupDirective = AbstractFormGroupDirective;
	_defineProperty(AbstractFormGroupDirective, "ɵfac", /* @__PURE__ */ (() => {
		let ɵAbstractFormGroupDirective_BaseFactory;
		return function AbstractFormGroupDirective_Factory(__ngFactoryType__) {
			return (ɵAbstractFormGroupDirective_BaseFactory || (ɵAbstractFormGroupDirective_BaseFactory = ɵɵgetInheritedFactory(_AbstractFormGroupDirective)))(__ngFactoryType__ || _AbstractFormGroupDirective);
		};
	})());
	_defineProperty(AbstractFormGroupDirective, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _AbstractFormGroupDirective,
		standalone: false,
		features: [ɵɵInheritDefinitionFeature]
	}));
	return AbstractFormGroupDirective;
})();
var modelGroupProvider = {
	provide: ControlContainer,
	useExisting: /*#__PURE__*/ forwardRef(() => NgModelGroup)
};
var NgModelGroup = /*#__PURE__*/ (() => {
	var _NgModelGroup;
	class NgModelGroup extends AbstractFormGroupDirective {
		constructor(parent, validators, asyncValidators) {
			super();
			_defineProperty(this, "name", "");
			this._parent = parent;
			this._setValidators(validators);
			this._setAsyncValidators(asyncValidators);
		}
		_checkParentType() {
			if (!(this._parent instanceof NgModelGroup) && !(this._parent instanceof NgForm) && false);
		}
	}
	_NgModelGroup = NgModelGroup;
	_defineProperty(NgModelGroup, "ɵfac", function NgModelGroup_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _NgModelGroup)(ɵɵdirectiveInject(ControlContainer, 5), ɵɵdirectiveInject(NG_VALIDATORS, 10), ɵɵdirectiveInject(NG_ASYNC_VALIDATORS, 10));
	});
	_defineProperty(NgModelGroup, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _NgModelGroup,
		selectors: [[
			"",
			"ngModelGroup",
			""
		]],
		inputs: { name: [
			0,
			"ngModelGroup",
			"name"
		] },
		exportAs: ["ngModelGroup"],
		standalone: false,
		features: [ɵɵProvidersFeature([modelGroupProvider]), ɵɵInheritDefinitionFeature]
	}));
	return NgModelGroup;
})();
var formControlBinding$1 = {
	provide: NgControl,
	useExisting: /*#__PURE__*/ forwardRef(() => NgModel)
};
var resolvedPromise = /*#__PURE__*/ (() => Promise.resolve())();
var NgModel = /*#__PURE__*/ (() => {
	var _NgModel;
	class NgModel extends NgControl {
		constructor(parent, validators, asyncValidators, valueAccessors, _changeDetectorRef, callSetDisabledState, injector, renderer) {
			super(injector, renderer, valueAccessors);
			_defineProperty(this, "_changeDetectorRef", void 0);
			_defineProperty(this, "callSetDisabledState", void 0);
			_defineProperty(this, "control", new FormControl());
			_defineProperty(this, "_registered", false);
			_defineProperty(this, "_ngModelInjector", void 0);
			_defineProperty(this, "viewModel", void 0);
			_defineProperty(this, "name", "");
			_defineProperty(this, "isDisabled", void 0);
			_defineProperty(this, "model", void 0);
			_defineProperty(this, "options", void 0);
			_defineProperty(this, "update", new EventEmitter());
			this._changeDetectorRef = _changeDetectorRef;
			this.callSetDisabledState = callSetDisabledState;
			this._parent = parent;
			this._setValidators(validators);
			this._setAsyncValidators(asyncValidators);
		}
		ngOnChanges(changes) {
			if (!this._registered && false);
			this._checkForErrors();
			if (!this._registered || "name" in changes) {
				if (this._registered) {
					this._checkName();
					if (this.formDirective) {
						const oldName = changes["name"].previousValue;
						this.formDirective.removeControl({
							name: oldName,
							path: this._getPath(oldName)
						});
					}
				}
				this._setUpControl();
			}
			if ("isDisabled" in changes) this._updateDisabled(changes);
			if (isPropertyUpdated(changes, this.viewModel)) {
				this._updateValue(this.model);
				this.viewModel = this.model;
			}
		}
		ngOnDestroy() {
			this.formDirective?.removeControl(this);
		}
		ɵngControlCreate(host) {
			super.ngControlCreate(host);
		}
		ɵngControlUpdate(host) {
			super.ngControlUpdate(host, false);
		}
		get shouldBindRequired() {
			return false;
		}
		get path() {
			return this._getPath(this.name);
		}
		get formDirective() {
			return this._parent ? this._parent.formDirective : null;
		}
		viewToModelUpdate(newValue) {
			this.viewModel = newValue;
			this.update.emit(newValue);
		}
		_setUpControl() {
			this._setUpdateStrategy();
			this._isStandalone() ? this._setUpStandalone() : this.formDirective.addControl(this);
			this._registered = true;
		}
		_setUpdateStrategy() {
			if (this.options && this.options.updateOn != null) this.control._updateOn = this.options.updateOn;
		}
		_isStandalone() {
			return !this._parent || !!(this.options && this.options.standalone);
		}
		_setUpStandalone() {
			if (!this.isCustomControlBased) {
				this.valueAccessor ?? (this.valueAccessor = this.selectedValueAccessor);
				setUpControlValueAccessor(this.control, this, this.callSetDisabledState);
			} else this.setupCustomControl();
			this.control.updateValueAndValidity({ emitEvent: false });
		}
		_setupWithForm(callSetDisabledState) {
			if (!this.isCustomControlBased) {
				this.valueAccessor ?? (this.valueAccessor = this.selectedValueAccessor);
				setUpControlValueAccessor(this.control, this, callSetDisabledState);
			} else this.setupCustomControl();
		}
		_checkForErrors() {
			this._checkName();
		}
		_checkName() {
			if (this.options && this.options.name) this.name = this.options.name;
			if (!this._isStandalone() && !this.name && false);
		}
		_updateValue(value) {
			resolvedPromise.then(() => {
				this.control.setValue(value, { emitViewToModelChange: false });
				this._changeDetectorRef?.markForCheck();
			});
		}
		_updateDisabled(changes) {
			const disabledValue = changes["isDisabled"].currentValue;
			const isDisabled = disabledValue !== 0 && booleanAttribute(disabledValue);
			resolvedPromise.then(() => {
				if (isDisabled && !this.control.disabled) this.control.disable();
				else if (!isDisabled && this.control.disabled) this.control.enable();
				this._changeDetectorRef?.markForCheck();
			});
		}
		_getPath(controlName) {
			return this._parent ? controlPath(controlName, this._parent) : [controlName];
		}
	}
	_NgModel = NgModel;
	_defineProperty(NgModel, "ngAcceptInputType_isDisabled", void 0);
	_defineProperty(NgModel, "ɵfac", function NgModel_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _NgModel)(ɵɵdirectiveInject(ControlContainer, 9), ɵɵdirectiveInject(NG_VALIDATORS, 10), ɵɵdirectiveInject(NG_ASYNC_VALIDATORS, 10), ɵɵdirectiveInject(NG_VALUE_ACCESSOR, 10), ɵɵdirectiveInject(ChangeDetectorRef, 8), ɵɵdirectiveInject(CALL_SET_DISABLED_STATE, 8), ɵɵdirectiveInject(Injector, 8), ɵɵdirectiveInject(Renderer2, 8));
	});
	_defineProperty(NgModel, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _NgModel,
		selectors: [[
			"",
			"ngModel",
			"",
			3,
			"formControlName",
			"",
			3,
			"formControl",
			""
		]],
		inputs: {
			name: "name",
			isDisabled: [
				0,
				"disabled",
				"isDisabled"
			],
			model: [
				0,
				"ngModel",
				"model"
			],
			options: [
				0,
				"ngModelOptions",
				"options"
			]
		},
		outputs: { update: "ngModelChange" },
		exportAs: ["ngModel"],
		standalone: false,
		features: [
			ɵɵProvidersFeature([formControlBinding$1, NG_CONTROL_INTEGRATION_PROVIDER]),
			ɵɵInheritDefinitionFeature,
			ɵɵNgOnChangesFeature,
			ɵɵControlFeature(null)
		]
	}));
	return NgModel;
})();
var ɵNgNoValidate = /*#__PURE__*/ (() => {
	var _ɵNgNoValidate;
	class ɵNgNoValidate {}
	_ɵNgNoValidate = ɵNgNoValidate;
	_defineProperty(ɵNgNoValidate, "ɵfac", function ɵNgNoValidate_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _ɵNgNoValidate)();
	});
	_defineProperty(ɵNgNoValidate, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _ɵNgNoValidate,
		selectors: [[
			"form",
			3,
			"ngNoForm",
			"",
			3,
			"ngNativeValidate",
			""
		]],
		hostAttrs: ["novalidate", ""],
		standalone: false
	}));
	return ɵNgNoValidate;
})();
var NUMBER_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: /*#__PURE__*/ forwardRef(() => NumberValueAccessor),
	multi: true
};
var NumberValueAccessor = /*#__PURE__*/ (() => {
	var _NumberValueAccessor;
	class NumberValueAccessor extends BuiltInControlValueAccessor {
		writeValue(value) {
			const normalizedValue = value == null ? "" : value;
			this.setProperty("value", normalizedValue);
		}
		registerOnChange(fn) {
			this.onChange = (value) => {
				fn(value == "" ? null : parseFloat(value));
			};
		}
	}
	_NumberValueAccessor = NumberValueAccessor;
	_defineProperty(NumberValueAccessor, "ɵfac", /* @__PURE__ */ (() => {
		let ɵNumberValueAccessor_BaseFactory;
		return function NumberValueAccessor_Factory(__ngFactoryType__) {
			return (ɵNumberValueAccessor_BaseFactory || (ɵNumberValueAccessor_BaseFactory = ɵɵgetInheritedFactory(_NumberValueAccessor)))(__ngFactoryType__ || _NumberValueAccessor);
		};
	})());
	_defineProperty(NumberValueAccessor, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _NumberValueAccessor,
		selectors: [
			[
				"input",
				"type",
				"number",
				"formControlName",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"input",
				"type",
				"number",
				"formControl",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"input",
				"type",
				"number",
				"ngModel",
				"",
				3,
				"ngNoCva",
				""
			]
		],
		hostBindings: function NumberValueAccessor_HostBindings(rf, ctx) {
			if (rf & 1) ɵɵlistener("input", function NumberValueAccessor_input_HostBindingHandler($event) {
				return ctx.onChange($event.target.value);
			})("blur", function NumberValueAccessor_blur_HostBindingHandler() {
				return ctx.onTouched();
			});
		},
		standalone: false,
		features: [ɵɵProvidersFeature([NUMBER_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
	}));
	return NumberValueAccessor;
})();
var RADIO_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: /*#__PURE__*/ forwardRef(() => RadioControlValueAccessor),
	multi: true
};
var RadioControlRegistry = /*#__PURE__*/ (() => {
	var _RadioControlRegistry;
	class RadioControlRegistry {
		constructor() {
			_defineProperty(this, "_accessors", []);
		}
		add(control, accessor) {
			this._accessors.push([control, accessor]);
		}
		remove(accessor) {
			for (let i = this._accessors.length - 1; i >= 0; --i) if (this._accessors[i][1] === accessor) {
				this._accessors.splice(i, 1);
				return;
			}
		}
		select(accessor) {
			this._accessors.forEach((c) => {
				if (this._isSameGroup(c, accessor) && c[1] !== accessor) c[1].fireUncheck(accessor.value);
			});
		}
		_isSameGroup(controlPair, accessor) {
			if (!controlPair[0].control) return false;
			return controlPair[0]._parent === accessor._control._parent && controlPair[1].name === accessor.name;
		}
	}
	_RadioControlRegistry = RadioControlRegistry;
	_defineProperty(RadioControlRegistry, "ɵfac", function RadioControlRegistry_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _RadioControlRegistry)();
	});
	_defineProperty(RadioControlRegistry, "ɵprov", /* @__PURE__ */ ɵɵdefineService({
		token: _RadioControlRegistry,
		factory: _RadioControlRegistry.ɵfac
	}));
	return RadioControlRegistry;
})();
var RadioControlValueAccessor = /*#__PURE__*/ (() => {
	var _RadioControlValueAccessor;
	class RadioControlValueAccessor extends BuiltInControlValueAccessor {
		constructor(renderer, elementRef, _registry, _injector) {
			super(renderer, elementRef);
			_defineProperty(this, "_registry", void 0);
			_defineProperty(this, "_injector", void 0);
			_defineProperty(this, "_state", void 0);
			_defineProperty(this, "_control", void 0);
			_defineProperty(this, "_fn", void 0);
			_defineProperty(this, "setDisabledStateFired", false);
			_defineProperty(this, "onChange", () => {});
			_defineProperty(this, "name", void 0);
			_defineProperty(this, "formControlName", void 0);
			_defineProperty(this, "value", void 0);
			_defineProperty(this, "callSetDisabledState", inject(CALL_SET_DISABLED_STATE, { optional: true }) ?? setDisabledStateDefault);
			this._registry = _registry;
			this._injector = _injector;
		}
		ngOnChanges(changes) {
			const control = this._control?.control;
			if (changes["value"] && control) this.writeValue(control.value);
		}
		ngOnInit() {
			this._control = this._injector.get(NgControl);
			this._checkName();
			this._registry.add(this._control, this);
		}
		ngOnDestroy() {
			this._registry.remove(this);
		}
		writeValue(value) {
			this._state = value === this.value;
			this.setProperty("checked", this._state);
		}
		registerOnChange(fn) {
			this._fn = fn;
			this.onChange = () => {
				fn(this.value);
				this._registry.select(this);
			};
		}
		setDisabledState(isDisabled) {
			if (this.setDisabledStateFired || isDisabled || this.callSetDisabledState === "whenDisabledForLegacyCode") this.setProperty("disabled", isDisabled);
			this.setDisabledStateFired = true;
		}
		fireUncheck(value) {
			this.writeValue(value);
		}
		_checkName() {
			if (this.name && this.formControlName && this.name !== this.formControlName && false);
			if (!this.name && this.formControlName) this.name = this.formControlName;
		}
	}
	_RadioControlValueAccessor = RadioControlValueAccessor;
	_defineProperty(RadioControlValueAccessor, "ɵfac", function RadioControlValueAccessor_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _RadioControlValueAccessor)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(RadioControlRegistry), ɵɵdirectiveInject(Injector));
	});
	_defineProperty(RadioControlValueAccessor, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _RadioControlValueAccessor,
		selectors: [
			[
				"input",
				"type",
				"radio",
				"formControlName",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"input",
				"type",
				"radio",
				"formControl",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"input",
				"type",
				"radio",
				"ngModel",
				"",
				3,
				"ngNoCva",
				""
			]
		],
		hostBindings: function RadioControlValueAccessor_HostBindings(rf, ctx) {
			if (rf & 1) ɵɵlistener("change", function RadioControlValueAccessor_change_HostBindingHandler() {
				return ctx.onChange();
			})("blur", function RadioControlValueAccessor_blur_HostBindingHandler() {
				return ctx.onTouched();
			});
		},
		inputs: {
			name: "name",
			formControlName: "formControlName",
			value: "value"
		},
		standalone: false,
		features: [
			ɵɵProvidersFeature([RADIO_VALUE_ACCESSOR]),
			ɵɵInheritDefinitionFeature,
			ɵɵNgOnChangesFeature
		]
	}));
	return RadioControlValueAccessor;
})();
var RANGE_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: /*#__PURE__*/ forwardRef(() => RangeValueAccessor),
	multi: true
};
var RangeValueAccessor = /*#__PURE__*/ (() => {
	var _RangeValueAccessor;
	class RangeValueAccessor extends BuiltInControlValueAccessor {
		writeValue(value) {
			this.setProperty("value", parseFloat(value));
		}
		registerOnChange(fn) {
			this.onChange = (value) => {
				fn(value == "" ? null : parseFloat(value));
			};
		}
	}
	_RangeValueAccessor = RangeValueAccessor;
	_defineProperty(RangeValueAccessor, "ɵfac", /* @__PURE__ */ (() => {
		let ɵRangeValueAccessor_BaseFactory;
		return function RangeValueAccessor_Factory(__ngFactoryType__) {
			return (ɵRangeValueAccessor_BaseFactory || (ɵRangeValueAccessor_BaseFactory = ɵɵgetInheritedFactory(_RangeValueAccessor)))(__ngFactoryType__ || _RangeValueAccessor);
		};
	})());
	_defineProperty(RangeValueAccessor, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _RangeValueAccessor,
		selectors: [
			[
				"input",
				"type",
				"range",
				"formControlName",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"input",
				"type",
				"range",
				"formControl",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"input",
				"type",
				"range",
				"ngModel",
				"",
				3,
				"ngNoCva",
				""
			]
		],
		hostBindings: function RangeValueAccessor_HostBindings(rf, ctx) {
			if (rf & 1) ɵɵlistener("change", function RangeValueAccessor_change_HostBindingHandler($event) {
				return ctx.onChange($event.target.value);
			})("input", function RangeValueAccessor_input_HostBindingHandler($event) {
				return ctx.onChange($event.target.value);
			})("blur", function RangeValueAccessor_blur_HostBindingHandler() {
				return ctx.onTouched();
			});
		},
		standalone: false,
		features: [ɵɵProvidersFeature([RANGE_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
	}));
	return RangeValueAccessor;
})();
var SELECT_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: /*#__PURE__*/ forwardRef(() => SelectControlValueAccessor),
	multi: true
};
function _buildValueString$1(id, value) {
	if (id == null) return `${value}`;
	if (value && typeof value === "object") value = "Object";
	return `${id}: ${value}`.slice(0, 50);
}
function _extractId$1(valueString) {
	return valueString.split(":")[0];
}
var SelectControlValueAccessor = /*#__PURE__*/ (() => {
	var _SelectControlValueAccessor;
	class SelectControlValueAccessor extends BuiltInControlValueAccessor {
		constructor(..._args13) {
			super(..._args13);
			_defineProperty(this, "value", void 0);
			_defineProperty(this, "_optionMap", /* @__PURE__ */ new Map());
			_defineProperty(this, "_idCounter", 0);
			_defineProperty(this, "_compareWith", Object.is);
			_defineProperty(this, "appRefInjector", inject(ApplicationRef).injector);
			_defineProperty(this, "destroyRef", inject(DestroyRef));
			_defineProperty(this, "cdr", inject(ChangeDetectorRef));
			_defineProperty(this, "_queuedWrite", false);
		}
		set compareWith(fn) {
			this._compareWith = fn;
		}
		_writeValueAfterRender() {
			if (this._queuedWrite || this.appRefInjector.destroyed) return;
			this._queuedWrite = true;
			afterNextRender({ write: () => {
				if (this.destroyRef.destroyed) return;
				this._queuedWrite = false;
				this.writeValue(this.value);
			} }, { injector: this.appRefInjector });
		}
		writeValue(value) {
			this.cdr.markForCheck();
			this.value = value;
			const valueString = _buildValueString$1(this._getOptionId(value), value);
			this.setProperty("value", valueString);
		}
		registerOnChange(fn) {
			this.onChange = (valueString) => {
				this.value = this._getOptionValue(valueString);
				fn(this.value);
			};
		}
		_registerOption() {
			return (this._idCounter++).toString();
		}
		_getOptionId(value) {
			for (const id of this._optionMap.keys()) if (this._compareWith(this._optionMap.get(id), value)) return id;
			return null;
		}
		_getOptionValue(valueString) {
			const id = _extractId$1(valueString);
			return this._optionMap.has(id) ? this._optionMap.get(id) : valueString;
		}
	}
	_SelectControlValueAccessor = SelectControlValueAccessor;
	_defineProperty(SelectControlValueAccessor, "ɵfac", /* @__PURE__ */ (() => {
		let ɵSelectControlValueAccessor_BaseFactory;
		return function SelectControlValueAccessor_Factory(__ngFactoryType__) {
			return (ɵSelectControlValueAccessor_BaseFactory || (ɵSelectControlValueAccessor_BaseFactory = ɵɵgetInheritedFactory(_SelectControlValueAccessor)))(__ngFactoryType__ || _SelectControlValueAccessor);
		};
	})());
	_defineProperty(SelectControlValueAccessor, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _SelectControlValueAccessor,
		selectors: [
			[
				"select",
				"formControlName",
				"",
				3,
				"multiple",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"select",
				"formControl",
				"",
				3,
				"multiple",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"select",
				"ngModel",
				"",
				3,
				"multiple",
				"",
				3,
				"ngNoCva",
				""
			]
		],
		hostBindings: function SelectControlValueAccessor_HostBindings(rf, ctx) {
			if (rf & 1) ɵɵlistener("change", function SelectControlValueAccessor_change_HostBindingHandler($event) {
				return ctx.onChange($event.target.value);
			})("blur", function SelectControlValueAccessor_blur_HostBindingHandler() {
				return ctx.onTouched();
			});
		},
		inputs: { compareWith: "compareWith" },
		standalone: false,
		features: [ɵɵProvidersFeature([SELECT_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
	}));
	return SelectControlValueAccessor;
})();
var NgSelectOption = /*#__PURE__*/ (() => {
	var _NgSelectOption;
	class NgSelectOption {
		constructor(_element, _renderer, _select) {
			_defineProperty(this, "_element", void 0);
			_defineProperty(this, "_renderer", void 0);
			_defineProperty(this, "_select", void 0);
			_defineProperty(this, "id", void 0);
			this._element = _element;
			this._renderer = _renderer;
			this._select = _select;
			if (this._select) this.id = this._select._registerOption();
		}
		set ngValue(value) {
			if (this._select == null) return;
			this._select._optionMap.set(this.id, value);
			this._setElementValue(_buildValueString$1(this.id, value));
			this._select._writeValueAfterRender();
		}
		set value(value) {
			this._setElementValue(value);
			this._select?._writeValueAfterRender();
		}
		_setElementValue(value) {
			this._renderer.setProperty(this._element.nativeElement, "value", value);
		}
		ngOnDestroy() {
			this._select?._optionMap.delete(this.id);
			this._select?._writeValueAfterRender();
		}
	}
	_NgSelectOption = NgSelectOption;
	_defineProperty(NgSelectOption, "ɵfac", function NgSelectOption_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _NgSelectOption)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(SelectControlValueAccessor, 9));
	});
	_defineProperty(NgSelectOption, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _NgSelectOption,
		selectors: [["option"]],
		inputs: {
			ngValue: "ngValue",
			value: "value"
		},
		standalone: false
	}));
	return NgSelectOption;
})();
var SELECT_MULTIPLE_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: /*#__PURE__*/ forwardRef(() => SelectMultipleControlValueAccessor),
	multi: true
};
function _buildValueString(id, value) {
	if (id == null) return `${value}`;
	if (typeof value === "string") value = `'${value}'`;
	if (value && typeof value === "object") value = "Object";
	return `${id}: ${value}`.slice(0, 50);
}
function _extractId(valueString) {
	return valueString.split(":")[0];
}
var SelectMultipleControlValueAccessor = /*#__PURE__*/ (() => {
	var _SelectMultipleControlValueAccessor;
	class SelectMultipleControlValueAccessor extends BuiltInControlValueAccessor {
		constructor(..._args14) {
			super(..._args14);
			_defineProperty(this, "value", void 0);
			_defineProperty(this, "_optionMap", /* @__PURE__ */ new Map());
			_defineProperty(this, "_idCounter", 0);
			_defineProperty(this, "_compareWith", Object.is);
		}
		set compareWith(fn) {
			this._compareWith = fn;
		}
		writeValue(value) {
			this.value = value;
			let optionSelectedStateSetter;
			if (Array.isArray(value)) {
				const ids = value.map((v) => this._getOptionId(v));
				optionSelectedStateSetter = (opt, id) => {
					opt._setSelected(ids.indexOf(id) > -1);
				};
			} else optionSelectedStateSetter = (opt) => {
				opt._setSelected(false);
			};
			this._optionMap.forEach(optionSelectedStateSetter);
		}
		registerOnChange(fn) {
			this.onChange = (element) => {
				const selected = [];
				const selectedOptions = element.selectedOptions;
				if (selectedOptions !== void 0) {
					const options = selectedOptions;
					for (let i = 0; i < options.length; i++) {
						const opt = options[i];
						const val = this._getOptionValue(opt.value);
						selected.push(val);
					}
				} else {
					const options = element.options;
					for (let i = 0; i < options.length; i++) {
						const opt = options[i];
						if (opt.selected) {
							const val = this._getOptionValue(opt.value);
							selected.push(val);
						}
					}
				}
				this.value = selected;
				fn(selected);
			};
		}
		_registerOption(value) {
			const id = (this._idCounter++).toString();
			this._optionMap.set(id, value);
			return id;
		}
		_getOptionId(value) {
			for (const id of this._optionMap.keys()) if (this._compareWith(this._optionMap.get(id)._value, value)) return id;
			return null;
		}
		_getOptionValue(valueString) {
			const id = _extractId(valueString);
			return this._optionMap.has(id) ? this._optionMap.get(id)._value : valueString;
		}
	}
	_SelectMultipleControlValueAccessor = SelectMultipleControlValueAccessor;
	_defineProperty(SelectMultipleControlValueAccessor, "ɵfac", /* @__PURE__ */ (() => {
		let ɵSelectMultipleControlValueAccessor_BaseFactory;
		return function SelectMultipleControlValueAccessor_Factory(__ngFactoryType__) {
			return (ɵSelectMultipleControlValueAccessor_BaseFactory || (ɵSelectMultipleControlValueAccessor_BaseFactory = ɵɵgetInheritedFactory(_SelectMultipleControlValueAccessor)))(__ngFactoryType__ || _SelectMultipleControlValueAccessor);
		};
	})());
	_defineProperty(SelectMultipleControlValueAccessor, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _SelectMultipleControlValueAccessor,
		selectors: [
			[
				"select",
				"multiple",
				"",
				"formControlName",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"select",
				"multiple",
				"",
				"formControl",
				"",
				3,
				"ngNoCva",
				""
			],
			[
				"select",
				"multiple",
				"",
				"ngModel",
				"",
				3,
				"ngNoCva",
				""
			]
		],
		hostBindings: function SelectMultipleControlValueAccessor_HostBindings(rf, ctx) {
			if (rf & 1) ɵɵlistener("change", function SelectMultipleControlValueAccessor_change_HostBindingHandler($event) {
				return ctx.onChange($event.target);
			})("blur", function SelectMultipleControlValueAccessor_blur_HostBindingHandler() {
				return ctx.onTouched();
			});
		},
		inputs: { compareWith: "compareWith" },
		standalone: false,
		features: [ɵɵProvidersFeature([SELECT_MULTIPLE_VALUE_ACCESSOR]), ɵɵInheritDefinitionFeature]
	}));
	return SelectMultipleControlValueAccessor;
})();
var ɵNgSelectMultipleOption = /*#__PURE__*/ (() => {
	var _ɵNgSelectMultipleOption;
	class ɵNgSelectMultipleOption {
		constructor(_element, _renderer, _select) {
			_defineProperty(this, "_element", void 0);
			_defineProperty(this, "_renderer", void 0);
			_defineProperty(this, "_select", void 0);
			_defineProperty(this, "id", void 0);
			_defineProperty(this, "_value", void 0);
			this._element = _element;
			this._renderer = _renderer;
			this._select = _select;
			if (this._select) this.id = this._select._registerOption(this);
		}
		set ngValue(value) {
			if (this._select == null) return;
			this._value = value;
			this._setElementValue(_buildValueString(this.id, value));
			this._select.writeValue(this._select.value);
		}
		set value(value) {
			if (this._select) {
				this._value = value;
				this._setElementValue(_buildValueString(this.id, value));
				this._select.writeValue(this._select.value);
			} else this._setElementValue(value);
		}
		_setElementValue(value) {
			this._renderer.setProperty(this._element.nativeElement, "value", value);
		}
		_setSelected(selected) {
			this._renderer.setProperty(this._element.nativeElement, "selected", selected);
		}
		ngOnDestroy() {
			if (this._select) {
				this._select._optionMap.delete(this.id);
				this._select.writeValue(this._select.value);
			}
		}
	}
	_ɵNgSelectMultipleOption = ɵNgSelectMultipleOption;
	_defineProperty(ɵNgSelectMultipleOption, "ɵfac", function ɵNgSelectMultipleOption_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _ɵNgSelectMultipleOption)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(SelectMultipleControlValueAccessor, 9));
	});
	_defineProperty(ɵNgSelectMultipleOption, "ɵdir", /* @__PURE__ */ ɵɵdefineDirective({
		type: _ɵNgSelectMultipleOption,
		selectors: [["option"]],
		inputs: {
			ngValue: "ngValue",
			value: "value"
		},
		standalone: false
	}));
	return ɵNgSelectMultipleOption;
})();
var ɵInternalFormsSharedModule = /*#__PURE__*/ (() => {
	var _ɵInternalFormsSharedModule;
	class ɵInternalFormsSharedModule {}
	_ɵInternalFormsSharedModule = ɵInternalFormsSharedModule;
	_defineProperty(ɵInternalFormsSharedModule, "ɵfac", function ɵInternalFormsSharedModule_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _ɵInternalFormsSharedModule)();
	});
	_defineProperty(ɵInternalFormsSharedModule, "ɵmod", /* @__PURE__ */ ɵɵdefineNgModule({
		type: _ɵInternalFormsSharedModule,
		declarations: [
			ɵNgNoValidate,
			NgSelectOption,
			ɵNgSelectMultipleOption,
			DefaultValueAccessor,
			NumberValueAccessor,
			RangeValueAccessor,
			CheckboxControlValueAccessor,
			SelectControlValueAccessor,
			SelectMultipleControlValueAccessor,
			RadioControlValueAccessor,
			NgControlStatus,
			NgControlStatusGroup,
			RequiredValidator,
			MinLengthValidator,
			MaxLengthValidator,
			PatternValidator,
			CheckboxRequiredValidator,
			EmailValidator,
			MinValidator,
			MaxValidator
		],
		exports: [
			ɵNgNoValidate,
			NgSelectOption,
			ɵNgSelectMultipleOption,
			DefaultValueAccessor,
			NumberValueAccessor,
			RangeValueAccessor,
			CheckboxControlValueAccessor,
			SelectControlValueAccessor,
			SelectMultipleControlValueAccessor,
			RadioControlValueAccessor,
			NgControlStatus,
			NgControlStatusGroup,
			RequiredValidator,
			MinLengthValidator,
			MaxLengthValidator,
			PatternValidator,
			CheckboxRequiredValidator,
			EmailValidator,
			MinValidator,
			MaxValidator
		]
	}));
	_defineProperty(ɵInternalFormsSharedModule, "ɵinj", /* @__PURE__ */ ɵɵdefineInjector({}));
	return ɵInternalFormsSharedModule;
})();
var FormsModule = /*#__PURE__*/ (() => {
	var _FormsModule;
	class FormsModule {
		static withConfig(opts) {
			return {
				ngModule: FormsModule,
				providers: [{
					provide: CALL_SET_DISABLED_STATE,
					useValue: opts.callSetDisabledState ?? setDisabledStateDefault
				}]
			};
		}
	}
	_FormsModule = FormsModule;
	_defineProperty(FormsModule, "ɵfac", function FormsModule_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _FormsModule)();
	});
	_defineProperty(FormsModule, "ɵmod", /* @__PURE__ */ ɵɵdefineNgModule({
		type: _FormsModule,
		declarations: [
			NgModel,
			NgModelGroup,
			NgForm
		],
		exports: [
			ɵInternalFormsSharedModule,
			NgModel,
			NgModelGroup,
			NgForm
		]
	}));
	_defineProperty(FormsModule, "ɵinj", /* @__PURE__ */ ɵɵdefineInjector({ imports: [ɵInternalFormsSharedModule] }));
	return FormsModule;
})();
//#endregion
export { NgForm as a, compile as c, NgControlStatusGroup as i, FormsModule as n, NgModel as o, NgControlStatus as r, ɵNgNoValidate as s, DefaultValueAccessor as t };
