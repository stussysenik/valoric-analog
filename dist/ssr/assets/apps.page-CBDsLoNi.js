import { Bn as signal, Gn as ɵɵrestoreView, Lt as ɵɵlistener, Mt as ɵɵelementEnd, Nt as ɵɵelementStart, Ot as ɵɵelement, Pn as inject, Pt as ɵɵgetCurrentView, Wn as ɵɵresetView, Xt as ɵɵrepeaterCreate, Yt as ɵɵrepeater, an as ɵɵtextInterpolate, ht as ɵɵconditionalCreate, in as ɵɵtext, mt as ɵɵconditional, on as ɵɵtextInterpolate1, sn as ɵɵtextInterpolate2, ut as ɵɵadvance, vt as ɵɵdefineComponent, zt as ɵɵnextContext } from "./_platform_location-chunk-DjrY4ytM.js";
import { t as CommonModule } from "./_common_module-chunk-BegKfmlS.js";
import { n as HttpClient, t as RouterLink } from "../main.server.js";
//#region src/app/pages/apps.page.ts
var _AppsPage;
var _forTrack0 = ($index, $item) => $item.id;
function AppsPage_Conditional_13_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 8);
		ɵɵelement(1, "div", 13)(2, "div", 13)(3, "div", 13);
		ɵɵelementEnd();
	}
}
function AppsPage_Conditional_14_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 9)(1, "div", 14);
		ɵɵtext(2, "◇");
		ɵɵelementEnd();
		ɵɵelementStart(3, "p", 15);
		ɵɵtext(4, "No apps yet");
		ɵɵelementEnd();
		ɵɵelementStart(5, "p", 16);
		ɵɵtext(6, "Create your first page to see it here.");
		ɵɵelementEnd();
		ɵɵelementStart(7, "a", 7);
		ɵɵtext(8, "Get Started");
		ɵɵelementEnd()();
	}
}
function AppsPage_Conditional_15_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 18);
		ɵɵlistener("click", function AppsPage_Conditional_15_For_2_Template_div_click_0_listener() {
			const app_r2 = ɵɵrestoreView(_r1).$implicit;
			const ctx_r2 = ɵɵnextContext(2);
			return ɵɵresetView(ctx_r2.openApp(app_r2));
		});
		ɵɵelementStart(1, "div", 19)(2, "span", 20);
		ɵɵtext(3);
		ɵɵelementEnd();
		ɵɵelementStart(4, "span", 21);
		ɵɵtext(5);
		ɵɵelementEnd()();
		ɵɵelementStart(6, "div", 22)(7, "p", 23);
		ɵɵtext(8);
		ɵɵelementEnd();
		ɵɵelementStart(9, "div", 24)(10, "span");
		ɵɵtext(11);
		ɵɵelementEnd();
		ɵɵelementStart(12, "span", 25);
		ɵɵtext(13, "·");
		ɵɵelementEnd();
		ɵɵelementStart(14, "span");
		ɵɵtext(15);
		ɵɵelementEnd();
		ɵɵelementStart(16, "span", 25);
		ɵɵtext(17, "·");
		ɵɵelementEnd();
		ɵɵelementStart(18, "span");
		ɵɵtext(19);
		ɵɵelementEnd()()();
		ɵɵelementStart(20, "div", 26)(21, "span", 27);
		ɵɵtext(22);
		ɵɵelementEnd();
		ɵɵelementStart(23, "button", 28);
		ɵɵlistener("click.stop", function AppsPage_Conditional_15_For_2_Template_button_click_stop_23_listener() {
			const app_r2 = ɵɵrestoreView(_r1).$implicit;
			const ctx_r2 = ɵɵnextContext(2);
			return ɵɵresetView(ctx_r2.deleteApp(app_r2.id));
		});
		ɵɵtext(24, "×");
		ɵɵelementEnd()()();
	}
	if (rf & 2) {
		const app_r2 = ctx.$implicit;
		const ctx_r2 = ɵɵnextContext(2);
		ɵɵadvance(3);
		ɵɵtextInterpolate(app_r2.name);
		ɵɵadvance(2);
		ɵɵtextInterpolate(app_r2.archetype);
		ɵɵadvance(3);
		ɵɵtextInterpolate(app_r2.intent);
		ɵɵadvance(3);
		ɵɵtextInterpolate1("", app_r2.node_count, " nodes");
		ɵɵadvance(4);
		ɵɵtextInterpolate(ctx_r2.formatBytes(app_r2.byte_size));
		ɵɵadvance(4);
		ɵɵtextInterpolate(ctx_r2.formatTime(app_r2.created_at));
		ɵɵadvance(3);
		ɵɵtextInterpolate(app_r2.generated_ms ? app_r2.generated_ms + "ms" : "");
	}
}
function AppsPage_Conditional_15_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 10);
		ɵɵrepeaterCreate(1, AppsPage_Conditional_15_For_2_Template, 25, 7, "div", 17, _forTrack0);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r2 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵrepeater(ctx_r2.apps());
	}
}
var AppsPage = class {
	constructor() {
		this.http = inject(HttpClient);
		this.apps = signal([], ...[]);
		this.loading = signal(true, ...[]);
	}
	ngOnInit() {
		this.loadApps();
	}
	loadApps() {
		this.http.get("/api/apps?limit=100").subscribe({
			next: (data) => this.apps.set(data ?? []),
			error: () => this.apps.set([]),
			complete: () => this.loading.set(false)
		});
	}
	openApp(app) {
		window.location.href = `/cms?app=${app.id}`;
	}
	deleteApp(id) {
		if (!confirm("Delete this app?")) return;
		this.http.delete(`/api/apps/${id}`).subscribe({
			next: () => this.apps.update((a) => a.filter((x) => x.id !== id)),
			error: () => {}
		});
	}
	formatBytes(bytes) {
		if (!bytes) return "—";
		if (bytes < 1024) return `${bytes} B`;
		return `${(bytes / 1024).toFixed(1)} KB`;
	}
	formatTime(ts) {
		const diff = Date.now() - ts;
		if (diff < 6e4) return "just now";
		if (diff < 36e5) return `${Math.floor(diff / 6e4)}m ago`;
		if (diff < 864e5) return `${Math.floor(diff / 36e5)}h ago`;
		return new Date(ts).toLocaleDateString("en-US", {
			month: "short",
			day: "numeric"
		});
	}
};
_AppsPage = AppsPage;
_AppsPage.ɵfac = function AppsPage_Factory(__ngFactoryType__) {
	return new (__ngFactoryType__ || _AppsPage)();
};
_AppsPage.ɵcmp = /*@__PURE__*/ ɵɵdefineComponent({
	type: _AppsPage,
	selectors: [["app-apps"]],
	decls: 23,
	vars: 3,
	consts: [
		[1, "apps-page"],
		[1, "apps-header"],
		[
			"routerLink",
			"/",
			1,
			"apps-brand"
		],
		[1, "brand-mark"],
		[1, "brand-name"],
		[1, "apps-title"],
		[1, "apps-sub"],
		[
			"routerLink",
			"/cms",
			1,
			"apps-cta"
		],
		[1, "apps-loading"],
		[1, "apps-empty"],
		[1, "apps-grid"],
		[1, "apps-footer"],
		[1, "dot"],
		[1, "loading-dot"],
		[1, "empty-icon"],
		[1, "empty-title"],
		[1, "empty-sub"],
		[1, "app-card"],
		[
			1,
			"app-card",
			3,
			"click"
		],
		[1, "app-card-header"],
		[1, "app-name"],
		[1, "app-archetype"],
		[1, "app-card-body"],
		[1, "app-intent"],
		[1, "app-meta"],
		[1, "meta-dot"],
		[1, "app-card-footer"],
		[1, "app-gen-time"],
		[
			"title",
			"Delete",
			1,
			"app-delete",
			3,
			"click.stop"
		]
	],
	template: function AppsPage_Template(rf, ctx) {
		if (rf & 1) {
			ɵɵelementStart(0, "div", 0)(1, "header", 1)(2, "a", 2)(3, "span", 3);
			ɵɵtext(4, "◇");
			ɵɵelementEnd();
			ɵɵelementStart(5, "span", 4);
			ɵɵtext(6, "Valoric");
			ɵɵelementEnd()();
			ɵɵelementStart(7, "h1", 5);
			ɵɵtext(8, "Generated Apps");
			ɵɵelementEnd();
			ɵɵelementStart(9, "p", 6);
			ɵɵtext(10, "Every page created in this session. Stored locally, exportable as static HTML.");
			ɵɵelementEnd();
			ɵɵelementStart(11, "a", 7);
			ɵɵtext(12, "+ Create New");
			ɵɵelementEnd()();
			ɵɵconditionalCreate(13, AppsPage_Conditional_13_Template, 4, 0, "div", 8)(14, AppsPage_Conditional_14_Template, 9, 0, "div", 9)(15, AppsPage_Conditional_15_Template, 3, 0, "div", 10);
			ɵɵelementStart(16, "footer", 11)(17, "span");
			ɵɵtext(18);
			ɵɵelementEnd();
			ɵɵelementStart(19, "span", 12);
			ɵɵtext(20, "·");
			ɵɵelementEnd();
			ɵɵelementStart(21, "span");
			ɵɵtext(22, "Valoric v0.1");
			ɵɵelementEnd()()();
		}
		if (rf & 2) {
			ɵɵadvance(13);
			ɵɵconditional(ctx.loading() ? 13 : ctx.apps().length === 0 ? 14 : 15);
			ɵɵadvance(5);
			ɵɵtextInterpolate2("", ctx.apps().length, " app", ctx.apps().length !== 1 ? "s" : "");
		}
	},
	dependencies: [CommonModule, RouterLink],
	encapsulation: 2
});
//#endregion
export { AppsPage as default };
