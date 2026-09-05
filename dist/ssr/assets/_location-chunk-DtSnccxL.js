import { Kn as _defineProperty, Pn as inject, Sn as InjectionToken, Un as ɵɵinject, Vn as ɵɵdefineInjectable, mn as DOCUMENT, n as PlatformLocation } from "./_platform_location-chunk-DjrY4ytM.js";
import { Subject } from "rxjs";
//#region node_modules/.pnpm/@angular+common@22.1.5_@angular+core@22.1.5_@angular+compiler@22.1.5_rxjs@7.8.2_zone.js@0.15.1__rxjs@7.8.2/node_modules/@angular/common/fesm2022/_location-chunk.mjs
/**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
function joinWithSlash(start, end) {
	if (!start) return end;
	if (!end) return start;
	if (start.endsWith("/")) return end.startsWith("/") ? start + end.slice(1) : start + end;
	return end.startsWith("/") ? start + end : `${start}/${end}`;
}
function stripTrailingSlash(url) {
	const pathEndIdx = url.search(/#|\?|$/);
	return url[pathEndIdx - 1] === "/" ? url.slice(0, pathEndIdx - 1) + url.slice(pathEndIdx) : url;
}
function normalizeQueryParams(params) {
	return params && params[0] !== "?" ? `?${params}` : params;
}
var LocationStrategy = /*#__PURE__*/ (() => {
	var _LocationStrategy;
	class LocationStrategy {
		historyGo(relativePosition) {
			throw new Error("");
		}
	}
	_LocationStrategy = LocationStrategy;
	_defineProperty(LocationStrategy, "ɵfac", function LocationStrategy_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _LocationStrategy)();
	});
	_defineProperty(LocationStrategy, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _LocationStrategy,
		factory: () => (() => inject(PathLocationStrategy))(),
		providedIn: "root"
	}));
	return LocationStrategy;
})();
var APP_BASE_HREF = /*#__PURE__*/ new InjectionToken("");
var PathLocationStrategy = /*#__PURE__*/ (() => {
	var _PathLocationStrategy;
	class PathLocationStrategy extends LocationStrategy {
		constructor(_platformLocation, href) {
			super();
			_defineProperty(this, "_platformLocation", void 0);
			_defineProperty(this, "_baseHref", void 0);
			_defineProperty(this, "_removeListenerFns", []);
			this._platformLocation = _platformLocation;
			this._baseHref = href ?? this._platformLocation.getBaseHrefFromDOM() ?? inject(DOCUMENT).location?.origin ?? "";
		}
		ngOnDestroy() {
			while (this._removeListenerFns.length) this._removeListenerFns.pop()();
		}
		onPopState(fn) {
			this._removeListenerFns.push(this._platformLocation.onPopState(fn), this._platformLocation.onHashChange(fn));
		}
		getBaseHref() {
			return this._baseHref;
		}
		prepareExternalUrl(internal) {
			return joinWithSlash(this._baseHref, internal);
		}
		path(includeHash = false) {
			const pathname = this._platformLocation.pathname + normalizeQueryParams(this._platformLocation.search);
			const hash = this._platformLocation.hash;
			return hash && includeHash ? `${pathname}${hash}` : pathname;
		}
		pushState(state, title, url, queryParams) {
			const externalUrl = this.prepareExternalUrl(url + normalizeQueryParams(queryParams));
			this._platformLocation.pushState(state, title, externalUrl);
		}
		replaceState(state, title, url, queryParams) {
			const externalUrl = this.prepareExternalUrl(url + normalizeQueryParams(queryParams));
			this._platformLocation.replaceState(state, title, externalUrl);
		}
		forward() {
			this._platformLocation.forward();
		}
		back() {
			this._platformLocation.back();
		}
		getState() {
			return this._platformLocation.getState();
		}
		historyGo(relativePosition = 0) {
			this._platformLocation.historyGo?.(relativePosition);
		}
	}
	_PathLocationStrategy = PathLocationStrategy;
	_defineProperty(PathLocationStrategy, "ɵfac", function PathLocationStrategy_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _PathLocationStrategy)(ɵɵinject(PlatformLocation), ɵɵinject(APP_BASE_HREF, 8));
	});
	_defineProperty(PathLocationStrategy, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _PathLocationStrategy,
		factory: _PathLocationStrategy.ɵfac,
		providedIn: "root"
	}));
	return PathLocationStrategy;
})();
var Location = /*#__PURE__*/ (() => {
	var _Location;
	class Location {
		constructor(locationStrategy) {
			_defineProperty(this, "_subject", new Subject());
			_defineProperty(this, "_basePath", void 0);
			_defineProperty(this, "_locationStrategy", void 0);
			_defineProperty(this, "_urlChangeListeners", []);
			_defineProperty(this, "_urlChangeSubscription", null);
			this._locationStrategy = locationStrategy;
			const baseHref = this._locationStrategy.getBaseHref();
			this._basePath = _stripOrigin(stripTrailingSlash(_stripIndexHtml(baseHref)));
			this._locationStrategy.onPopState((ev) => {
				const popStateEvent = {
					"url": this.path(true),
					"pop": true,
					"state": ev.state,
					"type": ev.type
				};
				if (ev.hasUAVisualTransition) popStateEvent.hasUAVisualTransition = true;
				this._subject.next(popStateEvent);
			});
		}
		ngOnDestroy() {
			this._urlChangeSubscription?.unsubscribe();
			this._urlChangeListeners = [];
		}
		path(includeHash = false) {
			return this.normalize(this._locationStrategy.path(includeHash));
		}
		getState() {
			return this._locationStrategy.getState();
		}
		isCurrentPathEqualTo(path, query = "") {
			return this.path() == this.normalize(path + normalizeQueryParams(query));
		}
		normalize(url) {
			return Location.stripTrailingSlash(_stripBasePath(this._basePath, _stripIndexHtml(url)));
		}
		prepareExternalUrl(url) {
			if (url && url[0] !== "/") url = "/" + url;
			return this._locationStrategy.prepareExternalUrl(url);
		}
		go(path, query = "", state = null) {
			this._locationStrategy.pushState(state, "", path, query);
			this._notifyUrlChangeListeners(this.prepareExternalUrl(path + normalizeQueryParams(query)), state);
		}
		replaceState(path, query = "", state = null) {
			this._locationStrategy.replaceState(state, "", path, query);
			this._notifyUrlChangeListeners(this.prepareExternalUrl(path + normalizeQueryParams(query)), state);
		}
		forward() {
			this._locationStrategy.forward();
		}
		back() {
			this._locationStrategy.back();
		}
		historyGo(relativePosition = 0) {
			this._locationStrategy.historyGo?.(relativePosition);
		}
		onUrlChange(fn) {
			this._urlChangeListeners.push(fn);
			this._urlChangeSubscription ?? (this._urlChangeSubscription = this.subscribe((v) => {
				this._notifyUrlChangeListeners(v.url, v.state);
			}));
			return () => {
				const fnIndex = this._urlChangeListeners.indexOf(fn);
				this._urlChangeListeners.splice(fnIndex, 1);
				if (this._urlChangeListeners.length === 0) {
					this._urlChangeSubscription?.unsubscribe();
					this._urlChangeSubscription = null;
				}
			};
		}
		_notifyUrlChangeListeners(url = "", state) {
			this._urlChangeListeners.forEach((fn) => fn(url, state));
		}
		subscribe(onNext, onThrow, onReturn) {
			return this._subject.subscribe({
				next: onNext,
				error: onThrow ?? void 0,
				complete: onReturn ?? void 0
			});
		}
	}
	_Location = Location;
	_defineProperty(Location, "normalizeQueryParams", normalizeQueryParams);
	_defineProperty(Location, "joinWithSlash", joinWithSlash);
	_defineProperty(Location, "stripTrailingSlash", stripTrailingSlash);
	_defineProperty(Location, "ɵfac", function Location_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _Location)(ɵɵinject(LocationStrategy));
	});
	_defineProperty(Location, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _Location,
		factory: () => createLocation(),
		providedIn: "root"
	}));
	return Location;
})();
function createLocation() {
	return new Location(ɵɵinject(LocationStrategy));
}
function _stripBasePath(basePath, url) {
	if (!basePath || !url.startsWith(basePath)) return url;
	const strippedUrl = url.substring(basePath.length);
	if (strippedUrl === "" || [
		"/",
		";",
		"?",
		"#"
	].includes(strippedUrl[0])) return strippedUrl;
	return url;
}
function _stripIndexHtml(url) {
	return url.replace(/\/index\.html$/, "");
}
function _stripOrigin(baseHref) {
	if ((/* @__PURE__ */ new RegExp("^(https?:)?//")).test(baseHref)) {
		const [, pathname] = baseHref.split(/\/\/[^\/]+/);
		return pathname;
	}
	return baseHref;
}
//#endregion
export { LocationStrategy as n, Location as t };
