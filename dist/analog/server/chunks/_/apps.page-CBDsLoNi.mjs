import { i as inject, H as HttpClient, s as signal, ɵ as __defineComponent, R as RouterLink, b as __elementStart, c as __text, d as __elementEnd, e as __conditionalCreate, f as __advance, g as __conditional, h as __textInterpolate2, j as __repeaterCreate, k as __nextContext, l as __repeater, m as __element, n as __getCurrentView, o as __listener, p as __restoreView, q as __resetView, r as __textInterpolate, t as __textInterpolate1 } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
import { C as CommonModule } from './_common_module-chunk-BegKfmlS.mjs';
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

var _AppsPage;
var _forTrack0 = ($index, $item) => $item.id;
function AppsPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 8);
    __element(1, "div", 13)(2, "div", 13)(3, "div", 13);
    __elementEnd();
  }
}
function AppsPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 9)(1, "div", 14);
    __text(2, "\u25C7");
    __elementEnd();
    __elementStart(3, "p", 15);
    __text(4, "No apps yet");
    __elementEnd();
    __elementStart(5, "p", 16);
    __text(6, "Create your first page to see it here.");
    __elementEnd();
    __elementStart(7, "a", 7);
    __text(8, "Get Started");
    __elementEnd()();
  }
}
function AppsPage_Conditional_15_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementStart(0, "div", 18);
    __listener("click", function AppsPage_Conditional_15_For_2_Template_div_click_0_listener() {
      const app_r2 = __restoreView(_r1).$implicit;
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.openApp(app_r2));
    });
    __elementStart(1, "div", 19)(2, "span", 20);
    __text(3);
    __elementEnd();
    __elementStart(4, "span", 21);
    __text(5);
    __elementEnd()();
    __elementStart(6, "div", 22)(7, "p", 23);
    __text(8);
    __elementEnd();
    __elementStart(9, "div", 24)(10, "span");
    __text(11);
    __elementEnd();
    __elementStart(12, "span", 25);
    __text(13, "\xB7");
    __elementEnd();
    __elementStart(14, "span");
    __text(15);
    __elementEnd();
    __elementStart(16, "span", 25);
    __text(17, "\xB7");
    __elementEnd();
    __elementStart(18, "span");
    __text(19);
    __elementEnd()()();
    __elementStart(20, "div", 26)(21, "span", 27);
    __text(22);
    __elementEnd();
    __elementStart(23, "button", 28);
    __listener("click.stop", function AppsPage_Conditional_15_For_2_Template_button_click_stop_23_listener() {
      const app_r2 = __restoreView(_r1).$implicit;
      const ctx_r2 = __nextContext(2);
      return __resetView(ctx_r2.deleteApp(app_r2.id));
    });
    __text(24, "\xD7");
    __elementEnd()()();
  }
  if (rf & 2) {
    const app_r2 = ctx.$implicit;
    const ctx_r2 = __nextContext(2);
    __advance(3);
    __textInterpolate(app_r2.name);
    __advance(2);
    __textInterpolate(app_r2.archetype);
    __advance(3);
    __textInterpolate(app_r2.intent);
    __advance(3);
    __textInterpolate1("", app_r2.node_count, " nodes");
    __advance(4);
    __textInterpolate(ctx_r2.formatBytes(app_r2.byte_size));
    __advance(4);
    __textInterpolate(ctx_r2.formatTime(app_r2.created_at));
    __advance(3);
    __textInterpolate(app_r2.generated_ms ? app_r2.generated_ms + "ms" : "");
  }
}
function AppsPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 10);
    __repeaterCreate(1, AppsPage_Conditional_15_For_2_Template, 25, 7, "div", 17, _forTrack0);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = __nextContext();
    __advance();
    __repeater(ctx_r2.apps());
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
      next: (data) => this.apps.set(data != null ? data : []),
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
      error: () => {
      }
    });
  }
  formatBytes(bytes) {
    if (!bytes) return "\u2014";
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
_AppsPage.\u0275fac = function AppsPage_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppsPage)();
};
_AppsPage.\u0275cmp = /* @__PURE__ */ __defineComponent({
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
      __elementStart(0, "div", 0)(1, "header", 1)(2, "a", 2)(3, "span", 3);
      __text(4, "\u25C7");
      __elementEnd();
      __elementStart(5, "span", 4);
      __text(6, "Valoric");
      __elementEnd()();
      __elementStart(7, "h1", 5);
      __text(8, "Generated Apps");
      __elementEnd();
      __elementStart(9, "p", 6);
      __text(10, "Every page created in this session. Stored locally, exportable as static HTML.");
      __elementEnd();
      __elementStart(11, "a", 7);
      __text(12, "+ Create New");
      __elementEnd()();
      __conditionalCreate(13, AppsPage_Conditional_13_Template, 4, 0, "div", 8)(14, AppsPage_Conditional_14_Template, 9, 0, "div", 9)(15, AppsPage_Conditional_15_Template, 3, 0, "div", 10);
      __elementStart(16, "footer", 11)(17, "span");
      __text(18);
      __elementEnd();
      __elementStart(19, "span", 12);
      __text(20, "\xB7");
      __elementEnd();
      __elementStart(21, "span");
      __text(22, "Valoric v0.1");
      __elementEnd()()();
    }
    if (rf & 2) {
      __advance(13);
      __conditional(ctx.loading() ? 13 : ctx.apps().length === 0 ? 14 : 15);
      __advance(5);
      __textInterpolate2("", ctx.apps().length, " app", ctx.apps().length !== 1 ? "s" : "");
    }
  },
  dependencies: [CommonModule, RouterLink],
  encapsulation: 2
});

export { AppsPage as default };
//# sourceMappingURL=apps.page-CBDsLoNi.mjs.map
