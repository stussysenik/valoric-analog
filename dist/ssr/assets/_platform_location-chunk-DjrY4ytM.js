import { BehaviorSubject, Observable, Subject, Subscription } from "rxjs";
import { map } from "rxjs/operators";
//#region node_modules/.pnpm/@angular+core@22.1.5_@angular+compiler@22.1.5_rxjs@7.8.2_zone.js@0.15.1/node_modules/@angular/core/fesm2022/_effect-chunk.mjs
/**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
var activeConsumer = null;
var inNotificationPhase = false;
var epoch = 1;
var postProducerCreatedFn = null;
var SIGNAL = /* @__PURE__ */ Symbol("SIGNAL");
function setActiveConsumer(consumer) {
	const prev = activeConsumer;
	activeConsumer = consumer;
	return prev;
}
function getActiveConsumer() {
	return activeConsumer;
}
var REACTIVE_NODE = {
	version: 0,
	lastCleanEpoch: 0,
	dirty: false,
	producers: void 0,
	producersTail: void 0,
	consumers: void 0,
	consumersTail: void 0,
	recomputing: false,
	consumerAllowSignalWrites: false,
	consumerIsAlwaysLive: false,
	kind: "unknown",
	producerMustRecompute: () => false,
	producerRecomputeValue: () => {},
	consumerMarkedDirty: () => {},
	consumerOnSignalRead: () => {}
};
function producerAccessed(node) {
	if (inNotificationPhase) throw new Error("");
	if (activeConsumer === null) return;
	activeConsumer.consumerOnSignalRead(node);
	const prevProducerLink = activeConsumer.producersTail;
	if (prevProducerLink !== void 0 && prevProducerLink.producer === node) return;
	let nextProducerLink = void 0;
	const isRecomputing = activeConsumer.recomputing;
	if (isRecomputing) {
		nextProducerLink = prevProducerLink !== void 0 ? prevProducerLink.nextProducer : activeConsumer.producers;
		if (nextProducerLink !== void 0 && nextProducerLink.producer === node) {
			activeConsumer.producersTail = nextProducerLink;
			nextProducerLink.lastReadVersion = node.version;
			nextProducerLink.knownValidAtEpoch = epoch;
			return;
		}
	}
	const prevConsumerLink = node.consumersTail;
	if (prevConsumerLink !== void 0 && prevConsumerLink.consumer === activeConsumer && (!isRecomputing || prevConsumerLink.knownValidAtEpoch === epoch)) return;
	const isLive = consumerIsLive(activeConsumer);
	const newLink = {
		producer: node,
		consumer: activeConsumer,
		nextProducer: nextProducerLink,
		prevConsumer: void 0,
		knownValidAtEpoch: epoch,
		lastReadVersion: node.version,
		nextConsumer: void 0
	};
	activeConsumer.producersTail = newLink;
	if (prevProducerLink !== void 0) prevProducerLink.nextProducer = newLink;
	else activeConsumer.producers = newLink;
	if (isLive) producerAddLiveConsumer(node, newLink);
}
function producerIncrementEpoch() {
	epoch++;
}
function producerUpdateValueVersion(node) {
	if (consumerIsLive(node) && !node.dirty) return;
	if (!node.dirty && node.lastCleanEpoch === epoch) return;
	if (!node.producerMustRecompute(node) && !consumerPollProducersForChange(node)) {
		producerMarkClean(node);
		return;
	}
	node.producerRecomputeValue(node);
	producerMarkClean(node);
}
function producerNotifyConsumers(node) {
	if (node.consumers === void 0) return;
	const prev = inNotificationPhase;
	inNotificationPhase = true;
	try {
		for (let link = node.consumers; link !== void 0; link = link.nextConsumer) {
			const consumer = link.consumer;
			if (!consumer.dirty) consumerMarkDirty(consumer);
		}
	} finally {
		inNotificationPhase = prev;
	}
}
function producerUpdatesAllowed() {
	return activeConsumer?.consumerAllowSignalWrites !== false;
}
function consumerMarkDirty(node) {
	node.dirty = true;
	producerNotifyConsumers(node);
	node.consumerMarkedDirty?.(node);
}
function producerMarkClean(node) {
	node.dirty = false;
	node.lastCleanEpoch = epoch;
}
function consumerBeforeComputation(node) {
	if (node) resetConsumerBeforeComputation(node);
	return setActiveConsumer(node);
}
function resetConsumerBeforeComputation(node) {
	if (node.producersTail?.knownValidAtEpoch === epoch) {
		let producer = node.producers;
		while (producer !== void 0) {
			producer.knownValidAtEpoch = null;
			producer = producer.nextProducer;
		}
	}
	node.producersTail = void 0;
	node.recomputing = true;
}
function consumerAfterComputation(node, prevConsumer) {
	setActiveConsumer(prevConsumer);
	if (node) finalizeConsumerAfterComputation(node);
}
function finalizeConsumerAfterComputation(node) {
	node.recomputing = false;
	const producersTail = node.producersTail;
	let toRemove = producersTail !== void 0 ? producersTail.nextProducer : node.producers;
	if (toRemove !== void 0) {
		if (consumerIsLive(node)) do
			toRemove = producerRemoveLiveConsumerLink(toRemove);
		while (toRemove !== void 0);
		if (producersTail !== void 0) producersTail.nextProducer = void 0;
		else node.producers = void 0;
	}
}
function consumerPollProducersForChange(node) {
	for (let link = node.producers; link !== void 0; link = link.nextProducer) {
		const producer = link.producer;
		const seenVersion = link.lastReadVersion;
		if (seenVersion !== producer.version) return true;
		producerUpdateValueVersion(producer);
		if (seenVersion !== producer.version) return true;
	}
	return false;
}
function consumerDestroy(node) {
	if (consumerIsLive(node)) {
		let link = node.producers;
		while (link !== void 0) link = producerRemoveLiveConsumerLink(link);
	}
	node.producers = void 0;
	node.producersTail = void 0;
	node.consumers = void 0;
	node.consumersTail = void 0;
}
function producerAddLiveConsumer(node, link) {
	const consumersTail = node.consumersTail;
	const wasLive = consumerIsLive(node);
	if (consumersTail !== void 0) {
		link.nextConsumer = consumersTail.nextConsumer;
		consumersTail.nextConsumer = link;
	} else {
		link.nextConsumer = void 0;
		node.consumers = link;
	}
	link.prevConsumer = consumersTail;
	node.consumersTail = link;
	if (!wasLive) for (let link = node.producers; link !== void 0; link = link.nextProducer) producerAddLiveConsumer(link.producer, link);
}
function producerRemoveLiveConsumerLink(link) {
	const producer = link.producer;
	const nextProducer = link.nextProducer;
	const nextConsumer = link.nextConsumer;
	const prevConsumer = link.prevConsumer;
	link.nextConsumer = void 0;
	link.prevConsumer = void 0;
	if (nextConsumer !== void 0) nextConsumer.prevConsumer = prevConsumer;
	else producer.consumersTail = prevConsumer;
	if (prevConsumer !== void 0) prevConsumer.nextConsumer = nextConsumer;
	else {
		producer.consumers = nextConsumer;
		if (!consumerIsLive(producer)) {
			let producerLink = producer.producers;
			while (producerLink !== void 0) producerLink = producerRemoveLiveConsumerLink(producerLink);
		}
	}
	return nextProducer;
}
function consumerIsLive(node) {
	return node.consumerIsAlwaysLive || node.consumers !== void 0;
}
function runPostProducerCreatedFn(node) {
	postProducerCreatedFn?.(node);
}
function defaultEquals(a, b) {
	return Object.is(a, b);
}
function createComputed(computation, equal) {
	const node = Object.create(COMPUTED_NODE);
	node.computation = computation;
	if (equal !== void 0) node.equal = equal;
	const computed = () => {
		producerUpdateValueVersion(node);
		producerAccessed(node);
		if (node.value === ERRORED) throw node.error;
		return node.value;
	};
	computed[SIGNAL] = node;
	runPostProducerCreatedFn(node);
	return computed;
}
var UNSET = /* @__PURE__ */ Symbol("UNSET");
var COMPUTING = /* @__PURE__ */ Symbol("COMPUTING");
var ERRORED = /* @__PURE__ */ Symbol("ERRORED");
var COMPUTED_NODE = /* @__PURE__ */ (() => {
	return {
		...REACTIVE_NODE,
		value: UNSET,
		dirty: true,
		error: null,
		equal: defaultEquals,
		kind: "computed",
		producerMustRecompute(node) {
			return node.value === UNSET || node.value === COMPUTING;
		},
		producerRecomputeValue(node) {
			if (node.value === COMPUTING) throw new Error("");
			const oldValue = node.value;
			node.value = COMPUTING;
			const prevConsumer = consumerBeforeComputation(node);
			let newValue;
			let wasEqual = false;
			try {
				newValue = node.computation();
				setActiveConsumer(null);
				wasEqual = oldValue !== UNSET && oldValue !== ERRORED && newValue !== ERRORED && node.equal(oldValue, newValue);
			} catch (err) {
				newValue = ERRORED;
				node.error = err;
			} finally {
				consumerAfterComputation(node, prevConsumer);
			}
			if (wasEqual) {
				node.value = oldValue;
				return;
			}
			node.value = newValue;
			node.version++;
		}
	};
})();
function defaultThrowError() {
	throw new Error();
}
var throwInvalidWriteToSignalErrorFn = defaultThrowError;
function throwInvalidWriteToSignalError(node) {
	throwInvalidWriteToSignalErrorFn(node);
}
function setThrowInvalidWriteToSignalError(fn) {
	throwInvalidWriteToSignalErrorFn = fn;
}
var postSignalSetFn = null;
function createSignal(initialValue, equal) {
	const node = Object.create(SIGNAL_NODE);
	node.value = initialValue;
	if (equal !== void 0) node.equal = equal;
	const getter = () => signalGetFn(node);
	getter[SIGNAL] = node;
	runPostProducerCreatedFn(node);
	const set = (newValue) => signalSetFn(node, newValue);
	const update = (updateFn) => signalUpdateFn(node, updateFn);
	return [
		getter,
		set,
		update
	];
}
function signalGetFn(node) {
	producerAccessed(node);
	return node.value;
}
function signalSetFn(node, newValue) {
	if (!producerUpdatesAllowed()) throwInvalidWriteToSignalError(node);
	if (!node.equal(node.value, newValue)) {
		node.value = newValue;
		signalValueChanged(node);
	}
}
function signalUpdateFn(node, updater) {
	if (!producerUpdatesAllowed()) throwInvalidWriteToSignalError(node);
	signalSetFn(node, updater(node.value));
}
var SIGNAL_NODE = /* @__PURE__ */ (() => {
	return {
		...REACTIVE_NODE,
		equal: defaultEquals,
		value: void 0,
		kind: "signal"
	};
})();
function signalValueChanged(node) {
	node.version++;
	producerIncrementEpoch();
	producerNotifyConsumers(node);
	postSignalSetFn?.(node);
}
var BASE_EFFECT_NODE = /* @__PURE__ */ (() => ({
	...REACTIVE_NODE,
	consumerIsAlwaysLive: true,
	consumerAllowSignalWrites: true,
	dirty: true,
	kind: "effect"
}))();
function runEffect(node) {
	node.dirty = false;
	if (node.version > 0 && !consumerPollProducersForChange(node)) return;
	node.version++;
	const prevNode = consumerBeforeComputation(node);
	try {
		node.cleanup();
		node.fn();
	} finally {
		consumerAfterComputation(node, prevNode);
	}
}
//#endregion
//#region \0@oxc-project+runtime@0.148.0/helpers/esm/typeof.js
function _typeof(o) {
	"@babel/helpers - typeof";
	return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof(o);
}
//#endregion
//#region \0@oxc-project+runtime@0.148.0/helpers/esm/toPrimitive.js
function toPrimitive(t, r) {
	if ("object" != _typeof(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
//#endregion
//#region \0@oxc-project+runtime@0.148.0/helpers/esm/toPropertyKey.js
function toPropertyKey(t) {
	var i = toPrimitive(t, "string");
	return "symbol" == _typeof(i) ? i : i + "";
}
//#endregion
//#region \0@oxc-project+runtime@0.148.0/helpers/esm/defineProperty.js
function _defineProperty(e, r, t) {
	return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
//#endregion
//#region node_modules/.pnpm/@angular+core@22.1.5_@angular+compiler@22.1.5_rxjs@7.8.2_zone.js@0.15.1/node_modules/@angular/core/fesm2022/_not_found-chunk.mjs
/**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
var _currentInjector = void 0;
function getCurrentInjector() {
	return _currentInjector;
}
function setCurrentInjector(injector) {
	const former = _currentInjector;
	_currentInjector = injector;
	return former;
}
var NOT_FOUND$1 = /*#__PURE__*/ Symbol("NotFound");
function isNotFound(e) {
	return e === NOT_FOUND$1 || e?.name === "ɵNotFound";
}
//#endregion
//#region node_modules/.pnpm/@angular+core@22.1.5_@angular+compiler@22.1.5_rxjs@7.8.2_zone.js@0.15.1/node_modules/@angular/core/fesm2022/_untracked-chunk.mjs
/**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
function createLinkedSignal(sourceFn, computationFn, equalityFn) {
	const node = Object.create(LINKED_SIGNAL_NODE);
	node.source = sourceFn;
	node.computation = computationFn;
	if (equalityFn != void 0) node.equal = equalityFn;
	const linkedSignalGetter = () => {
		producerUpdateValueVersion(node);
		producerAccessed(node);
		if (node.value === ERRORED) throw node.error;
		return node.value;
	};
	const getter = linkedSignalGetter;
	getter[SIGNAL] = node;
	runPostProducerCreatedFn(node);
	return getter;
}
function linkedSignalSetFn(node, newValue) {
	producerUpdateValueVersion(node);
	signalSetFn(node, newValue);
	producerMarkClean(node);
}
function linkedSignalUpdateFn(node, updater) {
	producerUpdateValueVersion(node);
	if (node.value === ERRORED) throw node.error;
	signalUpdateFn(node, updater);
	producerMarkClean(node);
}
var LINKED_SIGNAL_NODE = /* @__PURE__ */ (() => {
	return {
		...REACTIVE_NODE,
		value: UNSET,
		dirty: true,
		error: null,
		equal: defaultEquals,
		kind: "linkedSignal",
		producerMustRecompute(node) {
			return node.value === UNSET || node.value === COMPUTING;
		},
		producerRecomputeValue(node) {
			if (node.value === COMPUTING) throw new Error("");
			const oldValue = node.value;
			node.value = COMPUTING;
			const prevConsumer = consumerBeforeComputation(node);
			let newValue;
			let wasEqual = false;
			try {
				const newSourceValue = node.source();
				const oldValueValid = oldValue !== UNSET && oldValue !== ERRORED;
				const prev = oldValueValid ? {
					source: node.sourceValue,
					value: oldValue
				} : void 0;
				newValue = node.computation(newSourceValue, prev);
				node.sourceValue = newSourceValue;
				setActiveConsumer(null);
				wasEqual = oldValueValid && newValue !== ERRORED && node.equal(oldValue, newValue);
			} catch (err) {
				newValue = ERRORED;
				node.error = err;
			} finally {
				consumerAfterComputation(node, prevConsumer);
			}
			if (wasEqual) {
				node.value = oldValue;
				return;
			}
			node.value = newValue;
			node.version++;
		}
	};
})();
function untracked$1(nonReactiveReadsFn) {
	const prevConsumer = setActiveConsumer(null);
	try {
		return nonReactiveReadsFn();
	} finally {
		setActiveConsumer(prevConsumer);
	}
}
//#endregion
//#region node_modules/.pnpm/@angular+core@22.1.5_@angular+compiler@22.1.5_rxjs@7.8.2_zone.js@0.15.1/node_modules/@angular/core/fesm2022/_pending_tasks-chunk.mjs
/**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
var _Injector;
var Version = class {
	constructor(full) {
		_defineProperty(this, "full", void 0);
		_defineProperty(this, "major", void 0);
		_defineProperty(this, "minor", void 0);
		_defineProperty(this, "patch", void 0);
		this.full = full;
		const parts = full.split(".");
		this.major = parts[0];
		this.minor = parts[1];
		this.patch = parts.slice(2).join(".");
	}
};
var VERSION = /* @__PURE__ */ new Version("22.1.5");
var DOC_PAGE_BASE_URL = /*#__PURE__*/ (() => {
	const full = VERSION.full;
	return `https://${full.includes("-next") || full.includes("-rc") || full === "0.0.0-PLACEHOLDER" ? "next" : `v${VERSION.major}`}.angular.dev`;
})();
var XSS_SECURITY_URL = "https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss";
var RuntimeError = class extends Error {
	constructor(code, message) {
		super(formatRuntimeError(code, message));
		_defineProperty(this, "code", void 0);
		this.code = code;
	}
};
function formatRuntimeErrorCode(code) {
	return `NG0${Math.abs(code)}`;
}
function formatRuntimeError(code, message) {
	return `${formatRuntimeErrorCode(code)}${message ? ": " + message : ""}`;
}
function getClosureSafeProperty(objWithPropertyToExtract) {
	for (let key in objWithPropertyToExtract) if (objWithPropertyToExtract[key] === getClosureSafeProperty) return key;
	throw Error("");
}
function fillProperties(target, source) {
	for (const key in source) if (Object.hasOwn(source, key) && !Object.hasOwn(target, key)) target[key] = source[key];
}
function stringify(token) {
	if (typeof token === "string") return token;
	if (Array.isArray(token)) return `[${token.map(stringify).join(", ")}]`;
	if (token == null) return "" + token;
	const name = token.overriddenName || token.name;
	if (name) return `${name}`;
	const result = token.toString();
	if (result == null) return "" + result;
	const newLineIndex = result.indexOf("\n");
	return newLineIndex >= 0 ? result.slice(0, newLineIndex) : result;
}
function concatStringsWithSpace(before, after) {
	if (!before) return after || "";
	if (!after) return before;
	return `${before} ${after}`;
}
var __forward_ref__ = /*#__PURE__*/ getClosureSafeProperty({ __forward_ref__: getClosureSafeProperty });
function forwardRef(forwardRefFn) {
	forwardRefFn.__forward_ref__ = forwardRef;
	return forwardRefFn;
}
function resolveForwardRef(type) {
	return isForwardRef(type) ? type() : type;
}
function isForwardRef(fn) {
	return typeof fn === "function" && Object.hasOwn(fn, __forward_ref__) && fn.__forward_ref__ === forwardRef;
}
function ɵɵdefineInjectable(opts) {
	return {
		token: opts.token,
		providedIn: opts.providedIn || null,
		factory: opts.factory,
		value: void 0
	};
}
function ɵɵdefineInjector(options) {
	return {
		providers: options.providers || [],
		imports: options.imports || []
	};
}
function getInjectableDef(type) {
	return getOwnDefinition(type, NG_PROV_DEF);
}
function isInjectable(type) {
	return getInjectableDef(type) !== null;
}
function getOwnDefinition(type, field) {
	return Object.hasOwn(type, field) && type[field] || null;
}
function getInheritedInjectableDef(type) {
	const def = type?.[NG_PROV_DEF] ?? null;
	if (def) return def;
	else return null;
}
function getInjectorDef(type) {
	return type && Object.hasOwn(type, NG_INJ_DEF) ? type[NG_INJ_DEF] : null;
}
var NG_PROV_DEF = /*#__PURE__*/ getClosureSafeProperty({ ɵprov: getClosureSafeProperty });
var NG_INJ_DEF = /*#__PURE__*/ getClosureSafeProperty({ ɵinj: getClosureSafeProperty });
var InjectionToken = class {
	constructor(_desc, options) {
		_defineProperty(this, "_desc", void 0);
		_defineProperty(this, "ngMetadataName", "InjectionToken");
		_defineProperty(this, "ɵprov", void 0);
		this._desc = _desc;
		this.ɵprov = void 0;
		if (typeof options == "number") this.__NG_ELEMENT_ID__ = options;
		else if (options !== void 0) this.ɵprov = ɵɵdefineInjectable({
			token: this,
			providedIn: options.providedIn || "root",
			factory: options.factory
		});
	}
	get multi() {
		return this;
	}
	toString() {
		return `InjectionToken ${this._desc}`;
	}
};
function isEnvironmentProviders(value) {
	return value && !!value.ɵproviders;
}
var NG_COMP_DEF = /*#__PURE__*/ getClosureSafeProperty({ ɵcmp: getClosureSafeProperty });
var NG_DIR_DEF = /*#__PURE__*/ getClosureSafeProperty({ ɵdir: getClosureSafeProperty });
var NG_PIPE_DEF = /*#__PURE__*/ getClosureSafeProperty({ ɵpipe: getClosureSafeProperty });
var NG_MOD_DEF = /*#__PURE__*/ getClosureSafeProperty({ ɵmod: getClosureSafeProperty });
var NG_FACTORY_DEF = /*#__PURE__*/ getClosureSafeProperty({ ɵfac: getClosureSafeProperty });
var NG_ELEMENT_ID = /*#__PURE__*/ getClosureSafeProperty({ __NG_ELEMENT_ID__: getClosureSafeProperty });
var NG_ENV_ID = /*#__PURE__*/ getClosureSafeProperty({ __NG_ENV_ID__: getClosureSafeProperty });
function getNgModuleDef(type) {
	assertTypeDefined(type, "@NgModule");
	return type[NG_MOD_DEF] || null;
}
function getComponentDef(type) {
	assertTypeDefined(type, "@Component");
	return type[NG_COMP_DEF] || null;
}
function getDirectiveDef(type) {
	assertTypeDefined(type, "@Directive");
	return type[NG_DIR_DEF] || null;
}
function getPipeDef(type) {
	assertTypeDefined(type, "@Pipe");
	return type[NG_PIPE_DEF] || null;
}
function assertTypeDefined(type, symbolType) {
	if (type == null) throw new RuntimeError(-919, false);
}
function renderStringify(value) {
	if (typeof value === "string") return value;
	if (value == null) return "";
	return String(value);
}
var NG_RUNTIME_ERROR_CODE = /*#__PURE__*/ getClosureSafeProperty({ "ngErrorCode": getClosureSafeProperty });
var NG_RUNTIME_ERROR_MESSAGE = /*#__PURE__*/ getClosureSafeProperty({ "ngErrorMessage": getClosureSafeProperty });
var NG_TOKEN_PATH = /*#__PURE__*/ getClosureSafeProperty({ "ngTokenPath": getClosureSafeProperty });
function cyclicDependencyError(token, path) {
	return createRuntimeError("", -200, path);
}
function throwProviderNotFoundError(token, injectorName) {
	throw new RuntimeError(-201, false);
}
function createRuntimeError(message, code, path) {
	const error = new RuntimeError(code, message);
	error[NG_RUNTIME_ERROR_CODE] = code;
	error[NG_RUNTIME_ERROR_MESSAGE] = message;
	if (path) error[NG_TOKEN_PATH] = path;
	return error;
}
function getRuntimeErrorCode(error) {
	return error[NG_RUNTIME_ERROR_CODE];
}
var _injectImplementation;
function getInjectImplementation() {
	return _injectImplementation;
}
function setInjectImplementation(impl) {
	const previous = _injectImplementation;
	_injectImplementation = impl;
	return previous;
}
function injectRootLimpMode(token, notFoundValue, flags) {
	const injectableDef = getInjectableDef(token);
	if (injectableDef && injectableDef.providedIn == "root") return injectableDef.value === void 0 ? injectableDef.value = injectableDef.factory() : injectableDef.value;
	if (flags & 8) return null;
	if (notFoundValue !== void 0) return notFoundValue;
	throwProviderNotFoundError(token, "");
}
var _global = globalThis;
var THROW_IF_NOT_FOUND = {};
var DI_DECORATOR_FLAG = "__NG_DI_FLAG__";
var RetrievingInjector = class {
	constructor(injector) {
		_defineProperty(this, "injector", void 0);
		this.injector = injector;
	}
	retrieve(token, options) {
		const flags = convertToBitFlags(options) || 0;
		try {
			return this.injector.get(token, flags & 8 ? null : THROW_IF_NOT_FOUND, flags);
		} catch (e) {
			if (isNotFound(e)) return e;
			throw e;
		}
	}
};
function injectInjectorOnly(token, flags = 0) {
	const currentInjector = getCurrentInjector();
	if (currentInjector === void 0) throw new RuntimeError(-203, false);
	else if (currentInjector === null) return injectRootLimpMode(token, void 0, flags);
	else {
		const options = convertToInjectOptions(flags);
		const value = currentInjector.retrieve(token, options);
		if (isNotFound(value)) {
			if (options.optional) return null;
			throw value;
		}
		return value;
	}
}
function ɵɵinject(token, flags = 0) {
	return (getInjectImplementation() || injectInjectorOnly)(resolveForwardRef(token), flags);
}
function inject(token, options) {
	return ɵɵinject(token, convertToBitFlags(options));
}
function convertToBitFlags(flags) {
	if (typeof flags === "undefined" || typeof flags === "number") return flags;
	return 0 | (flags.optional && 8) | (flags.host && 1) | (flags.self && 2) | (flags.skipSelf && 4);
}
function convertToInjectOptions(flags) {
	return {
		optional: !!(flags & 8),
		host: !!(flags & 1),
		self: !!(flags & 2),
		skipSelf: !!(flags & 4)
	};
}
function injectArgs(types) {
	const args = [];
	for (let i = 0; i < types.length; i++) {
		const arg = resolveForwardRef(types[i]);
		if (Array.isArray(arg)) {
			if (arg.length === 0) throw new RuntimeError(900, false);
			let type = void 0;
			let flags = 0;
			for (let j = 0; j < arg.length; j++) {
				const meta = arg[j];
				const flag = getInjectFlag(meta);
				if (typeof flag === "number") {
					if (flag === -1) type = meta.token;
					else flags |= flag;
				} else type = meta;
			}
			args.push(ɵɵinject(type, flags));
		} else args.push(ɵɵinject(arg));
	}
	return args;
}
function getInjectFlag(token) {
	return token[DI_DECORATOR_FLAG];
}
function getFactoryDef(type, throwNotFound) {
	return Object.hasOwn(type, NG_FACTORY_DEF) ? type[NG_FACTORY_DEF] : null;
}
function arrayEquals(a, b, identityAccessor) {
	if (a.length !== b.length) return false;
	for (let i = 0; i < a.length; i++) {
		let valueA = a[i];
		let valueB = b[i];
		if (identityAccessor) {
			valueA = identityAccessor(valueA);
			valueB = identityAccessor(valueB);
		}
		if (valueB !== valueA) return false;
	}
	return true;
}
function flatten(list) {
	return list.flat(Number.POSITIVE_INFINITY);
}
function deepForEach(input, fn) {
	input.forEach((value) => Array.isArray(value) ? deepForEach(value, fn) : fn(value));
}
function addToArray(arr, index, value) {
	if (index >= arr.length) arr.push(value);
	else arr.splice(index, 0, value);
}
function removeFromArray(arr, index) {
	if (index >= arr.length - 1) return arr.pop();
	else return arr.splice(index, 1)[0];
}
function newArray(size, value) {
	const list = [];
	for (let i = 0; i < size; i++) list.push(value);
	return list;
}
function arrayInsert2(array, index, value1, value2) {
	let end = array.length;
	if (end == index) array.push(value1, value2);
	else if (end === 1) {
		array.push(value2, array[0]);
		array[0] = value1;
	} else {
		end--;
		array.push(array[end - 1], array[end]);
		while (end > index) {
			const previousEnd = end - 2;
			array[end] = array[previousEnd];
			end--;
		}
		array[index] = value1;
		array[index + 1] = value2;
	}
}
function keyValueArraySet(keyValueArray, key, value) {
	let index = keyValueArrayIndexOf(keyValueArray, key);
	if (index >= 0) keyValueArray[index | 1] = value;
	else {
		index = ~index;
		arrayInsert2(keyValueArray, index, key, value);
	}
	return index;
}
function keyValueArrayGet(keyValueArray, key) {
	const index = keyValueArrayIndexOf(keyValueArray, key);
	if (index >= 0) return keyValueArray[index | 1];
}
function keyValueArrayIndexOf(keyValueArray, key) {
	return _arrayIndexOfSorted(keyValueArray, key, 1);
}
function _arrayIndexOfSorted(array, value, shift) {
	let start = 0;
	let end = array.length >> shift;
	while (end !== start) {
		const middle = start + (end - start >> 1);
		const current = array[middle << shift];
		if (value === current) return middle << shift;
		else if (current > value) end = middle;
		else start = middle + 1;
	}
	return ~(end << shift);
}
var EMPTY_OBJ = {};
var EMPTY_ARRAY = [];
var ENVIRONMENT_INITIALIZER = /*#__PURE__*/ new InjectionToken("");
var INJECTOR$1 = /*#__PURE__*/ new InjectionToken("", -1);
var INJECTOR_DEF_TYPES = /*#__PURE__*/ new InjectionToken("");
var NullInjector = class {
	get(token, notFoundValue = THROW_IF_NOT_FOUND) {
		if (notFoundValue === THROW_IF_NOT_FOUND) {
			const error = createRuntimeError("", -201);
			error.name = "ɵNotFound";
			throw error;
		}
		return notFoundValue;
	}
};
function makeEnvironmentProviders(providers) {
	return { ɵproviders: providers };
}
function provideEnvironmentInitializer(initializerFn) {
	return makeEnvironmentProviders([{
		provide: ENVIRONMENT_INITIALIZER,
		multi: true,
		useValue: initializerFn
	}]);
}
function importProvidersFrom(...sources) {
	return {
		ɵproviders: internalImportProvidersFrom(true, sources),
		ɵfromNgModule: true
	};
}
function internalImportProvidersFrom(checkForStandaloneCmp, ...sources) {
	const providersOut = [];
	const dedup = /* @__PURE__ */ new Set();
	let injectorTypesWithProviders;
	const collectProviders = (provider) => {
		providersOut.push(provider);
	};
	deepForEach(sources, (source) => {
		const internalSource = source;
		if (walkProviderTree(internalSource, collectProviders, [], dedup)) {
			injectorTypesWithProviders || (injectorTypesWithProviders = []);
			injectorTypesWithProviders.push(internalSource);
		}
	});
	if (injectorTypesWithProviders !== void 0) processInjectorTypesWithProviders(injectorTypesWithProviders, collectProviders);
	return providersOut;
}
function processInjectorTypesWithProviders(typesWithProviders, visitor) {
	for (let i = 0; i < typesWithProviders.length; i++) {
		const { ngModule, providers } = typesWithProviders[i];
		deepForEachProvider(providers, (provider) => {
			visitor(provider, ngModule);
		});
	}
}
function walkProviderTree(container, visitor, parents, dedup) {
	container = resolveForwardRef(container);
	if (!container) return false;
	let defType = null;
	let injDef = getInjectorDef(container);
	const cmpDef = !injDef && getComponentDef(container);
	if (!injDef && !cmpDef) {
		const ngModule = container.ngModule;
		injDef = getInjectorDef(ngModule);
		if (injDef) defType = ngModule;
		else return false;
	} else if (cmpDef && !cmpDef.standalone) return false;
	else defType = container;
	const isDuplicate = dedup.has(defType);
	if (cmpDef) {
		if (isDuplicate) return false;
		dedup.add(defType);
		if (cmpDef.dependencies) {
			const deps = typeof cmpDef.dependencies === "function" ? cmpDef.dependencies() : cmpDef.dependencies;
			for (const dep of deps) walkProviderTree(dep, visitor, parents, dedup);
		}
	} else if (injDef) {
		if (injDef.imports != null && !isDuplicate) {
			dedup.add(defType);
			let importTypesWithProviders;
			try {
				deepForEach(injDef.imports, (imported) => {
					if (walkProviderTree(imported, visitor, parents, dedup)) {
						importTypesWithProviders || (importTypesWithProviders = []);
						importTypesWithProviders.push(imported);
					}
				});
			} finally {}
			if (importTypesWithProviders !== void 0) processInjectorTypesWithProviders(importTypesWithProviders, visitor);
		}
		if (!isDuplicate) {
			const factory = getFactoryDef(defType) || (() => new defType());
			visitor({
				provide: defType,
				useFactory: factory,
				deps: EMPTY_ARRAY
			}, defType);
			visitor({
				provide: INJECTOR_DEF_TYPES,
				useValue: defType,
				multi: true
			}, defType);
			visitor({
				provide: ENVIRONMENT_INITIALIZER,
				useValue: () => ɵɵinject(defType),
				multi: true
			}, defType);
		}
		const defProviders = injDef.providers;
		if (defProviders != null && !isDuplicate) {
			const injectorType = container;
			deepForEachProvider(defProviders, (provider) => {
				visitor(provider, injectorType);
			});
		}
	} else return false;
	return defType !== container && container.providers !== void 0;
}
function deepForEachProvider(providers, fn) {
	for (let provider of providers) {
		if (isEnvironmentProviders(provider)) provider = provider.ɵproviders;
		if (Array.isArray(provider)) deepForEachProvider(provider, fn);
		else fn(provider);
	}
}
var USE_VALUE = /*#__PURE__*/ getClosureSafeProperty({
	provide: String,
	useValue: getClosureSafeProperty
});
function isValueProvider(value) {
	return value !== null && typeof value == "object" && USE_VALUE in value;
}
function isExistingProvider(value) {
	return !!(value && value.useExisting);
}
function isFactoryProvider(value) {
	return !!(value && value.useFactory);
}
function isTypeProvider(value) {
	return typeof value === "function";
}
function isClassProvider(value) {
	return !!value.useClass;
}
var INJECTOR_SCOPE = /*#__PURE__*/ new InjectionToken("");
var NOT_YET = {};
var CIRCULAR = {};
var NULL_INJECTOR = void 0;
function getNullInjector() {
	if (NULL_INJECTOR === void 0) NULL_INJECTOR = new NullInjector();
	return NULL_INJECTOR;
}
var EnvironmentInjector = class {};
var R3Injector = class extends EnvironmentInjector {
	get destroyed() {
		return this._destroyed;
	}
	constructor(providers, parent, source, scopes) {
		super();
		_defineProperty(this, "parent", void 0);
		_defineProperty(this, "source", void 0);
		_defineProperty(this, "scopes", void 0);
		_defineProperty(this, "records", /* @__PURE__ */ new Map());
		_defineProperty(this, "_ngOnDestroyHooks", /* @__PURE__ */ new Set());
		_defineProperty(this, "_onDestroyHooks", []);
		_defineProperty(this, "_destroyed", false);
		_defineProperty(this, "injectorDefTypes", void 0);
		this.parent = parent;
		this.source = source;
		this.scopes = scopes;
		forEachSingleProvider(providers, (provider) => this.processProvider(provider));
		this.records.set(INJECTOR$1, makeRecord(void 0, this));
		if (scopes.has("environment")) this.records.set(EnvironmentInjector, makeRecord(void 0, this));
		const record = this.records.get(INJECTOR_SCOPE);
		if (record != null && typeof record.value === "string") this.scopes.add(record.value);
		this.injectorDefTypes = new Set(this.get(INJECTOR_DEF_TYPES, EMPTY_ARRAY, { self: true }));
	}
	retrieve(token, options) {
		const flags = convertToBitFlags(options) || 0;
		try {
			return this.get(token, THROW_IF_NOT_FOUND, flags);
		} catch (e) {
			if (isNotFound(e)) return e;
			throw e;
		}
	}
	destroy() {
		assertNotDestroyed(this);
		this._destroyed = true;
		const prevConsumer = setActiveConsumer(null);
		try {
			for (const service of this._ngOnDestroyHooks) service.ngOnDestroy();
			const onDestroyHooks = this._onDestroyHooks;
			this._onDestroyHooks = [];
			for (const hook of onDestroyHooks) hook();
		} finally {
			this.records.clear();
			this._ngOnDestroyHooks.clear();
			this.injectorDefTypes.clear();
			setActiveConsumer(prevConsumer);
		}
	}
	onDestroy(callback) {
		assertNotDestroyed(this);
		this._onDestroyHooks.push(callback);
		return () => this.removeOnDestroy(callback);
	}
	runInContext(fn) {
		assertNotDestroyed(this);
		const previousInjector = setCurrentInjector(this);
		const previousInjectImplementation = setInjectImplementation(void 0);
		try {
			return fn();
		} finally {
			setCurrentInjector(previousInjector);
			setInjectImplementation(previousInjectImplementation);
		}
	}
	get(token, notFoundValue = THROW_IF_NOT_FOUND, options) {
		assertNotDestroyed(this);
		if (Object.hasOwn(token, NG_ENV_ID)) return token[NG_ENV_ID](this);
		const flags = convertToBitFlags(options);
		const previousInjector = setCurrentInjector(this);
		const previousInjectImplementation = setInjectImplementation(void 0);
		try {
			if (!(flags & 4)) {
				let record = this.records.get(token);
				if (record === void 0) {
					const def = couldBeInjectableType(token) && getInjectableDef(token);
					if (def && this.injectableDefInScope(def)) record = makeRecord(injectableDefOrInjectorDefFactory(token), NOT_YET);
					else record = null;
					this.records.set(token, record);
				}
				if (record != null) return this.hydrate(token, record, flags);
			}
			const nextInjector = !(flags & 2) ? this.parent : getNullInjector();
			notFoundValue = flags & 8 && notFoundValue === THROW_IF_NOT_FOUND ? null : notFoundValue;
			return nextInjector.get(token, notFoundValue);
		} catch (error) {
			const errorCode = getRuntimeErrorCode(error);
			if (errorCode === -200 || errorCode === -201) throw new RuntimeError(errorCode, null);
			else throw error;
		} finally {
			setInjectImplementation(previousInjectImplementation);
			setCurrentInjector(previousInjector);
		}
	}
	resolveInjectorInitializers() {
		const prevConsumer = setActiveConsumer(null);
		const previousInjector = setCurrentInjector(this);
		const previousInjectImplementation = setInjectImplementation(void 0);
		try {
			const initializers = this.get(ENVIRONMENT_INITIALIZER, EMPTY_ARRAY, { self: true });
			for (const initializer of initializers) initializer();
		} finally {
			setCurrentInjector(previousInjector);
			setInjectImplementation(previousInjectImplementation);
			setActiveConsumer(prevConsumer);
		}
	}
	toString() {
		return "R3Injector[...]";
	}
	processProvider(provider) {
		provider = resolveForwardRef(provider);
		let token = isTypeProvider(provider) ? provider : resolveForwardRef(provider && provider.provide);
		const record = providerToRecord(provider);
		if (!isTypeProvider(provider) && provider.multi === true) {
			let multiRecord = this.records.get(token);
			if (multiRecord) {} else {
				multiRecord = makeRecord(void 0, NOT_YET, true);
				multiRecord.factory = () => injectArgs(multiRecord.multi);
				this.records.set(token, multiRecord);
			}
			token = provider;
			multiRecord.multi.push(provider);
		}
		this.records.set(token, record);
	}
	hydrate(token, record, flags) {
		const prevConsumer = setActiveConsumer(null);
		try {
			if (record.value === CIRCULAR) throw cyclicDependencyError("");
			else if (record.value === NOT_YET) {
				record.value = CIRCULAR;
				record.value = record.factory(void 0, flags);
			}
			if (typeof record.value === "object" && record.value && hasOnDestroy(record.value)) this._ngOnDestroyHooks.add(record.value);
			return record.value;
		} finally {
			setActiveConsumer(prevConsumer);
		}
	}
	injectableDefInScope(def) {
		if (!def.providedIn) return false;
		const providedIn = resolveForwardRef(def.providedIn);
		if (typeof providedIn === "string") return providedIn === "any" || this.scopes.has(providedIn);
		else return this.injectorDefTypes.has(providedIn);
	}
	removeOnDestroy(callback) {
		const destroyCBIdx = this._onDestroyHooks.indexOf(callback);
		if (destroyCBIdx !== -1) this._onDestroyHooks.splice(destroyCBIdx, 1);
	}
};
function injectableDefOrInjectorDefFactory(token) {
	const injectableDef = getInjectableDef(token);
	const factory = injectableDef !== null ? injectableDef.factory : getFactoryDef(token);
	if (factory !== null) return factory;
	if (token instanceof InjectionToken) throw new RuntimeError(-204, false);
	if (token instanceof Function) return getUndecoratedInjectableFactory(token);
	throw new RuntimeError(-204, false);
}
function getUndecoratedInjectableFactory(token) {
	if (token.length > 0) throw new RuntimeError(-204, false);
	const inheritedInjectableDef = getInheritedInjectableDef(token);
	if (inheritedInjectableDef !== null) return () => inheritedInjectableDef.factory(token);
	else return () => new token();
}
function providerToRecord(provider) {
	if (isValueProvider(provider)) return makeRecord(void 0, provider.useValue);
	else return makeRecord(providerToFactory(provider), NOT_YET);
}
function providerToFactory(provider, ngModuleType, providers) {
	let factory = void 0;
	if (isTypeProvider(provider)) {
		const unwrappedProvider = resolveForwardRef(provider);
		return getFactoryDef(unwrappedProvider) || injectableDefOrInjectorDefFactory(unwrappedProvider);
	} else if (isValueProvider(provider)) factory = () => resolveForwardRef(provider.useValue);
	else if (isFactoryProvider(provider)) factory = () => provider.useFactory(...injectArgs(provider.deps || []));
	else if (isExistingProvider(provider)) factory = (_, flags) => ɵɵinject(resolveForwardRef(provider.useExisting), flags !== void 0 && flags & 8 ? 8 : void 0);
	else {
		const classRef = resolveForwardRef(provider && (provider.useClass || provider.provide));
		if (hasDeps(provider)) factory = () => new classRef(...injectArgs(provider.deps));
		else return getFactoryDef(classRef) || injectableDefOrInjectorDefFactory(classRef);
	}
	return factory;
}
function assertNotDestroyed(injector) {
	if (injector.destroyed) throw new RuntimeError(-205, false);
}
function makeRecord(factory, value, multi = false) {
	return {
		factory,
		value,
		multi: multi ? [] : void 0
	};
}
function hasDeps(value) {
	return !!value.deps;
}
function hasOnDestroy(value) {
	return value !== null && typeof value === "object" && typeof value.ngOnDestroy === "function";
}
function couldBeInjectableType(value) {
	return typeof value === "function" || typeof value === "object" && value.ngMetadataName === "InjectionToken";
}
function forEachSingleProvider(providers, fn) {
	for (const provider of providers) if (Array.isArray(provider)) forEachSingleProvider(provider, fn);
	else if (provider && isEnvironmentProviders(provider)) forEachSingleProvider(provider.ɵproviders, fn);
	else fn(provider);
}
function runInInjectionContext(injector, fn) {
	let internalInjector;
	if (injector instanceof R3Injector) {
		assertNotDestroyed(injector);
		internalInjector = injector;
	} else internalInjector = new RetrievingInjector(injector);
	const prevInjector = setCurrentInjector(internalInjector);
	const previousInjectImplementation = setInjectImplementation(void 0);
	try {
		return fn();
	} finally {
		setCurrentInjector(prevInjector);
		setInjectImplementation(previousInjectImplementation);
	}
}
function isInInjectionContext() {
	return getInjectImplementation() !== void 0 || getCurrentInjector() != null;
}
var TYPE = 1;
function isLView(value) {
	return Array.isArray(value) && typeof value[TYPE] === "object";
}
function isLContainer(value) {
	return Array.isArray(value) && value[TYPE] === true;
}
function isContentQueryHost(tNode) {
	return (tNode.flags & 4) !== 0;
}
function isComponentHost(tNode) {
	return tNode.componentOffset > -1;
}
function isDirectiveHost(tNode) {
	return (tNode.flags & 1) === 1;
}
function isComponentDef(def) {
	return !!def.template;
}
function isRootView(target) {
	return (target[2] & 512) !== 0;
}
function isProjectionTNode(tNode) {
	return (tNode.type & 16) === 16;
}
function hasI18n(lView) {
	return (lView[2] & 32) === 32;
}
function isDestroyed(lView) {
	return (lView[2] & 256) === 256;
}
var SecurityContext = /*#__PURE__*/ (function(SecurityContext) {
	SecurityContext[SecurityContext["NONE"] = 0] = "NONE";
	SecurityContext[SecurityContext["HTML"] = 1] = "HTML";
	SecurityContext[SecurityContext["STYLE"] = 2] = "STYLE";
	SecurityContext[SecurityContext["SCRIPT"] = 3] = "SCRIPT";
	SecurityContext[SecurityContext["URL"] = 4] = "URL";
	SecurityContext[SecurityContext["RESOURCE_URL"] = 5] = "RESOURCE_URL";
	SecurityContext[SecurityContext["ATTRIBUTE_NO_BINDING"] = 6] = "ATTRIBUTE_NO_BINDING";
	return SecurityContext;
})(SecurityContext || {});
var _SECURITY_SCHEMA;
var MATH_ML_NAMESPACE = "math";
var NO_NAMESPACE = "";
var MATCH_ALL_ELEMENTS = "*";
var createNullObj = () => Object.create(null);
function SECURITY_SCHEMA() {
	if (_SECURITY_SCHEMA) return _SECURITY_SCHEMA;
	_SECURITY_SCHEMA = createNullObj();
	registerContext(SecurityContext.HTML, void 0, [["iframe", ["srcdoc"]], ["*", ["innerHTML", "outerHTML"]]]);
	registerContext(SecurityContext.STYLE, void 0, [["*", ["style"]]]);
	registerContext(SecurityContext.URL, void 0, [
		["*", ["formAction"]],
		["area", ["href"]],
		["a", ["href", "xlink:href"]],
		["form", ["action"]],
		["img", ["src"]],
		["video", ["src"]]
	]);
	registerContext(SecurityContext.URL, MATH_ML_NAMESPACE, [["*", ["href", "xlink:href"]]]);
	registerContext(SecurityContext.RESOURCE_URL, void 0, [
		["base", ["href"]],
		["embed", ["src"]],
		["frame", ["src"]],
		["iframe", ["src"]],
		["link", ["href"]],
		["object", ["codebase", "data"]]
	]);
	registerContext(SecurityContext.URL, "svg", [["a", ["href", "xlink:href"]]]);
	registerContext(SecurityContext.ATTRIBUTE_NO_BINDING, "svg", [
		["animate", [
			"attributeName",
			"values",
			"to",
			"from"
		]],
		["set", ["to", "attributeName"]],
		["animateMotion", ["attributeName"]],
		["animateTransform", ["attributeName"]]
	]);
	registerContext(SecurityContext.ATTRIBUTE_NO_BINDING, void 0, [["unknown", [
		"attributeName",
		"values",
		"to",
		"from",
		"sandbox",
		"allow",
		"allowFullscreen",
		"referrerPolicy",
		"csp",
		"fetchPriority",
		"credentialless"
	]], ["iframe", [
		"sandbox",
		"allow",
		"allowFullscreen",
		"referrerPolicy",
		"csp",
		"fetchPriority",
		"credentialless"
	]]]);
	return _SECURITY_SCHEMA;
}
function registerContext(ctx, namespace, specs) {
	const nsKey = namespace ?? NO_NAMESPACE;
	for (const [element, attributeNames] of specs) {
		const tagName = element.toLowerCase();
		for (const attr of attributeNames) {
			var _SECURITY_SCHEMA2;
			const attrLower = attr.toLowerCase();
			const attrSchema = (_SECURITY_SCHEMA2 = _SECURITY_SCHEMA)[attrLower] ?? (_SECURITY_SCHEMA2[attrLower] = createNullObj());
			const nsSchema = attrSchema[nsKey] ?? (attrSchema[nsKey] = createNullObj());
			nsSchema[tagName] = ctx;
		}
	}
}
function checkSecurityContext(tagName, propName, namespace) {
	const attrSchema = SECURITY_SCHEMA()[propName.toLowerCase()];
	if (!attrSchema) return SecurityContext.NONE;
	const tagLower = tagName.toLowerCase();
	let context;
	if (namespace) {
		const nsSchema = attrSchema[namespace];
		if (nsSchema) context = nsSchema[tagLower] ?? nsSchema[MATCH_ALL_ELEMENTS];
	}
	if (context === void 0) {
		const defaultSchema = attrSchema[NO_NAMESPACE];
		if (defaultSchema) context = defaultSchema[tagLower] ?? defaultSchema[MATCH_ALL_ELEMENTS];
	}
	if (context === void 0 && (!namespace || namespace === NO_NAMESPACE)) {
		const svgSchema = attrSchema["svg"];
		if (svgSchema) context = svgSchema[tagLower];
	}
	return context ?? SecurityContext.NONE;
}
function unwrapRNode(value) {
	while (Array.isArray(value)) value = value[0];
	return value;
}
function unwrapLView(value) {
	while (Array.isArray(value)) {
		if (typeof value[TYPE] === "object") return value;
		value = value[0];
	}
	return null;
}
function getNativeByIndex(index, lView) {
	return unwrapRNode(lView[index]);
}
function getNativeByTNode(tNode, lView) {
	return unwrapRNode(lView[tNode.index]);
}
function getTNode(tView, index) {
	return tView.data[index];
}
function load(view, index) {
	return view[index];
}
function getComponentLViewByIndex(nodeIndex, hostView) {
	const slotValue = hostView[nodeIndex];
	return isLView(slotValue) ? slotValue : slotValue[0];
}
function isCreationMode(view) {
	return (view[2] & 4) === 4;
}
function viewAttachedToChangeDetector(view) {
	return (view[2] & 128) === 128;
}
function viewAttachedToContainer(view) {
	return isLContainer(view[3]);
}
function getConstant(consts, index) {
	if (index === null || index === void 0) return null;
	return consts[index];
}
function resetPreOrderHookFlags(lView) {
	lView[17] = 0;
}
function markViewForRefresh(lView) {
	if (lView[2] & 1024) return;
	lView[2] |= 1024;
	if (viewAttachedToChangeDetector(lView)) markAncestorsForTraversal(lView);
}
function walkUpViews(nestingLevel, currentView) {
	while (nestingLevel > 0) {
		currentView = currentView[14];
		nestingLevel--;
	}
	return currentView;
}
function requiresRefreshOrTraversal(lView) {
	return !!(lView[2] & 9216 || lView[24]?.dirty);
}
function updateAncestorTraversalFlagsOnAttach(lView) {
	lView[10].changeDetectionScheduler?.notify(8);
	if (lView[2] & 64) lView[2] |= 1024;
	if (requiresRefreshOrTraversal(lView)) markAncestorsForTraversal(lView);
}
function markAncestorsForTraversal(lView) {
	lView[10].changeDetectionScheduler?.notify(0);
	let parent = getLViewParent(lView);
	while (parent !== null) {
		if (parent[2] & 8192) break;
		parent[2] |= 8192;
		if (!viewAttachedToChangeDetector(parent)) break;
		parent = getLViewParent(parent);
	}
}
function storeLViewOnDestroy(lView, onDestroyCallback) {
	if (isDestroyed(lView)) throw new RuntimeError(911, false);
	if (lView[21] === null) lView[21] = [];
	lView[21].push(onDestroyCallback);
}
function removeLViewOnDestroy(lView, onDestroyCallback) {
	if (lView[21] === null) return;
	const destroyCBIdx = lView[21].indexOf(onDestroyCallback);
	if (destroyCBIdx !== -1) lView[21].splice(destroyCBIdx, 1);
}
function getLViewParent(lView) {
	const parent = lView[3];
	return isLContainer(parent) ? parent[3] : parent;
}
function getOrCreateLViewCleanup(view) {
	return view[7] ?? (view[7] = []);
}
function getOrCreateTViewCleanup(tView) {
	return tView.cleanup ?? (tView.cleanup = []);
}
function storeCleanupWithContext(tView, lView, context, cleanupFn) {
	const lCleanup = getOrCreateLViewCleanup(lView);
	lCleanup.push(context);
	if (tView.firstCreatePass) getOrCreateTViewCleanup(tView).push(cleanupFn, lCleanup.length - 1);
}
var instructionState = {
	lFrame: /*#__PURE__*/ createLFrame(null),
	bindingsEnabled: true,
	skipHydrationRootTNode: null
};
var _isRefreshingViews = false;
function getElementDepthCount() {
	return instructionState.lFrame.elementDepthCount;
}
function increaseElementDepthCount() {
	instructionState.lFrame.elementDepthCount++;
}
function decreaseElementDepthCount() {
	instructionState.lFrame.elementDepthCount--;
}
function getBindingsEnabled() {
	return instructionState.bindingsEnabled;
}
function isInSkipHydrationBlock$1() {
	return instructionState.skipHydrationRootTNode !== null;
}
function isSkipHydrationRootTNode(tNode) {
	return instructionState.skipHydrationRootTNode === tNode;
}
function leaveSkipHydrationBlock() {
	instructionState.skipHydrationRootTNode = null;
}
function getLView() {
	return instructionState.lFrame.lView;
}
function getTView() {
	return instructionState.lFrame.tView;
}
function ɵɵrestoreView(viewToRestore) {
	instructionState.lFrame.contextLView = viewToRestore;
	return viewToRestore[8];
}
function ɵɵresetView(value) {
	instructionState.lFrame.contextLView = null;
	return value;
}
function getCurrentTNode() {
	let currentTNode = getCurrentTNodePlaceholderOk();
	while (currentTNode !== null && currentTNode.type === 64) currentTNode = currentTNode.parent;
	return currentTNode;
}
function getCurrentTNodePlaceholderOk() {
	return instructionState.lFrame.currentTNode;
}
function getCurrentParentTNode() {
	const lFrame = instructionState.lFrame;
	const currentTNode = lFrame.currentTNode;
	return lFrame.isParent ? currentTNode : currentTNode.parent;
}
function setCurrentTNode(tNode, isParent) {
	const lFrame = instructionState.lFrame;
	lFrame.currentTNode = tNode;
	lFrame.isParent = isParent;
}
function isCurrentTNodeParent() {
	return instructionState.lFrame.isParent;
}
function setCurrentTNodeAsNotParent() {
	instructionState.lFrame.isParent = false;
}
function getContextLView() {
	return instructionState.lFrame.contextLView;
}
function isRefreshingViews() {
	return _isRefreshingViews;
}
function setIsRefreshingViews(mode) {
	const prev = _isRefreshingViews;
	_isRefreshingViews = mode;
	return prev;
}
function getBindingRoot() {
	const lFrame = instructionState.lFrame;
	let index = lFrame.bindingRootIndex;
	if (index === -1) index = lFrame.bindingRootIndex = lFrame.tView.bindingStartIndex;
	return index;
}
function getBindingIndex() {
	return instructionState.lFrame.bindingIndex;
}
function setBindingIndex(value) {
	return instructionState.lFrame.bindingIndex = value;
}
function nextBindingIndex() {
	return instructionState.lFrame.bindingIndex++;
}
function incrementBindingIndex(count) {
	const lFrame = instructionState.lFrame;
	const index = lFrame.bindingIndex;
	lFrame.bindingIndex = lFrame.bindingIndex + count;
	return index;
}
function isInI18nBlock() {
	return instructionState.lFrame.inI18n;
}
function setBindingRootForHostBindings(bindingRootIndex, currentDirectiveIndex) {
	const lFrame = instructionState.lFrame;
	lFrame.bindingIndex = lFrame.bindingRootIndex = bindingRootIndex;
	setCurrentDirectiveIndex(currentDirectiveIndex);
}
function getCurrentDirectiveIndex() {
	return instructionState.lFrame.currentDirectiveIndex;
}
function setCurrentDirectiveIndex(currentDirectiveIndex) {
	instructionState.lFrame.currentDirectiveIndex = currentDirectiveIndex;
}
function getCurrentDirectiveDef(tData) {
	const currentDirectiveIndex = instructionState.lFrame.currentDirectiveIndex;
	return currentDirectiveIndex === -1 ? null : tData[currentDirectiveIndex];
}
function getCurrentQueryIndex() {
	return instructionState.lFrame.currentQueryIndex;
}
function setCurrentQueryIndex(value) {
	instructionState.lFrame.currentQueryIndex = value;
}
function getDeclarationTNode(lView) {
	const tView = lView[1];
	if (tView.type === 2) return tView.declTNode;
	if (tView.type === 1) return lView[5];
	return null;
}
function enterDI(lView, tNode, flags) {
	if (flags & 4) {
		let parentTNode = tNode;
		let parentLView = lView;
		while (true) {
			parentTNode = parentTNode.parent;
			if (parentTNode === null && !(flags & 1)) {
				parentTNode = getDeclarationTNode(parentLView);
				if (parentTNode === null) break;
				parentLView = parentLView[14];
				if (parentTNode.type & 10) break;
			} else break;
		}
		if (parentTNode === null) return false;
		else {
			tNode = parentTNode;
			lView = parentLView;
		}
	}
	const lFrame = instructionState.lFrame = allocLFrame();
	lFrame.currentTNode = tNode;
	lFrame.lView = lView;
	return true;
}
function enterView(newView) {
	const newLFrame = allocLFrame();
	const tView = newView[1];
	instructionState.lFrame = newLFrame;
	newLFrame.currentTNode = tView.firstChild;
	newLFrame.lView = newView;
	newLFrame.tView = tView;
	newLFrame.contextLView = newView;
	newLFrame.bindingIndex = tView.bindingStartIndex;
	newLFrame.inI18n = false;
}
function allocLFrame() {
	const currentLFrame = instructionState.lFrame;
	const childLFrame = currentLFrame === null ? null : currentLFrame.child;
	return childLFrame === null ? createLFrame(currentLFrame) : childLFrame;
}
function createLFrame(parent) {
	const lFrame = {
		currentTNode: null,
		isParent: true,
		lView: null,
		tView: null,
		selectedIndex: -1,
		contextLView: null,
		elementDepthCount: 0,
		currentNamespace: null,
		currentDirectiveIndex: -1,
		bindingRootIndex: -1,
		bindingIndex: -1,
		currentQueryIndex: 0,
		parent,
		child: null,
		inI18n: false
	};
	parent !== null && (parent.child = lFrame);
	return lFrame;
}
function leaveViewLight() {
	const oldLFrame = instructionState.lFrame;
	instructionState.lFrame = oldLFrame.parent;
	oldLFrame.currentTNode = null;
	oldLFrame.lView = null;
	return oldLFrame;
}
var leaveDI = leaveViewLight;
function leaveView() {
	const oldLFrame = leaveViewLight();
	oldLFrame.isParent = true;
	oldLFrame.tView = null;
	oldLFrame.selectedIndex = -1;
	oldLFrame.contextLView = null;
	oldLFrame.elementDepthCount = 0;
	oldLFrame.currentDirectiveIndex = -1;
	oldLFrame.currentNamespace = null;
	oldLFrame.bindingRootIndex = -1;
	oldLFrame.bindingIndex = -1;
	oldLFrame.currentQueryIndex = 0;
}
function nextContextImpl(level) {
	return (instructionState.lFrame.contextLView = walkUpViews(level, instructionState.lFrame.contextLView))[8];
}
function getSelectedIndex() {
	return instructionState.lFrame.selectedIndex;
}
function setSelectedIndex(index) {
	instructionState.lFrame.selectedIndex = index;
}
function getSelectedTNode() {
	const lFrame = instructionState.lFrame;
	return getTNode(lFrame.tView, lFrame.selectedIndex);
}
function getNamespace() {
	return instructionState.lFrame.currentNamespace;
}
var _wasLastNodeCreated = true;
function wasLastNodeCreated() {
	return _wasLastNodeCreated;
}
function lastNodeWasCreated(flag) {
	_wasLastNodeCreated = flag;
}
function createInjector(defType, parent = null, additionalProviders = null, name) {
	const injector = createInjectorWithoutInjectorInstances(defType, parent, additionalProviders, name);
	injector.resolveInjectorInitializers();
	return injector;
}
function createInjectorWithoutInjectorInstances(defType, parent = null, additionalProviders = null, name, scopes = /* @__PURE__ */ new Set()) {
	return new R3Injector([additionalProviders || EMPTY_ARRAY, importProvidersFrom(defType)], parent || getNullInjector(), null, scopes);
}
var Injector = class {
	static create(options, parent) {
		if (Array.isArray(options)) return createInjector({ name: "" }, parent, options, "");
		else {
			const name = options.name ?? "";
			return createInjector({ name }, options.parent, options.providers, name);
		}
	}
};
_Injector = Injector;
_defineProperty(Injector, "THROW_IF_NOT_FOUND", THROW_IF_NOT_FOUND);
_defineProperty(Injector, "NULL", new NullInjector());
_defineProperty(Injector, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
	token: _Injector,
	providedIn: "any",
	factory: () => ɵɵinject(INJECTOR$1)
}));
_defineProperty(Injector, "__NG_ELEMENT_ID__", -1);
var DOCUMENT$1 = /*#__PURE__*/ new InjectionToken("");
var DestroyRef = class {};
_defineProperty(DestroyRef, "__NG_ELEMENT_ID__", injectDestroyRef);
_defineProperty(DestroyRef, "__NG_ENV_ID__", (injector) => injector);
var NodeInjectorDestroyRef = class extends DestroyRef {
	constructor(_lView) {
		super();
		_defineProperty(this, "_lView", void 0);
		this._lView = _lView;
	}
	get destroyed() {
		return isDestroyed(this._lView);
	}
	onDestroy(callback) {
		const lView = this._lView;
		storeLViewOnDestroy(lView, callback);
		return () => removeLViewOnDestroy(lView, callback);
	}
};
function injectDestroyRef() {
	return new NodeInjectorDestroyRef(getLView());
}
var DEBUG_TASK_TRACKER = /*#__PURE__*/ new InjectionToken("");
var PendingTasksInternal = /*#__PURE__*/ (() => {
	var _PendingTasksInternal;
	class PendingTasksInternal {
		constructor() {
			_defineProperty(this, "taskId", 0);
			_defineProperty(this, "pendingTasks", /* @__PURE__ */ new Set());
			_defineProperty(this, "destroyed", false);
			_defineProperty(this, "pendingTask", new BehaviorSubject(false));
			_defineProperty(this, "debugTaskTracker", inject(DEBUG_TASK_TRACKER, { optional: true }));
		}
		get hasPendingTasks() {
			return this.destroyed ? false : this.pendingTask.value;
		}
		get hasPendingTasksObservable() {
			if (this.destroyed) return new Observable((subscriber) => {
				subscriber.next(false);
				subscriber.complete();
			});
			return this.pendingTask;
		}
		add() {
			if (!this.hasPendingTasks && !this.destroyed) this.pendingTask.next(true);
			const taskId = this.taskId++;
			this.pendingTasks.add(taskId);
			this.debugTaskTracker?.add(taskId);
			return taskId;
		}
		has(taskId) {
			return this.pendingTasks.has(taskId);
		}
		remove(taskId) {
			this.pendingTasks.delete(taskId);
			this.debugTaskTracker?.remove(taskId);
			if (this.pendingTasks.size === 0 && this.hasPendingTasks) this.pendingTask.next(false);
		}
		ngOnDestroy() {
			this.pendingTasks.clear();
			if (this.hasPendingTasks) this.pendingTask.next(false);
			this.destroyed = true;
			this.pendingTask.unsubscribe();
		}
	}
	_PendingTasksInternal = PendingTasksInternal;
	_defineProperty(PendingTasksInternal, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _PendingTasksInternal,
		providedIn: "root",
		factory: () => new _PendingTasksInternal()
	}));
	return PendingTasksInternal;
})();
var EventEmitter_ = class extends Subject {
	constructor(isAsync = false) {
		super();
		_defineProperty(this, "__isAsync", void 0);
		_defineProperty(this, "destroyRef", void 0);
		_defineProperty(this, "pendingTasks", void 0);
		this.__isAsync = isAsync;
		if (isInInjectionContext()) {
			this.destroyRef = inject(DestroyRef, { optional: true }) ?? void 0;
			this.pendingTasks = inject(PendingTasksInternal, { optional: true }) ?? void 0;
		}
	}
	emit(value) {
		const prevConsumer = setActiveConsumer(null);
		try {
			super.next(value);
		} finally {
			setActiveConsumer(prevConsumer);
		}
	}
	subscribe(observerOrNext, error, complete) {
		let nextFn = observerOrNext;
		let errorFn = error || (() => null);
		let completeFn = complete;
		if (observerOrNext && typeof observerOrNext === "object") {
			const observer = observerOrNext;
			nextFn = observer.next?.bind(observer);
			errorFn = observer.error?.bind(observer);
			completeFn = observer.complete?.bind(observer);
		}
		if (this.__isAsync) {
			errorFn = this.wrapInTimeout(errorFn);
			if (nextFn) nextFn = this.wrapInTimeout(nextFn);
			if (completeFn) completeFn = this.wrapInTimeout(completeFn);
		}
		const sink = super.subscribe({
			next: nextFn,
			error: errorFn,
			complete: completeFn
		});
		if (observerOrNext instanceof Subscription) observerOrNext.add(sink);
		return sink;
	}
	wrapInTimeout(fn) {
		return (value) => {
			const taskId = this.pendingTasks?.add();
			setTimeout(() => {
				try {
					fn(value);
				} finally {
					if (taskId !== void 0) this.pendingTasks?.remove(taskId);
				}
			});
		};
	}
};
var EventEmitter = EventEmitter_;
function noop(...args) {}
function scheduleCallbackWithRafRace(callback) {
	let timeoutId;
	let animationFrameId;
	function cleanup() {
		callback = noop;
		try {
			if (animationFrameId !== void 0 && typeof cancelAnimationFrame === "function") cancelAnimationFrame(animationFrameId);
			if (timeoutId !== void 0) clearTimeout(timeoutId);
		} catch {}
	}
	timeoutId = setTimeout(() => {
		callback();
		cleanup();
	});
	if (typeof requestAnimationFrame === "function") animationFrameId = requestAnimationFrame(() => {
		callback();
		cleanup();
	});
	return () => cleanup();
}
function scheduleCallbackWithMicrotask(callback) {
	queueMicrotask(() => callback());
	return () => {
		callback = noop;
	};
}
var isAngularZoneProperty = "isAngularZone";
var angularZoneInstanceIdProperty = "isAngularZone_ID";
var ngZoneInstanceId = 0;
var NgZone = class NgZone {
	constructor(options) {
		_defineProperty(this, "hasPendingMacrotasks", false);
		_defineProperty(this, "hasPendingMicrotasks", false);
		_defineProperty(this, "isStable", true);
		_defineProperty(this, "onUnstable", new EventEmitter(false));
		_defineProperty(this, "onMicrotaskEmpty", new EventEmitter(false));
		_defineProperty(this, "onStable", new EventEmitter(false));
		_defineProperty(this, "onError", new EventEmitter(false));
		const { enableLongStackTrace = false, shouldCoalesceEventChangeDetection = false, shouldCoalesceRunChangeDetection = false, scheduleInRootZone = false } = options;
		if (typeof Zone == "undefined") throw new RuntimeError(908, false);
		Zone.assertZonePatched();
		const self = this;
		self._nesting = 0;
		self._outer = self._inner = Zone.current;
		if (Zone["TaskTrackingZoneSpec"]) self._inner = self._inner.fork(new Zone["TaskTrackingZoneSpec"]());
		if (enableLongStackTrace && Zone["longStackTraceZoneSpec"]) self._inner = self._inner.fork(Zone["longStackTraceZoneSpec"]);
		self.shouldCoalesceEventChangeDetection = !shouldCoalesceRunChangeDetection && shouldCoalesceEventChangeDetection;
		self.shouldCoalesceRunChangeDetection = shouldCoalesceRunChangeDetection;
		self.callbackScheduled = false;
		self.scheduleInRootZone = scheduleInRootZone;
		forkInnerZoneWithAngularBehavior(self);
	}
	static isInAngularZone() {
		return typeof Zone !== "undefined" && Zone.current.get(isAngularZoneProperty) === true;
	}
	static assertInAngularZone() {
		if (!NgZone.isInAngularZone()) throw new RuntimeError(909, false);
	}
	static assertNotInAngularZone() {
		if (NgZone.isInAngularZone()) throw new RuntimeError(909, false);
	}
	run(fn, applyThis, applyArgs) {
		return this._inner.run(fn, applyThis, applyArgs);
	}
	runTask(fn, applyThis, applyArgs, name) {
		const zone = this._inner;
		const task = zone.scheduleEventTask("NgZoneEvent: " + name, fn, EMPTY_PAYLOAD, noop, noop);
		try {
			return zone.runTask(task, applyThis, applyArgs);
		} finally {
			zone.cancelTask(task);
		}
	}
	runGuarded(fn, applyThis, applyArgs) {
		return this._inner.runGuarded(fn, applyThis, applyArgs);
	}
	runOutsideAngular(fn) {
		return this._outer.run(fn);
	}
};
var EMPTY_PAYLOAD = {};
function checkStable(zone) {
	if (zone._nesting == 0 && !zone.hasPendingMicrotasks && !zone.isStable) try {
		zone._nesting++;
		zone.onMicrotaskEmpty.emit(null);
	} finally {
		zone._nesting--;
		if (!zone.hasPendingMicrotasks) try {
			zone.runOutsideAngular(() => zone.onStable.emit(null));
		} finally {
			zone.isStable = true;
		}
	}
}
function delayChangeDetectionForEvents(zone) {
	if (zone.isCheckStableRunning || zone.callbackScheduled) return;
	zone.callbackScheduled = true;
	function scheduleCheckStable() {
		scheduleCallbackWithRafRace(() => {
			zone.callbackScheduled = false;
			updateMicroTaskStatus(zone);
			zone.isCheckStableRunning = true;
			checkStable(zone);
			zone.isCheckStableRunning = false;
		});
	}
	if (zone.scheduleInRootZone) Zone.root.run(() => {
		scheduleCheckStable();
	});
	else zone._outer.run(() => {
		scheduleCheckStable();
	});
	updateMicroTaskStatus(zone);
}
function forkInnerZoneWithAngularBehavior(zone) {
	const delayChangeDetectionForEventsDelegate = () => {
		delayChangeDetectionForEvents(zone);
	};
	const instanceId = ngZoneInstanceId++;
	zone._inner = zone._inner.fork({
		name: "angular",
		properties: {
			[isAngularZoneProperty]: true,
			[angularZoneInstanceIdProperty]: instanceId,
			[angularZoneInstanceIdProperty + instanceId]: true
		},
		onInvokeTask: (delegate, current, target, task, applyThis, applyArgs) => {
			if (shouldBeIgnoredByZone(applyArgs)) return delegate.invokeTask(target, task, applyThis, applyArgs);
			try {
				onEnter(zone);
				return delegate.invokeTask(target, task, applyThis, applyArgs);
			} finally {
				if (zone.shouldCoalesceEventChangeDetection && task.type === "eventTask" || zone.shouldCoalesceRunChangeDetection) delayChangeDetectionForEventsDelegate();
				onLeave(zone);
			}
		},
		onInvoke: (delegate, current, target, callback, applyThis, applyArgs, source) => {
			try {
				onEnter(zone);
				return delegate.invoke(target, callback, applyThis, applyArgs, source);
			} finally {
				if (zone.shouldCoalesceRunChangeDetection && !zone.callbackScheduled && !isSchedulerTick(applyArgs)) delayChangeDetectionForEventsDelegate();
				onLeave(zone);
			}
		},
		onHasTask: (delegate, current, target, hasTaskState) => {
			delegate.hasTask(target, hasTaskState);
			if (current === target) {
				if (hasTaskState.change == "microTask") {
					zone._hasPendingMicrotasks = hasTaskState.microTask;
					updateMicroTaskStatus(zone);
					checkStable(zone);
				} else if (hasTaskState.change == "macroTask") zone.hasPendingMacrotasks = hasTaskState.macroTask;
			}
		},
		onHandleError: (delegate, current, target, error) => {
			delegate.handleError(target, error);
			zone.runOutsideAngular(() => zone.onError.emit(error));
			return false;
		}
	});
}
function updateMicroTaskStatus(zone) {
	if (zone._hasPendingMicrotasks || (zone.shouldCoalesceEventChangeDetection || zone.shouldCoalesceRunChangeDetection) && zone.callbackScheduled === true) zone.hasPendingMicrotasks = true;
	else zone.hasPendingMicrotasks = false;
}
function onEnter(zone) {
	zone._nesting++;
	if (zone.isStable) {
		zone.isStable = false;
		zone.onUnstable.emit(null);
	}
}
function onLeave(zone) {
	zone._nesting--;
	checkStable(zone);
}
var NoopNgZone = class {
	constructor() {
		_defineProperty(this, "hasPendingMicrotasks", false);
		_defineProperty(this, "hasPendingMacrotasks", false);
		_defineProperty(this, "isStable", true);
		_defineProperty(this, "onUnstable", new EventEmitter());
		_defineProperty(this, "onMicrotaskEmpty", new EventEmitter());
		_defineProperty(this, "onStable", new EventEmitter());
		_defineProperty(this, "onError", new EventEmitter());
	}
	run(fn, applyThis, applyArgs) {
		return fn.apply(applyThis, applyArgs);
	}
	runGuarded(fn, applyThis, applyArgs) {
		return fn.apply(applyThis, applyArgs);
	}
	runOutsideAngular(fn) {
		return fn();
	}
	runTask(fn, applyThis, applyArgs, name) {
		return fn.apply(applyThis, applyArgs);
	}
};
function shouldBeIgnoredByZone(applyArgs) {
	return hasApplyArgsData(applyArgs, "__ignore_ng_zone__");
}
function isSchedulerTick(applyArgs) {
	return hasApplyArgsData(applyArgs, "__scheduler_tick__");
}
function hasApplyArgsData(applyArgs, key) {
	if (!Array.isArray(applyArgs)) return false;
	if (applyArgs.length !== 1) return false;
	return applyArgs[0]?.data?.[key] === true;
}
var ErrorHandler = class {
	constructor() {
		_defineProperty(this, "_console", console);
	}
	handleError(error) {
		this._console.error("ERROR", error);
	}
};
var INTERNAL_APPLICATION_ERROR_HANDLER = /*#__PURE__*/ new InjectionToken("", { factory: () => {
	const zone = inject(NgZone);
	const injector = inject(EnvironmentInjector);
	let userErrorHandler;
	return (e) => {
		zone.runOutsideAngular(() => {
			if (injector.destroyed && !userErrorHandler) setTimeout(() => {
				throw e;
			});
			else {
				userErrorHandler ?? (userErrorHandler = injector.get(ErrorHandler));
				userErrorHandler.handleError(e);
			}
		});
	};
} });
var errorHandlerEnvironmentInitializer = {
	provide: ENVIRONMENT_INITIALIZER,
	useValue: () => {
		inject(ErrorHandler, { optional: true });
	},
	multi: true
};
var globalErrorListeners = /*#__PURE__*/ new InjectionToken("", { factory: () => {
	const window = inject(DOCUMENT$1).defaultView;
	if (!window) return;
	const errorHandler = inject(INTERNAL_APPLICATION_ERROR_HANDLER);
	const rejectionListener = (e) => {
		errorHandler(e.reason);
		e.preventDefault();
	};
	const errorListener = (e) => {
		if (e.error) errorHandler(e.error);
		else errorHandler(new Error(e.message, { cause: e }));
		e.preventDefault();
	};
	const setupEventListeners = () => {
		window.addEventListener("unhandledrejection", rejectionListener);
		window.addEventListener("error", errorListener);
	};
	if (typeof Zone !== "undefined") Zone.root.run(setupEventListeners);
	else setupEventListeners();
	inject(DestroyRef).onDestroy(() => {
		window.removeEventListener("error", errorListener);
		window.removeEventListener("unhandledrejection", rejectionListener);
	});
} });
function provideBrowserGlobalErrorListeners() {
	return makeEnvironmentProviders([provideEnvironmentInitializer(() => void inject(globalErrorListeners))]);
}
function signal(initialValue, options) {
	const [get, set, update] = createSignal(initialValue, options?.equal);
	const signalFn = get;
	signalFn[SIGNAL];
	signalFn.set = set;
	signalFn.update = update;
	signalFn.asReadonly = signalAsReadonlyFn.bind(signalFn);
	return signalFn;
}
function signalAsReadonlyFn() {
	const node = this[SIGNAL];
	if (node.readonlyFn === void 0) {
		const readonlyFn = () => this();
		readonlyFn[SIGNAL] = node;
		node.readonlyFn = readonlyFn;
	}
	return node.readonlyFn;
}
var APP_ID = /*#__PURE__*/ new InjectionToken("", { factory: () => DEFAULT_APP_ID });
var DEFAULT_APP_ID = "ng";
var PLATFORM_INITIALIZER = /*#__PURE__*/ new InjectionToken("");
var PLATFORM_ID = /*#__PURE__*/ new InjectionToken("", {
	providedIn: "platform",
	factory: () => "unknown"
});
var CSP_NONCE = /*#__PURE__*/ new InjectionToken("", { factory: () => {
	return inject(DOCUMENT$1).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce") || null;
} });
function makeStateKey(key) {
	return key;
}
function createDictionary() {
	return Object.create(null);
}
var TransferState = /*#__PURE__*/ (() => {
	var _TransferState;
	class TransferState {
		constructor() {
			_defineProperty(this, "store", createDictionary());
			_defineProperty(this, "onSerializeCallbacks", createDictionary());
		}
		get(key, defaultValue) {
			if (!Object.hasOwn(this.store, key)) return defaultValue;
			const value = this.store[key];
			return value !== void 0 ? value : defaultValue;
		}
		set(key, value) {
			this.store[key] = value;
		}
		remove(key) {
			delete this.store[key];
		}
		hasKey(key) {
			return Object.hasOwn(this.store, key);
		}
		get isEmpty() {
			return Object.keys(this.store).length === 0;
		}
		onSerialize(key, callback) {
			this.onSerializeCallbacks[key] = callback;
		}
		toJson() {
			for (const key in this.onSerializeCallbacks) if (Object.hasOwn(this.onSerializeCallbacks, key)) try {
				this.store[key] = this.onSerializeCallbacks[key]();
			} catch (e) {
				console.warn("Exception in onSerialize callback: ", e);
			}
			return JSON.stringify(this.store).replace(/</g, "\\u003C").replace(/\//g, "\\u002F");
		}
	}
	_TransferState = TransferState;
	_defineProperty(TransferState, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _TransferState,
		providedIn: "root",
		factory: () => {
			const transferState = new _TransferState();
			transferState.store = retrieveTransferredState(inject(DOCUMENT$1), inject(APP_ID));
			return transferState;
		}
	}));
	return TransferState;
})();
function retrieveTransferredState(doc, appId) {
	const script = doc.getElementById(appId + "-state");
	if (script?.tagName === "SCRIPT" && script.textContent) try {
		return Object.assign(createDictionary(), JSON.parse(script.textContent));
	} catch (e) {
		console.warn("Exception while restoring TransferState for app " + appId, e);
	}
	return createDictionary();
}
var ViewContext = /*#__PURE__*/ (() => {
	class ViewContext {
		constructor(view, node) {
			_defineProperty(this, "view", void 0);
			_defineProperty(this, "node", void 0);
			this.view = view;
			this.node = node;
		}
	}
	_defineProperty(ViewContext, "__NG_ELEMENT_ID__", injectViewContext);
	return ViewContext;
})();
function injectViewContext() {
	return new ViewContext(getLView(), getCurrentTNode());
}
var ChangeDetectionScheduler = class {};
var ZONELESS_ENABLED = /*#__PURE__*/ new InjectionToken("", { factory: () => true });
var SCHEDULE_IN_ROOT_ZONE = /*#__PURE__*/ new InjectionToken("");
var EffectScheduler = /*#__PURE__*/ (() => {
	var _EffectScheduler;
	class EffectScheduler {}
	_EffectScheduler = EffectScheduler;
	_defineProperty(EffectScheduler, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _EffectScheduler,
		providedIn: "root",
		factory: () => new ZoneAwareEffectScheduler()
	}));
	return EffectScheduler;
})();
var ZoneAwareEffectScheduler = class {
	constructor() {
		_defineProperty(this, "dirtyEffectCount", 0);
		_defineProperty(this, "queues", /* @__PURE__ */ new Map());
	}
	add(handle) {
		this.enqueue(handle);
		this.schedule(handle);
	}
	schedule(handle) {
		if (!handle.dirty) return;
		this.dirtyEffectCount++;
	}
	remove(handle) {
		const zone = handle.zone;
		const queue = this.queues.get(zone);
		if (!queue.has(handle)) return;
		queue.delete(handle);
		if (handle.dirty) this.dirtyEffectCount--;
	}
	enqueue(handle) {
		const zone = handle.zone;
		if (!this.queues.has(zone)) this.queues.set(zone, /* @__PURE__ */ new Set());
		const queue = this.queues.get(zone);
		if (queue.has(handle)) return;
		queue.add(handle);
	}
	flush() {
		while (this.dirtyEffectCount > 0) {
			let ranOneEffect = false;
			for (const [zone, queue] of this.queues) if (zone === null) ranOneEffect || (ranOneEffect = this.flushQueue(queue));
			else ranOneEffect || (ranOneEffect = zone.run(() => this.flushQueue(queue)));
			if (!ranOneEffect) this.dirtyEffectCount = 0;
		}
	}
	flushQueue(queue) {
		let ranOneEffect = false;
		for (const handle of queue) {
			if (!handle.dirty) continue;
			this.dirtyEffectCount--;
			ranOneEffect = true;
			handle.run();
		}
		return ranOneEffect;
	}
};
var EffectRefImpl = class {
	constructor(node) {
		_defineProperty(this, SIGNAL, void 0);
		this[SIGNAL] = node;
	}
	destroy() {
		this[SIGNAL].destroy();
	}
};
function effect(effectFn, options) {
	const injector = options?.injector ?? inject(Injector);
	let destroyRef = options?.manualCleanup !== true ? injector.get(DestroyRef) : null;
	let node;
	const viewContext = injector.get(ViewContext, null, { optional: true });
	const notifier = injector.get(ChangeDetectionScheduler);
	if (viewContext !== null) {
		node = createViewEffect(viewContext.view, notifier, effectFn);
		if (destroyRef instanceof NodeInjectorDestroyRef && destroyRef._lView === viewContext.view) destroyRef = null;
	} else node = createRootEffect(effectFn, injector.get(EffectScheduler), notifier);
	node.injector = injector;
	if (destroyRef !== null) node.onDestroyFns = [destroyRef.onDestroy(() => node.destroy())];
	return new EffectRefImpl(node);
}
var EFFECT_NODE = /* @__PURE__ */ (() => ({
	...BASE_EFFECT_NODE,
	cleanupFns: void 0,
	zone: null,
	onDestroyFns: null,
	run() {
		const prevRefreshingViews = setIsRefreshingViews(false);
		try {
			runEffect(this);
		} finally {
			setIsRefreshingViews(prevRefreshingViews);
		}
	},
	cleanup() {
		if (!this.cleanupFns?.length) return;
		const prevConsumer = setActiveConsumer(null);
		try {
			while (this.cleanupFns.length) this.cleanupFns.pop()();
		} finally {
			this.cleanupFns = [];
			setActiveConsumer(prevConsumer);
		}
	}
}))();
var ROOT_EFFECT_NODE = /* @__PURE__ */ (() => ({
	...EFFECT_NODE,
	consumerMarkedDirty() {
		this.scheduler.schedule(this);
		this.notifier.notify(12);
	},
	destroy() {
		consumerDestroy(this);
		if (this.onDestroyFns !== null) for (const fn of this.onDestroyFns) fn();
		this.cleanup();
		this.scheduler.remove(this);
	}
}))();
var VIEW_EFFECT_NODE = /* @__PURE__ */ (() => ({
	...EFFECT_NODE,
	consumerMarkedDirty() {
		this.view[2] |= 8192;
		markAncestorsForTraversal(this.view);
		this.notifier.notify(13);
	},
	destroy() {
		consumerDestroy(this);
		if (this.onDestroyFns !== null) for (const fn of this.onDestroyFns) fn();
		this.cleanup();
		this.view[23]?.delete(this);
	}
}))();
function createViewEffect(view, notifier, fn) {
	const node = Object.create(VIEW_EFFECT_NODE);
	node.view = view;
	node.zone = typeof Zone !== "undefined" ? Zone.current : null;
	node.notifier = notifier;
	node.fn = createEffectFn(node, fn);
	view[23] ?? (view[23] = /* @__PURE__ */ new Set());
	view[23].add(node);
	node.consumerMarkedDirty(node);
	return node;
}
function createRootEffect(fn, scheduler, notifier) {
	const node = Object.create(ROOT_EFFECT_NODE);
	node.fn = createEffectFn(node, fn);
	node.scheduler = scheduler;
	node.notifier = notifier;
	node.zone = typeof Zone !== "undefined" ? Zone.current : null;
	node.scheduler.add(node);
	node.notifier.notify(12);
	return node;
}
function createEffectFn(node, fn) {
	return () => {
		fn((cleanupFn) => (node.cleanupFns ?? (node.cleanupFns = [])).push(cleanupFn));
	};
}
function isSignal(value) {
	return typeof value === "function" && value[SIGNAL] !== void 0;
}
function isWritableSignal(value) {
	return isSignal(value) && typeof value.set === "function";
}
var PendingTasks = /*#__PURE__*/ (() => {
	var _PendingTasks;
	class PendingTasks {
		constructor() {
			_defineProperty(this, "internalPendingTasks", inject(PendingTasksInternal));
			_defineProperty(this, "scheduler", inject(ChangeDetectionScheduler));
			_defineProperty(this, "errorHandler", inject(INTERNAL_APPLICATION_ERROR_HANDLER));
		}
		add() {
			const taskId = this.internalPendingTasks.add();
			return () => {
				if (!this.internalPendingTasks.has(taskId)) return;
				this.scheduler.notify(11);
				this.internalPendingTasks.remove(taskId);
			};
		}
		run(fn) {
			const removeTask = this.add();
			try {
				fn().catch(this.errorHandler).finally(removeTask);
			} catch (err) {
				this.errorHandler(err);
				removeTask();
			}
		}
	}
	_PendingTasks = PendingTasks;
	_defineProperty(PendingTasks, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _PendingTasks,
		providedIn: "root",
		factory: () => new _PendingTasks()
	}));
	return PendingTasks;
})();
//#endregion
//#region node_modules/.pnpm/@angular+core@22.1.5_@angular+compiler@22.1.5_rxjs@7.8.2_zone.js@0.15.1/node_modules/@angular/core/fesm2022/_attribute-chunk.mjs
/**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
var Attribute = { JSACTION: "jsaction" };
//#endregion
//#region node_modules/.pnpm/@angular+core@22.1.5_@angular+compiler@22.1.5_rxjs@7.8.2_zone.js@0.15.1/node_modules/@angular/core/fesm2022/_debug_node-chunk.mjs
/**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
var _Symbol$iterator;
var REQUIRED_UNSET_VALUE = /* @__PURE__ */ Symbol("InputSignalNode#UNSET");
var INPUT_SIGNAL_NODE = /* @__PURE__ */ (() => {
	return {
		...SIGNAL_NODE,
		transformFn: void 0,
		applyValueToInputSignal(node, value) {
			signalSetFn(node, value);
		}
	};
})();
function noSideEffects(fn) {
	return { toString: fn }.toString();
}
var ProfilerEvent = /*#__PURE__*/ (function(ProfilerEvent) {
	ProfilerEvent[ProfilerEvent["TemplateCreateStart"] = 0] = "TemplateCreateStart";
	ProfilerEvent[ProfilerEvent["TemplateCreateEnd"] = 1] = "TemplateCreateEnd";
	ProfilerEvent[ProfilerEvent["TemplateUpdateStart"] = 2] = "TemplateUpdateStart";
	ProfilerEvent[ProfilerEvent["TemplateUpdateEnd"] = 3] = "TemplateUpdateEnd";
	ProfilerEvent[ProfilerEvent["LifecycleHookStart"] = 4] = "LifecycleHookStart";
	ProfilerEvent[ProfilerEvent["LifecycleHookEnd"] = 5] = "LifecycleHookEnd";
	ProfilerEvent[ProfilerEvent["OutputStart"] = 6] = "OutputStart";
	ProfilerEvent[ProfilerEvent["OutputEnd"] = 7] = "OutputEnd";
	ProfilerEvent[ProfilerEvent["BootstrapApplicationStart"] = 8] = "BootstrapApplicationStart";
	ProfilerEvent[ProfilerEvent["BootstrapApplicationEnd"] = 9] = "BootstrapApplicationEnd";
	ProfilerEvent[ProfilerEvent["BootstrapComponentStart"] = 10] = "BootstrapComponentStart";
	ProfilerEvent[ProfilerEvent["BootstrapComponentEnd"] = 11] = "BootstrapComponentEnd";
	ProfilerEvent[ProfilerEvent["ChangeDetectionStart"] = 12] = "ChangeDetectionStart";
	ProfilerEvent[ProfilerEvent["ChangeDetectionEnd"] = 13] = "ChangeDetectionEnd";
	ProfilerEvent[ProfilerEvent["ChangeDetectionSyncStart"] = 14] = "ChangeDetectionSyncStart";
	ProfilerEvent[ProfilerEvent["ChangeDetectionSyncEnd"] = 15] = "ChangeDetectionSyncEnd";
	ProfilerEvent[ProfilerEvent["AfterRenderHooksStart"] = 16] = "AfterRenderHooksStart";
	ProfilerEvent[ProfilerEvent["AfterRenderHooksEnd"] = 17] = "AfterRenderHooksEnd";
	ProfilerEvent[ProfilerEvent["ComponentStart"] = 18] = "ComponentStart";
	ProfilerEvent[ProfilerEvent["ComponentEnd"] = 19] = "ComponentEnd";
	ProfilerEvent[ProfilerEvent["DeferBlockStateStart"] = 20] = "DeferBlockStateStart";
	ProfilerEvent[ProfilerEvent["DeferBlockStateEnd"] = 21] = "DeferBlockStateEnd";
	ProfilerEvent[ProfilerEvent["DynamicComponentStart"] = 22] = "DynamicComponentStart";
	ProfilerEvent[ProfilerEvent["DynamicComponentEnd"] = 23] = "DynamicComponentEnd";
	ProfilerEvent[ProfilerEvent["HostBindingsUpdateStart"] = 24] = "HostBindingsUpdateStart";
	ProfilerEvent[ProfilerEvent["HostBindingsUpdateEnd"] = 25] = "HostBindingsUpdateEnd";
	return ProfilerEvent;
})(ProfilerEvent || {});
var SimpleChange = class {
	constructor(previousValue, currentValue, firstChange) {
		_defineProperty(this, "previousValue", void 0);
		_defineProperty(this, "currentValue", void 0);
		_defineProperty(this, "firstChange", void 0);
		this.previousValue = previousValue;
		this.currentValue = currentValue;
		this.firstChange = firstChange;
	}
	isFirstChange() {
		return this.firstChange;
	}
};
function applyValueToInputField(instance, inputSignalNode, privateName, value) {
	if (inputSignalNode !== null) inputSignalNode.applyValueToInputSignal(inputSignalNode, value);
	else instance[privateName] = value;
}
var _ngOnChangesFeatureImpl = null;
var ɵɵNgOnChangesFeature = /* @__PURE__ */ (() => {
	_ngOnChangesFeatureImpl = NgOnChangesFeatureImpl;
	const ɵɵNgOnChangesFeatureImpl = () => NgOnChangesFeatureImpl;
	ɵɵNgOnChangesFeatureImpl.ngInherit = true;
	return ɵɵNgOnChangesFeatureImpl;
})();
function getNgOnChangesFeatureImpl() {
	return _ngOnChangesFeatureImpl;
}
function NgOnChangesFeatureImpl(definition) {
	if (definition.type.prototype.ngOnChanges) definition.setInput = ngOnChangesSetInput;
	return rememberChangeHistoryAndInvokeOnChangesHook;
}
function rememberChangeHistoryAndInvokeOnChangesHook() {
	const simpleChangesStore = getSimpleChangesStore(this);
	const current = simpleChangesStore?.current;
	if (current) {
		const previous = simpleChangesStore.previous;
		if (previous === EMPTY_OBJ) simpleChangesStore.previous = current;
		else for (let key in current) previous[key] = current[key];
		simpleChangesStore.current = null;
		this.ngOnChanges(current);
	}
}
function ngOnChangesSetInput(instance, inputSignalNode, value, publicName, privateName) {
	const declaredName = this.declaredInputs[publicName];
	const simpleChangesStore = getSimpleChangesStore(instance) || setSimpleChangesStore(instance, {
		previous: EMPTY_OBJ,
		current: null
	});
	const current = simpleChangesStore.current || (simpleChangesStore.current = {});
	const previous = simpleChangesStore.previous;
	const previousChange = previous[declaredName];
	current[declaredName] = new SimpleChange(previousChange && previousChange.currentValue, value, previous === EMPTY_OBJ);
	applyValueToInputField(instance, inputSignalNode, privateName, value);
}
var SIMPLE_CHANGES_STORE = "__ngSimpleChanges__";
function getSimpleChangesStore(instance) {
	return Object.hasOwn(instance, SIMPLE_CHANGES_STORE) ? instance[SIMPLE_CHANGES_STORE] || null : null;
}
function setSimpleChangesStore(instance, store) {
	return instance[SIMPLE_CHANGES_STORE] = store;
}
var profilerCallbacks = [];
var profiler = function(event, instance = null, eventFn) {
	for (let i = 0; i < profilerCallbacks.length; i++) {
		const profilerCallback = profilerCallbacks[i];
		profilerCallback(event, instance, eventFn);
	}
};
function registerPreOrderHooks(directiveIndex, directiveDef, tView) {
	const { ngOnChanges, ngOnInit, ngDoCheck } = directiveDef.type.prototype;
	if (ngOnChanges) {
		const wrappedOnChanges = getNgOnChangesFeatureImpl()(directiveDef);
		(tView.preOrderHooks ?? (tView.preOrderHooks = [])).push(directiveIndex, wrappedOnChanges);
		(tView.preOrderCheckHooks ?? (tView.preOrderCheckHooks = [])).push(directiveIndex, wrappedOnChanges);
	}
	if (ngOnInit) (tView.preOrderHooks ?? (tView.preOrderHooks = [])).push(0 - directiveIndex, ngOnInit);
	if (ngDoCheck) {
		(tView.preOrderHooks ?? (tView.preOrderHooks = [])).push(directiveIndex, ngDoCheck);
		(tView.preOrderCheckHooks ?? (tView.preOrderCheckHooks = [])).push(directiveIndex, ngDoCheck);
	}
}
function registerPostOrderHooks(tView, tNode) {
	for (let i = tNode.directiveStart, end = tNode.directiveEnd; i < end; i++) {
		const { ngAfterContentInit, ngAfterContentChecked, ngAfterViewInit, ngAfterViewChecked, ngOnDestroy } = tView.data[i].type.prototype;
		if (ngAfterContentInit) (tView.contentHooks ?? (tView.contentHooks = [])).push(-i, ngAfterContentInit);
		if (ngAfterContentChecked) {
			(tView.contentHooks ?? (tView.contentHooks = [])).push(i, ngAfterContentChecked);
			(tView.contentCheckHooks ?? (tView.contentCheckHooks = [])).push(i, ngAfterContentChecked);
		}
		if (ngAfterViewInit) (tView.viewHooks ?? (tView.viewHooks = [])).push(-i, ngAfterViewInit);
		if (ngAfterViewChecked) {
			(tView.viewHooks ?? (tView.viewHooks = [])).push(i, ngAfterViewChecked);
			(tView.viewCheckHooks ?? (tView.viewCheckHooks = [])).push(i, ngAfterViewChecked);
		}
		if (ngOnDestroy != null) (tView.destroyHooks ?? (tView.destroyHooks = [])).push(i, ngOnDestroy);
	}
}
function executeCheckHooks(lView, hooks, nodeIndex) {
	callHooks(lView, hooks, 3, nodeIndex);
}
function executeInitAndCheckHooks(lView, hooks, initPhase, nodeIndex) {
	if ((lView[2] & 3) === initPhase) callHooks(lView, hooks, initPhase, nodeIndex);
}
function incrementInitPhaseFlags(lView, initPhase) {
	let flags = lView[2];
	if ((flags & 3) === initPhase) {
		flags &= 16383;
		flags += 1;
		lView[2] = flags;
	}
}
function callHooks(currentView, arr, initPhase, currentNodeIndex) {
	const startIndex = currentNodeIndex !== void 0 ? currentView[17] & 65535 : 0;
	const nodeIndexLimit = currentNodeIndex != null ? currentNodeIndex : -1;
	const max = arr.length - 1;
	let lastNodeIndexFound = 0;
	for (let i = startIndex; i < max; i++) if (typeof arr[i + 1] === "number") {
		lastNodeIndexFound = arr[i];
		if (currentNodeIndex != null && lastNodeIndexFound >= currentNodeIndex) break;
	} else {
		if (arr[i] < 0) currentView[17] += 65536;
		if (lastNodeIndexFound < nodeIndexLimit || nodeIndexLimit == -1) {
			callHook(currentView, initPhase, arr, i);
			currentView[17] = (currentView[17] & 4294901760) + i + 2;
		}
		i++;
	}
}
function callHookInternal(directive, hook) {
	profiler(ProfilerEvent.LifecycleHookStart, directive, hook);
	const prevConsumer = setActiveConsumer(null);
	try {
		hook.call(directive);
	} finally {
		setActiveConsumer(prevConsumer);
		profiler(ProfilerEvent.LifecycleHookEnd, directive, hook);
	}
}
function callHook(currentView, initPhase, arr, i) {
	const isInitHook = arr[i] < 0;
	const hook = arr[i + 1];
	const directive = currentView[isInitHook ? -arr[i] : arr[i]];
	if (isInitHook) {
		if (currentView[2] >> 14 < currentView[17] >> 16 && (currentView[2] & 3) === initPhase) {
			currentView[2] += 16384;
			callHookInternal(directive, hook);
		}
	} else callHookInternal(directive, hook);
}
var NO_PARENT_INJECTOR = -1;
var NodeInjectorFactory = class {
	constructor(factory, isViewProvider, injectImplementation, name) {
		_defineProperty(this, "factory", void 0);
		_defineProperty(this, "name", void 0);
		_defineProperty(this, "injectImpl", void 0);
		_defineProperty(this, "resolving", false);
		_defineProperty(this, "canSeeViewProviders", void 0);
		_defineProperty(this, "multi", void 0);
		_defineProperty(this, "componentProviders", void 0);
		_defineProperty(this, "index", void 0);
		_defineProperty(this, "providerFactory", void 0);
		this.factory = factory;
		this.name = name;
		this.canSeeViewProviders = isViewProvider;
		this.injectImpl = injectImplementation;
	}
};
function isTNodeShape(value) {
	return value != null && typeof value === "object" && (value.insertBeforeIndex === null || typeof value.insertBeforeIndex === "number" || Array.isArray(value.insertBeforeIndex));
}
function isLetDeclaration(tNode) {
	return !!(tNode.type & 128);
}
function hasClassInput(tNode) {
	return (tNode.flags & 8) !== 0;
}
function hasStyleInput(tNode) {
	return (tNode.flags & 16) !== 0;
}
function setUpAttributes(renderer, native, attrs) {
	let i = 0;
	while (i < attrs.length) {
		const value = attrs[i];
		if (typeof value === "number") {
			if (value !== 0) break;
			i++;
			const namespaceURI = attrs[i++];
			const attrName = attrs[i++];
			const attrVal = attrs[i++];
			renderer.setAttribute(native, attrName, attrVal, namespaceURI);
		} else {
			const attrName = value;
			const attrVal = attrs[++i];
			if (isAnimationProp(attrName)) renderer.setProperty(native, attrName, attrVal);
			else renderer.setAttribute(native, attrName, attrVal);
			i++;
		}
	}
	return i;
}
function isNameOnlyAttributeMarker(marker) {
	return marker === 3 || marker === 4 || marker === 6;
}
function isAnimationProp(name) {
	return name.charCodeAt(0) === 64;
}
function mergeHostAttrs(dst, src) {
	if (src === null || src.length === 0);
	else if (dst === null || dst.length === 0) dst = src.slice();
	else {
		let srcMarker = -1;
		for (let i = 0; i < src.length; i++) {
			const item = src[i];
			if (typeof item === "number") srcMarker = item;
			else if (srcMarker === 0);
			else if (srcMarker === -1 || srcMarker === 2) mergeHostAttribute(dst, srcMarker, item, null, src[++i]);
			else mergeHostAttribute(dst, srcMarker, item, null, null);
		}
	}
	return dst;
}
function mergeHostAttribute(dst, marker, key1, key2, value) {
	let i = 0;
	let markerInsertPosition = dst.length;
	if (marker === -1) markerInsertPosition = -1;
	else while (i < dst.length) {
		const dstValue = dst[i++];
		if (typeof dstValue === "number") {
			if (dstValue === marker) {
				markerInsertPosition = -1;
				break;
			} else if (dstValue > marker) {
				markerInsertPosition = i - 1;
				break;
			}
		}
	}
	while (i < dst.length) {
		const item = dst[i];
		if (typeof item === "number") break;
		else if (item === key1) {
			if (value !== null) dst[i + 1] = value;
			return;
		}
		i++;
		if (value !== null) i++;
	}
	if (markerInsertPosition !== -1) {
		dst.splice(markerInsertPosition, 0, marker);
		i = markerInsertPosition + 1;
	}
	dst.splice(i++, 0, key1);
	if (value !== null) dst.splice(i++, 0, value);
}
function hasParentInjector(parentLocation) {
	return parentLocation !== NO_PARENT_INJECTOR;
}
function getParentInjectorIndex(parentLocation) {
	return parentLocation & 32767;
}
function getParentInjectorViewOffset(parentLocation) {
	return parentLocation >> 16;
}
function getParentInjectorView(location, startView) {
	let viewOffset = getParentInjectorViewOffset(location);
	let parentView = startView;
	while (viewOffset > 0) {
		parentView = parentView[14];
		viewOffset--;
	}
	return parentView;
}
var includeViewProviders = true;
function setIncludeViewProviders(v) {
	const oldValue = includeViewProviders;
	includeViewProviders = v;
	return oldValue;
}
var BLOOM_MASK = 255;
var BLOOM_BUCKET_BITS = 5;
var nextNgElementId = 0;
var NOT_FOUND = {};
function bloomAdd(injectorIndex, tView, type) {
	let id;
	if (typeof type === "string") id = type.charCodeAt(0) || 0;
	else if (Object.hasOwn(type, NG_ELEMENT_ID)) id = type[NG_ELEMENT_ID];
	if (id == null) id = type[NG_ELEMENT_ID] = nextNgElementId++;
	const bloomHash = id & BLOOM_MASK;
	const mask = 1 << bloomHash;
	tView.data[injectorIndex + (bloomHash >> BLOOM_BUCKET_BITS)] |= mask;
}
function getOrCreateNodeInjectorForNode(tNode, lView) {
	const existingInjectorIndex = getInjectorIndex(tNode, lView);
	if (existingInjectorIndex !== -1) return existingInjectorIndex;
	const tView = lView[1];
	if (tView.firstCreatePass) {
		tNode.injectorIndex = lView.length;
		insertBloom(tView.data, tNode);
		insertBloom(lView, null);
		insertBloom(tView.blueprint, null);
	}
	const parentLoc = getParentInjectorLocation(tNode, lView);
	const injectorIndex = tNode.injectorIndex;
	if (hasParentInjector(parentLoc)) {
		const parentIndex = getParentInjectorIndex(parentLoc);
		const parentLView = getParentInjectorView(parentLoc, lView);
		const parentData = parentLView[1].data;
		for (let i = 0; i < 8; i++) lView[injectorIndex + i] = parentLView[parentIndex + i] | parentData[parentIndex + i];
	}
	lView[injectorIndex + 8] = parentLoc;
	return injectorIndex;
}
function insertBloom(arr, footer) {
	arr.push(0, 0, 0, 0, 0, 0, 0, 0, footer);
}
function getInjectorIndex(tNode, lView) {
	if (tNode.injectorIndex === -1 || tNode.parent && tNode.parent.injectorIndex === tNode.injectorIndex || lView[tNode.injectorIndex + 8] === null) return -1;
	else return tNode.injectorIndex;
}
function getParentInjectorLocation(tNode, lView) {
	if (tNode.parent && tNode.parent.injectorIndex !== -1) return tNode.parent.injectorIndex;
	let declarationViewOffset = 0;
	let parentTNode = null;
	let lViewCursor = lView;
	while (lViewCursor !== null) {
		parentTNode = getTNodeFromLView(lViewCursor);
		if (parentTNode === null) return NO_PARENT_INJECTOR;
		declarationViewOffset++;
		lViewCursor = lViewCursor[14];
		if (parentTNode.injectorIndex !== -1) return parentTNode.injectorIndex | declarationViewOffset << 16;
	}
	return NO_PARENT_INJECTOR;
}
function diPublicInInjector(injectorIndex, tView, token) {
	bloomAdd(injectorIndex, tView, token);
}
function injectAttributeImpl(tNode, attrNameToInject) {
	if (attrNameToInject === "class") return tNode.classes;
	if (attrNameToInject === "style") return tNode.styles;
	const attrs = tNode.attrs;
	if (attrs) {
		const attrsLength = attrs.length;
		let i = 0;
		while (i < attrsLength) {
			const value = attrs[i];
			if (isNameOnlyAttributeMarker(value)) break;
			if (value === 0) i = i + 2;
			else if (typeof value === "number") {
				i++;
				while (i < attrsLength && typeof attrs[i] === "string") i++;
			} else if (value === attrNameToInject) return attrs[i + 1];
			else i = i + 2;
		}
	}
	return null;
}
function notFoundValueOrThrow(notFoundValue, token, flags) {
	if (flags & 8 || notFoundValue !== void 0) return notFoundValue;
	else throwProviderNotFoundError(token, "NodeInjector");
}
function lookupTokenUsingModuleInjector(lView, token, flags, notFoundValue) {
	if (flags & 8 && notFoundValue === void 0) notFoundValue = null;
	if ((flags & 3) === 0) {
		const moduleInjector = lView[9];
		const previousInjectImplementation = setInjectImplementation(void 0);
		try {
			if (moduleInjector) return moduleInjector.get(token, notFoundValue, flags & 8);
			else return injectRootLimpMode(token, notFoundValue, flags & 8);
		} finally {
			setInjectImplementation(previousInjectImplementation);
		}
	}
	return notFoundValueOrThrow(notFoundValue, token, flags);
}
function getOrCreateInjectable(tNode, lView, token, flags = 0, notFoundValue) {
	if (tNode !== null) {
		if (lView[2] & 2048 && !(flags & 2)) {
			const embeddedInjectorValue = lookupTokenUsingEmbeddedInjector(tNode, lView, token, flags, NOT_FOUND);
			if (embeddedInjectorValue !== NOT_FOUND) return embeddedInjectorValue;
		}
		const value = lookupTokenUsingNodeInjector(tNode, lView, token, flags, NOT_FOUND);
		if (value !== NOT_FOUND) return value;
	}
	return lookupTokenUsingModuleInjector(lView, token, flags, notFoundValue);
}
function lookupTokenUsingNodeInjector(tNode, lView, token, flags, notFoundValue) {
	const bloomHash = bloomHashBitOrFactory(token);
	if (typeof bloomHash === "function") {
		if (!enterDI(lView, tNode, flags)) return flags & 1 ? notFoundValueOrThrow(notFoundValue, token, flags) : lookupTokenUsingModuleInjector(lView, token, flags, notFoundValue);
		try {
			let value;
			value = bloomHash(flags);
			if (value == null && !(flags & 8)) throwProviderNotFoundError(token);
			else return value;
		} finally {
			leaveDI();
		}
	} else if (typeof bloomHash === "number") {
		let previousTView = null;
		let injectorIndex = getInjectorIndex(tNode, lView);
		let parentLocation = NO_PARENT_INJECTOR;
		let hostTElementNode = flags & 1 ? lView[15][5] : null;
		if (injectorIndex === -1 || flags & 4) {
			parentLocation = injectorIndex === -1 ? getParentInjectorLocation(tNode, lView) : lView[injectorIndex + 8];
			if (parentLocation === NO_PARENT_INJECTOR || !shouldSearchParent(flags, false)) injectorIndex = -1;
			else {
				previousTView = lView[1];
				injectorIndex = getParentInjectorIndex(parentLocation);
				lView = getParentInjectorView(parentLocation, lView);
			}
		}
		while (injectorIndex !== -1) {
			const tView = lView[1];
			if (bloomHasToken(bloomHash, injectorIndex, tView.data)) {
				const instance = searchTokensOnInjector(injectorIndex, lView, token, previousTView, flags, hostTElementNode);
				if (instance !== NOT_FOUND) return instance;
			}
			parentLocation = lView[injectorIndex + 8];
			if (parentLocation !== NO_PARENT_INJECTOR && shouldSearchParent(flags, lView[1].data[injectorIndex + 8] === hostTElementNode) && bloomHasToken(bloomHash, injectorIndex, lView)) {
				previousTView = tView;
				injectorIndex = getParentInjectorIndex(parentLocation);
				lView = getParentInjectorView(parentLocation, lView);
			} else injectorIndex = -1;
		}
	}
	return notFoundValue;
}
function searchTokensOnInjector(injectorIndex, lView, token, previousTView, flags, hostTElementNode) {
	const currentTView = lView[1];
	const tNode = currentTView.data[injectorIndex + 8];
	const injectableIdx = locateDirectiveOrProvider(tNode, currentTView, token, previousTView == null ? isComponentHost(tNode) && includeViewProviders : previousTView != currentTView && (tNode.type & 3) !== 0, flags & 1 && hostTElementNode === tNode);
	if (injectableIdx !== null) return getNodeInjectable(lView, currentTView, injectableIdx, tNode, flags);
	else return NOT_FOUND;
}
function locateDirectiveOrProvider(tNode, tView, token, canAccessViewProviders, isHostSpecialCase) {
	const nodeProviderIndexes = tNode.providerIndexes;
	const tInjectables = tView.data;
	const injectablesStart = nodeProviderIndexes & 1048575;
	const directivesStart = tNode.directiveStart;
	const directiveEnd = tNode.directiveEnd;
	const cptViewProvidersCount = nodeProviderIndexes >> 20;
	const startingIndex = canAccessViewProviders ? injectablesStart : injectablesStart + cptViewProvidersCount;
	const endIndex = isHostSpecialCase ? injectablesStart + cptViewProvidersCount : directiveEnd;
	for (let i = startingIndex; i < endIndex; i++) {
		const providerTokenOrDef = tInjectables[i];
		if (i < directivesStart && token === providerTokenOrDef || i >= directivesStart && providerTokenOrDef.type === token) return i;
	}
	if (isHostSpecialCase) {
		const dirDef = tInjectables[directivesStart];
		if (dirDef && isComponentDef(dirDef) && dirDef.type === token) return directivesStart;
	}
	return null;
}
function getNodeInjectable(lView, tView, index, tNode, flags) {
	let value = lView[index];
	const tData = tView.data;
	if (value instanceof NodeInjectorFactory) {
		const factory = value;
		if (factory.resolving) throw cyclicDependencyError("");
		const previousIncludeViewProviders = setIncludeViewProviders(factory.canSeeViewProviders);
		factory.resolving = true;
		tData[index].type || tData[index];
		const previousInjectImplementation = factory.injectImpl ? setInjectImplementation(factory.injectImpl) : null;
		enterDI(lView, tNode, 0);
		try {
			value = lView[index] = factory.factory(void 0, flags, tData, lView, tNode);
			if (tView.firstCreatePass && index >= tNode.directiveStart) registerPreOrderHooks(index, tData[index], tView);
		} finally {
			previousInjectImplementation !== null && setInjectImplementation(previousInjectImplementation);
			setIncludeViewProviders(previousIncludeViewProviders);
			factory.resolving = false;
			leaveDI();
		}
	}
	return value;
}
function bloomHashBitOrFactory(token) {
	if (typeof token === "string") return token.charCodeAt(0) || 0;
	const tokenId = Object.hasOwn(token, NG_ELEMENT_ID) ? token[NG_ELEMENT_ID] : void 0;
	if (typeof tokenId === "number") {
		if (tokenId >= 0) return tokenId & BLOOM_MASK;
		else return createNodeInjector;
	} else return tokenId;
}
function bloomHasToken(bloomHash, injectorIndex, injectorView) {
	const mask = 1 << bloomHash;
	return !!(injectorView[injectorIndex + (bloomHash >> BLOOM_BUCKET_BITS)] & mask);
}
function shouldSearchParent(flags, isFirstHostTNode) {
	return !(flags & 2) && !(flags & 1 && isFirstHostTNode);
}
var NodeInjector = class {
	constructor(_tNode, _lView) {
		_defineProperty(this, "_tNode", void 0);
		_defineProperty(this, "_lView", void 0);
		this._tNode = _tNode;
		this._lView = _lView;
	}
	get(token, notFoundValue, flags) {
		return getOrCreateInjectable(this._tNode, this._lView, token, convertToBitFlags(flags), notFoundValue);
	}
};
function createNodeInjector() {
	return new NodeInjector(getCurrentTNode(), getLView());
}
function ɵɵgetInheritedFactory(type) {
	return noSideEffects(() => {
		const ownConstructor = type.prototype.constructor;
		const ownFactory = ownConstructor[NG_FACTORY_DEF] || getFactoryOf(ownConstructor);
		const objectPrototype = Object.prototype;
		let parent = Object.getPrototypeOf(type.prototype).constructor;
		while (parent && parent !== objectPrototype) {
			const factory = parent[NG_FACTORY_DEF] || getFactoryOf(parent);
			if (factory && factory !== ownFactory) return factory;
			parent = Object.getPrototypeOf(parent);
		}
		return (t) => new t();
	});
}
function getFactoryOf(type) {
	if (isForwardRef(type)) return () => {
		const factory = getFactoryOf(resolveForwardRef(type));
		return factory && factory();
	};
	return getFactoryDef(type);
}
function lookupTokenUsingEmbeddedInjector(tNode, lView, token, flags, notFoundValue) {
	let currentTNode = tNode;
	let currentLView = lView;
	while (currentTNode !== null && currentLView !== null && currentLView[2] & 2048 && !isRootView(currentLView)) {
		const nodeInjectorValue = lookupTokenUsingNodeInjector(currentTNode, currentLView, token, flags | 2, NOT_FOUND);
		if (nodeInjectorValue !== NOT_FOUND) return nodeInjectorValue;
		let parentTNode = currentTNode.parent;
		if (!parentTNode) {
			const embeddedViewInjector = currentLView[20];
			if (embeddedViewInjector) {
				const embeddedViewInjectorValue = embeddedViewInjector.get(token, NOT_FOUND, flags & -5);
				if (embeddedViewInjectorValue !== NOT_FOUND) return embeddedViewInjectorValue;
			}
			parentTNode = getTNodeFromLView(currentLView);
			currentLView = currentLView[14];
		}
		currentTNode = parentTNode;
	}
	return notFoundValue;
}
function getTNodeFromLView(lView) {
	const tView = lView[1];
	const tViewType = tView.type;
	if (tViewType === 2) return tView.declTNode;
	else if (tViewType === 1) return lView[5];
	return null;
}
function ɵɵinjectAttribute(attrNameToInject) {
	return injectAttributeImpl(getCurrentTNode(), attrNameToInject);
}
function ɵɵdefineService(opts) {
	return {
		token: opts.token,
		providedIn: opts.autoProvided === false ? null : "root",
		factory: opts.factory,
		value: void 0
	};
}
function injectElementRef() {
	return createElementRef(getCurrentTNode(), getLView());
}
function createElementRef(tNode, lView) {
	return new ElementRef(getNativeByTNode(tNode, lView));
}
var ElementRef = /*#__PURE__*/ (() => {
	class ElementRef {
		constructor(nativeElement) {
			_defineProperty(this, "nativeElement", void 0);
			this.nativeElement = nativeElement;
		}
	}
	_defineProperty(ElementRef, "__NG_ELEMENT_ID__", injectElementRef);
	return ElementRef;
})();
function unwrapElementRef(value) {
	return value instanceof ElementRef ? value.nativeElement : value;
}
function symbolIterator() {
	return this._results[Symbol.iterator]();
}
_Symbol$iterator = Symbol.iterator;
var QueryList = class {
	get changes() {
		return this._changes ?? (this._changes = new Subject());
	}
	constructor(_emitDistinctChangesOnly = false) {
		_defineProperty(this, "_emitDistinctChangesOnly", void 0);
		_defineProperty(this, "dirty", true);
		_defineProperty(this, "_onDirty", void 0);
		_defineProperty(this, "_results", []);
		_defineProperty(this, "_changesDetected", false);
		_defineProperty(this, "_changes", void 0);
		_defineProperty(this, "length", 0);
		_defineProperty(this, "first", void 0);
		_defineProperty(this, "last", void 0);
		_defineProperty(this, _Symbol$iterator, (() => symbolIterator)());
		this._emitDistinctChangesOnly = _emitDistinctChangesOnly;
	}
	get(index) {
		return this._results[index];
	}
	map(fn) {
		return this._results.map(fn);
	}
	filter(fn) {
		return this._results.filter(fn);
	}
	find(fn) {
		return this._results.find(fn);
	}
	reduce(fn, init) {
		return this._results.reduce(fn, init);
	}
	forEach(fn) {
		this._results.forEach(fn);
	}
	some(fn) {
		return this._results.some(fn);
	}
	toArray() {
		return this._results.slice();
	}
	toString() {
		return this._results.toString();
	}
	reset(resultsTree, identityAccessor) {
		this.dirty = false;
		const newResultFlat = flatten(resultsTree);
		if (this._changesDetected = !arrayEquals(this._results, newResultFlat, identityAccessor)) {
			this._results = newResultFlat;
			this.length = newResultFlat.length;
			this.last = newResultFlat[this.length - 1];
			this.first = newResultFlat[0];
		}
	}
	notifyOnChanges() {
		if (this._changes !== void 0 && (this._changesDetected || !this._emitDistinctChangesOnly)) this._changes.next(this);
	}
	onDirty(cb) {
		this._onDirty = cb;
	}
	setDirty() {
		this.dirty = true;
		this._onDirty?.();
	}
	destroy() {
		if (this._changes !== void 0) {
			this._changes.complete();
			this._changes.unsubscribe();
		}
	}
};
var SKIP_HYDRATION_ATTR_NAME = "ngSkipHydration";
var SKIP_HYDRATION_ATTR_NAME_LOWER_CASE = "ngskiphydration";
function hasSkipHydrationAttrOnTNode(tNode) {
	const attrs = tNode.mergedAttrs;
	if (attrs === null) return false;
	for (let i = 0; i < attrs.length; i += 2) {
		const value = attrs[i];
		if (typeof value === "number") return false;
		if (typeof value === "string" && value.toLowerCase() === SKIP_HYDRATION_ATTR_NAME_LOWER_CASE) return true;
	}
	return false;
}
function hasInSkipHydrationBlockFlag(tNode) {
	return (tNode.flags & 128) === 128;
}
function isInSkipHydrationBlock(tNode) {
	if (hasInSkipHydrationBlockFlag(tNode)) return true;
	let currentTNode = tNode.parent;
	while (currentTNode) {
		if (hasInSkipHydrationBlockFlag(tNode) || hasSkipHydrationAttrOnTNode(currentTNode)) return true;
		currentTNode = currentTNode.parent;
	}
	return false;
}
function isI18nInSkipHydrationBlock(parentTNode) {
	return hasInSkipHydrationBlockFlag(parentTNode) || hasSkipHydrationAttrOnTNode(parentTNode) || isInSkipHydrationBlock(parentTNode);
}
var ChangeDetectionStrategy = /*#__PURE__*/ (function(ChangeDetectionStrategy) {
	ChangeDetectionStrategy[ChangeDetectionStrategy["OnPush"] = 0] = "OnPush";
	ChangeDetectionStrategy[ChangeDetectionStrategy["Eager"] = 1] = "Eager";
	ChangeDetectionStrategy[ChangeDetectionStrategy["Default"] = 1] = "Default";
	return ChangeDetectionStrategy;
})(ChangeDetectionStrategy || {});
var TRACKED_LVIEWS = /*#__PURE__*/ new Map();
var uniqueIdCounter = 0;
function getUniqueLViewId() {
	return uniqueIdCounter++;
}
function registerLView(lView) {
	TRACKED_LVIEWS.set(lView[19], lView);
}
function unregisterLView(lView) {
	TRACKED_LVIEWS.delete(lView[19]);
}
var MONKEY_PATCH_KEY_NAME = "__ngContext__";
function attachPatchData(target, data) {
	if (isLView(data)) {
		target[MONKEY_PATCH_KEY_NAME] = data[19];
		registerLView(data);
	} else target[MONKEY_PATCH_KEY_NAME] = data;
}
function getFirstLContainer(lView) {
	return getNearestLContainer(lView[12]);
}
function getNextLContainer(container) {
	return getNearestLContainer(container[4]);
}
function getNearestLContainer(viewOrContainer) {
	while (viewOrContainer !== null && !isLContainer(viewOrContainer)) viewOrContainer = viewOrContainer[4];
	return viewOrContainer;
}
var DOCUMENT = void 0;
function setDocument(document) {
	DOCUMENT = document;
}
function getDocument() {
	if (DOCUMENT !== void 0) return DOCUMENT;
	else if (typeof document !== "undefined") return document;
	throw new RuntimeError(210, false);
}
var REFERENCE_NODE_HOST = "h";
var REFERENCE_NODE_BODY = "b";
var NODE_NAVIGATION_STEP_FIRST_CHILD = "f";
var NODE_NAVIGATION_STEP_NEXT_SIBLING = "n";
var IS_HYDRATION_DOM_REUSE_ENABLED = /*#__PURE__*/ new InjectionToken("");
var PRESERVE_HOST_CONTENT_DEFAULT = false;
var PRESERVE_HOST_CONTENT = /*#__PURE__*/ new InjectionToken("", { factory: () => PRESERVE_HOST_CONTENT_DEFAULT });
var IS_I18N_HYDRATION_ENABLED = /*#__PURE__*/ new InjectionToken("");
var IS_EVENT_REPLAY_ENABLED = /*#__PURE__*/ new InjectionToken("");
var IS_INCREMENTAL_HYDRATION_ENABLED = /*#__PURE__*/ new InjectionToken("");
var interactionEventNames = ["click", "keydown"];
var hoverEventNames = [
	"mouseenter",
	"mouseover",
	"focusin"
];
function setJSActionAttributes(nativeElement, eventTypes, parentDeferBlockId = null) {
	if (eventTypes.length === 0 || nativeElement.nodeType !== Node.ELEMENT_NODE) return;
	const existingAttr = nativeElement.getAttribute(Attribute.JSACTION);
	const parts = eventTypes.reduce((prev, curr) => {
		return (existingAttr?.indexOf(curr) ?? -1) === -1 ? prev + curr + ":;" : prev;
	}, "");
	nativeElement.setAttribute(Attribute.JSACTION, `${existingAttr ?? ""}${parts}`);
	const blockName = parentDeferBlockId ?? "";
	if (blockName !== "" && parts.length > 0) nativeElement.setAttribute("ngb", blockName);
}
var handledEventElements = /*#__PURE__*/ new WeakMap();
function markEventHandledForElement(event, element) {
	if (event == null || typeof event !== "object") return;
	let elements = handledEventElements.get(event);
	if (!elements) {
		elements = /* @__PURE__ */ new WeakSet();
		handledEventElements.set(event, elements);
	}
	elements.add(element);
}
var DEHYDRATED_BLOCK_REGISTRY = /*#__PURE__*/ new InjectionToken("");
function isDetachedByI18n(tNode) {
	return (tNode.flags & 32) === 32;
}
var NGH_DATA_KEY = /*#__PURE__*/ makeStateKey("__nghData__");
var NGH_DEFER_BLOCKS_KEY = /*#__PURE__*/ makeStateKey("__nghDeferData__");
var SSR_CONTENT_INTEGRITY_MARKER = "nghm";
var _retrieveHydrationInfoImpl = () => null;
function retrieveHydrationInfo(rNode, injector, isRootView = false) {
	return _retrieveHydrationInfoImpl(rNode, injector, isRootView);
}
function getLNodeForHydration(viewRef) {
	let lView = viewRef._lView;
	if (lView[1].type === 2) return null;
	if (isRootView(lView)) lView = lView[27];
	return lView;
}
function isIncrementalHydrationEnabled(injector) {
	return injector.get(IS_INCREMENTAL_HYDRATION_ENABLED, false, { optional: true });
}
function processTextNodeBeforeSerialization(context, node) {
	const el = node;
	const corruptedTextNodes = context.corruptedTextNodes;
	if (el.textContent === "") corruptedTextNodes.set(el, "ngetn");
	else if (el.nextSibling?.nodeType === Node.TEXT_NODE) corruptedTextNodes.set(el, "ngtns");
}
function convertHydrateTriggersToJsAction(triggers) {
	let actionList = [];
	if (triggers !== null) {
		if (triggers.has(4)) actionList.push(...hoverEventNames);
		if (triggers.has(3)) actionList.push(...interactionEventNames);
	}
	return actionList;
}
function refreshContentQueries(tView, lView) {
	const contentQueries = tView.contentQueries;
	if (contentQueries !== null) {
		const prevConsumer = setActiveConsumer(null);
		try {
			for (let i = 0; i < contentQueries.length; i += 2) {
				const queryStartIdx = contentQueries[i];
				const directiveDefIdx = contentQueries[i + 1];
				if (directiveDefIdx !== -1) {
					const directiveDef = tView.data[directiveDefIdx];
					setCurrentQueryIndex(queryStartIdx);
					directiveDef.contentQueries(2, lView[directiveDefIdx], directiveDefIdx);
				}
			}
		} finally {
			setActiveConsumer(prevConsumer);
		}
	}
}
function executeViewQueryFn(flags, viewQueryFn, component) {
	setCurrentQueryIndex(0);
	const prevConsumer = setActiveConsumer(null);
	try {
		viewQueryFn(flags, component);
	} finally {
		setActiveConsumer(prevConsumer);
	}
}
function executeContentQueries(tView, tNode, lView) {
	if (isContentQueryHost(tNode)) {
		const prevConsumer = setActiveConsumer(null);
		try {
			const start = tNode.directiveStart;
			const end = tNode.directiveEnd;
			for (let directiveIndex = start; directiveIndex < end; directiveIndex++) {
				const def = tView.data[directiveIndex];
				if (def.contentQueries) {
					const directiveInstance = lView[directiveIndex];
					def.contentQueries(1, directiveInstance, directiveIndex);
				}
			}
		} finally {
			setActiveConsumer(prevConsumer);
		}
	}
}
var ViewEncapsulation = /*#__PURE__*/ (function(ViewEncapsulation) {
	ViewEncapsulation[ViewEncapsulation["Emulated"] = 0] = "Emulated";
	ViewEncapsulation[ViewEncapsulation["None"] = 2] = "None";
	ViewEncapsulation[ViewEncapsulation["ShadowDom"] = 3] = "ShadowDom";
	ViewEncapsulation[ViewEncapsulation["ExperimentalIsolatedShadowDom"] = 4] = "ExperimentalIsolatedShadowDom";
	return ViewEncapsulation;
})(ViewEncapsulation || {});
var NAMESPACE_URIS = {
	"http://www.w3.org/2000/svg": "svg",
	"http://www.w3.org/1998/Math/MathML": MATH_ML_NAMESPACE
};
var policy;
function getPolicy() {
	if (policy === void 0) {
		policy = null;
		if (_global.trustedTypes) try {
			policy = _global.trustedTypes.createPolicy("angular#unsafe-bypass", {
				createHTML: (s) => s,
				createScript: (s) => s,
				createScriptURL: (s) => s
			});
		} catch {}
	}
	return policy;
}
function trustedScriptURLFromStringBypass(url) {
	return getPolicy()?.createScriptURL(url) || url;
}
var SafeValueImpl = class {
	constructor(changingThisBreaksApplicationSecurity) {
		_defineProperty(this, "changingThisBreaksApplicationSecurity", void 0);
		this.changingThisBreaksApplicationSecurity = changingThisBreaksApplicationSecurity;
	}
	toString() {
		return `SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${XSS_SECURITY_URL})`;
	}
};
function unwrapSafeValue(value) {
	return value instanceof SafeValueImpl ? value.changingThisBreaksApplicationSecurity : value;
}
function allowSanitizationBypassAndThrow(value, type) {
	const actualType = getSanitizationBypassType(value);
	if (actualType != null && actualType !== type) {
		if (actualType === "ResourceURL" && type === "URL") return true;
		throw new Error(`Required a safe ${type}, got a ${actualType} (see ${XSS_SECURITY_URL})`);
	}
	return actualType === type;
}
function getSanitizationBypassType(value) {
	return value instanceof SafeValueImpl && value.getTypeName() || null;
}
var SAFE_URL_PATTERN = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;
function _sanitizeUrl(url) {
	url = String(url);
	if (url.match(SAFE_URL_PATTERN)) return url;
	return "unsafe:" + url;
}
var COMMENT_DISALLOWED = /^>|^->|<!--|-->|--!>|<!-$/g;
var COMMENT_DELIMITER = /(<|>)/g;
var COMMENT_DELIMITER_ESCAPED = "​$1​";
function escapeCommentText(value) {
	return value.replace(COMMENT_DISALLOWED, (text) => text.replace(COMMENT_DELIMITER, COMMENT_DELIMITER_ESCAPED));
}
function createTextNode(renderer, value) {
	return renderer.createText(value);
}
function updateTextNode(renderer, rNode, value) {
	renderer.setValue(rNode, value);
}
function createCommentNode(renderer, value) {
	return renderer.createComment(escapeCommentText(value));
}
function createElementNode(renderer, name, namespace) {
	return renderer.createElement(name, namespace);
}
function nativeInsertBefore(renderer, parent, child, beforeNode, isMove) {
	renderer.insertBefore(parent, child, beforeNode, isMove);
}
function nativeAppendChild(renderer, parent, child) {
	renderer.appendChild(parent, child);
}
function nativeAppendOrInsertBefore(renderer, parent, child, beforeNode, isMove) {
	if (beforeNode !== null) nativeInsertBefore(renderer, parent, child, beforeNode, isMove);
	else nativeAppendChild(renderer, parent, child);
}
function nativeRemoveNode(renderer, rNode, isHostElement, requireSynchronousElementRemoval) {
	renderer.removeChild(null, rNode, isHostElement, requireSynchronousElementRemoval);
}
function writeDirectStyle(renderer, element, newValue) {
	renderer.setAttribute(element, "style", newValue);
}
function writeDirectClass(renderer, element, newValue) {
	if (newValue === "") renderer.removeAttribute(element, "class");
	else renderer.setAttribute(element, "class", newValue);
}
function setupStaticAttributes(renderer, element, tNode) {
	const { mergedAttrs, classes, styles } = tNode;
	if (mergedAttrs !== null) setUpAttributes(renderer, element, mergedAttrs);
	if (classes !== null) writeDirectClass(renderer, element, classes);
	if (styles !== null) writeDirectStyle(renderer, element, styles);
}
function splitNsName(elementName, fatal = true) {
	if (elementName[0] != ":") return [null, elementName];
	const colonIndex = elementName.indexOf(":", 1);
	if (colonIndex === -1) {
		if (fatal) throw new Error(`Unsupported format "${elementName}" expecting ":namespace:name"`);
		else return [null, elementName];
	}
	return [elementName.slice(1, colonIndex), elementName.slice(colonIndex + 1)];
}
function ɵɵsanitizeUrl(unsafeUrl) {
	const sanitizer = getSanitizer();
	if (sanitizer) return sanitizer.sanitize(SecurityContext.URL, unsafeUrl) || "";
	if (allowSanitizationBypassAndThrow(unsafeUrl, "URL")) return unwrapSafeValue(unsafeUrl);
	return _sanitizeUrl(renderStringify(unsafeUrl));
}
function ɵɵsanitizeResourceUrl(unsafeResourceUrl) {
	const sanitizer = getSanitizer();
	if (sanitizer) return trustedScriptURLFromStringBypass(sanitizer.sanitize(SecurityContext.RESOURCE_URL, unsafeResourceUrl) || "");
	if (allowSanitizationBypassAndThrow(unsafeResourceUrl, "ResourceURL")) return trustedScriptURLFromStringBypass(unwrapSafeValue(unsafeResourceUrl));
	throw new RuntimeError(904, false);
}
function getUrlSanitizer(tag, prop) {
	switch (getSecurityContext(tag, prop)) {
		case SecurityContext.RESOURCE_URL: return ɵɵsanitizeResourceUrl;
		case SecurityContext.URL: return ɵɵsanitizeUrl;
		default: return null;
	}
}
function ɵɵsanitizeUrlOrResourceUrl(unsafeUrl, tag, prop) {
	return getUrlSanitizer(tag, prop)?.(unsafeUrl) ?? unsafeUrl;
}
function getSanitizer() {
	const lView = getLView();
	return lView && lView[10].sanitizer;
}
function getSecurityContext(tagName, propName) {
	const [namespace, resolvedTagName] = resolveElement(tagName);
	return checkSecurityContext(resolvedTagName, propName, namespace);
}
function resolveElement(tagName) {
	tagName = tagName.toLowerCase();
	const splitResult = splitNsName(tagName, false);
	if (splitResult[0]) return splitResult;
	const tNode = getSelectedIndex() === -1 ? null : getSelectedTNode();
	let namespace = tNode?.namespace;
	if (tagName === "#host" && tNode?.type === 2) {
		const element = getNativeByTNode(tNode, getLView());
		if (element.tagName) tagName = element.tagName.toLowerCase();
		if (namespace == null) {
			const namespaceURI = element.namespaceURI;
			namespace = namespaceURI && NAMESPACE_URIS[namespaceURI];
		}
	}
	return [namespace, tagName];
}
function maybeUnwrapFn(value) {
	if (value instanceof Function) return value();
	else return value;
}
function classIndexOf(className, classToSearch, startingIndex) {
	let end = className.length;
	while (true) {
		const foundIndex = className.indexOf(classToSearch, startingIndex);
		if (foundIndex === -1) return foundIndex;
		if (foundIndex === 0 || className.charCodeAt(foundIndex - 1) <= 32) {
			const length = classToSearch.length;
			if (foundIndex + length === end || className.charCodeAt(foundIndex + length) <= 32) return foundIndex;
		}
		startingIndex = foundIndex + 1;
	}
}
var NG_TEMPLATE_SELECTOR = "ng-template";
function isCssClassMatching(tNode, attrs, cssClassToMatch, isProjectionMode) {
	let i = 0;
	if (isProjectionMode) {
		for (; i < attrs.length && typeof attrs[i] === "string"; i += 2) if (attrs[i] === "class" && classIndexOf(attrs[i + 1].toLowerCase(), cssClassToMatch, 0) !== -1) return true;
	} else if (isInlineTemplate(tNode)) return false;
	i = attrs.indexOf(1, i);
	if (i > -1) {
		let item;
		while (++i < attrs.length && typeof (item = attrs[i]) === "string") if (item.toLowerCase() === cssClassToMatch) return true;
	}
	return false;
}
function isInlineTemplate(tNode) {
	return tNode.type === 4 && tNode.value !== NG_TEMPLATE_SELECTOR;
}
function hasTagAndTypeMatch(tNode, currentSelector, isProjectionMode) {
	return currentSelector === (tNode.type === 4 && !isProjectionMode ? NG_TEMPLATE_SELECTOR : tNode.value);
}
function isNodeMatchingSelector(tNode, selector, isProjectionMode) {
	let mode = 4;
	const nodeAttrs = tNode.attrs;
	const nameOnlyMarkerIdx = nodeAttrs !== null ? getNameOnlyMarkerIndex(nodeAttrs) : 0;
	let skipToNextSelector = false;
	for (let i = 0; i < selector.length; i++) {
		const current = selector[i];
		if (typeof current === "number") {
			if (!skipToNextSelector && !isPositive(mode) && !isPositive(current)) return false;
			if (skipToNextSelector && isPositive(current)) continue;
			skipToNextSelector = false;
			mode = current | mode & 1;
			continue;
		}
		if (skipToNextSelector) continue;
		if (mode & 4) {
			mode = 2 | mode & 1;
			if (current !== "" && !hasTagAndTypeMatch(tNode, current, isProjectionMode) || current === "" && selector.length === 1) {
				if (isPositive(mode)) return false;
				skipToNextSelector = true;
			}
		} else if (mode & 8) {
			if (nodeAttrs === null || !isCssClassMatching(tNode, nodeAttrs, current, isProjectionMode)) {
				if (isPositive(mode)) return false;
				skipToNextSelector = true;
			}
		} else {
			const selectorAttrValue = selector[++i];
			const attrIndexInNode = findAttrIndexInNode(current, nodeAttrs, isInlineTemplate(tNode), isProjectionMode);
			if (attrIndexInNode === -1) {
				if (isPositive(mode)) return false;
				skipToNextSelector = true;
				continue;
			}
			if (selectorAttrValue !== "") {
				let nodeAttrValue;
				if (attrIndexInNode > nameOnlyMarkerIdx) nodeAttrValue = "";
				else nodeAttrValue = nodeAttrs[attrIndexInNode + 1].toLowerCase();
				if (mode & 2 && selectorAttrValue !== nodeAttrValue) {
					if (isPositive(mode)) return false;
					skipToNextSelector = true;
				}
			}
		}
	}
	return isPositive(mode) || skipToNextSelector;
}
function isPositive(mode) {
	return (mode & 1) === 0;
}
function findAttrIndexInNode(name, attrs, isInlineTemplate, isProjectionMode) {
	if (attrs === null) return -1;
	let i = 0;
	if (isProjectionMode || !isInlineTemplate) {
		let bindingsMode = false;
		while (i < attrs.length) {
			const maybeAttrName = attrs[i];
			if (maybeAttrName === name) return i;
			else if (maybeAttrName === 3 || maybeAttrName === 6) bindingsMode = true;
			else if (maybeAttrName === 1 || maybeAttrName === 2) {
				let value = attrs[++i];
				while (typeof value === "string") value = attrs[++i];
				continue;
			} else if (maybeAttrName === 4) break;
			else if (maybeAttrName === 0) {
				i += 4;
				continue;
			}
			i += bindingsMode ? 1 : 2;
		}
		return -1;
	} else return matchTemplateAttribute(attrs, name);
}
function isNodeMatchingSelectorList(tNode, selector, isProjectionMode = false) {
	for (let i = 0; i < selector.length; i++) if (isNodeMatchingSelector(tNode, selector[i], isProjectionMode)) return true;
	return false;
}
function getProjectAsAttrValue(tNode) {
	const nodeAttrs = tNode.attrs;
	if (nodeAttrs != null) {
		const ngProjectAsAttrIdx = nodeAttrs.indexOf(5);
		if ((ngProjectAsAttrIdx & 1) === 0) return nodeAttrs[ngProjectAsAttrIdx + 1];
	}
	return null;
}
function getNameOnlyMarkerIndex(nodeAttrs) {
	for (let i = 0; i < nodeAttrs.length; i++) {
		const nodeAttr = nodeAttrs[i];
		if (isNameOnlyAttributeMarker(nodeAttr)) return i;
	}
	return nodeAttrs.length;
}
function matchTemplateAttribute(attrs, name) {
	let i = attrs.indexOf(4);
	if (i > -1) {
		i++;
		while (i < attrs.length) {
			const attr = attrs[i];
			if (typeof attr === "number") return -1;
			if (attr === name) return i;
			i++;
		}
	}
	return -1;
}
function isSelectorInSelectorList(selector, list) {
	selectorListLoop: for (let i = 0; i < list.length; i++) {
		const currentSelectorInList = list[i];
		if (selector.length !== currentSelectorInList.length) continue;
		for (let j = 0; j < selector.length; j++) if (selector[j] !== currentSelectorInList[j]) continue selectorListLoop;
		return true;
	}
	return false;
}
function maybeWrapInNotSelector(isNegativeMode, chunk) {
	return isNegativeMode ? ":not(" + chunk.trim() + ")" : chunk;
}
function stringifyCSSSelector(selector) {
	let result = selector[0];
	let i = 1;
	let mode = 2;
	let currentChunk = "";
	let isNegativeMode = false;
	while (i < selector.length) {
		let valueOrMarker = selector[i];
		if (typeof valueOrMarker === "string") {
			if (mode & 2) {
				const attrValue = selector[++i];
				currentChunk += "[" + valueOrMarker + (attrValue.length > 0 ? "=\"" + attrValue + "\"" : "") + "]";
			} else if (mode & 8) currentChunk += "." + valueOrMarker;
			else if (mode & 4) currentChunk += " " + valueOrMarker;
		} else {
			if (currentChunk !== "" && !isPositive(valueOrMarker)) {
				result += maybeWrapInNotSelector(isNegativeMode, currentChunk);
				currentChunk = "";
			}
			mode = valueOrMarker;
			isNegativeMode = isNegativeMode || !isPositive(mode);
		}
		i++;
	}
	if (currentChunk !== "") result += maybeWrapInNotSelector(isNegativeMode, currentChunk);
	return result;
}
function stringifyCSSSelectorList(selectorList) {
	return selectorList.map(stringifyCSSSelector).join(",");
}
function extractAttrsAndClassesFromSelector(selector) {
	const attrs = [];
	const classes = [];
	let i = 1;
	let mode = 2;
	while (i < selector.length) {
		let valueOrMarker = selector[i];
		if (typeof valueOrMarker === "string") {
			if (mode === 2) {
				if (valueOrMarker !== "") attrs.push(valueOrMarker, selector[++i]);
			} else if (mode === 8) classes.push(valueOrMarker);
		} else {
			if (!isPositive(mode)) break;
			mode = valueOrMarker;
		}
		i++;
	}
	if (classes.length) attrs.push(1, ...classes);
	return attrs;
}
var NO_CHANGE = {};
var RendererStyleFlags2 = /*#__PURE__*/ (function(RendererStyleFlags2) {
	RendererStyleFlags2[RendererStyleFlags2["Important"] = 1] = "Important";
	RendererStyleFlags2[RendererStyleFlags2["DashCase"] = 2] = "DashCase";
	return RendererStyleFlags2;
})(RendererStyleFlags2 || {});
var _icuContainerIterate;
function icuContainerIterate(tIcuContainerNode, lView) {
	return _icuContainerIterate(tIcuContainerNode, lView);
}
var allLeavingAnimations = /*#__PURE__*/ new Set();
typeof document !== "undefined" && document?.documentElement?.getAnimations;
var leavingNodes = /*#__PURE__*/ new WeakMap();
function getDeclarationView(lView) {
	if (!lView) return null;
	return lView[14] ?? lView;
}
var reusedNodes = /*#__PURE__*/ new WeakSet();
function cancelLeavingNodes(tNode, newElement, newLView) {
	const nodes = leavingNodes.get(tNode);
	if (!nodes || nodes.length === 0) return;
	const newParent = newElement.parentNode;
	const prevSibling = newElement.previousSibling;
	const newDeclarationView = getDeclarationView(newLView);
	for (let i = nodes.length - 1; i >= 0; i--) {
		const { el: leavingEl, declarationView: leavingDeclarationView } = nodes[i];
		const leavingParent = leavingEl.parentNode;
		if (leavingEl === newElement) {
			nodes.splice(i, 1);
			reusedNodes.add(leavingEl);
			leavingEl.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: true } }));
		} else if (prevSibling && leavingEl === prevSibling) {
			nodes.splice(i, 1);
			leavingEl.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: true } }));
			leavingEl.parentNode?.removeChild(leavingEl);
		} else if (leavingParent && newParent && leavingParent !== newParent) {
			if (newDeclarationView === null || leavingDeclarationView === null || newDeclarationView === leavingDeclarationView) {
				nodes.splice(i, 1);
				leavingEl.dispatchEvent(new CustomEvent("animationend", { detail: { cancel: true } }));
				leavingEl.parentNode?.removeChild(leavingEl);
			}
		}
	}
}
function trackLeavingNodes(tNode, el, lView) {
	const declarationView = getDeclarationView(lView);
	const nodes = leavingNodes.get(tNode);
	if (nodes) {
		if (!nodes.some((node) => node.el === el)) nodes.push({
			el,
			declarationView
		});
	} else leavingNodes.set(tNode, [{
		el,
		declarationView
	}]);
}
var TracingAction = /*#__PURE__*/ (function(TracingAction) {
	TracingAction[TracingAction["CHANGE_DETECTION"] = 0] = "CHANGE_DETECTION";
	TracingAction[TracingAction["AFTER_NEXT_RENDER"] = 1] = "AFTER_NEXT_RENDER";
	return TracingAction;
})(TracingAction || {});
var TracingService = /*#__PURE__*/ new InjectionToken("");
var markedFeatures = /*#__PURE__*/ new Set();
function performanceMarkFeature(feature) {
	if (markedFeatures.has(feature)) return;
	markedFeatures.add(feature);
	performance?.mark?.("mark_feature_usage", { detail: { feature } });
}
var AfterRenderManager = /*#__PURE__*/ (() => {
	var _AfterRenderManager;
	class AfterRenderManager {
		constructor() {
			_defineProperty(this, "impl", null);
		}
		execute() {
			this.impl?.execute();
		}
	}
	_AfterRenderManager = AfterRenderManager;
	_defineProperty(AfterRenderManager, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _AfterRenderManager,
		providedIn: "root",
		factory: () => new _AfterRenderManager()
	}));
	return AfterRenderManager;
})();
var AFTER_RENDER_PHASES = /* @__PURE__ **/ (() => [
	0,
	1,
	2,
	3
])();
var AfterRenderImpl = /*#__PURE__*/ (() => {
	var _AfterRenderImpl;
	class AfterRenderImpl {
		constructor() {
			_defineProperty(this, "ngZone", inject(NgZone));
			_defineProperty(this, "scheduler", inject(ChangeDetectionScheduler));
			_defineProperty(this, "errorHandler", inject(ErrorHandler, { optional: true }));
			_defineProperty(this, "sequences", /* @__PURE__ */ new Set());
			_defineProperty(this, "deferredRegistrations", /* @__PURE__ */ new Set());
			_defineProperty(this, "executing", false);
			inject(TracingService, { optional: true });
		}
		execute() {
			const hasSequencesToExecute = this.sequences.size > 0;
			if (hasSequencesToExecute) profiler(ProfilerEvent.AfterRenderHooksStart);
			this.executing = true;
			for (const phase of AFTER_RENDER_PHASES) for (const sequence of this.sequences) {
				if (sequence.erroredOrDestroyed || !sequence.hooks[phase]) continue;
				try {
					sequence.pipelinedValue = this.ngZone.runOutsideAngular(() => this.maybeTrace(() => {
						const hookFn = sequence.hooks[phase];
						return hookFn(sequence.pipelinedValue);
					}, sequence.snapshot));
				} catch (err) {
					sequence.erroredOrDestroyed = true;
					this.errorHandler?.handleError(err);
				}
			}
			this.executing = false;
			for (const sequence of this.sequences) {
				sequence.afterRun();
				if (sequence.once) {
					this.sequences.delete(sequence);
					sequence.destroy();
				}
			}
			for (const sequence of this.deferredRegistrations) this.sequences.add(sequence);
			if (this.deferredRegistrations.size > 0) this.scheduler.notify(7);
			this.deferredRegistrations.clear();
			if (hasSequencesToExecute) profiler(ProfilerEvent.AfterRenderHooksEnd);
		}
		register(sequence) {
			const { view } = sequence;
			if (view !== void 0) {
				(view[25] ?? (view[25] = [])).push(sequence);
				markAncestorsForTraversal(view);
				view[2] |= 8192;
			} else if (!this.executing) this.addSequence(sequence);
			else this.deferredRegistrations.add(sequence);
		}
		addSequence(sequence) {
			this.sequences.add(sequence);
			this.scheduler.notify(7);
		}
		unregister(sequence) {
			if (this.executing && this.sequences.has(sequence)) {
				sequence.erroredOrDestroyed = true;
				sequence.pipelinedValue = void 0;
				sequence.once = true;
			} else {
				this.sequences.delete(sequence);
				this.deferredRegistrations.delete(sequence);
			}
		}
		maybeTrace(fn, snapshot) {
			return snapshot ? snapshot.run(TracingAction.AFTER_NEXT_RENDER, fn) : fn();
		}
	}
	_AfterRenderImpl = AfterRenderImpl;
	_defineProperty(AfterRenderImpl, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _AfterRenderImpl,
		providedIn: "root",
		factory: () => new _AfterRenderImpl()
	}));
	return AfterRenderImpl;
})();
var AfterRenderSequence = class {
	constructor(impl, hooks, view, once, destroyRef, snapshot = null) {
		_defineProperty(this, "impl", void 0);
		_defineProperty(this, "hooks", void 0);
		_defineProperty(this, "view", void 0);
		_defineProperty(this, "once", void 0);
		_defineProperty(this, "snapshot", void 0);
		_defineProperty(this, "erroredOrDestroyed", false);
		_defineProperty(this, "pipelinedValue", void 0);
		_defineProperty(this, "unregisterOnDestroy", void 0);
		this.impl = impl;
		this.hooks = hooks;
		this.view = view;
		this.once = once;
		this.snapshot = snapshot;
		this.unregisterOnDestroy = destroyRef?.onDestroy(() => this.destroy());
	}
	afterRun() {
		this.erroredOrDestroyed = false;
		this.pipelinedValue = void 0;
		this.snapshot?.dispose();
		this.snapshot = null;
	}
	destroy() {
		this.impl.unregister(this);
		this.unregisterOnDestroy?.();
		const scheduled = this.view?.[25];
		if (scheduled) this.view[25] = scheduled.filter((s) => s !== this);
	}
};
function afterNextRender(callbackOrSpec, options) {
	const injector = options?.injector ?? inject(Injector);
	performanceMarkFeature("NgAfterNextRender");
	return afterEveryRenderImpl(callbackOrSpec, injector, options, true);
}
function getHooks(callbackOrSpec) {
	if (callbackOrSpec instanceof Function) return [
		void 0,
		void 0,
		callbackOrSpec,
		void 0
	];
	else return [
		callbackOrSpec.earlyRead,
		callbackOrSpec.write,
		callbackOrSpec.mixedReadWrite,
		callbackOrSpec.read
	];
}
function afterEveryRenderImpl(callbackOrSpec, injector, options, once) {
	const manager = injector.get(AfterRenderManager);
	manager.impl ?? (manager.impl = injector.get(AfterRenderImpl));
	const tracing = injector.get(TracingService, null, { optional: true });
	const destroyRef = options?.manualCleanup !== true ? injector.get(DestroyRef) : null;
	const viewContext = injector.get(ViewContext, null, { optional: true });
	const sequence = new AfterRenderSequence(manager.impl, getHooks(callbackOrSpec), viewContext?.view, once, destroyRef, tracing?.snapshot(null));
	manager.impl.register(sequence);
	return sequence;
}
var ANIMATION_QUEUE = /*#__PURE__*/ new InjectionToken("", { factory: () => {
	const injector = inject(EnvironmentInjector);
	const queue = /* @__PURE__ */ new Set();
	injector.onDestroy(() => queue.clear());
	return {
		queue,
		isScheduled: false,
		scheduler: null,
		injector
	};
} });
function addToAnimationQueue(injector, animationFns, animationData) {
	const animationQueue = injector.get(ANIMATION_QUEUE);
	if (Array.isArray(animationFns)) for (const animateFn of animationFns) {
		animationQueue.queue.add(animateFn);
		animationData?.detachedLeaveAnimationFns?.push(animateFn);
	}
	else {
		animationQueue.queue.add(animationFns);
		animationData?.detachedLeaveAnimationFns?.push(animationFns);
	}
	animationQueue.scheduler && animationQueue.scheduler(injector);
}
function removeAnimationsFromQueue(injector, animationFns) {
	const animationQueue = injector.get(ANIMATION_QUEUE);
	if (Array.isArray(animationFns)) for (const animateFn of animationFns) animationQueue.queue.delete(animateFn);
	else animationQueue.queue.delete(animationFns);
}
function removeFromAnimationQueue(injector, animationData) {
	const animationQueue = injector.get(ANIMATION_QUEUE);
	if (animationData.detachedLeaveAnimationFns) {
		for (const animationFn of animationData.detachedLeaveAnimationFns) animationQueue.queue.delete(animationFn);
		animationData.detachedLeaveAnimationFns = void 0;
	}
}
function queueEnterAnimations(injector, enterAnimations) {
	for (const [_, nodeAnimations] of enterAnimations) addToAnimationQueue(injector, nodeAnimations.animateFns);
}
function maybeQueueEnterAnimation(parentLView, parent, tNode, injector) {
	const enterAnimations = parentLView?.[26]?.enter;
	if (parent !== null && enterAnimations && enterAnimations.has(tNode.index)) queueEnterAnimations(injector, enterAnimations);
}
function runLeaveAnimationsWithCallback(lView, tNode, injector, callback) {
	try {
		injector.get(INJECTOR$1);
	} catch {
		return callback(false);
	}
	const animations = lView?.[26];
	if (animations?.enter?.has(tNode.index)) removeAnimationsFromQueue(injector, animations.enter.get(tNode.index).animateFns);
	const nodesWithExitAnimations = aggregateDescendantAnimations(lView, tNode, animations);
	if (nodesWithExitAnimations.size === 0) {
		let hasNestedAnimations = false;
		if (lView) {
			const nestedPromises = [];
			collectNestedViewAnimations(lView, tNode, nestedPromises);
			hasNestedAnimations = nestedPromises.length > 0;
		}
		if (!hasNestedAnimations) return callback(false);
	}
	if (lView) allLeavingAnimations.add(lView[19]);
	addToAnimationQueue(injector, () => executeLeaveAnimations(lView, tNode, animations || void 0, nodesWithExitAnimations, callback), animations || void 0);
}
function aggregateDescendantAnimations(lView, tNode, animations) {
	const nodesWithExitAnimations = /* @__PURE__ */ new Map();
	const leaveAnimations = animations?.leave;
	if (leaveAnimations && leaveAnimations.has(tNode.index)) nodesWithExitAnimations.set(tNode.index, leaveAnimations.get(tNode.index));
	if (lView && leaveAnimations) for (const [index, animationData] of leaveAnimations) {
		if (nodesWithExitAnimations.has(index)) continue;
		let parent = lView[1].data[index].parent;
		while (parent) {
			if (parent === tNode) {
				nodesWithExitAnimations.set(index, animationData);
				break;
			}
			parent = parent.parent;
		}
	}
	return nodesWithExitAnimations;
}
function executeLeaveAnimations(lView, tNode, animations, nodesWithExitAnimations, callback) {
	const runningAnimations = [];
	if (animations && animations.leave) for (const [index] of nodesWithExitAnimations) {
		if (!animations.leave.has(index)) continue;
		const currentAnimationData = animations.leave.get(index);
		for (const animationFn of currentAnimationData.animateFns) {
			const { promise } = animationFn();
			runningAnimations.push(promise);
		}
		animations.detachedLeaveAnimationFns = void 0;
	}
	if (lView) collectNestedViewAnimations(lView, tNode, runningAnimations);
	if (runningAnimations.length > 0) {
		const currentAnimations = animations || lView?.[26];
		if (currentAnimations) {
			const prevRunning = currentAnimations.running;
			if (prevRunning) runningAnimations.push(prevRunning);
			currentAnimations.running = Promise.allSettled(runningAnimations);
			runAfterLeaveAnimations(lView, currentAnimations.running, callback);
		} else Promise.allSettled(runningAnimations).then(() => {
			if (lView) allLeavingAnimations.delete(lView[19]);
			callback(true);
		});
	} else {
		if (lView) allLeavingAnimations.delete(lView[19]);
		callback(false);
	}
}
function collectNestedViewAnimations(lView, tNode, collectedPromises) {
	if (tNode.type & 12) {
		const lContainer = lView[tNode.index];
		if (isLContainer(lContainer)) for (let i = 10; i < lContainer.length; i++) {
			const subView = lContainer[i];
			if (subView[1].type === 2) collectAllViewLeaveAnimations(subView, collectedPromises);
		}
	}
	let child = tNode.child;
	while (child) {
		collectNestedViewAnimations(lView, child, collectedPromises);
		child = child.next;
	}
}
function collectAllViewLeaveAnimations(view, collectedPromises) {
	const animations = view[26];
	if (animations && animations.leave) for (const animationData of animations.leave.values()) for (const animationFn of animationData.animateFns) {
		const { promise } = animationFn();
		collectedPromises.push(promise);
	}
	let child = view[1].firstChild;
	while (child) {
		collectNestedViewAnimations(view, child, collectedPromises);
		child = child.next;
	}
}
function runAfterLeaveAnimations(lView, runningAnimations, callback) {
	runningAnimations.then(() => {
		if (lView[26]?.running === runningAnimations) {
			lView[26].running = void 0;
			allLeavingAnimations.delete(lView[19]);
		}
		callback(true);
	});
}
function applyToElementOrContainer(action, renderer, injector, parent, lNodeToHandle, tNode, beforeNode, parentLView) {
	if (lNodeToHandle != null) {
		let lContainer;
		let isComponent = false;
		if (isLContainer(lNodeToHandle)) lContainer = lNodeToHandle;
		else if (isLView(lNodeToHandle)) {
			isComponent = true;
			lNodeToHandle = lNodeToHandle[0];
		}
		const rNode = unwrapRNode(lNodeToHandle);
		if (action === 0 && parent !== null) {
			maybeQueueEnterAnimation(parentLView, parent, tNode, injector);
			if (beforeNode == null) nativeAppendChild(renderer, parent, rNode);
			else nativeInsertBefore(renderer, parent, rNode, beforeNode || null, true);
		} else if (action === 1 && parent !== null) {
			maybeQueueEnterAnimation(parentLView, parent, tNode, injector);
			nativeInsertBefore(renderer, parent, rNode, beforeNode || null, true);
			cancelLeavingNodes(tNode, rNode, parentLView);
		} else if (action === 2) {
			if (parentLView?.[26]?.leave?.has(tNode.index)) trackLeavingNodes(tNode, rNode, parentLView);
			reusedNodes.delete(rNode);
			runLeaveAnimationsWithCallback(parentLView, tNode, injector, (nodeHasLeaveAnimations) => {
				if (reusedNodes.has(rNode)) {
					reusedNodes.delete(rNode);
					return;
				}
				nativeRemoveNode(renderer, rNode, isComponent, nodeHasLeaveAnimations);
			});
		} else if (action === 3) {
			reusedNodes.delete(rNode);
			runLeaveAnimationsWithCallback(parentLView, tNode, injector, () => {
				renderer.destroyNode(rNode);
			});
		}
		if (lContainer != null) applyContainer(renderer, action, injector, lContainer, tNode, parent, beforeNode);
	}
}
function removeViewFromDOM(tView, lView) {
	detachViewFromDOM(tView, lView);
	lView[0] = null;
	lView[5] = null;
}
function addViewToDOM(tView, parentTNode, renderer, lView, parentNativeNode, beforeNode) {
	lView[0] = parentNativeNode;
	lView[5] = parentTNode;
	applyView(tView, lView, renderer, 1, parentNativeNode, beforeNode);
}
function detachViewFromDOM(tView, lView) {
	lView[10].changeDetectionScheduler?.notify(9);
	applyView(tView, lView, lView[11], 2, null, null);
}
function destroyViewTree(rootView) {
	let lViewOrLContainer = rootView[12];
	if (!lViewOrLContainer) return cleanUpView(rootView[1], rootView);
	while (lViewOrLContainer) {
		let next = null;
		if (isLView(lViewOrLContainer)) next = lViewOrLContainer[12];
		else {
			const firstView = lViewOrLContainer[10];
			if (firstView) next = firstView;
		}
		if (!next) {
			while (lViewOrLContainer && !lViewOrLContainer[4] && lViewOrLContainer !== rootView) {
				if (isLView(lViewOrLContainer)) cleanUpView(lViewOrLContainer[1], lViewOrLContainer);
				lViewOrLContainer = lViewOrLContainer[3];
			}
			if (lViewOrLContainer === null) lViewOrLContainer = rootView;
			if (isLView(lViewOrLContainer)) cleanUpView(lViewOrLContainer[1], lViewOrLContainer);
			next = lViewOrLContainer && lViewOrLContainer[4];
		}
		lViewOrLContainer = next;
	}
}
function detachMovedView(declarationContainer, lView) {
	const movedViews = declarationContainer[9];
	const declarationViewIndex = movedViews.indexOf(lView);
	movedViews.splice(declarationViewIndex, 1);
}
function destroyLView(tView, lView) {
	if (isDestroyed(lView)) return;
	const renderer = lView[11];
	if (renderer.destroyNode) applyView(tView, lView, renderer, 3, null, null);
	destroyViewTree(lView);
}
function cleanUpView(tView, lView) {
	if (isDestroyed(lView)) return;
	const prevConsumer = setActiveConsumer(null);
	try {
		lView[2] &= -129;
		lView[2] |= 256;
		lView[24] && consumerDestroy(lView[24]);
		executeOnDestroys(tView, lView);
		processCleanups(tView, lView);
		if (lView[1].type === 1) lView[11].destroy();
		const declarationContainer = lView[16];
		if (declarationContainer !== null && isLContainer(lView[3])) {
			if (declarationContainer !== lView[3]) detachMovedView(declarationContainer, lView);
			const lQueries = lView[18];
			if (lQueries !== null) lQueries.detachView(tView);
		}
		unregisterLView(lView);
	} finally {
		setActiveConsumer(prevConsumer);
	}
}
function processCleanups(tView, lView) {
	const tCleanup = tView.cleanup;
	const lCleanup = lView[7];
	if (tCleanup !== null) for (let i = 0; i < tCleanup.length - 1; i += 2) if (typeof tCleanup[i] === "string") {
		const targetIdx = tCleanup[i + 3];
		if (targetIdx >= 0) lCleanup[targetIdx]();
		else lCleanup[-targetIdx].unsubscribe();
		i += 2;
	} else {
		const context = lCleanup[tCleanup[i + 1]];
		tCleanup[i].call(context);
	}
	if (lCleanup !== null) lView[7] = null;
	const destroyHooks = lView[21];
	if (destroyHooks !== null) {
		lView[21] = null;
		for (let i = 0; i < destroyHooks.length; i++) {
			const destroyHooksFn = destroyHooks[i];
			destroyHooksFn();
		}
	}
	const effects = lView[23];
	if (effects !== null) {
		lView[23] = null;
		for (const effect of effects) effect.destroy();
	}
}
function executeOnDestroys(tView, lView) {
	let destroyHooks;
	if (tView != null && (destroyHooks = tView.destroyHooks) != null) for (let i = 0; i < destroyHooks.length; i += 2) {
		const context = lView[destroyHooks[i]];
		if (!(context instanceof NodeInjectorFactory)) {
			const toCall = destroyHooks[i + 1];
			if (Array.isArray(toCall)) for (let j = 0; j < toCall.length; j += 2) {
				const callContext = context[toCall[j]];
				const hook = toCall[j + 1];
				profiler(ProfilerEvent.LifecycleHookStart, callContext, hook);
				try {
					hook.call(callContext);
				} finally {
					profiler(ProfilerEvent.LifecycleHookEnd, callContext, hook);
				}
			}
			else {
				profiler(ProfilerEvent.LifecycleHookStart, context, toCall);
				try {
					toCall.call(context);
				} finally {
					profiler(ProfilerEvent.LifecycleHookEnd, context, toCall);
				}
			}
		}
	}
}
function getParentRElement(tView, tNode, lView) {
	if (tNode === null) throw new RuntimeError(510, false);
	return getClosestRElement(tView, tNode.parent, lView);
}
function getClosestRElement(tView, tNode, lView) {
	let parentTNode = tNode;
	while (parentTNode !== null && parentTNode.type & 168) {
		tNode = parentTNode;
		parentTNode = tNode.parent;
	}
	if (parentTNode === null) return lView[0];
	else {
		if (isComponentHost(parentTNode)) {
			const { encapsulation } = tView.data[parentTNode.directiveStart + parentTNode.componentOffset];
			if (encapsulation === ViewEncapsulation.None || encapsulation === ViewEncapsulation.Emulated) return null;
		}
		return getNativeByTNode(parentTNode, lView);
	}
}
function getInsertInFrontOfRNode(parentTNode, currentTNode, lView) {
	return _getInsertInFrontOfRNodeWithI18n(parentTNode, currentTNode, lView);
}
function getInsertInFrontOfRNodeWithNoI18n(parentTNode, currentTNode, lView) {
	if (parentTNode.type & 40) return getNativeByTNode(parentTNode, lView);
	return null;
}
var _getInsertInFrontOfRNodeWithI18n = getInsertInFrontOfRNodeWithNoI18n;
function appendChild(tView, lView, childRNode, childTNode) {
	const parentRNode = getParentRElement(tView, childTNode, lView);
	const renderer = lView[11];
	const anchorNode = getInsertInFrontOfRNode(childTNode.parent || lView[5], childTNode, lView);
	if (parentRNode != null) {
		if (Array.isArray(childRNode)) for (let i = 0; i < childRNode.length; i++) nativeAppendOrInsertBefore(renderer, parentRNode, childRNode[i], anchorNode, false);
		else nativeAppendOrInsertBefore(renderer, parentRNode, childRNode, anchorNode, false);
	}
}
function getFirstNativeNode(lView, tNode) {
	if (tNode !== null) {
		const tNodeType = tNode.type;
		if (tNodeType & 3) return getNativeByTNode(tNode, lView);
		else if (tNodeType & 4) return getBeforeNodeForView(-1, lView[tNode.index]);
		else if (tNodeType & 8) {
			const elIcuContainerChild = tNode.child;
			if (elIcuContainerChild !== null) return getFirstNativeNode(lView, elIcuContainerChild);
			else {
				const rNodeOrLContainer = lView[tNode.index];
				if (isLContainer(rNodeOrLContainer)) return getBeforeNodeForView(-1, rNodeOrLContainer);
				else return unwrapRNode(rNodeOrLContainer);
			}
		} else if (tNodeType & 128) return getFirstNativeNode(lView, tNode.next);
		else if (tNodeType & 32) return icuContainerIterate(tNode, lView)() || unwrapRNode(lView[tNode.index]);
		else {
			const projectionNodes = getProjectionNodes(lView, tNode);
			if (projectionNodes !== null) {
				if (Array.isArray(projectionNodes)) return projectionNodes[0];
				return getFirstNativeNode(getLViewParent(lView[15]), projectionNodes);
			} else return getFirstNativeNode(lView, tNode.next);
		}
	}
	return null;
}
function getProjectionNodes(lView, tNode) {
	if (tNode !== null) {
		const componentHost = lView[15][5];
		const slotIdx = tNode.projection;
		return componentHost.projection[slotIdx];
	}
	return null;
}
function getBeforeNodeForView(viewIndexInContainer, lContainer) {
	const nextViewIndex = 10 + viewIndexInContainer + 1;
	if (nextViewIndex < lContainer.length) {
		const lView = lContainer[nextViewIndex];
		const firstTNodeOfView = lView[1].firstChild;
		if (firstTNodeOfView !== null) return getFirstNativeNode(lView, firstTNodeOfView);
	}
	return lContainer[7];
}
function applyNodes(renderer, action, tNode, lView, parentRElement, beforeNode, isProjection) {
	while (tNode != null) {
		const injector = lView[9];
		if (tNode.type === 128) {
			tNode = tNode.next;
			continue;
		}
		const rawSlotValue = lView[tNode.index];
		const tNodeType = tNode.type;
		if (isProjection) {
			if (action === 0) {
				rawSlotValue && attachPatchData(unwrapRNode(rawSlotValue), lView);
				tNode.flags |= 2;
			}
		}
		if (!isDetachedByI18n(tNode)) {
			if (tNodeType & 8) {
				applyNodes(renderer, action, tNode.child, lView, parentRElement, beforeNode, false);
				applyToElementOrContainer(action, renderer, injector, parentRElement, rawSlotValue, tNode, beforeNode, lView);
			} else if (tNodeType & 32) {
				const nextRNode = icuContainerIterate(tNode, lView);
				let rNode;
				while (rNode = nextRNode()) applyToElementOrContainer(action, renderer, injector, parentRElement, rNode, tNode, beforeNode, lView);
				applyToElementOrContainer(action, renderer, injector, parentRElement, rawSlotValue, tNode, beforeNode, lView);
			} else if (tNodeType & 16) applyProjectionRecursive(renderer, action, lView, tNode, parentRElement, beforeNode);
			else applyToElementOrContainer(action, renderer, injector, parentRElement, rawSlotValue, tNode, beforeNode, lView);
		}
		tNode = isProjection ? tNode.projectionNext : tNode.next;
	}
}
function applyView(tView, lView, renderer, action, parentRElement, beforeNode) {
	if (tView.type === 3) applyForeignNodes(renderer, action, lView, parentRElement, beforeNode);
	else applyNodes(renderer, action, tView.firstChild, lView, parentRElement, beforeNode, false);
}
function applyForeignNodes(renderer, action, lView, parent, beforeNode) {
	const headTNode = lView[1].firstChild;
	const tailTNode = headTNode.next;
	const head = unwrapRNode(lView[headTNode.index]);
	const tail = unwrapRNode(lView[tailTNode.index]);
	const fragmentSlotIndex = tailTNode.index + 1;
	let fragment = lView[fragmentSlotIndex];
	if (action === 1 || action === 0) {
		if (parent !== null) {
			if (fragment && fragment.hasChildNodes()) nativeInsertBefore(renderer, parent, fragment, beforeNode, true);
			else {
				nativeInsertBefore(renderer, parent, head, beforeNode, true);
				nativeInsertBefore(renderer, parent, tail, beforeNode, true);
			}
		}
	} else if (action === 2) {
		if (!fragment) {
			fragment = document.createDocumentFragment();
			lView[fragmentSlotIndex] = fragment;
		}
		if (head && head.parentNode === fragment) return;
		let current = head;
		while (current !== null) {
			const next = current.nextSibling;
			fragment.appendChild(current);
			if (current === tail) break;
			current = next;
		}
	}
}
function applyProjection(tView, lView, tProjectionNode) {
	const renderer = lView[11];
	applyProjectionRecursive(renderer, 0, lView, tProjectionNode, getParentRElement(tView, tProjectionNode, lView), getInsertInFrontOfRNode(tProjectionNode.parent || lView[5], tProjectionNode, lView));
}
function applyProjectionRecursive(renderer, action, lView, tProjectionNode, parentRElement, beforeNode) {
	const componentLView = lView[15];
	const nodeToProjectOrRNodes = componentLView[5].projection[tProjectionNode.projection];
	if (Array.isArray(nodeToProjectOrRNodes)) for (let i = 0; i < nodeToProjectOrRNodes.length; i++) {
		const rNode = nodeToProjectOrRNodes[i];
		applyToElementOrContainer(action, renderer, lView[9], parentRElement, rNode, tProjectionNode, beforeNode, lView);
	}
	else {
		let nodeToProject = nodeToProjectOrRNodes;
		const projectedComponentLView = componentLView[3];
		if (hasInSkipHydrationBlockFlag(tProjectionNode)) nodeToProject.flags |= 128;
		applyNodes(renderer, action, nodeToProject, projectedComponentLView, parentRElement, beforeNode, true);
	}
}
function applyContainer(renderer, action, injector, lContainer, tNode, parentRElement, beforeNode) {
	const anchor = lContainer[7];
	if (anchor !== unwrapRNode(lContainer)) applyToElementOrContainer(action, renderer, injector, parentRElement, anchor, tNode, beforeNode);
	if ((lContainer[2] & 4) !== 0) return;
	for (let i = 10; i < lContainer.length; i++) {
		const lView = lContainer[i];
		applyView(lView[1], lView, renderer, action, parentRElement, anchor);
	}
}
function applyStyling(renderer, isClassBased, rNode, prop, value) {
	if (isClassBased) {
		if (!value) renderer.removeClass(rNode, prop);
		else renderer.addClass(rNode, prop);
	} else {
		let flags = prop.indexOf("-") === -1 ? void 0 : RendererStyleFlags2.DashCase;
		if (value == null) renderer.removeStyle(rNode, prop, flags);
		else {
			if (typeof value === "string" ? value.endsWith("!important") : false) {
				value = value.slice(0, -10);
				flags |= RendererStyleFlags2.Important;
			}
			renderer.setStyle(rNode, prop, value, flags);
		}
	}
}
function createTView(type, declTNode, templateFn, decls, vars, directives, pipes, viewQuery, schemas, constsOrFactory, ssrId) {
	const bindingStartIndex = 27 + decls;
	const initialViewLength = bindingStartIndex + vars;
	const blueprint = createViewBlueprint(bindingStartIndex, initialViewLength);
	const consts = typeof constsOrFactory === "function" ? constsOrFactory() : constsOrFactory;
	return blueprint[1] = {
		type,
		blueprint,
		template: templateFn,
		queries: null,
		viewQuery,
		declTNode,
		data: blueprint.slice().fill(null, bindingStartIndex),
		bindingStartIndex,
		expandoStartIndex: initialViewLength,
		hostBindingOpCodes: null,
		firstCreatePass: true,
		firstUpdatePass: true,
		staticViewQueries: false,
		staticContentQueries: false,
		preOrderHooks: null,
		preOrderCheckHooks: null,
		contentHooks: null,
		contentCheckHooks: null,
		viewHooks: null,
		viewCheckHooks: null,
		destroyHooks: null,
		cleanup: null,
		contentQueries: null,
		components: null,
		directiveRegistry: typeof directives === "function" ? directives() : directives,
		pipeRegistry: typeof pipes === "function" ? pipes() : pipes,
		firstChild: null,
		schemas,
		consts,
		incompleteFirstPass: false,
		ssrId
	};
}
function createViewBlueprint(bindingStartIndex, initialViewLength) {
	const blueprint = [];
	for (let i = 0; i < initialViewLength; i++) blueprint.push(i < bindingStartIndex ? null : NO_CHANGE);
	return blueprint;
}
function getOrCreateComponentTView(def) {
	const tView = def.tView;
	if (tView === null || tView.incompleteFirstPass) return def.tView = createTView(1, null, def.template, def.decls, def.vars, def.directiveDefs, def.pipeDefs, def.viewQuery, def.schemas, def.consts, def.id);
	return tView;
}
function createLView(parentLView, tView, context, flags, host, tHostNode, environment, renderer, injector, embeddedViewInjector, hydrationInfo) {
	const lView = tView.blueprint.slice();
	lView[0] = host;
	lView[2] = flags | 1228;
	if (embeddedViewInjector !== null || parentLView && parentLView[2] & 2048) lView[2] |= 2048;
	resetPreOrderHookFlags(lView);
	lView[3] = lView[14] = parentLView;
	lView[8] = context;
	lView[10] = environment || parentLView && parentLView[10];
	lView[11] = renderer || parentLView && parentLView[11];
	lView[9] = injector || parentLView && parentLView[9] || null;
	lView[5] = tHostNode;
	lView[19] = getUniqueLViewId();
	lView[6] = hydrationInfo;
	lView[20] = embeddedViewInjector;
	lView[15] = tView.type == 2 ? parentLView[15] : lView;
	return lView;
}
function createComponentLView(lView, hostTNode, def) {
	const native = getNativeByTNode(hostTNode, lView);
	const tView = getOrCreateComponentTView(def);
	const rendererFactory = lView[10].rendererFactory;
	const componentView = addToEndOfViewTree(lView, createLView(lView, tView, null, getInitialLViewFlagsFromDef(def), native, hostTNode, null, rendererFactory.createRenderer(native, def), null, null, null));
	return lView[hostTNode.index] = componentView;
}
function getInitialLViewFlagsFromDef(def) {
	let flags = 16;
	if (def.signals) flags = 4096;
	else if (def.onPush) flags = 64;
	return flags;
}
function allocExpando(tView, lView, numSlotsToAlloc, initialValue) {
	if (numSlotsToAlloc === 0) return -1;
	const allocIdx = lView.length;
	for (let i = 0; i < numSlotsToAlloc; i++) {
		lView.push(initialValue);
		tView.blueprint.push(initialValue);
		tView.data.push(null);
	}
	return allocIdx;
}
function addToEndOfViewTree(lView, lViewOrLContainer) {
	if (lView[12]) lView[13][4] = lViewOrLContainer;
	else lView[12] = lViewOrLContainer;
	lView[13] = lViewOrLContainer;
	return lViewOrLContainer;
}
function ɵɵadvance(delta = 1) {
	selectIndexInternal(getTView(), getLView(), getSelectedIndex() + delta, false);
}
function selectIndexInternal(tView, lView, index, checkNoChangesMode) {
	if (!checkNoChangesMode) {
		if ((lView[2] & 3) === 3) {
			const preOrderCheckHooks = tView.preOrderCheckHooks;
			if (preOrderCheckHooks !== null) executeCheckHooks(lView, preOrderCheckHooks, index);
		} else {
			const preOrderHooks = tView.preOrderHooks;
			if (preOrderHooks !== null) executeInitAndCheckHooks(lView, preOrderHooks, 0, index);
		}
	}
	setSelectedIndex(index);
}
var InputFlags = /*#__PURE__*/ (function(InputFlags) {
	InputFlags[InputFlags["None"] = 0] = "None";
	InputFlags[InputFlags["SignalBased"] = 1] = "SignalBased";
	InputFlags[InputFlags["HasDecoratorInputTransform"] = 2] = "HasDecoratorInputTransform";
	return InputFlags;
})(InputFlags || {});
function writeToDirectiveInput(def, instance, publicName, value) {
	const prevConsumer = setActiveConsumer(null);
	try {
		const [privateName, flags, transform] = def.inputs[publicName];
		let inputSignalNode = null;
		if ((flags & InputFlags.SignalBased) !== 0) inputSignalNode = instance[privateName][SIGNAL];
		if (inputSignalNode !== null && inputSignalNode.transformFn !== void 0) value = inputSignalNode.transformFn(value);
		else if (transform !== null) value = transform.call(instance, value);
		if (def.setInput !== null) def.setInput(instance, inputSignalNode, value, publicName, privateName);
		else applyValueToInputField(instance, inputSignalNode, privateName, value);
	} finally {
		setActiveConsumer(prevConsumer);
	}
}
function executeTemplate(tView, lView, templateFn, rf, context) {
	const prevSelectedIndex = getSelectedIndex();
	const isUpdatePhase = rf & 2;
	try {
		setSelectedIndex(-1);
		if (isUpdatePhase && lView.length > 27) selectIndexInternal(tView, lView, 27, false);
		profiler(isUpdatePhase ? ProfilerEvent.TemplateUpdateStart : ProfilerEvent.TemplateCreateStart, context, templateFn);
		templateFn(rf, context);
	} finally {
		setSelectedIndex(prevSelectedIndex);
		profiler(isUpdatePhase ? ProfilerEvent.TemplateUpdateEnd : ProfilerEvent.TemplateCreateEnd, context, templateFn);
	}
}
function createDirectivesInstances(tView, lView, tNode) {
	instantiateAllDirectives(tView, lView, tNode);
	if ((tNode.flags & 64) === 64) invokeDirectivesHostBindings(tView, lView, tNode);
}
function saveResolvedLocalsInData(viewData, tNode, localRefExtractor = getNativeByTNode) {
	const localNames = tNode.localNames;
	if (localNames !== null) {
		let localIndex = tNode.index + 1;
		for (let i = 0; i < localNames.length; i += 2) {
			const index = localNames[i + 1];
			const value = index === -1 ? localRefExtractor(tNode, viewData) : viewData[index];
			viewData[localIndex++] = value;
		}
	}
}
function locateHostElement(renderer, elementOrSelector, encapsulation, injector) {
	const preserveContent = injector.get(PRESERVE_HOST_CONTENT, PRESERVE_HOST_CONTENT_DEFAULT) || encapsulation === ViewEncapsulation.ShadowDom || encapsulation === ViewEncapsulation.ExperimentalIsolatedShadowDom;
	return renderer.selectRootElement(elementOrSelector, preserveContent);
}
function mapPropName(name) {
	if (name === "class") return "className";
	if (name === "for") return "htmlFor";
	if (name === "formaction") return "formAction";
	if (name === "innerHtml") return "innerHTML";
	if (name === "readonly") return "readOnly";
	if (name === "tabindex") return "tabIndex";
	return name;
}
function setPropertyAndInputs(tNode, lView, propName, value, renderer, sanitizer) {
	const tView = lView[1];
	if (setAllInputsForProperty(tNode, tView, lView, propName, value)) {
		isComponentHost(tNode) && markDirtyIfOnPush(lView, tNode.index);
		return;
	}
	if (tNode.type & 3) propName = mapPropName(propName);
	setDomProperty(tNode, lView, propName, value, renderer, sanitizer);
}
function setDomProperty(tNode, lView, propName, value, renderer, sanitizer) {
	if (tNode.type & 3) {
		const element = getNativeByTNode(tNode, lView);
		value = sanitizer != null ? sanitizer(value, tNode.value || "", propName) : value;
		renderer.setProperty(element, propName, value);
	} else if (tNode.type & 12) {}
}
function markDirtyIfOnPush(lView, viewIndex) {
	const childComponentLView = getComponentLViewByIndex(viewIndex, lView);
	if (!(childComponentLView[2] & 16)) childComponentLView[2] |= 64;
}
function instantiateAllDirectives(tView, lView, tNode) {
	const start = tNode.directiveStart;
	const end = tNode.directiveEnd;
	if (isComponentHost(tNode)) createComponentLView(lView, tNode, tView.data[start + tNode.componentOffset]);
	if (!tView.firstCreatePass) getOrCreateNodeInjectorForNode(tNode, lView);
	const initialInputs = tNode.initialInputs;
	for (let i = start; i < end; i++) {
		const def = tView.data[i];
		const directive = getNodeInjectable(lView, tView, i, tNode);
		attachPatchData(directive, lView);
		if (initialInputs !== null) setInputsFromAttrs(lView, i - start, directive, def, tNode, initialInputs);
		if (isComponentDef(def)) {
			const componentView = getComponentLViewByIndex(tNode.index, lView);
			componentView[8] = getNodeInjectable(lView, tView, i, tNode);
		}
	}
}
function invokeDirectivesHostBindings(tView, lView, tNode) {
	const start = tNode.directiveStart;
	const end = tNode.directiveEnd;
	const elementIndex = tNode.index;
	const currentDirectiveIndex = getCurrentDirectiveIndex();
	try {
		setSelectedIndex(elementIndex);
		for (let dirIndex = start; dirIndex < end; dirIndex++) {
			const def = tView.data[dirIndex];
			const directive = lView[dirIndex];
			setCurrentDirectiveIndex(dirIndex);
			if (def.hostBindings !== null || def.hostVars !== 0 || def.hostAttrs !== null) invokeHostBindingsInCreationMode(def, directive);
		}
	} finally {
		setSelectedIndex(-1);
		setCurrentDirectiveIndex(currentDirectiveIndex);
	}
}
function invokeHostBindingsInCreationMode(def, directive) {
	if (def.hostBindings !== null) def.hostBindings(1, directive);
}
function findDirectiveDefMatches(tView, tNode) {
	const registry = tView.directiveRegistry;
	let matches = null;
	if (registry) for (let i = 0; i < registry.length; i++) {
		const def = registry[i];
		if (isNodeMatchingSelectorList(tNode, def.selectors, false)) {
			matches ?? (matches = []);
			if (isComponentDef(def)) matches.unshift(def);
			else matches.push(def);
		}
	}
	return matches;
}
function elementAttributeInternal(tNode, lView, name, value, sanitizer, namespace) {
	const element = getNativeByTNode(tNode, lView);
	setElementAttribute(lView[11], element, namespace, tNode.value, name, value, sanitizer);
}
function setElementAttribute(renderer, element, namespace, tagName, name, value, sanitizer) {
	if (value == null) {
		if (sanitizer != null) sanitizer(value, tagName || "", name);
		renderer.removeAttribute(element, name, namespace);
	} else {
		const strValue = sanitizer == null ? renderStringify(value) : sanitizer(value, tagName || "", name);
		renderer.setAttribute(element, name, strValue, namespace);
	}
}
function setInputsFromAttrs(lView, directiveIndex, instance, def, tNode, initialInputData) {
	const initialInputs = initialInputData[directiveIndex];
	if (initialInputs !== null) for (let i = 0; i < initialInputs.length; i += 2) {
		const lookupName = initialInputs[i];
		const value = initialInputs[i + 1];
		writeToDirectiveInput(def, instance, lookupName, value);
	}
}
function elementLikeStartShared(tNode, lView, index, name, locateOrCreateNativeNode) {
	const adjustedIndex = 27 + index;
	const tView = lView[1];
	const native = locateOrCreateNativeNode(tView, lView, tNode, name, index);
	lView[adjustedIndex] = native;
	setCurrentTNode(tNode, true);
	const isElement = tNode.type === 2;
	if (isElement) {
		setupStaticAttributes(lView[11], native, tNode);
		if (getElementDepthCount() === 0 || isDirectiveHost(tNode)) attachPatchData(native, lView);
		increaseElementDepthCount();
	} else attachPatchData(native, lView);
	if (wasLastNodeCreated() && (!isElement || !isDetachedByI18n(tNode))) appendChild(tView, lView, native, tNode);
	return tNode;
}
function elementLikeEndShared(tNode) {
	let currentTNode = tNode;
	if (isCurrentTNodeParent()) setCurrentTNodeAsNotParent();
	else {
		currentTNode = currentTNode.parent;
		setCurrentTNode(currentTNode, false);
	}
	return currentTNode;
}
function handleUncaughtError(lView, error) {
	const injector = lView[9];
	if (!injector) return;
	let errorHandler;
	try {
		errorHandler = injector.get(INTERNAL_APPLICATION_ERROR_HANDLER, null);
	} catch {
		errorHandler = null;
	}
	errorHandler?.(error);
}
function setAllInputsForProperty(tNode, tView, lView, publicName, value) {
	const inputs = tNode.inputs?.[publicName];
	const hostDirectiveInputs = tNode.hostDirectiveInputs?.[publicName];
	let hasMatch = false;
	if (hostDirectiveInputs) for (let i = 0; i < hostDirectiveInputs.length; i += 2) {
		const index = hostDirectiveInputs[i];
		const publicName = hostDirectiveInputs[i + 1];
		const def = tView.data[index];
		writeToDirectiveInput(def, lView[index], publicName, value);
		hasMatch = true;
	}
	if (inputs) for (const index of inputs) {
		const instance = lView[index];
		const def = tView.data[index];
		writeToDirectiveInput(def, instance, publicName, value);
		hasMatch = true;
	}
	return hasMatch;
}
function setDirectiveInput(tNode, tView, lView, target, publicName, value) {
	let hostIndex = null;
	let hostDirectivesStart = null;
	let hostDirectivesEnd = null;
	let hasSet = false;
	const data = tNode.directiveToIndex.get(target.type);
	if (typeof data === "number") hostIndex = data;
	else [hostIndex, hostDirectivesStart, hostDirectivesEnd] = data;
	if (hostDirectivesStart !== null && hostDirectivesEnd !== null && tNode.hostDirectiveInputs && Object.hasOwn(tNode.hostDirectiveInputs, publicName)) {
		const hostDirectiveInputs = tNode.hostDirectiveInputs[publicName];
		for (let i = 0; i < hostDirectiveInputs.length; i += 2) {
			const index = hostDirectiveInputs[i];
			if (index >= hostDirectivesStart && index <= hostDirectivesEnd) {
				const def = tView.data[index];
				const hostDirectivePublicName = hostDirectiveInputs[i + 1];
				writeToDirectiveInput(def, lView[index], hostDirectivePublicName, value);
				hasSet = true;
			} else if (index > hostDirectivesEnd) break;
		}
	}
	if (hostIndex !== null && Object.hasOwn(target.inputs, publicName)) {
		writeToDirectiveInput(target, lView[hostIndex], publicName, value);
		hasSet = true;
	}
	return hasSet;
}
function renderComponent(hostLView, componentHostIdx) {
	const componentView = getComponentLViewByIndex(componentHostIdx, hostLView);
	const componentTView = componentView[1];
	syncViewWithBlueprint(componentTView, componentView);
	const hostRNode = componentView[0];
	if (hostRNode !== null && componentView[6] === null) componentView[6] = retrieveHydrationInfo(hostRNode, componentView[9]);
	profiler(ProfilerEvent.ComponentStart);
	try {
		renderView(componentTView, componentView, componentView[8]);
	} finally {
		profiler(ProfilerEvent.ComponentEnd, componentView[8]);
	}
}
function syncViewWithBlueprint(tView, lView) {
	for (let i = lView.length; i < tView.blueprint.length; i++) lView.push(tView.blueprint[i]);
}
function renderView(tView, lView, context) {
	enterView(lView);
	try {
		const viewQuery = tView.viewQuery;
		if (viewQuery !== null) executeViewQueryFn(1, viewQuery, context);
		const templateFn = tView.template;
		if (templateFn !== null) executeTemplate(tView, lView, templateFn, 1, context);
		if (tView.firstCreatePass) tView.firstCreatePass = false;
		lView[18]?.finishViewCreation(tView);
		if (tView.staticContentQueries) refreshContentQueries(tView, lView);
		if (tView.staticViewQueries) executeViewQueryFn(2, tView.viewQuery, context);
		const components = tView.components;
		if (components !== null) renderChildComponents(lView, components);
	} catch (error) {
		if (tView.firstCreatePass) {
			tView.incompleteFirstPass = true;
			tView.firstCreatePass = false;
		}
		throw error;
	} finally {
		lView[2] &= -5;
		leaveView();
	}
}
function renderChildComponents(hostLView, components) {
	for (let i = 0; i < components.length; i++) renderComponent(hostLView, components[i]);
}
function createAndRenderEmbeddedLView(declarationLView, templateTNode, context, options) {
	const prevConsumer = setActiveConsumer(null);
	try {
		const embeddedTView = templateTNode.tView;
		const embeddedLView = createLView(declarationLView, embeddedTView, context, declarationLView[2] & 4096 ? 4096 : 16, null, templateTNode, null, null, options?.injector ?? null, options?.embeddedViewInjector ?? null, options?.dehydratedView ?? null);
		embeddedLView[16] = declarationLView[templateTNode.index];
		const declarationViewLQueries = declarationLView[18];
		if (declarationViewLQueries !== null) embeddedLView[18] = declarationViewLQueries.createEmbeddedView(embeddedTView);
		renderView(embeddedTView, embeddedLView, context);
		return embeddedLView;
	} finally {
		setActiveConsumer(prevConsumer);
	}
}
function shouldAddViewToDom(tNode, dehydratedView) {
	return !dehydratedView || dehydratedView.firstChild === null || hasInSkipHydrationBlockFlag(tNode);
}
function collectNativeNodes(tView, lView, tNode, result, isProjection = false) {
	if (tView.type === 3) {
		const headTNode = tView.firstChild;
		const tailTNode = headTNode.next;
		const head = unwrapRNode(lView[headTNode.index]);
		const tail = unwrapRNode(lView[tailTNode.index]);
		let current = head;
		while (current !== null) {
			result.push(current);
			if (current === tail) break;
			current = current.nextSibling;
		}
		return result;
	}
	while (tNode !== null) {
		if (tNode.type === 128) {
			tNode = isProjection ? tNode.projectionNext : tNode.next;
			continue;
		}
		const lNode = lView[tNode.index];
		if (lNode !== null) {
			if (isLContainer(lNode)) {
				const anchor = lNode[7];
				if (anchor !== lNode[0]) result.push(unwrapRNode(lNode));
				if (!(lNode[2] & 4)) collectNativeNodesInLContainer(lNode, result);
				result.push(anchor);
			} else result.push(unwrapRNode(lNode));
		}
		const tNodeType = tNode.type;
		if (tNodeType & 8) collectNativeNodes(tView, lView, tNode.child, result);
		else if (tNodeType & 32) {
			const nextRNode = icuContainerIterate(tNode, lView);
			let rNode;
			while (rNode = nextRNode()) result.push(rNode);
		} else if (tNodeType & 16) {
			const nodesInSlot = getProjectionNodes(lView, tNode);
			if (Array.isArray(nodesInSlot)) result.push(...nodesInSlot);
			else {
				const parentView = getLViewParent(lView[15]);
				collectNativeNodes(parentView[1], parentView, nodesInSlot, result, true);
			}
		}
		tNode = isProjection ? tNode.projectionNext : tNode.next;
	}
	return result;
}
function collectNativeNodesInLContainer(lContainer, result) {
	for (let i = 10; i < lContainer.length; i++) {
		const lViewInAContainer = lContainer[i];
		const lViewFirstChildTNode = lViewInAContainer[1].firstChild;
		if (lViewFirstChildTNode !== null) collectNativeNodes(lViewInAContainer[1], lViewInAContainer, lViewFirstChildTNode, result);
	}
}
function addAfterRenderSequencesForView(lView) {
	if (lView[25] !== null) {
		for (const sequence of lView[25]) sequence.impl.addSequence(sequence);
		lView[25].length = 0;
	}
}
var freeConsumers = [];
function getOrBorrowReactiveLViewConsumer(lView) {
	return lView[24] ?? borrowReactiveLViewConsumer(lView);
}
function borrowReactiveLViewConsumer(lView) {
	const consumer = freeConsumers.pop() ?? Object.create(REACTIVE_LVIEW_CONSUMER_NODE);
	consumer.lView = lView;
	return consumer;
}
function maybeReturnReactiveLViewConsumer(consumer) {
	if (consumer.lView[24] === consumer) return;
	consumer.lView = null;
	freeConsumers.push(consumer);
}
var REACTIVE_LVIEW_CONSUMER_NODE = {
	...REACTIVE_NODE,
	consumerIsAlwaysLive: true,
	kind: "template",
	consumerMarkedDirty: (node) => {
		markAncestorsForTraversal(node.lView);
	},
	consumerOnSignalRead() {
		this.lView[24] = this;
	}
};
function getOrCreateTemporaryConsumer(lView) {
	const consumer = lView[24] ?? Object.create(TEMPORARY_CONSUMER_NODE);
	consumer.lView = lView;
	return consumer;
}
var TEMPORARY_CONSUMER_NODE = {
	...REACTIVE_NODE,
	consumerIsAlwaysLive: true,
	kind: "template",
	consumerMarkedDirty: (node) => {
		let parent = getLViewParent(node.lView);
		while (parent && !viewShouldHaveReactiveConsumer(parent[1])) parent = getLViewParent(parent);
		if (!parent) return;
		markViewForRefresh(parent);
	},
	consumerOnSignalRead() {
		this.lView[24] = this;
	}
};
function viewShouldHaveReactiveConsumer(tView) {
	return tView.type !== 2;
}
function runEffectsInView(view) {
	if (view[23] === null) return;
	let tryFlushEffects = true;
	while (tryFlushEffects) {
		let foundDirtyEffect = false;
		for (const effect of view[23]) {
			if (!effect.dirty) continue;
			foundDirtyEffect = true;
			if (effect.zone === null || Zone.current === effect.zone) effect.run();
			else effect.zone.run(() => effect.run());
			if (view[23] === null) return;
		}
		tryFlushEffects = foundDirtyEffect && !!(view[2] & 8192);
	}
}
var MAXIMUM_REFRESH_RERUNS$1 = 100;
function detectChangesInternal(lView, mode = 0) {
	const rendererFactory = lView[10].rendererFactory;
	rendererFactory.begin?.();
	try {
		detectChangesInViewWhileDirty(lView, mode);
	} finally {
		rendererFactory.end?.();
	}
}
function detectChangesInViewWhileDirty(lView, mode) {
	const lastIsRefreshingViewsValue = isRefreshingViews();
	try {
		setIsRefreshingViews(true);
		detectChangesInView(lView, mode);
		let retries = 0;
		while (requiresRefreshOrTraversal(lView)) {
			if (retries === MAXIMUM_REFRESH_RERUNS$1) throw new RuntimeError(103, false);
			retries++;
			detectChangesInView(lView, 1);
		}
	} finally {
		setIsRefreshingViews(lastIsRefreshingViewsValue);
	}
}
function refreshView(tView, lView, templateFn, context) {
	if (isDestroyed(lView)) return;
	const flags = lView[2];
	enterView(lView);
	let returnConsumerToPool = true;
	let prevConsumer = null;
	let currentConsumer = null;
	if (viewShouldHaveReactiveConsumer(tView)) {
		currentConsumer = getOrBorrowReactiveLViewConsumer(lView);
		prevConsumer = consumerBeforeComputation(currentConsumer);
	} else if (getActiveConsumer() === null) {
		returnConsumerToPool = false;
		currentConsumer = getOrCreateTemporaryConsumer(lView);
		prevConsumer = consumerBeforeComputation(currentConsumer);
	} else if (lView[24]) {
		consumerDestroy(lView[24]);
		lView[24] = null;
	}
	try {
		resetPreOrderHookFlags(lView);
		setBindingIndex(tView.bindingStartIndex);
		if (templateFn !== null) executeTemplate(tView, lView, templateFn, 2, context);
		const hooksInitPhaseCompleted = (flags & 3) === 3;
		if (hooksInitPhaseCompleted) {
			const preOrderCheckHooks = tView.preOrderCheckHooks;
			if (preOrderCheckHooks !== null) executeCheckHooks(lView, preOrderCheckHooks, null);
		} else {
			const preOrderHooks = tView.preOrderHooks;
			if (preOrderHooks !== null) executeInitAndCheckHooks(lView, preOrderHooks, 0, null);
			incrementInitPhaseFlags(lView, 0);
		}
		markTransplantedViewsForRefresh(lView);
		runEffectsInView(lView);
		detectChangesInEmbeddedViews(lView, 0);
		if (tView.contentQueries !== null) refreshContentQueries(tView, lView);
		if (hooksInitPhaseCompleted) {
			const contentCheckHooks = tView.contentCheckHooks;
			if (contentCheckHooks !== null) executeCheckHooks(lView, contentCheckHooks);
		} else {
			const contentHooks = tView.contentHooks;
			if (contentHooks !== null) executeInitAndCheckHooks(lView, contentHooks, 1);
			incrementInitPhaseFlags(lView, 1);
		}
		processHostBindingOpCodes(tView, lView);
		const components = tView.components;
		if (components !== null) detectChangesInChildComponents(lView, components, 0);
		const viewQuery = tView.viewQuery;
		if (viewQuery !== null) executeViewQueryFn(2, viewQuery, context);
		if (hooksInitPhaseCompleted) {
			const viewCheckHooks = tView.viewCheckHooks;
			if (viewCheckHooks !== null) executeCheckHooks(lView, viewCheckHooks);
		} else {
			const viewHooks = tView.viewHooks;
			if (viewHooks !== null) executeInitAndCheckHooks(lView, viewHooks, 2);
			incrementInitPhaseFlags(lView, 2);
		}
		if (tView.firstUpdatePass === true) tView.firstUpdatePass = false;
		if (lView[22]) {
			for (const notifyEffect of lView[22]) notifyEffect();
			lView[22] = null;
		}
		addAfterRenderSequencesForView(lView);
		lView[2] &= -73;
	} catch (e) {
		markAncestorsForTraversal(lView);
		throw e;
	} finally {
		if (currentConsumer !== null) {
			consumerAfterComputation(currentConsumer, prevConsumer);
			if (returnConsumerToPool) maybeReturnReactiveLViewConsumer(currentConsumer);
		}
		leaveView();
	}
}
function detectChangesInEmbeddedViews(lView, mode) {
	for (let lContainer = getFirstLContainer(lView); lContainer !== null; lContainer = getNextLContainer(lContainer)) for (let i = 10; i < lContainer.length; i++) {
		const embeddedLView = lContainer[i];
		detectChangesInViewIfAttached(embeddedLView, mode);
	}
}
function markTransplantedViewsForRefresh(lView) {
	for (let lContainer = getFirstLContainer(lView); lContainer !== null; lContainer = getNextLContainer(lContainer)) {
		if (!(lContainer[2] & 2)) continue;
		const movedViews = lContainer[9];
		for (let i = 0; i < movedViews.length; i++) {
			const movedLView = movedViews[i];
			markViewForRefresh(movedLView);
		}
	}
}
function detectChangesInComponent(hostLView, componentHostIdx, mode) {
	profiler(ProfilerEvent.ComponentStart);
	const componentView = getComponentLViewByIndex(componentHostIdx, hostLView);
	try {
		detectChangesInViewIfAttached(componentView, mode);
	} finally {
		profiler(ProfilerEvent.ComponentEnd, componentView[8]);
	}
}
function detectChangesInViewIfAttached(lView, mode) {
	if (!viewAttachedToChangeDetector(lView)) return;
	detectChangesInView(lView, mode);
}
function detectChangesInView(lView, mode) {
	const tView = lView[1];
	const flags = lView[2];
	const consumer = lView[24];
	let shouldRefreshView = !!(mode === 0 && flags & 16);
	shouldRefreshView || (shouldRefreshView = !!(flags & 64 && mode === 0 && true));
	shouldRefreshView || (shouldRefreshView = !!(flags & 1024));
	shouldRefreshView || (shouldRefreshView = !!(consumer?.dirty && consumerPollProducersForChange(consumer)));
	shouldRefreshView || (shouldRefreshView = false);
	if (consumer) consumer.dirty = false;
	lView[2] &= -9217;
	if (shouldRefreshView) refreshView(tView, lView, tView.template, lView[8]);
	else if (flags & 8192) {
		const prevConsumer = setActiveConsumer(null);
		try {
			runEffectsInView(lView);
			detectChangesInEmbeddedViews(lView, 1);
			const components = tView.components;
			if (components !== null) detectChangesInChildComponents(lView, components, 1);
			addAfterRenderSequencesForView(lView);
		} finally {
			setActiveConsumer(prevConsumer);
		}
	}
}
function detectChangesInChildComponents(hostLView, components, mode) {
	for (let i = 0; i < components.length; i++) detectChangesInComponent(hostLView, components[i], mode);
}
function processHostBindingOpCodes(tView, lView) {
	const hostBindingOpCodes = tView.hostBindingOpCodes;
	if (hostBindingOpCodes === null) return;
	try {
		for (let i = 0; i < hostBindingOpCodes.length; i++) {
			const opCode = hostBindingOpCodes[i];
			if (opCode < 0) setSelectedIndex(~opCode);
			else {
				const directiveIdx = opCode;
				const bindingRootIndx = hostBindingOpCodes[++i];
				const hostBindingFn = hostBindingOpCodes[++i];
				setBindingRootForHostBindings(bindingRootIndx, directiveIdx);
				const context = lView[directiveIdx];
				profiler(ProfilerEvent.HostBindingsUpdateStart, context);
				try {
					hostBindingFn(2, context);
				} finally {
					profiler(ProfilerEvent.HostBindingsUpdateEnd, context);
				}
			}
		}
	} finally {
		setSelectedIndex(-1);
	}
}
function markViewDirty(lView, source) {
	const dirtyBitsToUse = isRefreshingViews() ? 64 : 1088;
	lView[10].changeDetectionScheduler?.notify(source);
	while (lView) {
		lView[2] |= dirtyBitsToUse;
		const parent = getLViewParent(lView);
		if (isRootView(lView) && !parent) return lView;
		lView = parent;
	}
	return null;
}
function createLContainer(hostNative, currentView, native, tNode) {
	return [
		hostNative,
		true,
		0,
		currentView,
		null,
		tNode,
		null,
		native,
		null,
		null
	];
}
function getLViewFromLContainer(lContainer, index) {
	const adjustedIndex = 10 + index;
	if (adjustedIndex < lContainer.length) return lContainer[adjustedIndex];
}
function addLViewToLContainer(lContainer, lView, index, addToDOM = true) {
	const tView = lView[1];
	insertView(tView, lView, lContainer, index);
	if (addToDOM) {
		const beforeNode = getBeforeNodeForView(index, lContainer);
		const renderer = lView[11];
		const parentRNode = renderer.parentNode(lContainer[7]);
		if (parentRNode !== null) addViewToDOM(tView, lContainer[5], renderer, lView, parentRNode, beforeNode);
	}
	const hydrationInfo = lView[6];
	if (hydrationInfo !== null && hydrationInfo.firstChild !== null) hydrationInfo.firstChild = null;
}
function removeLViewFromLContainer(lContainer, index) {
	const lView = detachView(lContainer, index);
	if (lView !== void 0) destroyLView(lView[1], lView);
	return lView;
}
function detachView(lContainer, removeIndex) {
	if (lContainer.length <= 10) return;
	const indexInContainer = 10 + removeIndex;
	const viewToDetach = lContainer[indexInContainer];
	if (viewToDetach) {
		const declarationLContainer = viewToDetach[16];
		if (declarationLContainer !== null && declarationLContainer !== lContainer) detachMovedView(declarationLContainer, viewToDetach);
		if (removeIndex > 0) lContainer[indexInContainer - 1][4] = viewToDetach[4];
		const removedLView = removeFromArray(lContainer, 10 + removeIndex);
		removeViewFromDOM(viewToDetach[1], viewToDetach);
		const lQueries = removedLView[18];
		if (lQueries !== null) lQueries.detachView(removedLView[1]);
		viewToDetach[3] = null;
		viewToDetach[4] = null;
		viewToDetach[2] &= -129;
	}
	return viewToDetach;
}
function insertView(tView, lView, lContainer, index) {
	const indexInContainer = 10 + index;
	const containerLength = lContainer.length;
	if (index > 0) lContainer[indexInContainer - 1][4] = lView;
	if (index < containerLength - 10) {
		lView[4] = lContainer[indexInContainer];
		addToArray(lContainer, 10 + index, lView);
	} else {
		lContainer.push(lView);
		lView[4] = null;
	}
	lView[3] = lContainer;
	const declarationLContainer = lView[16];
	if (declarationLContainer !== null && lContainer !== declarationLContainer) trackMovedView(declarationLContainer, lView);
	const lQueries = lView[18];
	if (lQueries !== null) lQueries.insertView(tView);
	updateAncestorTraversalFlagsOnAttach(lView);
	lView[2] |= 128;
}
function trackMovedView(declarationContainer, lView) {
	const movedViews = declarationContainer[9];
	const parent = lView[3];
	if (isLView(parent)) declarationContainer[2] |= 2;
	else {
		const insertedComponentLView = parent[3][15];
		if (lView[15] !== insertedComponentLView) declarationContainer[2] |= 2;
	}
	if (movedViews === null) declarationContainer[9] = [lView];
	else movedViews.push(lView);
}
var ViewRef = class {
	get rootNodes() {
		const lView = this._lView;
		const tView = lView[1];
		return collectNativeNodes(tView, lView, tView.firstChild, []);
	}
	constructor(_lView, _cdRefInjectingView) {
		_defineProperty(this, "_lView", void 0);
		_defineProperty(this, "_cdRefInjectingView", void 0);
		_defineProperty(this, "_appRef", null);
		_defineProperty(this, "_attachedToViewContainer", false);
		_defineProperty(this, "exhaustive", void 0);
		this._lView = _lView;
		this._cdRefInjectingView = _cdRefInjectingView;
	}
	get context() {
		return this._lView[8];
	}
	set context(value) {
		this._lView[8] = value;
	}
	get destroyed() {
		return isDestroyed(this._lView);
	}
	destroy() {
		if (this._appRef) this._appRef.detachView(this);
		else if (this._attachedToViewContainer) {
			const parent = this._lView[3];
			if (isLContainer(parent)) {
				const viewRefs = parent[8];
				const index = viewRefs ? viewRefs.indexOf(this) : -1;
				if (index > -1) {
					detachView(parent, index);
					removeFromArray(viewRefs, index);
				}
			}
			this._attachedToViewContainer = false;
		}
		destroyLView(this._lView[1], this._lView);
	}
	onDestroy(callback) {
		storeLViewOnDestroy(this._lView, callback);
	}
	markForCheck() {
		markViewDirty(this._cdRefInjectingView || this._lView, 4);
	}
	detach() {
		this._lView[2] &= -129;
	}
	reattach() {
		updateAncestorTraversalFlagsOnAttach(this._lView);
		this._lView[2] |= 128;
	}
	detectChanges() {
		this._lView[2] |= 1024;
		detectChangesInternal(this._lView);
	}
	checkNoChanges() {}
	attachToViewContainerRef() {
		if (this._appRef) throw new RuntimeError(902, false);
		this._attachedToViewContainer = true;
	}
	detachFromAppRef() {
		this._appRef = null;
		const isRoot = isRootView(this._lView);
		const declarationContainer = this._lView[16];
		if (declarationContainer !== null && !isRoot) detachMovedView(declarationContainer, this._lView);
		detachViewFromDOM(this._lView[1], this._lView);
	}
	attachToAppRef(appRef) {
		if (this._attachedToViewContainer) throw new RuntimeError(902, false);
		this._appRef = appRef;
		const isRoot = isRootView(this._lView);
		const declarationContainer = this._lView[16];
		if (declarationContainer !== null && !isRoot) trackMovedView(declarationContainer, this._lView);
		updateAncestorTraversalFlagsOnAttach(this._lView);
	}
};
var TemplateRef = /*#__PURE__*/ (() => {
	class TemplateRef {
		constructor(_declarationLView, _declarationTContainer, elementRef) {
			_defineProperty(this, "_declarationLView", void 0);
			_defineProperty(this, "_declarationTContainer", void 0);
			_defineProperty(this, "elementRef", void 0);
			this._declarationLView = _declarationLView;
			this._declarationTContainer = _declarationTContainer;
			this.elementRef = elementRef;
		}
		get ssrId() {
			return this._declarationTContainer.tView?.ssrId || null;
		}
		createEmbeddedView(context, injector) {
			return this.createEmbeddedViewImpl(context, injector);
		}
		createEmbeddedViewImpl(context, injector, dehydratedView) {
			return new ViewRef(createAndRenderEmbeddedLView(this._declarationLView, this._declarationTContainer, context, {
				embeddedViewInjector: injector,
				dehydratedView
			}));
		}
	}
	_defineProperty(TemplateRef, "__NG_ELEMENT_ID__", injectTemplateRef);
	return TemplateRef;
})();
function injectTemplateRef() {
	return createTemplateRef(getCurrentTNode(), getLView());
}
function createTemplateRef(hostTNode, hostLView) {
	if (hostTNode.type & 4) return new TemplateRef(hostLView, hostTNode, createElementRef(hostTNode, hostLView));
	return null;
}
var AT_THIS_LOCATION = "<-- AT THIS LOCATION";
var THIRD_PARTY_SCRIPTS_URL = `/guide/hydration#third-party-scripts-with-dom-manipulation`;
function getFriendlyStringFromTNodeType(tNodeType) {
	switch (tNodeType) {
		case 4: return "view container";
		case 2: return "element";
		case 8: return "ng-container";
		case 32: return "icu";
		case 64: return "i18n";
		case 16: return "projection";
		case 1: return "text";
		case 128: return "@let";
		default: return "<unknown>";
	}
}
function nodeNotFoundError(lView, tNode) {
	const header = "During serialization, Angular was unable to find an element in the DOM:\n\n";
	const expected = `${describeExpectedDom(lView, tNode, false)}\n\n`;
	const footer = getHydrationErrorFooter();
	throw new RuntimeError(-502, header + expected + footer);
}
function unsupportedProjectionOfDomNodes(rNode) {
	return new RuntimeError(-503, `During serialization, Angular detected DOM nodes that were created outside of Angular context and provided as projectable nodes (likely via \`ViewContainerRef.createComponent\` or \`createComponent\` APIs). Hydration is not supported for such cases, consider refactoring the code to avoid this pattern or using \`ngSkipHydration\` on the host element of the component.

${describeDomFromNode(rNode)}\n\n` + getHydrationAttributeNote());
}
function stringifyTNodeAttrs(tNode) {
	const results = [];
	if (tNode.attrs) for (let i = 0; i < tNode.attrs.length;) {
		const attrName = tNode.attrs[i++];
		if (typeof attrName == "number") break;
		const attrValue = tNode.attrs[i++];
		results.push(`${attrName}="${shorten(attrValue)}"`);
	}
	return results.join(" ");
}
var internalAttrs = /*#__PURE__*/ new Set([
	"ngh",
	"ng-version",
	"ng-server-context"
]);
function stringifyRNodeAttrs(rNode) {
	const results = [];
	for (let i = 0; i < rNode.attributes.length; i++) {
		const attr = rNode.attributes[i];
		if (internalAttrs.has(attr.name)) continue;
		results.push(`${attr.name}="${shorten(attr.value)}"`);
	}
	return results.join(" ");
}
function describeTNode(tNode, innerContent = "…") {
	switch (tNode.type) {
		case 1: return `#text${tNode.value ? `(${tNode.value})` : ""}`;
		case 2:
			const attrs = stringifyTNodeAttrs(tNode);
			const tag = tNode.value.toLowerCase();
			return `<${tag}${attrs ? " " + attrs : ""}>${innerContent}</${tag}>`;
		case 8: return "<!-- ng-container -->";
		case 4: return "<!-- container -->";
		default: return `#node(${getFriendlyStringFromTNodeType(tNode.type)})`;
	}
}
function describeRNode(rNode, innerContent = "…") {
	const node = rNode;
	switch (node.nodeType) {
		case Node.ELEMENT_NODE:
			const tag = node.tagName.toLowerCase();
			const attrs = stringifyRNodeAttrs(node);
			return `<${tag}${attrs ? " " + attrs : ""}>${innerContent}</${tag}>`;
		case Node.TEXT_NODE:
			const content = node.textContent ? shorten(node.textContent) : "";
			return `#text${content ? `(${content})` : ""}`;
		case Node.COMMENT_NODE: return `<!-- ${shorten(node.textContent ?? "")} -->`;
		default: return `#node(${node.nodeType})`;
	}
}
function describeExpectedDom(lView, tNode, isViewContainerAnchor) {
	const spacer = "  ";
	let content = "";
	if (tNode.prev) {
		content += "  …\n";
		content += spacer + describeTNode(tNode.prev) + "\n";
	} else if (tNode.type && tNode.type & 12) content += "  …\n";
	if (isViewContainerAnchor) {
		content += spacer + describeTNode(tNode) + "\n";
		content += `  <!-- container -->  ${AT_THIS_LOCATION}\n`;
	} else content += spacer + describeTNode(tNode) + `  ${AT_THIS_LOCATION}\n`;
	content += "  …\n";
	const parentRNode = tNode.type ? getParentRElement(lView[1], tNode, lView) : null;
	if (parentRNode) content = describeRNode(parentRNode, "\n" + content);
	return content;
}
function describeDomFromNode(node) {
	const spacer = "  ";
	let content = "";
	const currentNode = node;
	if (currentNode.previousSibling) {
		content += "  …\n";
		content += spacer + describeRNode(currentNode.previousSibling) + "\n";
	}
	content += spacer + describeRNode(currentNode) + `  ${AT_THIS_LOCATION}\n`;
	if (node.nextSibling) content += "  …\n";
	if (node.parentNode) content = describeRNode(currentNode.parentNode, "\n" + content);
	return content;
}
function getHydrationErrorFooter(componentClassName) {
	return `To fix this problem:\n  * check ${componentClassName ? `the "${componentClassName}"` : "corresponding"} component for hydration-related issues\n  * check to see if your template has valid HTML structure\n  * check if there are any third-party scripts that manipulate the DOM. More info: ${DOC_PAGE_BASE_URL}${THIRD_PARTY_SCRIPTS_URL}\n  * or skip hydration by adding the \`ngSkipHydration\` attribute to its host node in a template\n\n`;
}
function getHydrationAttributeNote() {
	return "Note: attributes are only displayed to better represent the DOM but have no effect on hydration mismatches.\n\n";
}
function stripNewlines(input) {
	return input.replace(/\s+/gm, "");
}
function shorten(input, maxLength = 50) {
	if (!input) return "";
	input = stripNewlines(input);
	return input.length > maxLength ? `${input.substring(0, maxLength - 1)}…` : input;
}
function getOrCreateTNode(tView, index, type, name, attrs) {
	let tNode = tView.data[index];
	if (tNode === null) {
		tNode = createTNodeAtIndex(tView, index, type, name, attrs);
		if (isInI18nBlock()) tNode.flags |= 32;
	} else if (tNode.type & 64) {
		tNode.type = type;
		tNode.value = name;
		tNode.attrs = attrs;
		const parent = getCurrentParentTNode();
		tNode.injectorIndex = parent === null ? -1 : parent.injectorIndex;
	}
	setCurrentTNode(tNode, true);
	return tNode;
}
function createTNodeAtIndex(tView, index, type, name, attrs) {
	const currentTNode = getCurrentTNodePlaceholderOk();
	const isParent = isCurrentTNodeParent();
	const parent = isParent ? currentTNode : currentTNode && currentTNode.parent;
	const tNode = tView.data[index] = createTNode(tView, parent, type, index, name, attrs);
	linkTNodeInTView(tView, tNode, currentTNode, isParent);
	return tNode;
}
function linkTNodeInTView(tView, tNode, currentTNode, isParent) {
	if (tView.firstChild === null) tView.firstChild = tNode;
	if (currentTNode !== null) {
		if (isParent) {
			if (currentTNode.child == null && tNode.parent !== null) currentTNode.child = tNode;
		} else if (currentTNode.next === null) {
			currentTNode.next = tNode;
			tNode.prev = currentTNode;
		}
	}
}
function createTNode(tView, tParent, type, index, value, attrs) {
	let injectorIndex = tParent ? tParent.injectorIndex : -1;
	let flags = 0;
	if (isInSkipHydrationBlock$1()) flags |= 128;
	return {
		type,
		index,
		insertBeforeIndex: null,
		injectorIndex,
		directiveStart: -1,
		directiveEnd: -1,
		directiveStylingLast: -1,
		componentOffset: -1,
		controlDirectiveIndex: -1,
		customControlIndex: -1,
		propertyBindings: null,
		flags,
		providerIndexes: 0,
		value,
		namespace: getNamespace(),
		attrs,
		mergedAttrs: null,
		localNames: null,
		initialInputs: null,
		inputs: null,
		hostDirectiveInputs: null,
		outputs: null,
		hostDirectiveOutputs: null,
		directiveToIndex: null,
		tView: null,
		next: null,
		prev: null,
		projectionNext: null,
		child: null,
		parent: tParent,
		projection: null,
		styles: null,
		stylesWithoutHost: null,
		residualStyles: void 0,
		classes: null,
		classesWithoutHost: null,
		residualClasses: void 0,
		classBindings: 0,
		styleBindings: 0
	};
}
function getCurrentICUCaseIndex(tIcu, lView) {
	const currentCase = lView[tIcu.currentCaseLViewIndex];
	return currentCase === null ? currentCase : currentCase < 0 ? ~currentCase : currentCase;
}
function enterIcu(state, tIcu, lView) {
	state.index = 0;
	const currentCase = getCurrentICUCaseIndex(tIcu, lView);
	if (currentCase !== null) state.removes = tIcu.remove[currentCase];
	else state.removes = EMPTY_ARRAY;
}
function icuContainerIteratorNext(state) {
	if (state.index < state.removes.length) {
		const removeOpCode = state.removes[state.index++];
		if (removeOpCode > 0) return state.lView[removeOpCode];
		else {
			state.stack.push(state.index, state.removes);
			const tIcuIndex = ~removeOpCode;
			const tIcu = state.lView[1].data[tIcuIndex];
			enterIcu(state, tIcu, state.lView);
			return icuContainerIteratorNext(state);
		}
	} else if (state.stack.length === 0) {
		state.lView = void 0;
		return null;
	} else {
		state.removes = state.stack.pop();
		state.index = state.stack.pop();
		return icuContainerIteratorNext(state);
	}
}
function createIcuIterator(tIcu, lView) {
	const state = {
		stack: [],
		index: -1,
		lView
	};
	enterIcu(state, tIcu, lView);
	return icuContainerIteratorNext.bind(null, state);
}
function compressNodeLocation(referenceNode, path) {
	const result = [referenceNode];
	for (const segment of path) {
		const lastIdx = result.length - 1;
		if (lastIdx > 0 && result[lastIdx - 1] === segment) result[lastIdx] = (result[lastIdx] || 1) + 1;
		else result.push(segment, "");
	}
	return result.join("");
}
function isDisconnectedNode(tNode, lView) {
	return !(tNode.type & 144) && !!lView[tNode.index] && isDisconnectedRNode(unwrapRNode(lView[tNode.index]));
}
function isDisconnectedRNode(rNode) {
	return !!rNode && !rNode.isConnected;
}
function navigateBetween(start, finish) {
	if (start === finish) return [];
	else if (start.parentElement == null || finish.parentElement == null) return null;
	else if (start.parentElement === finish.parentElement) return navigateBetweenSiblings(start, finish);
	else {
		const parent = finish.parentElement;
		const parentPath = navigateBetween(start, parent);
		const childPath = navigateBetween(parent.firstChild, finish);
		if (!parentPath || !childPath) return null;
		return [
			...parentPath,
			NODE_NAVIGATION_STEP_FIRST_CHILD,
			...childPath
		];
	}
}
function navigateBetweenSiblings(start, finish) {
	const nav = [];
	let node = null;
	for (node = start; node != null && node !== finish; node = node.nextSibling) nav.push(NODE_NAVIGATION_STEP_NEXT_SIBLING);
	return node == null ? null : nav;
}
function calcPathBetween(from, to, fromNodeName) {
	const path = navigateBetween(from, to);
	return path === null ? null : compressNodeLocation(fromNodeName, path);
}
function calcPathForNode(tNode, lView, excludedParentNodes) {
	let parentTNode = tNode.parent;
	let parentIndex;
	let parentRNode;
	let referenceNodeName;
	while (parentTNode !== null && (isDisconnectedNode(parentTNode, lView) || excludedParentNodes?.has(parentTNode.index))) parentTNode = parentTNode.parent;
	if (parentTNode === null || !(parentTNode.type & 3)) {
		parentIndex = referenceNodeName = REFERENCE_NODE_HOST;
		parentRNode = lView[15][0];
	} else {
		parentIndex = parentTNode.index;
		parentRNode = unwrapRNode(lView[parentIndex]);
		referenceNodeName = renderStringify(parentIndex - 27);
	}
	let rNode = unwrapRNode(lView[tNode.index]);
	if (tNode.type & 44) {
		const firstRNode = getFirstNativeNode(lView, tNode);
		if (firstRNode) rNode = firstRNode;
	}
	let path = calcPathBetween(parentRNode, rNode, referenceNodeName);
	if (path === null && parentRNode !== rNode) {
		const body = parentRNode.ownerDocument.body;
		path = calcPathBetween(body, rNode, REFERENCE_NODE_BODY);
		if (path === null) throw nodeNotFoundError(lView, tNode);
	}
	return path;
}
var _isI18nHydrationSupportEnabled = false;
function setIsI18nHydrationSupportEnabled(enabled) {
	_isI18nHydrationSupportEnabled = enabled;
}
function isI18nHydrationSupportEnabled() {
	return _isI18nHydrationSupportEnabled;
}
function isI18nHydrationEnabled(injector) {
	injector = injector ?? inject(Injector);
	return injector.get(IS_I18N_HYDRATION_ENABLED, false);
}
function getOrComputeI18nChildren(tView, context) {
	let i18nChildren = context.i18nChildren.get(tView);
	if (i18nChildren === void 0) {
		i18nChildren = collectI18nChildren(tView);
		context.i18nChildren.set(tView, i18nChildren);
	}
	return i18nChildren;
}
function collectI18nChildren(tView) {
	const children = /* @__PURE__ */ new Set();
	function collectI18nViews(node) {
		children.add(node.index);
		switch (node.kind) {
			case 1:
			case 2:
				for (const childNode of node.children) collectI18nViews(childNode);
				break;
			case 3: for (const caseNodes of node.cases) for (const caseNode of caseNodes) collectI18nViews(caseNode);
		}
	}
	for (let i = 27; i < tView.bindingStartIndex; i++) {
		const tI18n = tView.data[i];
		if (!tI18n || !tI18n.ast) continue;
		for (const node of tI18n.ast) collectI18nViews(node);
	}
	return children.size === 0 ? null : children;
}
function trySerializeI18nBlock(lView, index, context) {
	if (!context.isI18nHydrationEnabled) return null;
	const tView = lView[1];
	const tI18n = tView.data[index];
	if (!tI18n || !tI18n.ast) return null;
	const parentTNode = tView.data[tI18n.parentTNodeIndex];
	if (parentTNode && isI18nInSkipHydrationBlock(parentTNode)) return null;
	const serializedI18nBlock = {
		caseQueue: [],
		disconnectedNodes: /* @__PURE__ */ new Set(),
		disjointNodes: /* @__PURE__ */ new Set()
	};
	serializeI18nBlock(lView, serializedI18nBlock, context, tI18n.ast);
	return serializedI18nBlock.caseQueue.length === 0 && serializedI18nBlock.disconnectedNodes.size === 0 && serializedI18nBlock.disjointNodes.size === 0 ? null : serializedI18nBlock;
}
function serializeI18nBlock(lView, serializedI18nBlock, context, nodes) {
	let prevRNode = null;
	for (const node of nodes) {
		const nextRNode = serializeI18nNode(lView, serializedI18nBlock, context, node);
		if (nextRNode) {
			if (isDisjointNode(prevRNode, nextRNode)) serializedI18nBlock.disjointNodes.add(node.index - 27);
			prevRNode = nextRNode;
		}
	}
	return prevRNode;
}
function isDisjointNode(prevNode, nextNode) {
	return prevNode && prevNode.nextSibling !== nextNode;
}
function serializeI18nNode(lView, serializedI18nBlock, context, node) {
	const maybeRNode = unwrapRNode(lView[node.index]);
	if (!maybeRNode || isDisconnectedRNode(maybeRNode)) {
		serializedI18nBlock.disconnectedNodes.add(node.index - 27);
		return null;
	}
	const rNode = maybeRNode;
	switch (node.kind) {
		case 0:
			processTextNodeBeforeSerialization(context, rNode);
			break;
		case 1:
		case 2:
			serializeI18nBlock(lView, serializedI18nBlock, context, node.children);
			break;
		case 3: {
			const currentCase = lView[node.currentCaseLViewIndex];
			if (currentCase != null) {
				const caseIdx = currentCase < 0 ? ~currentCase : currentCase;
				serializedI18nBlock.caseQueue.push(caseIdx);
				serializeI18nBlock(lView, serializedI18nBlock, context, node.cases[caseIdx]);
			}
			break;
		}
	}
	return getFirstNativeNodeForI18nNode(lView, node);
}
function getFirstNativeNodeForI18nNode(lView, node) {
	const maybeTNode = lView[1].data[node.index];
	if (isTNodeShape(maybeTNode)) return getFirstNativeNode(lView, maybeTNode);
	else if (node.kind === 3) return createIcuIterator(maybeTNode, lView)() ?? unwrapRNode(lView[node.index]);
	else return unwrapRNode(lView[node.index]) ?? null;
}
function removeDehydratedViews(lContainer) {
	const views = lContainer[6] ?? [];
	const renderer = lContainer[3][11];
	const retainedViews = [];
	for (const view of views) if (view.data["di"] !== void 0) retainedViews.push(view);
	else removeDehydratedView(view, renderer);
	lContainer[6] = retainedViews;
}
function removeDehydratedView(dehydratedView, renderer) {
	let nodesRemoved = 0;
	let currentRNode = dehydratedView.firstChild;
	if (currentRNode) {
		const numNodes = dehydratedView.data["r"];
		while (nodesRemoved < numNodes) {
			const nextSibling = currentRNode.nextSibling;
			nativeRemoveNode(renderer, currentRNode, false);
			currentRNode = nextSibling;
			nodesRemoved++;
		}
	}
}
var _findMatchingDehydratedViewImpl = () => null;
var _findAndReconcileMatchingDehydratedViewsImpl = () => null;
function findMatchingDehydratedView(lContainer, template) {
	return _findMatchingDehydratedViewImpl(lContainer, template);
}
function findAndReconcileMatchingDehydratedViews(lContainer, templateTNode, hostLView) {
	return _findAndReconcileMatchingDehydratedViewsImpl(lContainer, templateTNode, hostLView);
}
var ComponentRef$1 = class ComponentRef {};
var RendererFactory2 = class {};
var Renderer2 = class {
	constructor() {
		_defineProperty(this, "destroyNode", null);
	}
};
_defineProperty(Renderer2, "__NG_ELEMENT_ID__", () => injectRenderer2());
function injectRenderer2() {
	const lView = getLView();
	const nodeAtIndex = getComponentLViewByIndex(getCurrentTNode().index, lView);
	return (isLView(nodeAtIndex) ? nodeAtIndex : lView)[11];
}
var Sanitizer = /*#__PURE__*/ (() => {
	var _Sanitizer;
	class Sanitizer {}
	_Sanitizer = Sanitizer;
	_defineProperty(Sanitizer, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _Sanitizer,
		providedIn: "root",
		factory: () => null
	}));
	return Sanitizer;
})();
function getComponentName(def) {
	return def.debugInfo?.className || def.type.name || null;
}
var NOT_FOUND_CHECK_ONLY_ELEMENT_INJECTOR = {};
var ChainedInjector = class {
	constructor(injector, parentInjector) {
		_defineProperty(this, "injector", void 0);
		_defineProperty(this, "parentInjector", void 0);
		this.injector = injector;
		this.parentInjector = parentInjector;
	}
	get(token, notFoundValue, options) {
		const value = this.injector.get(token, NOT_FOUND_CHECK_ONLY_ELEMENT_INJECTOR, options);
		if (value !== NOT_FOUND_CHECK_ONLY_ELEMENT_INJECTOR || notFoundValue === NOT_FOUND_CHECK_ONLY_ELEMENT_INJECTOR) return value;
		return this.parentInjector.get(token, notFoundValue, options);
	}
};
function isListLikeIterable(obj) {
	if (!isJsObject(obj)) return false;
	return Array.isArray(obj) || !(obj instanceof Map) && Symbol.iterator in obj;
}
function iterateListLike(obj, fn) {
	if (Array.isArray(obj)) for (let i = 0; i < obj.length; i++) fn(obj[i]);
	else {
		const iterator = obj[Symbol.iterator]();
		let item;
		while (!(item = iterator.next()).done) fn(item.value);
	}
}
function isJsObject(o) {
	return o !== null && (typeof o === "function" || typeof o === "object");
}
function updateBinding(lView, bindingIndex, value) {
	return lView[bindingIndex] = value;
}
function getBinding(lView, bindingIndex) {
	return lView[bindingIndex];
}
function bindingUpdated(lView, bindingIndex, value) {
	if (value === NO_CHANGE) return false;
	const oldValue = lView[bindingIndex];
	if (Object.is(oldValue, value)) return false;
	else {
		lView[bindingIndex] = value;
		return true;
	}
}
function bindingUpdated2(lView, bindingIndex, exp1, exp2) {
	const different = bindingUpdated(lView, bindingIndex, exp1);
	return bindingUpdated(lView, bindingIndex + 1, exp2) || different;
}
function bindingUpdated4(lView, bindingIndex, exp1, exp2, exp3, exp4) {
	const different = bindingUpdated2(lView, bindingIndex, exp1, exp2);
	return bindingUpdated2(lView, bindingIndex + 2, exp3, exp4) || different;
}
function wrapListener(tNode, lView, listenerFn) {
	return function wrapListenerIn_markDirtyAndPreventDefault(event) {
		const nativeEl = wrapListenerIn_markDirtyAndPreventDefault.__ngNativeEl__;
		if (nativeEl !== void 0) markEventHandledForElement(event, nativeEl);
		markViewDirty(isComponentHost(tNode) ? getComponentLViewByIndex(tNode.index, lView) : lView, 5);
		const context = lView[8];
		let result = executeListenerWithErrorHandling(lView, context, listenerFn, event);
		let nextListenerFn = wrapListenerIn_markDirtyAndPreventDefault.__ngNextListenerFn__;
		while (nextListenerFn) {
			result = executeListenerWithErrorHandling(lView, context, nextListenerFn, event) && result;
			nextListenerFn = nextListenerFn.__ngNextListenerFn__;
		}
		return result;
	};
}
function executeListenerWithErrorHandling(lView, context, listenerFn, e) {
	const prevConsumer = setActiveConsumer(null);
	try {
		profiler(ProfilerEvent.OutputStart, context, listenerFn);
		return listenerFn(e) !== false;
	} catch (error) {
		handleUncaughtError(lView, error);
		return false;
	} finally {
		profiler(ProfilerEvent.OutputEnd, context, listenerFn);
		setActiveConsumer(prevConsumer);
	}
}
function listenToDomEvent(tNode, tView, lView, eventTargetResolver, renderer, eventName, originalListener, wrappedListener) {
	const isTNodeDirectiveHost = isDirectiveHost(tNode);
	let hasCoalesced = false;
	let existingListener = null;
	if (!eventTargetResolver && isTNodeDirectiveHost) existingListener = findExistingListener(tView, lView, eventName, tNode.index);
	if (existingListener !== null) {
		const lastListenerFn = existingListener.__ngLastListenerFn__ || existingListener;
		lastListenerFn.__ngNextListenerFn__ = originalListener;
		existingListener.__ngLastListenerFn__ = originalListener;
		hasCoalesced = true;
	} else {
		const native = getNativeByTNode(tNode, lView);
		const target = eventTargetResolver ? eventTargetResolver(native) : native;
		if (!eventTargetResolver) wrappedListener.__ngNativeEl__ = native;
		const cleanupFn = renderer.listen(target, eventName, wrappedListener);
		if (!isAnimationEventType(eventName)) storeListenerCleanup(eventTargetResolver ? (_lView) => eventTargetResolver(unwrapRNode(_lView[tNode.index])) : tNode.index, tView, lView, eventName, wrappedListener, cleanupFn, false);
	}
	return hasCoalesced;
}
function isAnimationEventType(eventName) {
	return eventName.startsWith("animation") || eventName.startsWith("transition");
}
function findExistingListener(tView, lView, eventName, tNodeIndex) {
	const tCleanup = tView.cleanup;
	if (tCleanup != null) for (let i = 0; i < tCleanup.length - 1; i += 2) {
		const cleanupEventName = tCleanup[i];
		if (cleanupEventName === eventName && tCleanup[i + 1] === tNodeIndex) {
			const lCleanup = lView[7];
			const listenerIdxInLCleanup = tCleanup[i + 2];
			return lCleanup && lCleanup.length > listenerIdxInLCleanup ? lCleanup[listenerIdxInLCleanup] : null;
		}
		if (typeof cleanupEventName === "string") i += 2;
	}
	return null;
}
function storeListenerCleanup(indexOrTargetGetter, tView, lView, eventName, listenerFn, cleanup, isOutput) {
	const tCleanup = tView.firstCreatePass ? getOrCreateTViewCleanup(tView) : null;
	const lCleanup = getOrCreateLViewCleanup(lView);
	const index = lCleanup.length;
	lCleanup.push(listenerFn, cleanup);
	tCleanup && tCleanup.push(eventName, indexOrTargetGetter, index, (index + 1) * (isOutput ? -1 : 1));
}
function listenToDirectiveOutput(tNode, lView, target, eventName, listenerFn) {
	let hostIndex = null;
	let hostDirectivesStart = null;
	let hostDirectivesEnd = null;
	let hasOutput = false;
	const data = tNode.directiveToIndex.get(target.type);
	if (typeof data === "number") hostIndex = data;
	else [hostIndex, hostDirectivesStart, hostDirectivesEnd] = data;
	if (hostDirectivesStart !== null && hostDirectivesEnd !== null && tNode.hostDirectiveOutputs && Object.hasOwn(tNode.hostDirectiveOutputs, eventName)) {
		const hostDirectiveOutputs = tNode.hostDirectiveOutputs[eventName];
		for (let i = 0; i < hostDirectiveOutputs.length; i += 2) {
			const index = hostDirectiveOutputs[i];
			if (index >= hostDirectivesStart && index <= hostDirectivesEnd) {
				hasOutput = true;
				listenToOutput(tNode, lView, index, hostDirectiveOutputs[i + 1], eventName, listenerFn);
			} else if (index > hostDirectivesEnd) break;
		}
	}
	if (Object.hasOwn(target.outputs, eventName)) {
		hasOutput = true;
		listenToOutput(tNode, lView, hostIndex, eventName, eventName, listenerFn);
	}
	return hasOutput;
}
function listenToOutput(tNode, lView, directiveIndex, lookupName, eventName, listenerFn) {
	const instance = lView[directiveIndex];
	const tView = lView[1];
	const subscription = instance[tView.data[directiveIndex].outputs[lookupName]].subscribe(listenerFn);
	storeListenerCleanup(tNode.index, tView, lView, eventName, listenerFn, subscription, true);
}
function ɵɵcontrolCreate() {
	controlCreateInternal();
}
function controlCreateInternal() {
	const lView = getLView();
	const tView = getTView();
	const tNode = getCurrentTNode();
	if (tView.firstCreatePass) initializeControlFirstCreatePass(tView, tNode);
	if (tNode.controlDirectiveIndex === -1) return;
	performanceMarkFeature("NgSignalForms");
	const instance = lView[tNode.controlDirectiveIndex];
	tView.data[tNode.controlDirectiveIndex].controlDef.create(instance, new ControlDirectiveHostImpl(lView, tView, tNode));
}
function ɵɵcontrol() {
	controlUpdateInternal();
}
function controlUpdateInternal() {
	const lView = getLView();
	const tView = getTView();
	const tNode = getSelectedTNode();
	if (tNode.controlDirectiveIndex === -1) return;
	const controlDef = tView.data[tNode.controlDirectiveIndex].controlDef;
	const instance = lView[tNode.controlDirectiveIndex];
	controlDef.update(instance, new ControlDirectiveHostImpl(lView, tView, tNode));
}
var ControlDirectiveHostImpl = class {
	constructor(lView, tView, tNode) {
		_defineProperty(this, "lView", void 0);
		_defineProperty(this, "tView", void 0);
		_defineProperty(this, "tNode", void 0);
		_defineProperty(this, "hasPassThrough", void 0);
		this.lView = lView;
		this.tView = tView;
		this.tNode = tNode;
		this.hasPassThrough = !!(tNode.flags & 4096);
	}
	get customControl() {
		return this.tNode.customControlIndex !== -1 ? this.lView[this.tNode.customControlIndex] : void 0;
	}
	get nativeElement() {
		return getNativeByTNode(this.tNode, this.lView);
	}
	get descriptor() {
		return `<${this.tNode.value}>`;
	}
	listenToCustomControlOutput(outputName, callback) {
		const directiveDef = this.tView.data[this.tNode.customControlIndex];
		listenToDirectiveOutput(this.tNode, this.lView, directiveDef, outputName, wrapListener(this.tNode, this.lView, callback));
	}
	listenToCustomControlModel(listener) {
		const modelName = this.tNode.flags & 1024 ? "valueChange" : "checkedChange";
		const directiveDef = this.tView.data[this.tNode.customControlIndex];
		listenToDirectiveOutput(this.tNode, this.lView, directiveDef, modelName, wrapListener(this.tNode, this.lView, listener));
	}
	listenToDom(eventName, listener) {
		listenToDomEvent(this.tNode, this.tView, this.lView, void 0, this.lView[11], eventName, listener, wrapListener(this.tNode, this.lView, listener));
	}
	setInputOnDirectives(inputName, value, writePredicate) {
		const directiveIndices = this.tNode.inputs?.[inputName];
		const hostDirectiveInputs = this.tNode.hostDirectiveInputs?.[inputName];
		if (!directiveIndices && !hostDirectiveInputs) return false;
		let wasSet = false;
		if (directiveIndices) for (const index of directiveIndices) {
			if (index === this.tNode.controlDirectiveIndex) continue;
			const directive = this.lView[index];
			const directiveDef = this.tView.data[index];
			if (!writePredicate || writePredicate(readInputFromDirective(directive, directiveDef, inputName))) {
				writeToDirectiveInput(directiveDef, directive, inputName, value);
				wasSet = true;
			}
		}
		if (hostDirectiveInputs) for (let i = 0; i < hostDirectiveInputs.length; i += 2) {
			const index = hostDirectiveInputs[i];
			if (index === this.tNode.controlDirectiveIndex) continue;
			const directive = this.lView[index];
			const internalName = hostDirectiveInputs[i + 1];
			const directiveDef = this.tView.data[index];
			if (!writePredicate || writePredicate(readInputFromDirective(directive, directiveDef, inputName))) {
				writeToDirectiveInput(directiveDef, directive, internalName, value);
				wasSet = true;
			}
		}
		return wasSet;
	}
	setCustomControlModelInput(value) {
		const directiveDef = this.tView.data[this.tNode.customControlIndex];
		const modelName = this.tNode.flags & 1024 ? "value" : "checked";
		setDirectiveInput(this.tNode, this.tView, this.lView, directiveDef, modelName, value);
	}
	customControlHasInput(inputName) {
		if (this.tNode.customControlIndex === -1) return false;
		const directiveDef = this.tView.data[this.tNode.customControlIndex];
		return (directiveDef.signalFormsInputPresence ?? (directiveDef.signalFormsInputPresence = this._buildCustomControlInputCache(directiveDef)))[inputName] === true;
	}
	_buildCustomControlInputCache(directiveDef) {
		const cache = {};
		for (const key in directiveDef.inputs) cache[key] = true;
		if (directiveDef.hostDirectives !== null) {
			const queue = [...directiveDef.hostDirectives];
			while (queue.length > 0) {
				const hostDir = queue.shift();
				if (typeof hostDir !== "function") {
					for (const key in hostDir.inputs) cache[hostDir.inputs[key]] = true;
					const hostDirectives = getHostDirectives(hostDir.directive);
					if (hostDirectives !== null) queue.push(...hostDirectives);
					continue;
				}
				for (const config of hostDir()) {
					if (typeof config === "function") continue;
					if (config.inputs) for (let i = 0; i < config.inputs.length; i += 2) {
						const exposedName = config.inputs[i + 1] || config.inputs[i];
						cache[exposedName] = true;
					}
					const hostDirectives = getHostDirectives(config.directive);
					if (hostDirectives !== null) queue.push(...hostDirectives);
				}
			}
		}
		return cache;
	}
};
function getHostDirectives(directiveType) {
	if (typeof directiveType === "function" && "ɵdir" in directiveType) return directiveType.ɵdir.hostDirectives ?? null;
	return null;
}
function readInputFromDirective(instance, directiveDef, inputName) {
	if (!directiveDef.inputs || !Object.hasOwn(directiveDef.inputs, inputName)) return;
	const [privateName, flags] = directiveDef.inputs[inputName];
	if ((flags & InputFlags.SignalBased) !== 0) {
		const node = instance[privateName][SIGNAL];
		return node.value === REQUIRED_UNSET_VALUE ? void 0 : node.value;
	}
	return instance[privateName];
}
function initializeControlFirstCreatePass(tView, tNode, lView) {
	for (let i = tNode.directiveStart; i < tNode.directiveEnd; i++) if (tView.data[i].controlDef) {
		tNode.controlDirectiveIndex = i;
		break;
	}
	if (tNode.controlDirectiveIndex === -1) return;
	const controlDef = tView.data[tNode.controlDirectiveIndex].controlDef;
	if (controlDef.passThroughInput) {
		if ((tNode.inputs?.[controlDef.passThroughInput]?.length ?? 0) > 1) {
			tNode.flags |= 4096;
			return;
		}
	}
	initializeCustomControlStatus(tView, tNode);
}
function initializeCustomControlStatus(tView, tNode) {
	for (let i = tNode.directiveStart; i < tNode.directiveEnd; i++) {
		const directiveDef = tView.data[i];
		if (tNode.directiveToIndex && !tNode.directiveToIndex.has(directiveDef.type)) continue;
		if (hasModelInput(directiveDef, "value")) {
			tNode.flags |= 1024;
			tNode.customControlIndex = i;
			return;
		}
		if (hasModelInput(directiveDef, "checked")) {
			tNode.flags |= 2048;
			tNode.customControlIndex = i;
			return;
		}
	}
	if (tNode.hostDirectiveInputs !== null && tNode.hostDirectiveOutputs !== null && tNode.directiveToIndex !== null) {
		const checkModel = (modelName, flag) => {
			const inputs = tNode.hostDirectiveInputs[modelName];
			const outputs = tNode.hostDirectiveOutputs[modelName + "Change"];
			if (!inputs || !outputs) return false;
			for (let i = 0; i < inputs.length; i += 2) {
				const inputIndex = inputs[i];
				for (let j = 0; j < outputs.length; j += 2) {
					if (inputIndex !== outputs[j]) continue;
					for (const data of tNode.directiveToIndex.values()) {
						if (!Array.isArray(data)) continue;
						const [hostIndex, start, end] = data;
						if (inputIndex >= start && inputIndex <= end) {
							tNode.flags |= flag;
							tNode.customControlIndex = hostIndex;
							return true;
						}
					}
				}
			}
			return false;
		};
		if (checkModel("value", 1024)) return;
		if (checkModel("checked", 2048)) return;
	}
}
function hasModelInput(directiveDef, name) {
	return hasInput(directiveDef, name) && hasOutput(directiveDef, name + "Change");
}
function hasInput(directiveDef, name) {
	return name in directiveDef.inputs;
}
function hasOutput(directiveDef, name) {
	return name in directiveDef.outputs;
}
var BINDING = /* @__PURE__ */ Symbol("BINDING");
var SHARED_STYLES_HOST = /*#__PURE__*/ new InjectionToken("");
function computeStaticStyling(tNode, attrs, writeToHost) {
	let styles = writeToHost ? tNode.styles : null;
	let classes = writeToHost ? tNode.classes : null;
	let mode = 0;
	if (attrs !== null) for (let i = 0; i < attrs.length; i++) {
		const value = attrs[i];
		if (typeof value === "number") mode = value;
		else if (mode == 1) classes = concatStringsWithSpace(classes, value);
		else if (mode == 2) {
			const style = value;
			const styleValue = attrs[++i];
			styles = concatStringsWithSpace(styles, style + ": " + styleValue + ";");
		}
	}
	writeToHost ? tNode.styles = styles : tNode.stylesWithoutHost = styles;
	writeToHost ? tNode.classes = classes : tNode.classesWithoutHost = classes;
}
function ɵɵdirectiveInject(token, flags = 0) {
	const lView = getLView();
	if (lView === null) return ɵɵinject(token, flags);
	return getOrCreateInjectable(getCurrentTNode(), lView, resolveForwardRef(token), flags);
}
function resolveDirectives(tView, lView, tNode, localRefs, directiveMatcher) {
	const exportsMap = localRefs === null ? null : { "": -1 };
	const matchedDirectiveDefs = directiveMatcher(tView, tNode);
	if (matchedDirectiveDefs !== null) {
		let directiveDefs = matchedDirectiveDefs;
		let hostDirectiveDefs = null;
		let hostDirectiveRanges = null;
		for (const def of matchedDirectiveDefs) if (def.resolveHostDirectives !== null) {
			[directiveDefs, hostDirectiveDefs, hostDirectiveRanges] = def.resolveHostDirectives(matchedDirectiveDefs);
			break;
		}
		initializeDirectives(tView, lView, tNode, directiveDefs, exportsMap, hostDirectiveDefs, hostDirectiveRanges);
	}
	if (exportsMap !== null && localRefs !== null) cacheMatchingLocalNames(tNode, localRefs, exportsMap);
}
function cacheMatchingLocalNames(tNode, localRefs, exportsMap) {
	const localNames = tNode.localNames = [];
	for (let i = 0; i < localRefs.length; i += 2) {
		const index = exportsMap[localRefs[i + 1]];
		if (index == null) throw new RuntimeError(-301, false);
		localNames.push(localRefs[i], index);
	}
}
function markAsComponentHost(tView, hostTNode, componentOffset) {
	hostTNode.componentOffset = componentOffset;
	(tView.components ?? (tView.components = [])).push(hostTNode.index);
}
function initializeDirectives(tView, lView, tNode, directives, exportsMap, hostDirectiveDefs, hostDirectiveRanges) {
	const directivesLength = directives.length;
	let componentDef = null;
	for (let i = 0; i < directivesLength; i++) {
		const def = directives[i];
		if (componentDef === null && isComponentDef(def)) {
			componentDef = def;
			markAsComponentHost(tView, tNode, i);
		}
		diPublicInInjector(getOrCreateNodeInjectorForNode(tNode, lView), tView, def.type);
	}
	initTNodeFlags(tNode, tView.data.length, directivesLength);
	if (componentDef?.viewProvidersResolver) componentDef.viewProvidersResolver(componentDef);
	for (let i = 0; i < directivesLength; i++) {
		const def = directives[i];
		if (def.providersResolver) def.providersResolver(def);
	}
	let preOrderHooksFound = false;
	let preOrderCheckHooksFound = false;
	let directiveIdx = allocExpando(tView, lView, directivesLength, null);
	if (directivesLength > 0) tNode.directiveToIndex = /* @__PURE__ */ new Map();
	for (let i = 0; i < directivesLength; i++) {
		const def = directives[i];
		tNode.mergedAttrs = mergeHostAttrs(tNode.mergedAttrs, def.hostAttrs);
		configureViewWithDirective(tView, tNode, lView, directiveIdx, def);
		saveNameToExportMap(directiveIdx, def, exportsMap);
		if (hostDirectiveRanges !== null && hostDirectiveRanges.has(def)) {
			const [start, end] = hostDirectiveRanges.get(def);
			tNode.directiveToIndex.set(def.type, [
				directiveIdx,
				start + tNode.directiveStart,
				end + tNode.directiveStart
			]);
		} else if (hostDirectiveDefs === null || !hostDirectiveDefs.has(def)) tNode.directiveToIndex.set(def.type, directiveIdx);
		if (def.contentQueries !== null) tNode.flags |= 4;
		if (def.hostBindings !== null || def.hostAttrs !== null || def.hostVars !== 0) tNode.flags |= 64;
		const lifeCycleHooks = def.type.prototype;
		if (!preOrderHooksFound && (lifeCycleHooks.ngOnChanges || lifeCycleHooks.ngOnInit || lifeCycleHooks.ngDoCheck)) {
			(tView.preOrderHooks ?? (tView.preOrderHooks = [])).push(tNode.index);
			preOrderHooksFound = true;
		}
		if (!preOrderCheckHooksFound && (lifeCycleHooks.ngOnChanges || lifeCycleHooks.ngDoCheck)) {
			(tView.preOrderCheckHooks ?? (tView.preOrderCheckHooks = [])).push(tNode.index);
			preOrderCheckHooksFound = true;
		}
		directiveIdx++;
	}
	initializeInputAndOutputAliases(tView, tNode, hostDirectiveDefs);
}
function initializeInputAndOutputAliases(tView, tNode, hostDirectiveDefs) {
	for (let index = tNode.directiveStart; index < tNode.directiveEnd; index++) {
		const directiveDef = tView.data[index];
		if (hostDirectiveDefs === null || !hostDirectiveDefs.has(directiveDef)) {
			setupSelectorMatchedInputsOrOutputs(0, tNode, directiveDef, index);
			setupSelectorMatchedInputsOrOutputs(1, tNode, directiveDef, index);
			setupInitialInputs(tNode, index, false);
		} else {
			const hostDirectiveDef = hostDirectiveDefs.get(directiveDef);
			setupHostDirectiveInputsOrOutputs(0, tNode, hostDirectiveDef, index);
			setupHostDirectiveInputsOrOutputs(1, tNode, hostDirectiveDef, index);
			setupInitialInputs(tNode, index, true);
		}
	}
}
function setupSelectorMatchedInputsOrOutputs(mode, tNode, def, directiveIndex) {
	const aliasMap = mode === 0 ? def.inputs : def.outputs;
	for (const publicName in aliasMap) if (Object.hasOwn(aliasMap, publicName)) {
		var _bindings;
		let bindings;
		if (mode === 0) bindings = tNode.inputs ?? (tNode.inputs = {});
		else bindings = tNode.outputs ?? (tNode.outputs = {});
		(_bindings = bindings)[publicName] ?? (_bindings[publicName] = []);
		bindings[publicName].push(directiveIndex);
		setShadowStylingInputFlags(tNode, publicName);
	}
}
function setupHostDirectiveInputsOrOutputs(mode, tNode, config, directiveIndex) {
	const aliasMap = mode === 0 ? config.inputs : config.outputs;
	for (const initialName in aliasMap) if (Object.hasOwn(aliasMap, initialName)) {
		var _bindings2;
		const publicName = aliasMap[initialName];
		let bindings;
		if (mode === 0) bindings = tNode.hostDirectiveInputs ?? (tNode.hostDirectiveInputs = {});
		else bindings = tNode.hostDirectiveOutputs ?? (tNode.hostDirectiveOutputs = {});
		(_bindings2 = bindings)[publicName] ?? (_bindings2[publicName] = []);
		bindings[publicName].push(directiveIndex, initialName);
		setShadowStylingInputFlags(tNode, publicName);
	}
}
function setShadowStylingInputFlags(tNode, publicName) {
	if (publicName === "class") tNode.flags |= 8;
	else if (publicName === "style") tNode.flags |= 16;
}
function setupInitialInputs(tNode, directiveIndex, isHostDirective) {
	const { attrs, inputs, hostDirectiveInputs } = tNode;
	if (attrs === null || !isHostDirective && inputs === null || isHostDirective && hostDirectiveInputs === null || isInlineTemplate(tNode)) {
		tNode.initialInputs ?? (tNode.initialInputs = []);
		tNode.initialInputs.push(null);
		return;
	}
	let inputsToStore = null;
	let i = 0;
	while (i < attrs.length) {
		const attrName = attrs[i];
		if (attrName === 0) {
			i += 4;
			continue;
		} else if (attrName === 5) {
			i += 2;
			continue;
		} else if (typeof attrName === "number") break;
		if (!isHostDirective && Object.hasOwn(inputs, attrName)) {
			const inputConfig = inputs[attrName];
			for (const index of inputConfig) if (index === directiveIndex) {
				inputsToStore ?? (inputsToStore = []);
				inputsToStore.push(attrName, attrs[i + 1]);
				break;
			}
		} else if (isHostDirective && Object.hasOwn(hostDirectiveInputs, attrName)) {
			const config = hostDirectiveInputs[attrName];
			for (let j = 0; j < config.length; j += 2) if (config[j] === directiveIndex) {
				inputsToStore ?? (inputsToStore = []);
				inputsToStore.push(config[j + 1], attrs[i + 1]);
				break;
			}
		}
		i += 2;
	}
	tNode.initialInputs ?? (tNode.initialInputs = []);
	tNode.initialInputs.push(inputsToStore);
}
function configureViewWithDirective(tView, tNode, lView, directiveIndex, def) {
	tView.data[directiveIndex] = def;
	const nodeInjectorFactory = new NodeInjectorFactory(def.factory || (def.factory = getFactoryDef(def.type, true)), isComponentDef(def), ɵɵdirectiveInject, null);
	tView.blueprint[directiveIndex] = nodeInjectorFactory;
	lView[directiveIndex] = nodeInjectorFactory;
	registerHostBindingOpCodes(tView, tNode, directiveIndex, allocExpando(tView, lView, def.hostVars, NO_CHANGE), def);
}
function registerHostBindingOpCodes(tView, tNode, directiveIdx, directiveVarsIdx, def) {
	const hostBindings = def.hostBindings;
	if (hostBindings) {
		let hostBindingOpCodes = tView.hostBindingOpCodes;
		if (hostBindingOpCodes === null) hostBindingOpCodes = tView.hostBindingOpCodes = [];
		const elementIndx = ~tNode.index;
		if (lastSelectedElementIdx(hostBindingOpCodes) != elementIndx) hostBindingOpCodes.push(elementIndx);
		hostBindingOpCodes.push(directiveIdx, directiveVarsIdx, hostBindings);
	}
}
function lastSelectedElementIdx(hostBindingOpCodes) {
	let i = hostBindingOpCodes.length;
	while (i > 0) {
		const value = hostBindingOpCodes[--i];
		if (typeof value === "number" && value < 0) return value;
	}
	return 0;
}
function saveNameToExportMap(directiveIdx, def, exportsMap) {
	if (exportsMap) {
		if (def.exportAs) for (let i = 0; i < def.exportAs.length; i++) exportsMap[def.exportAs[i]] = directiveIdx;
		if (isComponentDef(def)) exportsMap[""] = directiveIdx;
	}
}
function initTNodeFlags(tNode, index, numberOfDirectives) {
	tNode.flags |= 1;
	tNode.directiveStart = index;
	tNode.directiveEnd = index + numberOfDirectives;
	tNode.providerIndexes = index;
}
function directiveHostFirstCreatePass(index, lView, type, name, directiveMatcher, bindingsEnabled, attrsIndex, localRefsIndex) {
	const tView = lView[1];
	const tViewConsts = tView.consts;
	const tNode = getOrCreateTNode(tView, index, type, name, getConstant(tViewConsts, attrsIndex));
	if (bindingsEnabled) resolveDirectives(tView, lView, tNode, getConstant(tViewConsts, localRefsIndex), directiveMatcher);
	tNode.mergedAttrs = mergeHostAttrs(tNode.mergedAttrs, tNode.attrs);
	if (tNode.attrs !== null) computeStaticStyling(tNode, tNode.attrs, false);
	if (tNode.mergedAttrs !== null) computeStaticStyling(tNode, tNode.mergedAttrs, true);
	if (tView.queries !== null) tView.queries.elementStart(tView, tNode);
	return tNode;
}
function directiveHostEndFirstCreatePass(tView, tNode) {
	registerPostOrderHooks(tView, tNode);
	if (isContentQueryHost(tNode)) tView.queries.elementEnd(tNode);
}
function domOnlyFirstCreatePass(index, tView, type, name, attrsIndex, localRefsIndex) {
	const tViewConsts = tView.consts;
	const tNode = getOrCreateTNode(tView, index, type, name, getConstant(tViewConsts, attrsIndex));
	tNode.mergedAttrs = mergeHostAttrs(tNode.mergedAttrs, tNode.attrs);
	if (localRefsIndex != null) {
		const refs = getConstant(tViewConsts, localRefsIndex);
		tNode.localNames = [];
		for (let i = 0; i < refs.length; i += 2) tNode.localNames.push(refs[i], -1);
	}
	if (tNode.attrs !== null) computeStaticStyling(tNode, tNode.attrs, false);
	if (tNode.mergedAttrs !== null) computeStaticStyling(tNode, tNode.mergedAttrs, true);
	if (tView.queries !== null) tView.queries.elementStart(tView, tNode);
	return tNode;
}
var shadowRootSupported = typeof ShadowRoot !== "undefined";
var documentSupported = typeof Document !== "undefined";
function toInputRefArray(map) {
	return Object.keys(map).map((name) => {
		const [propName, flags, transform] = map[name];
		const inputData = {
			propName,
			templateName: name,
			isSignal: (flags & InputFlags.SignalBased) !== 0
		};
		if (transform) inputData.transform = transform;
		return inputData;
	});
}
function toOutputRefArray(map) {
	return Object.keys(map).map((name) => ({
		propName: map[name],
		templateName: name
	}));
}
function createRootViewInjector(componentDef, environmentInjector, injector) {
	let realEnvironmentInjector = environmentInjector instanceof EnvironmentInjector ? environmentInjector : environmentInjector?.injector;
	if (realEnvironmentInjector && componentDef.getStandaloneInjector !== null) realEnvironmentInjector = componentDef.getStandaloneInjector(realEnvironmentInjector) || realEnvironmentInjector;
	return realEnvironmentInjector ? new ChainedInjector(injector, realEnvironmentInjector) : injector;
}
function createRootLViewEnvironment(rootLViewInjector) {
	const rendererFactory = rootLViewInjector.get(RendererFactory2, null);
	if (rendererFactory === null) throw new RuntimeError(407, false);
	return {
		rendererFactory,
		sanitizer: rootLViewInjector.get(Sanitizer, null),
		changeDetectionScheduler: rootLViewInjector.get(ChangeDetectionScheduler, null),
		ngReflect: false,
		tracingService: rootLViewInjector.get(TracingService, null, { optional: true })
	};
}
function createHostElement(componentDef, renderer, hostElementNamespace) {
	const tagName = inferTagNameFromDefinition(componentDef);
	return createElementNode(renderer, tagName, tagName === "svg" ? "svg" : tagName === "math" ? MATH_ML_NAMESPACE : hostElementNamespace);
}
function assertNotScriptHostElement(element) {
	if ((element && "localName" in element && typeof element.localName === "string" ? element.localName : element?.tagName)?.toLowerCase() === "script") throw new RuntimeError(905, false);
}
function inferTagNameFromDefinition(componentDef) {
	return (componentDef.selectors[0][0] || "div").toLowerCase();
}
var ComponentFactory = class {
	get inputs() {
		this.cachedInputs ?? (this.cachedInputs = toInputRefArray(this.componentDef.inputs));
		return this.cachedInputs;
	}
	get outputs() {
		this.cachedOutputs ?? (this.cachedOutputs = toOutputRefArray(this.componentDef.outputs));
		return this.cachedOutputs;
	}
	constructor(componentDef, ngModule) {
		_defineProperty(this, "componentDef", void 0);
		_defineProperty(this, "ngModule", void 0);
		_defineProperty(this, "selector", void 0);
		_defineProperty(this, "componentType", void 0);
		_defineProperty(this, "ngContentSelectors", void 0);
		_defineProperty(this, "isBoundToModule", void 0);
		_defineProperty(this, "cachedInputs", null);
		_defineProperty(this, "cachedOutputs", null);
		this.componentDef = componentDef;
		this.ngModule = ngModule;
		this.componentType = componentDef.type;
		this.selector = stringifyCSSSelectorList(componentDef.selectors);
		this.ngContentSelectors = componentDef.ngContentSelectors ?? [];
		this.isBoundToModule = !!ngModule;
	}
	create(injector, projectableNodes, rootSelectorOrNode, environmentInjector, directives, componentBindings, hostElementNamespace) {
		profiler(ProfilerEvent.DynamicComponentStart);
		const prevConsumer = setActiveConsumer(null);
		try {
			const cmpDef = this.componentDef;
			const rootViewInjector = createRootViewInjector(cmpDef, environmentInjector || this.ngModule, injector);
			const environment = createRootLViewEnvironment(rootViewInjector);
			const tracingService = environment.tracingService;
			if (tracingService && tracingService.componentCreate) return tracingService.componentCreate(getComponentName(cmpDef), () => this.createComponentRef(environment, rootViewInjector, projectableNodes, rootSelectorOrNode, directives, componentBindings, hostElementNamespace));
			else return this.createComponentRef(environment, rootViewInjector, projectableNodes, rootSelectorOrNode, directives, componentBindings, hostElementNamespace);
		} finally {
			setActiveConsumer(prevConsumer);
		}
	}
	createComponentRef(environment, rootViewInjector, projectableNodes, rootSelectorOrNode, directives, componentBindings, hostElementNamespace) {
		const cmpDef = this.componentDef;
		const rootTView = createRootTView(rootSelectorOrNode, cmpDef, componentBindings, directives);
		const hostRenderer = environment.rendererFactory.createRenderer(null, cmpDef);
		const hostElement = rootSelectorOrNode ? locateHostElement(hostRenderer, rootSelectorOrNode, cmpDef.encapsulation, rootViewInjector) : createHostElement(cmpDef, hostRenderer, hostElementNamespace ?? null);
		assertNotScriptHostElement(hostElement);
		const sharedStylesHost = rootViewInjector.get(SHARED_STYLES_HOST, null);
		const styleHost = getStyleHost(hostElement, () => rootViewInjector.get(DOCUMENT$1, null) ?? getDocument());
		if (sharedStylesHost) sharedStylesHost.addHost(styleHost);
		const hasInputBindings = componentBindings?.some(isInputBinding) || directives?.some((d) => typeof d !== "function" && d.bindings.some(isInputBinding));
		const rootLView = createLView(null, rootTView, null, 512 | getInitialLViewFlagsFromDef(cmpDef), null, null, environment, hostRenderer, rootViewInjector, null, retrieveHydrationInfo(hostElement, rootViewInjector, true));
		if (sharedStylesHost && shadowRootSupported && styleHost instanceof ShadowRoot) storeLViewOnDestroy(rootLView, () => {
			sharedStylesHost.removeHost(styleHost);
		});
		rootLView[27] = hostElement;
		enterView(rootLView);
		let componentView = null;
		try {
			const hostTNode = directiveHostFirstCreatePass(27, rootLView, 2, "#host", () => rootTView.directiveRegistry, true, 0);
			setupStaticAttributes(hostRenderer, hostElement, hostTNode);
			attachPatchData(hostElement, rootLView);
			createDirectivesInstances(rootTView, rootLView, hostTNode);
			executeContentQueries(rootTView, hostTNode, rootLView);
			directiveHostEndFirstCreatePass(rootTView, hostTNode);
			if (projectableNodes !== void 0) projectNodes(hostTNode, this.ngContentSelectors, projectableNodes);
			componentView = getComponentLViewByIndex(hostTNode.index, rootLView);
			rootLView[8] = componentView[8];
			renderView(rootTView, rootLView, null);
		} catch (e) {
			if (componentView !== null) unregisterLView(componentView);
			unregisterLView(rootLView);
			throw e;
		} finally {
			profiler(ProfilerEvent.DynamicComponentEnd);
			leaveView();
		}
		return new ComponentRef(this.componentType, rootLView, !!hasInputBindings);
	}
};
function createRootTView(rootSelectorOrNode, componentDef, componentBindings, directives) {
	const tAttributes = rootSelectorOrNode ? ["ng-version", "22.1.5"] : extractAttrsAndClassesFromSelector(componentDef.selectors[0]);
	let creationBindings = null;
	let updateBindings = null;
	let varsToAllocate = 0;
	if (componentBindings) for (const binding of componentBindings) {
		varsToAllocate += binding[BINDING].requiredVars;
		if (binding.create) {
			binding.targetIdx = 0;
			(creationBindings ?? (creationBindings = [])).push(binding);
		}
		if (binding.update) {
			binding.targetIdx = 0;
			(updateBindings ?? (updateBindings = [])).push(binding);
		}
	}
	if (directives) for (let i = 0; i < directives.length; i++) {
		const directive = directives[i];
		if (typeof directive !== "function") for (const binding of directive.bindings) {
			varsToAllocate += binding[BINDING].requiredVars;
			const targetDirectiveIdx = i + 1;
			if (binding.create) {
				binding.targetIdx = targetDirectiveIdx;
				(creationBindings ?? (creationBindings = [])).push(binding);
			}
			if (binding.update) {
				binding.targetIdx = targetDirectiveIdx;
				(updateBindings ?? (updateBindings = [])).push(binding);
			}
		}
	}
	const directivesToApply = [componentDef];
	if (directives) for (const directive of directives) {
		const directiveDef = getDirectiveDef(typeof directive === "function" ? directive : directive.type);
		directivesToApply.push(directiveDef);
	}
	return createTView(0, null, getRootTViewTemplate(creationBindings, updateBindings), 1, varsToAllocate, directivesToApply, null, null, null, [tAttributes], null);
}
function getStyleHost(node, doc) {
	const rootNode = node.getRootNode?.();
	if (documentSupported && rootNode instanceof Document) return rootNode.head;
	else if (!rootNode) return doc().head;
	else if (shadowRootSupported && rootNode instanceof ShadowRoot) return rootNode;
	else return doc().head;
}
function getRootTViewTemplate(creationBindings, updateBindings) {
	if (!creationBindings && !updateBindings) return null;
	return (flags) => {
		if (flags & 1 && creationBindings) for (const binding of creationBindings) binding.create();
		if (flags & 2 && updateBindings) for (const binding of updateBindings) binding.update();
	};
}
function isInputBinding(binding) {
	const kind = binding[BINDING].kind;
	return kind === "input" || kind === "twoWay";
}
var ComponentRef = class extends ComponentRef$1 {
	constructor(componentType, _rootLView, _hasInputBindings) {
		super();
		_defineProperty(this, "_rootLView", void 0);
		_defineProperty(this, "_hasInputBindings", void 0);
		_defineProperty(this, "instance", void 0);
		_defineProperty(this, "hostView", void 0);
		_defineProperty(this, "changeDetectorRef", void 0);
		_defineProperty(this, "componentType", void 0);
		_defineProperty(this, "location", void 0);
		_defineProperty(this, "previousInputValues", null);
		_defineProperty(this, "_tNode", void 0);
		this._rootLView = _rootLView;
		this._hasInputBindings = _hasInputBindings;
		this._tNode = getTNode(_rootLView[1], 27);
		this.location = createElementRef(this._tNode, _rootLView);
		this.instance = getComponentLViewByIndex(this._tNode.index, _rootLView)[8];
		this.hostView = this.changeDetectorRef = new ViewRef(_rootLView, void 0);
		this.componentType = componentType;
	}
	setInput(name, value) {
		if (this._hasInputBindings && false);
		const tNode = this._tNode;
		this.previousInputValues ?? (this.previousInputValues = /* @__PURE__ */ new Map());
		if (this.previousInputValues.has(name) && Object.is(this.previousInputValues.get(name), value)) return;
		const lView = this._rootLView;
		setAllInputsForProperty(tNode, lView[1], lView, name, value);
		this.previousInputValues.set(name, value);
		markViewDirty(getComponentLViewByIndex(tNode.index, lView), 1);
	}
	get injector() {
		return new NodeInjector(this._tNode, this._rootLView);
	}
	destroy() {
		this.hostView.destroy();
	}
	onDestroy(callback) {
		this.hostView.onDestroy(callback);
	}
};
function projectNodes(tNode, ngContentSelectors, projectableNodes) {
	const projection = tNode.projection = [];
	for (let i = 0; i < ngContentSelectors.length; i++) {
		const nodesforSlot = projectableNodes[i];
		projection.push(nodesforSlot != null && nodesforSlot.length ? Array.from(nodesforSlot) : null);
	}
}
var ViewContainerRef = /*#__PURE__*/ (() => {
	class ViewContainerRef {}
	_defineProperty(ViewContainerRef, "__NG_ELEMENT_ID__", injectViewContainerRef);
	return ViewContainerRef;
})();
function injectViewContainerRef() {
	return createContainerRef(getCurrentTNode(), getLView());
}
var R3ViewContainerRef = class R3ViewContainerRef extends ViewContainerRef {
	constructor(_lContainer, _hostTNode, _hostLView) {
		super();
		_defineProperty(this, "_lContainer", void 0);
		_defineProperty(this, "_hostTNode", void 0);
		_defineProperty(this, "_hostLView", void 0);
		this._lContainer = _lContainer;
		this._hostTNode = _hostTNode;
		this._hostLView = _hostLView;
	}
	get element() {
		return createElementRef(this._hostTNode, this._hostLView);
	}
	get injector() {
		return new NodeInjector(this._hostTNode, this._hostLView);
	}
	get parentInjector() {
		const parentLocation = getParentInjectorLocation(this._hostTNode, this._hostLView);
		if (hasParentInjector(parentLocation)) {
			const parentView = getParentInjectorView(parentLocation, this._hostLView);
			const injectorIndex = getParentInjectorIndex(parentLocation);
			const parentTNode = parentView[1].data[injectorIndex + 8];
			return new NodeInjector(parentTNode, parentView);
		} else return new NodeInjector(null, this._hostLView);
	}
	clear() {
		while (this.length > 0) this.remove(this.length - 1);
	}
	get(index) {
		const viewRefs = getViewRefs(this._lContainer);
		return viewRefs !== null && viewRefs[index] || null;
	}
	get length() {
		return this._lContainer.length - 10;
	}
	createEmbeddedView(templateRef, context, indexOrOptions) {
		let index;
		let injector;
		if (typeof indexOrOptions === "number") index = indexOrOptions;
		else if (indexOrOptions != null) {
			index = indexOrOptions.index;
			injector = indexOrOptions.injector;
		}
		const dehydratedView = findMatchingDehydratedView(this._lContainer, templateRef.ssrId);
		const viewRef = templateRef.createEmbeddedViewImpl(context || {}, injector, dehydratedView);
		this.insertImpl(viewRef, index, shouldAddViewToDom(this._hostTNode, dehydratedView));
		return viewRef;
	}
	createComponent(componentType, opts, injector, projectableNodes, environmentInjector, directives, bindings) {
		let index;
		const options = opts || {};
		index = options.index;
		injector = options.injector;
		projectableNodes = options.projectableNodes;
		environmentInjector = options.environmentInjector || options.ngModuleRef;
		directives = options.directives;
		bindings = options.bindings;
		const componentFactory = new ComponentFactory(getComponentDef(componentType));
		const contextInjector = injector || this.parentInjector;
		if (!environmentInjector && componentFactory.ngModule == null) {
			const result = this.parentInjector.get(EnvironmentInjector, null);
			if (result) environmentInjector = result;
		}
		const componentDef = getComponentDef(componentFactory.componentType ?? {});
		const dehydratedView = findMatchingDehydratedView(this._lContainer, componentDef?.id ?? null);
		const rNode = dehydratedView?.firstChild ?? null;
		const componentRef = componentFactory.create(contextInjector, projectableNodes, rNode, environmentInjector, directives, bindings, this._getHostElementNamespace());
		this.insertImpl(componentRef.hostView, index, shouldAddViewToDom(this._hostTNode, dehydratedView));
		return componentRef;
	}
	_getHostElementNamespace() {
		if (this._hostTNode.type & 2) {
			const parentTNode = this._hostTNode.parent ?? this._hostLView[5];
			if (parentTNode !== null && parentTNode.type & 2 && typeof parentTNode.value === "string" && parentTNode.value.toLowerCase() === "foreignobject") return null;
			return parentTNode?.namespace ?? null;
		}
		return this._hostTNode.namespace;
	}
	insert(viewRef, index) {
		return this.insertImpl(viewRef, index, true);
	}
	insertImpl(viewRef, index, addToDOM) {
		const lView = viewRef._lView;
		if (viewAttachedToContainer(lView)) {
			const prevIdx = this.indexOf(viewRef);
			if (prevIdx !== -1) this.detach(prevIdx);
			else {
				const prevLContainer = lView[3];
				const prevVCRef = new R3ViewContainerRef(prevLContainer, prevLContainer[5], prevLContainer[3]);
				prevVCRef.detach(prevVCRef.indexOf(viewRef));
			}
		}
		const adjustedIdx = this._adjustIndex(index);
		const lContainer = this._lContainer;
		addLViewToLContainer(lContainer, lView, adjustedIdx, addToDOM);
		viewRef.attachToViewContainerRef();
		addToArray(getOrCreateViewRefs(lContainer), adjustedIdx, viewRef);
		return viewRef;
	}
	move(viewRef, newIndex) {
		return this.insert(viewRef, newIndex);
	}
	indexOf(viewRef) {
		const viewRefsArr = getViewRefs(this._lContainer);
		return viewRefsArr !== null ? viewRefsArr.indexOf(viewRef) : -1;
	}
	remove(index) {
		const adjustedIdx = this._adjustIndex(index, -1);
		const detachedView = detachView(this._lContainer, adjustedIdx);
		if (detachedView) {
			removeFromArray(getOrCreateViewRefs(this._lContainer), adjustedIdx);
			destroyLView(detachedView[1], detachedView);
		}
	}
	detach(index) {
		const adjustedIdx = this._adjustIndex(index, -1);
		const view = detachView(this._lContainer, adjustedIdx);
		return view && removeFromArray(getOrCreateViewRefs(this._lContainer), adjustedIdx) != null ? new ViewRef(view) : null;
	}
	_adjustIndex(index, shift = 0) {
		if (index == null) return this.length + shift;
		return index;
	}
};
function getViewRefs(lContainer) {
	return lContainer[8];
}
function getOrCreateViewRefs(lContainer) {
	return lContainer[8] || (lContainer[8] = []);
}
function createContainerRef(hostTNode, hostLView) {
	let lContainer;
	const slotValue = hostLView[hostTNode.index];
	if (isLContainer(slotValue)) lContainer = slotValue;
	else {
		lContainer = createLContainer(slotValue, hostLView, null, hostTNode);
		hostLView[hostTNode.index] = lContainer;
		addToEndOfViewTree(hostLView, lContainer);
	}
	_locateOrCreateAnchorNode(lContainer, hostLView, hostTNode, slotValue);
	return new R3ViewContainerRef(lContainer, hostTNode, hostLView);
}
function insertAnchorNode(hostLView, hostTNode) {
	const renderer = hostLView[11];
	const commentNode = renderer.createComment("");
	const hostNative = getNativeByTNode(hostTNode, hostLView);
	nativeInsertBefore(renderer, renderer.parentNode(hostNative), commentNode, renderer.nextSibling(hostNative), false);
	return commentNode;
}
var _locateOrCreateAnchorNode = createAnchorNode;
var _populateDehydratedViewsInLContainer = () => false;
function populateDehydratedViewsInLContainer(lContainer, tNode, hostLView) {
	return _populateDehydratedViewsInLContainer(lContainer, tNode, hostLView);
}
function createAnchorNode(lContainer, hostLView, hostTNode, slotValue) {
	if (lContainer[7]) return;
	let commentNode;
	if (hostTNode.type & 8) commentNode = unwrapRNode(slotValue);
	else commentNode = insertAnchorNode(hostLView, hostTNode);
	lContainer[7] = commentNode;
}
var LQuery_ = class LQuery_ {
	constructor(queryList) {
		_defineProperty(this, "queryList", void 0);
		_defineProperty(this, "matches", null);
		this.queryList = queryList;
	}
	clone() {
		return new LQuery_(this.queryList);
	}
	setDirty() {
		this.queryList.setDirty();
	}
};
var LQueries_ = class LQueries_ {
	constructor(queries = []) {
		_defineProperty(this, "queries", void 0);
		this.queries = queries;
	}
	createEmbeddedView(tView) {
		const tQueries = tView.queries;
		if (tQueries !== null) {
			const noOfInheritedQueries = tView.contentQueries !== null ? tView.contentQueries[0] : tQueries.length;
			const viewLQueries = [];
			for (let i = 0; i < noOfInheritedQueries; i++) {
				const tQuery = tQueries.getByIndex(i);
				const parentLQuery = this.queries[tQuery.indexInDeclarationView];
				viewLQueries.push(parentLQuery.clone());
			}
			return new LQueries_(viewLQueries);
		}
		return null;
	}
	insertView(tView) {
		this.dirtyQueriesWithMatches(tView);
	}
	detachView(tView) {
		this.dirtyQueriesWithMatches(tView);
	}
	finishViewCreation(tView) {
		this.dirtyQueriesWithMatches(tView);
	}
	dirtyQueriesWithMatches(tView) {
		for (let i = 0; i < this.queries.length; i++) if (getTQuery(tView, i).matches !== null) this.queries[i].setDirty();
	}
};
var TQueryMetadata_ = class {
	constructor(predicate, flags, read = null) {
		_defineProperty(this, "flags", void 0);
		_defineProperty(this, "read", void 0);
		_defineProperty(this, "predicate", void 0);
		this.flags = flags;
		this.read = read;
		if (typeof predicate === "string") this.predicate = splitQueryMultiSelectors(predicate);
		else this.predicate = predicate;
	}
};
var TQueries_ = class TQueries_ {
	constructor(queries = []) {
		_defineProperty(this, "queries", void 0);
		this.queries = queries;
	}
	elementStart(tView, tNode) {
		for (let i = 0; i < this.queries.length; i++) this.queries[i].elementStart(tView, tNode);
	}
	elementEnd(tNode) {
		for (let i = 0; i < this.queries.length; i++) this.queries[i].elementEnd(tNode);
	}
	embeddedTView(tNode) {
		let queriesForTemplateRef = null;
		for (let i = 0; i < this.length; i++) {
			const childQueryIndex = queriesForTemplateRef !== null ? queriesForTemplateRef.length : 0;
			const tqueryClone = this.getByIndex(i).embeddedTView(tNode, childQueryIndex);
			if (tqueryClone) {
				tqueryClone.indexInDeclarationView = i;
				if (queriesForTemplateRef !== null) queriesForTemplateRef.push(tqueryClone);
				else queriesForTemplateRef = [tqueryClone];
			}
		}
		return queriesForTemplateRef !== null ? new TQueries_(queriesForTemplateRef) : null;
	}
	template(tView, tNode) {
		for (let i = 0; i < this.queries.length; i++) this.queries[i].template(tView, tNode);
	}
	getByIndex(index) {
		return this.queries[index];
	}
	get length() {
		return this.queries.length;
	}
	track(tquery) {
		this.queries.push(tquery);
	}
};
var TQuery_ = class TQuery_ {
	constructor(metadata, nodeIndex = -1) {
		_defineProperty(this, "metadata", void 0);
		_defineProperty(this, "matches", null);
		_defineProperty(this, "indexInDeclarationView", -1);
		_defineProperty(this, "crossesNgTemplate", false);
		_defineProperty(this, "_declarationNodeIndex", void 0);
		_defineProperty(this, "_appliesToNextNode", true);
		this.metadata = metadata;
		this._declarationNodeIndex = nodeIndex;
	}
	elementStart(tView, tNode) {
		if (this.isApplyingToNode(tNode)) this.matchTNode(tView, tNode);
	}
	elementEnd(tNode) {
		if (this._declarationNodeIndex === tNode.index) this._appliesToNextNode = false;
	}
	template(tView, tNode) {
		this.elementStart(tView, tNode);
	}
	embeddedTView(tNode, childQueryIndex) {
		if (this.isApplyingToNode(tNode)) {
			this.crossesNgTemplate = true;
			this.addMatch(-tNode.index, childQueryIndex);
			return new TQuery_(this.metadata);
		}
		return null;
	}
	isApplyingToNode(tNode) {
		if (this._appliesToNextNode && (this.metadata.flags & 1) !== 1) {
			const declarationNodeIdx = this._declarationNodeIndex;
			let parent = tNode.parent;
			while (parent !== null && parent.type & 8 && parent.index !== declarationNodeIdx) parent = parent.parent;
			return declarationNodeIdx === (parent !== null ? parent.index : -1);
		}
		return this._appliesToNextNode;
	}
	matchTNode(tView, tNode) {
		const predicate = this.metadata.predicate;
		if (Array.isArray(predicate)) for (let i = 0; i < predicate.length; i++) {
			const name = predicate[i];
			this.matchTNodeWithReadOption(tView, tNode, getIdxOfMatchingSelector(tNode, name));
			this.matchTNodeWithReadOption(tView, tNode, locateDirectiveOrProvider(tNode, tView, name, false, false));
		}
		else if (predicate === TemplateRef) {
			if (tNode.type & 4) this.matchTNodeWithReadOption(tView, tNode, -1);
		} else this.matchTNodeWithReadOption(tView, tNode, locateDirectiveOrProvider(tNode, tView, predicate, false, false));
	}
	matchTNodeWithReadOption(tView, tNode, nodeMatchIdx) {
		if (nodeMatchIdx !== null) {
			const read = this.metadata.read;
			if (read !== null) {
				if (read === ElementRef || read === ViewContainerRef || read === TemplateRef && tNode.type & 4) this.addMatch(tNode.index, -2);
				else {
					const directiveOrProviderIdx = locateDirectiveOrProvider(tNode, tView, read, false, false);
					if (directiveOrProviderIdx !== null) this.addMatch(tNode.index, directiveOrProviderIdx);
				}
			} else this.addMatch(tNode.index, nodeMatchIdx);
		}
	}
	addMatch(tNodeIdx, matchIdx) {
		if (this.matches === null) this.matches = [tNodeIdx, matchIdx];
		else this.matches.push(tNodeIdx, matchIdx);
	}
};
function getIdxOfMatchingSelector(tNode, selector) {
	const localNames = tNode.localNames;
	if (localNames !== null) {
		for (let i = 0; i < localNames.length; i += 2) if (localNames[i] === selector) return localNames[i + 1];
	}
	return null;
}
function createResultByTNodeType(tNode, currentView) {
	if (tNode.type & 11) return createElementRef(tNode, currentView);
	else if (tNode.type & 4) return createTemplateRef(tNode, currentView);
	return null;
}
function createResultForNode(lView, tNode, matchingIdx, read) {
	if (matchingIdx === -1) return createResultByTNodeType(tNode, lView);
	else if (matchingIdx === -2) return createSpecialToken(lView, tNode, read);
	else return getNodeInjectable(lView, lView[1], matchingIdx, tNode);
}
function createSpecialToken(lView, tNode, read) {
	if (read === ElementRef) return createElementRef(tNode, lView);
	else if (read === TemplateRef) return createTemplateRef(tNode, lView);
	else if (read === ViewContainerRef) return createContainerRef(tNode, lView);
}
function materializeViewResults(tView, lView, tQuery, queryIndex) {
	const lQuery = lView[18].queries[queryIndex];
	if (lQuery.matches === null) {
		const tViewData = tView.data;
		const tQueryMatches = tQuery.matches;
		const result = [];
		for (let i = 0; tQueryMatches !== null && i < tQueryMatches.length; i += 2) {
			const matchedNodeIdx = tQueryMatches[i];
			if (matchedNodeIdx < 0) result.push(null);
			else {
				const tNode = tViewData[matchedNodeIdx];
				result.push(createResultForNode(lView, tNode, tQueryMatches[i + 1], tQuery.metadata.read));
			}
		}
		lQuery.matches = result;
	}
	return lQuery.matches;
}
function collectQueryResults(tView, lView, queryIndex, result) {
	const tQuery = tView.queries.getByIndex(queryIndex);
	const tQueryMatches = tQuery.matches;
	if (tQueryMatches !== null) {
		const lViewResults = materializeViewResults(tView, lView, tQuery, queryIndex);
		for (let i = 0; i < tQueryMatches.length; i += 2) {
			const tNodeIdx = tQueryMatches[i];
			if (tNodeIdx > 0) result.push(lViewResults[i / 2]);
			else {
				const childQueryIndex = tQueryMatches[i + 1];
				const declarationLContainer = lView[-tNodeIdx];
				for (let i = 10; i < declarationLContainer.length; i++) {
					const embeddedLView = declarationLContainer[i];
					if (embeddedLView[16] === embeddedLView[3]) collectQueryResults(embeddedLView[1], embeddedLView, childQueryIndex, result);
				}
				if (declarationLContainer[9] !== null) {
					const embeddedLViews = declarationLContainer[9];
					for (let i = 0; i < embeddedLViews.length; i++) {
						const embeddedLView = embeddedLViews[i];
						collectQueryResults(embeddedLView[1], embeddedLView, childQueryIndex, result);
					}
				}
			}
		}
	}
	return result;
}
function loadQueryInternal(lView, queryIndex) {
	return lView[18].queries[queryIndex].queryList;
}
function createLQuery(tView, lView, flags) {
	const queryList = new QueryList((flags & 4) === 4);
	storeCleanupWithContext(tView, lView, queryList, queryList.destroy);
	return (lView[18] ?? (lView[18] = new LQueries_())).queries.push(new LQuery_(queryList)) - 1;
}
function createViewQuery(predicate, flags, read) {
	const tView = getTView();
	if (tView.firstCreatePass) {
		createTQuery(tView, new TQueryMetadata_(predicate, flags, read), -1);
		if ((flags & 2) === 2) tView.staticViewQueries = true;
	}
	return createLQuery(tView, getLView(), flags);
}
function splitQueryMultiSelectors(locator) {
	return locator.split(",").map((s) => s.trim());
}
function createTQuery(tView, metadata, nodeIndex) {
	if (tView.queries === null) tView.queries = new TQueries_();
	tView.queries.track(new TQuery_(metadata, nodeIndex));
}
function getTQuery(tView, index) {
	return tView.queries.getByIndex(index);
}
function getQueryResults(lView, queryIndex) {
	const tView = lView[1];
	const tQuery = getTQuery(tView, queryIndex);
	return tQuery.crossesNgTemplate ? collectQueryResults(tView, lView, queryIndex, []) : materializeViewResults(tView, lView, tQuery, queryIndex);
}
function isPromise(obj) {
	return !!obj && typeof obj.then === "function";
}
function isSubscribable(obj) {
	return !!obj && typeof obj.subscribe === "function";
}
var NgModuleRef$1 = class NgModuleRef {};
var NgModuleFactory$1 = class NgModuleFactory {};
function createNgModule(ngModule, parentInjector) {
	return new NgModuleRef(ngModule, parentInjector ?? null, []);
}
var NgModuleRef = class extends NgModuleRef$1 {
	constructor(ngModuleType, _parent, additionalProviders, runInjectorInitializers = true) {
		super();
		_defineProperty(this, "ngModuleType", void 0);
		_defineProperty(this, "_parent", void 0);
		_defineProperty(this, "_bootstrapComponents", []);
		_defineProperty(this, "_r3Injector", void 0);
		_defineProperty(this, "instance", void 0);
		_defineProperty(this, "destroyCbs", []);
		this.ngModuleType = ngModuleType;
		this._parent = _parent;
		const ngModuleDef = getNgModuleDef(ngModuleType);
		this._bootstrapComponents = maybeUnwrapFn(ngModuleDef.bootstrap);
		this._r3Injector = createInjectorWithoutInjectorInstances(ngModuleType, _parent, [{
			provide: NgModuleRef$1,
			useValue: this
		}, ...additionalProviders], stringify(ngModuleType), /* @__PURE__ */ new Set(["environment"]));
		if (runInjectorInitializers) this.resolveInjectorInitializers();
	}
	resolveInjectorInitializers() {
		this._r3Injector.resolveInjectorInitializers();
		this.instance = this._r3Injector.get(this.ngModuleType);
	}
	get injector() {
		return this._r3Injector;
	}
	destroy() {
		const injector = this._r3Injector;
		!injector.destroyed && injector.destroy();
		this.destroyCbs.forEach((fn) => fn());
		this.destroyCbs = null;
	}
	onDestroy(callback) {
		this.destroyCbs.push(callback);
	}
};
var NgModuleFactory = class extends NgModuleFactory$1 {
	constructor(moduleType) {
		super();
		_defineProperty(this, "moduleType", void 0);
		this.moduleType = moduleType;
	}
	create(parentInjector) {
		return new NgModuleRef(this.moduleType, parentInjector, []);
	}
};
function createNgModuleRefWithProviders(moduleType, parentInjector, additionalProviders) {
	return new NgModuleRef(moduleType, parentInjector, additionalProviders, false);
}
var EnvironmentNgModuleRefAdapter = class extends NgModuleRef$1 {
	constructor(config) {
		super();
		_defineProperty(this, "injector", void 0);
		_defineProperty(this, "instance", null);
		const injector = new R3Injector([...config.providers, {
			provide: NgModuleRef$1,
			useValue: this
		}], config.parent || getNullInjector(), config.debugName, /* @__PURE__ */ new Set(["environment"]));
		this.injector = injector;
		if (config.runEnvironmentInitializers) injector.resolveInjectorInitializers();
	}
	destroy() {
		this.injector.destroy();
	}
	onDestroy(callback) {
		this.injector.onDestroy(callback);
	}
};
function createEnvironmentInjector(providers, parent, debugName = null) {
	return new EnvironmentNgModuleRefAdapter({
		providers,
		parent,
		debugName,
		runEnvironmentInitializers: true
	}).injector;
}
var StandaloneService = /*#__PURE__*/ (() => {
	var _StandaloneService;
	class StandaloneService {
		constructor(_injector) {
			_defineProperty(this, "_injector", void 0);
			_defineProperty(this, "cachedInjectors", /* @__PURE__ */ new Map());
			this._injector = _injector;
		}
		getOrCreateStandaloneInjector(componentDef) {
			if (!componentDef.standalone) return null;
			if (!this.cachedInjectors.has(componentDef)) {
				const providers = internalImportProvidersFrom(false, componentDef.type);
				const standaloneInjector = providers.length > 0 ? createEnvironmentInjector([providers], this._injector, "") : null;
				this.cachedInjectors.set(componentDef, standaloneInjector);
			}
			return this.cachedInjectors.get(componentDef);
		}
		ngOnDestroy() {
			try {
				for (const injector of this.cachedInjectors.values()) if (injector !== null) injector.destroy();
			} finally {
				this.cachedInjectors.clear();
			}
		}
	}
	_StandaloneService = StandaloneService;
	_defineProperty(StandaloneService, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _StandaloneService,
		providedIn: "environment",
		factory: () => new _StandaloneService(ɵɵinject(EnvironmentInjector))
	}));
	return StandaloneService;
})();
function ɵɵdefineComponent(componentDefinition) {
	return noSideEffects(() => {
		const baseDef = getNgDirectiveDef(componentDefinition);
		const def = {
			...baseDef,
			decls: componentDefinition.decls,
			vars: componentDefinition.vars,
			template: componentDefinition.template,
			consts: componentDefinition.consts || null,
			ngContentSelectors: componentDefinition.ngContentSelectors,
			onPush: componentDefinition.changeDetection !== ChangeDetectionStrategy.Eager,
			directiveDefs: null,
			pipeDefs: null,
			dependencies: baseDef.standalone && componentDefinition.dependencies || null,
			getStandaloneInjector: baseDef.standalone ? (parentInjector) => {
				return parentInjector.get(StandaloneService).getOrCreateStandaloneInjector(def);
			} : null,
			getExternalStyles: null,
			signals: componentDefinition.signals ?? false,
			data: componentDefinition.data || {},
			encapsulation: componentDefinition.encapsulation || ViewEncapsulation.Emulated,
			styles: componentDefinition.styles || EMPTY_ARRAY,
			_: null,
			schemas: componentDefinition.schemas || null,
			tView: null,
			id: ""
		};
		if (baseDef.standalone) performanceMarkFeature("NgStandalone");
		initFeatures(def);
		const dependencies = componentDefinition.dependencies;
		def.directiveDefs = extractDefListOrFactory(dependencies, extractDirectiveDef);
		def.pipeDefs = extractDefListOrFactory(dependencies, getPipeDef);
		def.id = getComponentId(def);
		return def;
	});
}
function extractDirectiveDef(type) {
	return getComponentDef(type) || getDirectiveDef(type);
}
function ɵɵdefineNgModule(def) {
	return noSideEffects(() => {
		return {
			type: def.type,
			bootstrap: def.bootstrap || EMPTY_ARRAY,
			declarations: def.declarations || EMPTY_ARRAY,
			imports: def.imports || EMPTY_ARRAY,
			exports: def.exports || EMPTY_ARRAY,
			transitiveCompileScopes: null,
			schemas: def.schemas || null,
			id: def.id || null
		};
	});
}
function parseAndConvertInputsForDefinition(obj, declaredInputs) {
	if (obj == null) return EMPTY_OBJ;
	const newLookup = {};
	for (const minifiedKey in obj) if (Object.hasOwn(obj, minifiedKey)) {
		const value = obj[minifiedKey];
		let publicName;
		let declaredName;
		let inputFlags;
		let transform;
		if (Array.isArray(value)) {
			inputFlags = value[0];
			publicName = value[1];
			declaredName = value[2] ?? publicName;
			transform = value[3] || null;
		} else {
			publicName = value;
			declaredName = value;
			inputFlags = InputFlags.None;
			transform = null;
		}
		newLookup[publicName] = [
			minifiedKey,
			inputFlags,
			transform
		];
		declaredInputs[publicName] = declaredName;
	}
	return newLookup;
}
function parseAndConvertOutputsForDefinition(obj) {
	if (obj == null) return EMPTY_OBJ;
	const newLookup = {};
	for (const minifiedKey in obj) if (Object.hasOwn(obj, minifiedKey)) newLookup[obj[minifiedKey]] = minifiedKey;
	return newLookup;
}
function ɵɵdefineDirective(directiveDefinition) {
	return noSideEffects(() => {
		const def = getNgDirectiveDef(directiveDefinition);
		initFeatures(def);
		return def;
	});
}
function ɵɵdefinePipe(pipeDef) {
	return {
		type: pipeDef.type,
		name: pipeDef.name,
		factory: null,
		pure: pipeDef.pure !== false,
		standalone: pipeDef.standalone ?? true,
		onDestroy: pipeDef.type.prototype.ngOnDestroy || null
	};
}
function getNgDirectiveDef(directiveDefinition) {
	const declaredInputs = {};
	return {
		type: directiveDefinition.type,
		providersResolver: null,
		viewProvidersResolver: null,
		factory: null,
		hostBindings: directiveDefinition.hostBindings || null,
		hostVars: directiveDefinition.hostVars || 0,
		hostAttrs: directiveDefinition.hostAttrs || null,
		contentQueries: directiveDefinition.contentQueries || null,
		declaredInputs,
		inputConfig: directiveDefinition.inputs || EMPTY_OBJ,
		exportAs: directiveDefinition.exportAs || null,
		standalone: directiveDefinition.standalone ?? true,
		signals: directiveDefinition.signals === true,
		selectors: directiveDefinition.selectors || EMPTY_ARRAY,
		viewQuery: directiveDefinition.viewQuery || null,
		features: directiveDefinition.features || null,
		setInput: null,
		resolveHostDirectives: null,
		hostDirectives: null,
		controlDef: null,
		signalFormsInputPresence: null,
		inputs: parseAndConvertInputsForDefinition(directiveDefinition.inputs, declaredInputs),
		outputs: parseAndConvertOutputsForDefinition(directiveDefinition.outputs),
		debugInfo: null
	};
}
function initFeatures(definition) {
	definition.features?.forEach((fn) => fn(definition));
}
function extractDefListOrFactory(dependencies, defExtractor) {
	if (!dependencies) return null;
	return () => {
		const resolvedDependencies = typeof dependencies === "function" ? dependencies() : dependencies;
		const result = [];
		for (const dep of resolvedDependencies) {
			const definition = defExtractor(dep);
			if (definition !== null) result.push(definition);
		}
		return result;
	};
}
function getComponentId(componentDef) {
	let hash = 0;
	const componentDefConsts = typeof componentDef.consts === "function" ? "" : componentDef.consts;
	const hashSelectors = [
		componentDef.selectors,
		componentDef.ngContentSelectors,
		componentDef.hostVars,
		componentDef.hostAttrs,
		componentDefConsts,
		componentDef.vars,
		componentDef.decls,
		componentDef.encapsulation,
		componentDef.standalone,
		componentDef.signals,
		componentDef.exportAs,
		JSON.stringify(componentDef.inputs),
		JSON.stringify(componentDef.outputs),
		Object.getOwnPropertyNames(componentDef.type.prototype),
		!!componentDef.contentQueries,
		!!componentDef.viewQuery
	];
	for (const char of hashSelectors.join("|")) hash = Math.imul(31, hash) + char.charCodeAt(0) << 0;
	hash += 2147483648;
	return "c" + hash;
}
var APP_INITIALIZER = /*#__PURE__*/ new InjectionToken("");
var ApplicationInitStatus = /*#__PURE__*/ (() => {
	var _ApplicationInitStatus;
	class ApplicationInitStatus {
		constructor() {
			_defineProperty(this, "resolve", void 0);
			_defineProperty(this, "reject", void 0);
			_defineProperty(this, "initialized", false);
			_defineProperty(this, "done", false);
			_defineProperty(this, "donePromise", new Promise((res, rej) => {
				this.resolve = res;
				this.reject = rej;
			}));
			_defineProperty(this, "appInits", inject(APP_INITIALIZER, { optional: true }) ?? []);
			_defineProperty(this, "injector", inject(Injector));
		}
		runInitializers() {
			if (this.initialized) return;
			const asyncInitPromises = [];
			for (const appInits of this.appInits) {
				const initResult = runInInjectionContext(this.injector, appInits);
				if (isPromise(initResult)) asyncInitPromises.push(initResult);
				else if (isSubscribable(initResult)) {
					const observableAsPromise = new Promise((resolve, reject) => {
						initResult.subscribe({
							complete: resolve,
							error: reject
						});
					});
					asyncInitPromises.push(observableAsPromise);
				}
			}
			const complete = () => {
				this.done = true;
				this.resolve();
			};
			Promise.all(asyncInitPromises).then(() => {
				complete();
			}).catch((e) => {
				this.reject(e);
			});
			if (asyncInitPromises.length === 0) complete();
			this.initialized = true;
		}
	}
	_ApplicationInitStatus = ApplicationInitStatus;
	_defineProperty(ApplicationInitStatus, "ɵfac", function ApplicationInitStatus_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _ApplicationInitStatus)();
	});
	_defineProperty(ApplicationInitStatus, "ɵprov", /*@__PURE__*/ ɵɵdefineService({
		token: _ApplicationInitStatus,
		factory: _ApplicationInitStatus.ɵfac
	}));
	return ApplicationInitStatus;
})();
function ɵɵControlFeature(passThroughInput) {
	return (definition) => {
		definition.controlDef = {
			create: (inst, host) => {
				inst?.ɵngControlCreate(host);
			},
			update: (inst, host) => {
				inst?.ɵngControlUpdate?.(host);
			},
			passThroughInput
		};
	};
}
function getSuperType(type) {
	return Object.getPrototypeOf(type.prototype).constructor;
}
function ɵɵInheritDefinitionFeature(definition) {
	let superType = getSuperType(definition.type);
	let shouldInheritFields = true;
	const inheritanceChain = [definition];
	while (superType && superType !== Function.prototype && superType !== Object.prototype) {
		let superDef = void 0;
		const cmpDef = Object.hasOwn(superType, NG_COMP_DEF) ? superType[NG_COMP_DEF] : void 0;
		const dirDef = Object.hasOwn(superType, NG_DIR_DEF) ? superType[NG_DIR_DEF] : void 0;
		if (isComponentDef(definition)) superDef = cmpDef ?? dirDef;
		else {
			if (cmpDef) throw new RuntimeError(903, false);
			superDef = dirDef;
		}
		if (superDef) {
			if (shouldInheritFields) {
				inheritanceChain.push(superDef);
				const writeableDef = definition;
				writeableDef.inputs = maybeUnwrapEmpty(definition.inputs);
				writeableDef.declaredInputs = maybeUnwrapEmpty(definition.declaredInputs);
				writeableDef.outputs = maybeUnwrapEmpty(definition.outputs);
				const superHostBindings = superDef.hostBindings;
				superHostBindings && inheritHostBindings(definition, superHostBindings);
				const superViewQuery = superDef.viewQuery;
				const superContentQueries = superDef.contentQueries;
				superViewQuery && inheritViewQuery(definition, superViewQuery);
				superContentQueries && inheritContentQueries(definition, superContentQueries);
				mergeInputsWithTransforms(definition, superDef);
				fillProperties(definition.outputs, superDef.outputs);
				if (isComponentDef(superDef) && superDef.data.animation) {
					const defData = definition.data;
					defData.animation = (defData.animation || []).concat(superDef.data.animation);
				}
			}
			const features = superDef.features;
			if (features) for (let i = 0; i < features.length; i++) {
				const feature = features[i];
				if (feature && feature.ngInherit) feature(definition);
				if (feature === ɵɵInheritDefinitionFeature) shouldInheritFields = false;
			}
		}
		superType = Object.getPrototypeOf(superType);
	}
	mergeHostAttrsAcrossInheritance(inheritanceChain);
}
function mergeInputsWithTransforms(target, source) {
	for (const key in source.inputs) {
		if (!Object.hasOwn(source.inputs, key)) continue;
		if (Object.hasOwn(target.inputs, key)) continue;
		const value = source.inputs[key];
		if (value !== void 0) {
			target.inputs[key] = value;
			target.declaredInputs[key] = source.declaredInputs[key];
		}
	}
}
function mergeHostAttrsAcrossInheritance(inheritanceChain) {
	let hostVars = 0;
	let hostAttrs = null;
	for (let i = inheritanceChain.length - 1; i >= 0; i--) {
		const def = inheritanceChain[i];
		def.hostVars = hostVars += def.hostVars;
		def.hostAttrs = mergeHostAttrs(def.hostAttrs, hostAttrs = mergeHostAttrs(hostAttrs, def.hostAttrs));
	}
}
function maybeUnwrapEmpty(value) {
	if (value === EMPTY_OBJ) return {};
	else if (value === EMPTY_ARRAY) return [];
	else return value;
}
function inheritViewQuery(definition, superViewQuery) {
	const prevViewQuery = definition.viewQuery;
	if (prevViewQuery) definition.viewQuery = (rf, ctx) => {
		superViewQuery(rf, ctx);
		prevViewQuery(rf, ctx);
	};
	else definition.viewQuery = superViewQuery;
}
function inheritContentQueries(definition, superContentQueries) {
	const prevContentQueries = definition.contentQueries;
	if (prevContentQueries) definition.contentQueries = (rf, ctx, directiveIndex) => {
		superContentQueries(rf, ctx, directiveIndex);
		prevContentQueries(rf, ctx, directiveIndex);
	};
	else definition.contentQueries = superContentQueries;
}
function inheritHostBindings(definition, superHostBindings) {
	const prevHostBindings = definition.hostBindings;
	if (prevHostBindings) definition.hostBindings = (rf, ctx) => {
		superHostBindings(rf, ctx);
		prevHostBindings(rf, ctx);
	};
	else definition.hostBindings = superHostBindings;
}
function templateCreate(tNode, declarationLView, declarationTView, index, templateFn, decls, vars, flags) {
	if (declarationTView.firstCreatePass) {
		tNode.mergedAttrs = mergeHostAttrs(tNode.mergedAttrs, tNode.attrs);
		const embeddedTView = tNode.tView = createTView(2, tNode, templateFn, decls, vars, declarationTView.directiveRegistry, declarationTView.pipeRegistry, null, declarationTView.schemas, declarationTView.consts, null);
		if (declarationTView.queries !== null) {
			declarationTView.queries.template(declarationTView, tNode);
			embeddedTView.queries = declarationTView.queries.embeddedTView(tNode);
		}
	}
	if (flags) tNode.flags |= flags;
	setCurrentTNode(tNode, false);
	const comment = _locateOrCreateContainerAnchor(declarationTView, declarationLView, tNode, index);
	if (wasLastNodeCreated()) appendChild(declarationTView, declarationLView, comment, tNode);
	attachPatchData(comment, declarationLView);
	const lContainer = createLContainer(comment, declarationLView, comment, tNode);
	declarationLView[index + 27] = lContainer;
	addToEndOfViewTree(declarationLView, lContainer);
	populateDehydratedViewsInLContainer(lContainer, tNode, declarationLView);
}
function declareDirectiveHostTemplate(declarationLView, declarationTView, index, templateFn, decls, vars, tagName, attrs, flags, localRefsIndex, localRefExtractor) {
	const adjustedIndex = index + 27;
	let tNode;
	if (declarationTView.firstCreatePass) {
		tNode = getOrCreateTNode(declarationTView, adjustedIndex, 4, tagName || null, attrs || null);
		if (getBindingsEnabled()) resolveDirectives(declarationTView, declarationLView, tNode, getConstant(declarationTView.consts, localRefsIndex), findDirectiveDefMatches);
		registerPostOrderHooks(declarationTView, tNode);
	} else tNode = declarationTView.data[adjustedIndex];
	templateCreate(tNode, declarationLView, declarationTView, index, templateFn, decls, vars, flags);
	if (isDirectiveHost(tNode)) createDirectivesInstances(declarationTView, declarationLView, tNode);
	if (localRefsIndex != null) saveResolvedLocalsInData(declarationLView, tNode, localRefExtractor);
	return tNode;
}
function declareNoDirectiveHostTemplate(declarationLView, declarationTView, index, templateFn, decls, vars, tagName, attrs, flags, localRefsIndex, localRefExtractor) {
	const adjustedIndex = index + 27;
	let tNode;
	if (declarationTView.firstCreatePass) {
		tNode = getOrCreateTNode(declarationTView, adjustedIndex, 4, tagName || null, attrs || null);
		if (localRefsIndex != null) {
			const refs = getConstant(declarationTView.consts, localRefsIndex);
			tNode.localNames = [];
			for (let i = 0; i < refs.length; i += 2) tNode.localNames.push(refs[i], -1);
		}
	} else tNode = declarationTView.data[adjustedIndex];
	templateCreate(tNode, declarationLView, declarationTView, index, templateFn, decls, vars, flags);
	if (localRefsIndex != null) saveResolvedLocalsInData(declarationLView, tNode, localRefExtractor);
	return tNode;
}
function ɵɵtemplate(index, templateFn, decls, vars, tagName, attrsIndex, localRefsIndex, localRefExtractor) {
	const lView = getLView();
	const tView = getTView();
	declareDirectiveHostTemplate(lView, tView, index, templateFn, decls, vars, tagName, getConstant(tView.consts, attrsIndex), void 0, localRefsIndex, localRefExtractor);
	return ɵɵtemplate;
}
var _locateOrCreateContainerAnchor = createContainerAnchorImpl;
function createContainerAnchorImpl(tView, lView, tNode, index) {
	lastNodeWasCreated(true);
	return lView[11].createComment("");
}
function getDeferBlockDataIndex(deferBlockIndex) {
	return deferBlockIndex + 1;
}
function getLDeferBlockDetails(lView, tNode) {
	lView[1];
	return lView[getDeferBlockDataIndex(tNode.index)];
}
function getTDeferBlockDetails(tView, tNode) {
	const slotIndex = getDeferBlockDataIndex(tNode.index);
	return tView.data[slotIndex];
}
function isTDeferBlockDetails(value) {
	return value !== null && typeof value === "object" && typeof value.primaryTmplIndex === "number";
}
function isDeferBlock(tView, tNode) {
	let tDetails = null;
	const slotIndex = getDeferBlockDataIndex(tNode.index);
	if (27 < slotIndex && slotIndex < tView.bindingStartIndex) tDetails = getTDeferBlockDetails(tView, tNode);
	return !!tDetails && isTDeferBlockDetails(tDetails);
}
var Console = /*#__PURE__*/ (() => {
	var _Console;
	class Console {
		log(message) {
			console.log(message);
		}
		warn(message) {
			console.warn(message);
		}
	}
	_Console = Console;
	_defineProperty(Console, "ɵfac", function Console_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _Console)();
	});
	_defineProperty(Console, "ɵprov", /*@__PURE__*/ ɵɵdefineInjectable({
		token: _Console,
		factory: _Console.ɵfac,
		providedIn: "platform"
	}));
	return Console;
})();
var TESTABILITY = /*#__PURE__*/ new InjectionToken("");
var TESTABILITY_GETTER = /*#__PURE__*/ new InjectionToken("");
var USE_PENDING_TASKS = /*#__PURE__*/ new InjectionToken("USE_PENDING_TASKS", {
	providedIn: "root",
	factory: () => typeof Zone === "undefined"
});
var Testability = /*#__PURE__*/ (() => {
	var _Testability;
	class Testability {
		constructor(_ngZone, registry, testabilityGetter) {
			_defineProperty(this, "_ngZone", void 0);
			_defineProperty(this, "registry", void 0);
			_defineProperty(this, "_isZoneStable", true);
			_defineProperty(this, "_callbacks", []);
			_defineProperty(this, "_taskTrackingZone", null);
			_defineProperty(this, "_destroyRef", void 0);
			_defineProperty(this, "pendingTasksInternal", inject(PendingTasksInternal));
			_defineProperty(this, "_usePendingTasks", inject(USE_PENDING_TASKS));
			this._ngZone = _ngZone;
			this.registry = registry;
			if (isInInjectionContext()) this._destroyRef = inject(DestroyRef, { optional: true }) ?? void 0;
			if (!_testabilityGetter) {
				setTestabilityGetter(testabilityGetter);
				testabilityGetter.addToWindow(registry);
			}
			this._watchAngularEvents();
			_ngZone.run(() => {
				this._taskTrackingZone = typeof Zone == "undefined" ? null : Zone.current.get("TaskTrackingZone");
			});
		}
		_watchAngularEvents() {
			const onUnstableSubscription = this._ngZone.onUnstable.subscribe({ next: () => {
				this._isZoneStable = false;
			} });
			let pendingTasksSubscription;
			let onStableSubscription;
			this._ngZone.runOutsideAngular(() => {
				if (this._usePendingTasks) pendingTasksSubscription = this.pendingTasksInternal.hasPendingTasksObservable.subscribe(() => {
					if (this.isStable()) this._ngZone.runOutsideAngular(() => {
						this._runCallbacksIfReady();
					});
				});
				onStableSubscription = this._ngZone.onStable.subscribe({ next: () => {
					NgZone.assertNotInAngularZone();
					queueMicrotask(() => {
						this._isZoneStable = true;
						this._runCallbacksIfReady();
					});
				} });
			});
			this._destroyRef?.onDestroy(() => {
				onUnstableSubscription.unsubscribe();
				pendingTasksSubscription?.unsubscribe();
				onStableSubscription.unsubscribe();
			});
		}
		isStable() {
			return this._isZoneStable && !this._ngZone.hasPendingMacrotasks && (!this._usePendingTasks || !this.pendingTasksInternal.hasPendingTasks);
		}
		_runCallbacksIfReady() {
			if (this.isStable()) queueMicrotask(() => {
				while (this._callbacks.length !== 0) {
					let cb = this._callbacks.pop();
					clearTimeout(cb.timeoutId);
					cb.doneCb();
				}
			});
			else {
				let pending = this.getPendingTasks();
				this._callbacks = this._callbacks.filter((cb) => {
					if (cb.updateCb && cb.updateCb(pending)) {
						clearTimeout(cb.timeoutId);
						return false;
					}
					return true;
				});
			}
		}
		getPendingTasks() {
			if (!this._taskTrackingZone) return [];
			return this._taskTrackingZone.macroTasks.map((t) => {
				return {
					source: t.source,
					creationLocation: t.creationLocation,
					data: t.data
				};
			});
		}
		addCallback(cb, timeout, updateCb) {
			let timeoutId = -1;
			if (timeout && timeout > 0) timeoutId = setTimeout(() => {
				this._callbacks = this._callbacks.filter((cb) => cb.timeoutId !== timeoutId);
				cb();
			}, timeout);
			this._callbacks.push({
				doneCb: cb,
				timeoutId,
				updateCb
			});
		}
		whenStable(doneCb, timeout, updateCb) {
			if (updateCb && !this._taskTrackingZone) throw new Error("Task tracking zone is required when passing an update callback to whenStable(). Is \"zone.js/plugins/task-tracking\" loaded?");
			this.addCallback(doneCb, timeout, updateCb);
			this._runCallbacksIfReady();
		}
		registerApplication(token) {
			this.registry.registerApplication(token, this);
		}
		unregisterApplication(token) {
			this.registry.unregisterApplication(token);
		}
		findProviders(using, provider, exactMatch) {
			return [];
		}
	}
	_Testability = Testability;
	_defineProperty(Testability, "ɵfac", function Testability_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _Testability)(ɵɵinject(NgZone), ɵɵinject(TestabilityRegistry), ɵɵinject(TESTABILITY_GETTER));
	});
	_defineProperty(Testability, "ɵprov", /*@__PURE__*/ ɵɵdefineInjectable({
		token: _Testability,
		factory: _Testability.ɵfac
	}));
	return Testability;
})();
var TestabilityRegistry = /*#__PURE__*/ (() => {
	var _TestabilityRegistry;
	class TestabilityRegistry {
		constructor() {
			_defineProperty(this, "_applications", /* @__PURE__ */ new Map());
		}
		registerApplication(token, testability) {
			this._applications.set(token, testability);
		}
		unregisterApplication(token) {
			this._applications.delete(token);
		}
		unregisterAllApplications() {
			this._applications.clear();
		}
		getTestability(elem) {
			return this._applications.get(elem) || null;
		}
		getAllTestabilities() {
			return Array.from(this._applications.values());
		}
		getAllRootElements() {
			return Array.from(this._applications.keys());
		}
		findTestabilityInTree(elem, findInAncestors = true) {
			return _testabilityGetter?.findTestabilityInTree(this, elem, findInAncestors) ?? null;
		}
	}
	_TestabilityRegistry = TestabilityRegistry;
	_defineProperty(TestabilityRegistry, "ɵfac", function TestabilityRegistry_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _TestabilityRegistry)();
	});
	_defineProperty(TestabilityRegistry, "ɵprov", /*@__PURE__*/ ɵɵdefineInjectable({
		token: _TestabilityRegistry,
		factory: _TestabilityRegistry.ɵfac,
		providedIn: "platform"
	}));
	return TestabilityRegistry;
})();
function setTestabilityGetter(getter) {
	_testabilityGetter = getter;
}
var _testabilityGetter;
var APP_BOOTSTRAP_LISTENER = /*#__PURE__*/ new InjectionToken("");
function publishSignalConfiguration() {
	setThrowInvalidWriteToSignalError(() => {
		throw new RuntimeError(600, "");
	});
}
var MAXIMUM_REFRESH_RERUNS = 10;
function optionsReducer(dst, objs) {
	if (Array.isArray(objs)) return objs.reduce(optionsReducer, dst);
	return {
		...dst,
		...objs
	};
}
var ApplicationRef = /*#__PURE__*/ (() => {
	var _ApplicationRef;
	class ApplicationRef {
		get allViews() {
			return [...(this.includeAllTestViews ? this.allTestViews : this.autoDetectTestViews).keys(), ...this._views];
		}
		get destroyed() {
			return this._destroyed;
		}
		get isStable() {
			return this.internalPendingTask.hasPendingTasksObservable.pipe(map((pending) => !pending));
		}
		constructor() {
			_defineProperty(this, "_runningTick", false);
			_defineProperty(this, "_destroyed", false);
			_defineProperty(this, "_destroyListeners", []);
			_defineProperty(this, "_views", []);
			_defineProperty(this, "internalErrorHandler", inject(INTERNAL_APPLICATION_ERROR_HANDLER));
			_defineProperty(this, "afterRenderManager", inject(AfterRenderManager));
			_defineProperty(this, "zonelessEnabled", inject(ZONELESS_ENABLED));
			_defineProperty(this, "rootEffectScheduler", inject(EffectScheduler));
			_defineProperty(this, "dirtyFlags", 0);
			_defineProperty(this, "tracingSnapshot", null);
			_defineProperty(this, "allTestViews", /* @__PURE__ */ new Set());
			_defineProperty(this, "autoDetectTestViews", /* @__PURE__ */ new Set());
			_defineProperty(this, "includeAllTestViews", false);
			_defineProperty(this, "afterTick", new Subject());
			_defineProperty(this, "componentTypes", []);
			_defineProperty(this, "components", []);
			_defineProperty(this, "internalPendingTask", inject(PendingTasksInternal));
			_defineProperty(this, "_injector", inject(EnvironmentInjector));
			_defineProperty(this, "_rendererFactory", null);
			_defineProperty(this, "tickImpl", () => {
				if (this._runningTick) {
					profiler(ProfilerEvent.ChangeDetectionEnd);
					throw new RuntimeError(101, false);
				}
				const prevConsumer = setActiveConsumer(null);
				try {
					this._runningTick = true;
					this.synchronize();
				} finally {
					this._runningTick = false;
					this.tracingSnapshot?.dispose();
					this.tracingSnapshot = null;
					setActiveConsumer(prevConsumer);
					this.afterTick.next();
					profiler(ProfilerEvent.ChangeDetectionEnd);
				}
			});
			inject(TracingService, { optional: true });
		}
		whenStable() {
			let subscription;
			return new Promise((resolve) => {
				subscription = this.isStable.subscribe({ next: (stable) => {
					if (stable) resolve();
				} });
			}).finally(() => {
				subscription.unsubscribe();
			});
		}
		get injector() {
			return this._injector;
		}
		bootstrap(component, rootSelectorOrNode) {
			return this.bootstrapImpl(component, rootSelectorOrNode);
		}
		bootstrapImpl(component, hostElementOrOptions, injector = Injector.NULL) {
			return this._injector.get(NgZone).run(() => {
				profiler(ProfilerEvent.BootstrapComponentStart);
				if (!this._injector.get(ApplicationInitStatus).done) throw new RuntimeError(405, "");
				const componentDef = getComponentDef(component);
				const ngModule = this._injector.get(NgModuleRef$1);
				const componentFactory = new ComponentFactory(componentDef, ngModule);
				this.componentTypes.push(component);
				const { hostElement, directives, bindings } = normalizeBootstrapOptions(hostElementOrOptions);
				const selectorOrNode = hostElement || componentFactory.selector;
				const compRef = componentFactory.create(injector, [], selectorOrNode, ngModule.injector, directives, bindings);
				const nativeElement = compRef.location.nativeElement;
				const testability = compRef.injector.get(TESTABILITY, null);
				testability?.registerApplication(nativeElement);
				compRef.onDestroy(() => {
					this.detachView(compRef.hostView);
					remove(this.components, compRef);
					testability?.unregisterApplication(nativeElement);
				});
				this._loadComponent(compRef);
				profiler(ProfilerEvent.BootstrapComponentEnd, compRef);
				return compRef;
			});
		}
		tick() {
			if (!this.zonelessEnabled) this.dirtyFlags |= 1;
			this._tick();
		}
		_tick() {
			profiler(ProfilerEvent.ChangeDetectionStart);
			if (this.tracingSnapshot !== null) this.tracingSnapshot.run(TracingAction.CHANGE_DETECTION, this.tickImpl);
			else this.tickImpl();
		}
		synchronize() {
			if (this._rendererFactory === null && !this._injector.destroyed) this._rendererFactory = this._injector.get(RendererFactory2, null, { optional: true });
			let runs = 0;
			while (this.dirtyFlags !== 0 && runs++ < MAXIMUM_REFRESH_RERUNS) {
				profiler(ProfilerEvent.ChangeDetectionSyncStart);
				try {
					this.synchronizeOnce();
				} finally {
					profiler(ProfilerEvent.ChangeDetectionSyncEnd);
				}
			}
		}
		synchronizeOnce() {
			if (this.dirtyFlags & 16) {
				this.dirtyFlags &= -17;
				this.rootEffectScheduler.flush();
			}
			let ranDetectChanges = false;
			if (this.dirtyFlags & 7) {
				const useGlobalCheck = Boolean(this.dirtyFlags & 1);
				this.dirtyFlags &= -8;
				this.dirtyFlags |= 8;
				for (let { _lView } of this.allViews) {
					if (!useGlobalCheck && !requiresRefreshOrTraversal(_lView)) continue;
					detectChangesInternal(_lView, useGlobalCheck && !this.zonelessEnabled ? 0 : 1);
					ranDetectChanges = true;
				}
				this.dirtyFlags &= -5;
				this.syncDirtyFlagsWithViews();
				if (this.dirtyFlags & 23) return;
			}
			if (!ranDetectChanges) {
				this._rendererFactory?.begin?.();
				this._rendererFactory?.end?.();
			}
			if (this.dirtyFlags & 8) {
				this.dirtyFlags &= -9;
				this.afterRenderManager.execute();
			}
			this.syncDirtyFlagsWithViews();
		}
		syncDirtyFlagsWithViews() {
			if (this.allViews.some(({ _lView }) => requiresRefreshOrTraversal(_lView))) {
				this.dirtyFlags |= 2;
				return;
			} else this.dirtyFlags &= -8;
		}
		attachView(viewRef) {
			const view = viewRef;
			this._views.push(view);
			view.attachToAppRef(this);
		}
		detachView(viewRef) {
			const view = viewRef;
			remove(this._views, view);
			view.detachFromAppRef();
		}
		_loadComponent(componentRef) {
			this.attachView(componentRef.hostView);
			try {
				this.tick();
			} catch (e) {
				this.internalErrorHandler(e);
			}
			this.components.push(componentRef);
			this._injector.get(APP_BOOTSTRAP_LISTENER, []).forEach((listener) => listener(componentRef));
		}
		ngOnDestroy() {
			if (this._destroyed) return;
			try {
				this._destroyListeners.forEach((listener) => listener());
				this._views.slice().forEach((view) => view.destroy());
			} finally {
				this._destroyed = true;
				this._views = [];
				this._destroyListeners = [];
			}
		}
		onDestroy(callback) {
			this._destroyListeners.push(callback);
			return () => remove(this._destroyListeners, callback);
		}
		destroy() {
			if (this._destroyed) throw new RuntimeError(406, false);
			const injector = this._injector;
			if (injector.destroy && !injector.destroyed) injector.destroy();
		}
		get viewCount() {
			return this._views.length;
		}
	}
	_ApplicationRef = ApplicationRef;
	_defineProperty(ApplicationRef, "ɵfac", function ApplicationRef_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _ApplicationRef)();
	});
	_defineProperty(ApplicationRef, "ɵprov", /*@__PURE__*/ ɵɵdefineService({
		token: _ApplicationRef,
		factory: _ApplicationRef.ɵfac
	}));
	return ApplicationRef;
})();
function normalizeBootstrapOptions(hostElementOrOptions) {
	if (hostElementOrOptions === void 0 || typeof hostElementOrOptions === "string" || hostElementOrOptions instanceof Element) return { hostElement: hostElementOrOptions };
	return hostElementOrOptions;
}
function remove(list, el) {
	const index = list.indexOf(el);
	if (index > -1) list.splice(index, 1);
}
function ɵɵattribute(name, value, sanitizer, namespace) {
	const lView = getLView();
	if (bindingUpdated(lView, nextBindingIndex(), value)) {
		getTView();
		elementAttributeInternal(getSelectedTNode(), lView, name, value, sanitizer, namespace);
	}
	return ɵɵattribute;
}
var LiveCollection = class {
	destroy(item) {}
	updateValue(index, value) {}
	swap(index1, index2) {
		const startIdx = Math.min(index1, index2);
		const endIdx = Math.max(index1, index2);
		const endItem = this.detach(endIdx);
		if (endIdx - startIdx > 1) {
			const startItem = this.detach(startIdx);
			this.attach(startIdx, endItem);
			this.attach(endIdx, startItem);
		} else this.attach(startIdx, endItem);
	}
	move(prevIndex, newIdx) {
		this.attach(newIdx, this.detach(prevIndex));
	}
};
function valuesMatching(liveIdx, liveValue, newIdx, newValue, trackBy) {
	if (liveIdx === newIdx && Object.is(liveValue, newValue)) return 1;
	else if (Object.is(trackBy(liveIdx, liveValue), trackBy(newIdx, newValue))) return -1;
	return 0;
}
function reconcile(liveCollection, newCollection, trackByFn, reactiveConsumer) {
	let detachedItems = void 0;
	let liveKeysInTheFuture = void 0;
	let liveStartIdx = 0;
	let liveEndIdx = liveCollection.length - 1;
	if (Array.isArray(newCollection)) {
		setActiveConsumer(reactiveConsumer);
		let newEndIdx = newCollection.length - 1;
		setActiveConsumer(null);
		while (liveStartIdx <= liveEndIdx && liveStartIdx <= newEndIdx) {
			const liveStartValue = liveCollection.at(liveStartIdx);
			const newStartValue = newCollection[liveStartIdx];
			const isStartMatching = valuesMatching(liveStartIdx, liveStartValue, liveStartIdx, newStartValue, trackByFn);
			if (isStartMatching !== 0) {
				if (isStartMatching < 0) liveCollection.updateValue(liveStartIdx, newStartValue);
				liveStartIdx++;
				continue;
			}
			const liveEndValue = liveCollection.at(liveEndIdx);
			const newEndValue = newCollection[newEndIdx];
			const isEndMatching = valuesMatching(liveEndIdx, liveEndValue, newEndIdx, newEndValue, trackByFn);
			if (isEndMatching !== 0) {
				if (isEndMatching < 0) liveCollection.updateValue(liveEndIdx, newEndValue);
				liveEndIdx--;
				newEndIdx--;
				continue;
			}
			const liveStartKey = trackByFn(liveStartIdx, liveStartValue);
			const liveEndKey = trackByFn(liveEndIdx, liveEndValue);
			const newStartKey = trackByFn(liveStartIdx, newStartValue);
			if (Object.is(newStartKey, liveEndKey)) {
				const newEndKey = trackByFn(newEndIdx, newEndValue);
				if (Object.is(newEndKey, liveStartKey)) {
					liveCollection.swap(liveStartIdx, liveEndIdx);
					liveCollection.updateValue(liveEndIdx, newEndValue);
					newEndIdx--;
					liveEndIdx--;
				} else liveCollection.move(liveEndIdx, liveStartIdx);
				liveCollection.updateValue(liveStartIdx, newStartValue);
				liveStartIdx++;
				continue;
			}
			detachedItems ?? (detachedItems = new UniqueValueMultiKeyMap());
			liveKeysInTheFuture ?? (liveKeysInTheFuture = initLiveItemsInTheFuture(liveCollection, liveStartIdx, liveEndIdx, trackByFn));
			if (attachPreviouslyDetached(liveCollection, detachedItems, liveStartIdx, newStartKey)) {
				liveCollection.updateValue(liveStartIdx, newStartValue);
				liveStartIdx++;
				liveEndIdx++;
			} else if (!liveKeysInTheFuture.has(newStartKey)) {
				const newItem = liveCollection.create(liveStartIdx, newCollection[liveStartIdx]);
				liveCollection.attach(liveStartIdx, newItem);
				liveStartIdx++;
				liveEndIdx++;
			} else {
				detachedItems.set(liveStartKey, liveCollection.detach(liveStartIdx));
				liveEndIdx--;
			}
		}
		while (liveStartIdx <= newEndIdx) {
			createOrAttach(liveCollection, detachedItems, trackByFn, liveStartIdx, newCollection[liveStartIdx]);
			liveStartIdx++;
		}
	} else if (newCollection != null) {
		setActiveConsumer(reactiveConsumer);
		const newCollectionIterator = newCollection[Symbol.iterator]();
		setActiveConsumer(null);
		let newIterationResult = newCollectionIterator.next();
		while (!newIterationResult.done && liveStartIdx <= liveEndIdx) {
			const liveValue = liveCollection.at(liveStartIdx);
			const newValue = newIterationResult.value;
			const isStartMatching = valuesMatching(liveStartIdx, liveValue, liveStartIdx, newValue, trackByFn);
			if (isStartMatching !== 0) {
				if (isStartMatching < 0) liveCollection.updateValue(liveStartIdx, newValue);
				liveStartIdx++;
				newIterationResult = newCollectionIterator.next();
			} else {
				detachedItems ?? (detachedItems = new UniqueValueMultiKeyMap());
				liveKeysInTheFuture ?? (liveKeysInTheFuture = initLiveItemsInTheFuture(liveCollection, liveStartIdx, liveEndIdx, trackByFn));
				const newKey = trackByFn(liveStartIdx, newValue);
				if (attachPreviouslyDetached(liveCollection, detachedItems, liveStartIdx, newKey)) {
					liveCollection.updateValue(liveStartIdx, newValue);
					liveStartIdx++;
					liveEndIdx++;
					newIterationResult = newCollectionIterator.next();
				} else if (!liveKeysInTheFuture.has(newKey)) {
					liveCollection.attach(liveStartIdx, liveCollection.create(liveStartIdx, newValue));
					liveStartIdx++;
					liveEndIdx++;
					newIterationResult = newCollectionIterator.next();
				} else {
					const liveKey = trackByFn(liveStartIdx, liveValue);
					detachedItems.set(liveKey, liveCollection.detach(liveStartIdx));
					liveEndIdx--;
				}
			}
		}
		while (!newIterationResult.done) {
			createOrAttach(liveCollection, detachedItems, trackByFn, liveCollection.length, newIterationResult.value);
			newIterationResult = newCollectionIterator.next();
		}
	}
	while (liveStartIdx <= liveEndIdx) liveCollection.destroy(liveCollection.detach(liveEndIdx--));
	detachedItems?.forEach((item) => {
		liveCollection.destroy(item);
	});
}
function attachPreviouslyDetached(prevCollection, detachedItems, index, key) {
	if (detachedItems !== void 0 && detachedItems.has(key)) {
		prevCollection.attach(index, detachedItems.get(key));
		detachedItems.delete(key);
		return true;
	}
	return false;
}
function createOrAttach(liveCollection, detachedItems, trackByFn, index, value) {
	if (!attachPreviouslyDetached(liveCollection, detachedItems, index, trackByFn(index, value))) {
		const newItem = liveCollection.create(index, value);
		liveCollection.attach(index, newItem);
	} else liveCollection.updateValue(index, value);
}
function initLiveItemsInTheFuture(liveCollection, start, end, trackByFn) {
	const keys = /* @__PURE__ */ new Set();
	for (let i = start; i <= end; i++) keys.add(trackByFn(i, liveCollection.at(i)));
	return keys;
}
var UniqueValueMultiKeyMap = class {
	constructor() {
		_defineProperty(this, "kvMap", /* @__PURE__ */ new Map());
		_defineProperty(this, "_vMap", void 0);
	}
	has(key) {
		return this.kvMap.has(key);
	}
	delete(key) {
		if (!this.has(key)) return false;
		const value = this.kvMap.get(key);
		if (this._vMap !== void 0 && this._vMap.has(value)) {
			this.kvMap.set(key, this._vMap.get(value));
			this._vMap.delete(value);
		} else this.kvMap.delete(key);
		return true;
	}
	get(key) {
		return this.kvMap.get(key);
	}
	set(key, value) {
		if (this.kvMap.has(key)) {
			let prevValue = this.kvMap.get(key);
			if (this._vMap === void 0) this._vMap = /* @__PURE__ */ new Map();
			const vMap = this._vMap;
			while (vMap.has(prevValue)) prevValue = vMap.get(prevValue);
			vMap.set(prevValue, value);
		} else this.kvMap.set(key, value);
	}
	forEach(cb) {
		for (let [key, value] of this.kvMap) {
			cb(value, key);
			if (this._vMap !== void 0) {
				const vMap = this._vMap;
				while (vMap.has(value)) {
					value = vMap.get(value);
					cb(value, key);
				}
			}
		}
	}
};
function ɵɵconditionalCreate(index, templateFn, decls, vars, tagName, attrsIndex, localRefsIndex, localRefExtractor) {
	performanceMarkFeature("NgControlFlow");
	const lView = getLView();
	const tView = getTView();
	declareNoDirectiveHostTemplate(lView, tView, index, templateFn, decls, vars, tagName, getConstant(tView.consts, attrsIndex), 256, localRefsIndex, localRefExtractor);
	return ɵɵconditionalBranchCreate;
}
function ɵɵconditionalBranchCreate(index, templateFn, decls, vars, tagName, attrsIndex, localRefsIndex, localRefExtractor) {
	performanceMarkFeature("NgControlFlow");
	const lView = getLView();
	const tView = getTView();
	declareNoDirectiveHostTemplate(lView, tView, index, templateFn, decls, vars, tagName, getConstant(tView.consts, attrsIndex), 512, localRefsIndex, localRefExtractor);
	return ɵɵconditionalBranchCreate;
}
function ɵɵconditional(matchingTemplateIndex, contextValue) {
	performanceMarkFeature("NgControlFlow");
	const hostLView = getLView();
	const bindingIndex = nextBindingIndex();
	const prevMatchingTemplateIndex = hostLView[bindingIndex] !== NO_CHANGE ? hostLView[bindingIndex] : -1;
	const prevContainer = prevMatchingTemplateIndex !== -1 ? getLContainer(hostLView, 27 + prevMatchingTemplateIndex) : void 0;
	const viewInContainerIdx = 0;
	if (bindingUpdated(hostLView, bindingIndex, matchingTemplateIndex)) {
		const prevConsumer = setActiveConsumer(null);
		try {
			if (prevContainer !== void 0) removeLViewFromLContainer(prevContainer, viewInContainerIdx);
			if (matchingTemplateIndex !== -1) {
				const nextLContainerIndex = 27 + matchingTemplateIndex;
				const nextContainer = getLContainer(hostLView, nextLContainerIndex);
				const templateTNode = getExistingTNode(hostLView[1], nextLContainerIndex);
				const dehydratedView = findAndReconcileMatchingDehydratedViews(nextContainer, templateTNode, hostLView);
				addLViewToLContainer(nextContainer, createAndRenderEmbeddedLView(hostLView, templateTNode, contextValue, { dehydratedView }), viewInContainerIdx, shouldAddViewToDom(templateTNode, dehydratedView));
			}
		} finally {
			setActiveConsumer(prevConsumer);
		}
	} else if (prevContainer !== void 0) {
		const lView = getLViewFromLContainer(prevContainer, viewInContainerIdx);
		if (lView !== void 0) lView[8] = contextValue;
	}
}
var RepeaterContext = class {
	constructor(lContainer, $implicit, $index) {
		_defineProperty(this, "lContainer", void 0);
		_defineProperty(this, "$implicit", void 0);
		_defineProperty(this, "$index", void 0);
		this.lContainer = lContainer;
		this.$implicit = $implicit;
		this.$index = $index;
	}
	get $count() {
		return this.lContainer.length - 10;
	}
};
function ɵɵrepeaterTrackByIndex(index) {
	return index;
}
function ɵɵrepeaterTrackByIdentity(_, value) {
	return value;
}
var RepeaterMetadata = class {
	constructor(hasEmptyBlock, trackByFn, liveCollection) {
		_defineProperty(this, "hasEmptyBlock", void 0);
		_defineProperty(this, "trackByFn", void 0);
		_defineProperty(this, "liveCollection", void 0);
		this.hasEmptyBlock = hasEmptyBlock;
		this.trackByFn = trackByFn;
		this.liveCollection = liveCollection;
	}
};
function ɵɵrepeaterCreate(index, templateFn, decls, vars, tagName, attrsIndex, trackByFn, trackByUsesComponentInstance, emptyTemplateFn, emptyDecls, emptyVars, emptyTagName, emptyAttrsIndex) {
	performanceMarkFeature("NgControlFlow");
	const lView = getLView();
	const tView = getTView();
	const hasEmptyBlock = emptyTemplateFn !== void 0;
	const hostLView = getLView();
	const metadata = new RepeaterMetadata(hasEmptyBlock, trackByUsesComponentInstance ? trackByFn.bind(hostLView[15][8]) : trackByFn);
	hostLView[27 + index] = metadata;
	declareNoDirectiveHostTemplate(lView, tView, index + 1, templateFn, decls, vars, tagName, getConstant(tView.consts, attrsIndex), 256);
	if (hasEmptyBlock) declareNoDirectiveHostTemplate(lView, tView, index + 2, emptyTemplateFn, emptyDecls, emptyVars, emptyTagName, getConstant(tView.consts, emptyAttrsIndex), 512);
}
var LiveCollectionLContainerImpl = class extends LiveCollection {
	constructor(lContainer, hostLView, templateTNode) {
		super();
		_defineProperty(this, "lContainer", void 0);
		_defineProperty(this, "hostLView", void 0);
		_defineProperty(this, "templateTNode", void 0);
		_defineProperty(this, "operationsCounter", void 0);
		_defineProperty(this, "needsIndexUpdate", false);
		this.lContainer = lContainer;
		this.hostLView = hostLView;
		this.templateTNode = templateTNode;
	}
	get length() {
		return this.lContainer.length - 10;
	}
	at(index) {
		return this.getLView(index)[8].$implicit;
	}
	attach(index, lView) {
		const dehydratedView = lView[6];
		this.needsIndexUpdate || (this.needsIndexUpdate = index !== this.length);
		addLViewToLContainer(this.lContainer, lView, index, shouldAddViewToDom(this.templateTNode, dehydratedView));
		clearDetachAnimationList(this.lContainer, index);
	}
	detach(index) {
		this.needsIndexUpdate || (this.needsIndexUpdate = index !== this.length - 1);
		maybeInitDetachAnimationList(this.lContainer, index);
		return detachExistingView(this.lContainer, index);
	}
	create(index, value) {
		const dehydratedView = findMatchingDehydratedView(this.lContainer, this.templateTNode.tView.ssrId);
		return createAndRenderEmbeddedLView(this.hostLView, this.templateTNode, new RepeaterContext(this.lContainer, value, index), { dehydratedView });
	}
	destroy(lView) {
		destroyLView(lView[1], lView);
	}
	updateValue(index, value) {
		this.getLView(index)[8].$implicit = value;
	}
	reset() {
		this.needsIndexUpdate = false;
	}
	updateIndexes() {
		if (this.needsIndexUpdate) for (let i = 0; i < this.length; i++) this.getLView(i)[8].$index = i;
	}
	getLView(index) {
		return getExistingLViewFromLContainer(this.lContainer, index);
	}
};
function ɵɵrepeater(collection) {
	const prevConsumer = setActiveConsumer(null);
	const metadataSlotIdx = getSelectedIndex();
	try {
		const hostLView = getLView();
		const hostTView = hostLView[1];
		const metadata = hostLView[metadataSlotIdx];
		const containerIndex = metadataSlotIdx + 1;
		const lContainer = getLContainer(hostLView, containerIndex);
		if (metadata.liveCollection === void 0) metadata.liveCollection = new LiveCollectionLContainerImpl(lContainer, hostLView, getExistingTNode(hostTView, containerIndex));
		else metadata.liveCollection.reset();
		const liveCollection = metadata.liveCollection;
		reconcile(liveCollection, collection, metadata.trackByFn, prevConsumer);
		liveCollection.updateIndexes();
		if (metadata.hasEmptyBlock) {
			const bindingIndex = nextBindingIndex();
			const isCollectionEmpty = liveCollection.length === 0;
			if (bindingUpdated(hostLView, bindingIndex, isCollectionEmpty)) {
				const emptyTemplateIndex = metadataSlotIdx + 2;
				const lContainerForEmpty = getLContainer(hostLView, emptyTemplateIndex);
				if (isCollectionEmpty) {
					const emptyTemplateTNode = getExistingTNode(hostTView, emptyTemplateIndex);
					const dehydratedView = findAndReconcileMatchingDehydratedViews(lContainerForEmpty, emptyTemplateTNode, hostLView);
					addLViewToLContainer(lContainerForEmpty, createAndRenderEmbeddedLView(hostLView, emptyTemplateTNode, void 0, { dehydratedView }), 0, shouldAddViewToDom(emptyTemplateTNode, dehydratedView));
				} else {
					if (hostTView.firstUpdatePass) removeDehydratedViews(lContainerForEmpty);
					removeLViewFromLContainer(lContainerForEmpty, 0);
				}
			}
		}
	} finally {
		setActiveConsumer(prevConsumer);
	}
}
function getLContainer(lView, index) {
	return lView[index];
}
function clearDetachAnimationList(lContainer, index) {
	if (lContainer.length <= 10) return;
	const viewToDetach = lContainer[10 + index];
	const animations = viewToDetach ? viewToDetach[26] : void 0;
	if (viewToDetach && animations && animations.detachedLeaveAnimationFns && animations.detachedLeaveAnimationFns.length > 0) {
		const injector = viewToDetach[9];
		removeFromAnimationQueue(injector, animations);
		allLeavingAnimations.delete(viewToDetach[19]);
		animations.detachedLeaveAnimationFns = void 0;
	}
}
function maybeInitDetachAnimationList(lContainer, index) {
	if (lContainer.length <= 10) return;
	const viewToDetach = lContainer[10 + index];
	const animations = viewToDetach ? viewToDetach[26] : void 0;
	if (animations && animations.leave && animations.leave.size > 0) animations.detachedLeaveAnimationFns = [];
}
function detachExistingView(lContainer, index) {
	return detachView(lContainer, index);
}
function getExistingLViewFromLContainer(lContainer, index) {
	return getLViewFromLContainer(lContainer, index);
}
function getExistingTNode(tView, index) {
	return getTNode(tView, index);
}
function ɵɵproperty(propName, value, sanitizer) {
	const lView = getLView();
	if (bindingUpdated(lView, nextBindingIndex(), value)) {
		getTView();
		setPropertyAndInputs(getSelectedTNode(), lView, propName, value, lView[11], sanitizer);
	}
	return ɵɵproperty;
}
function setDirectiveInputsWhichShadowsStyling(tView, tNode, lView, value, isClassBased) {
	setAllInputsForProperty(tNode, tView, lView, isClassBased ? "class" : "style", value);
}
function ɵɵelementStart(index, name, attrsIndex, localRefsIndex) {
	const lView = getLView();
	const tView = lView[1];
	const adjustedIndex = index + 27;
	const tNode = tView.firstCreatePass ? directiveHostFirstCreatePass(adjustedIndex, lView, 2, name, findDirectiveDefMatches, getBindingsEnabled(), attrsIndex, localRefsIndex) : tView.data[adjustedIndex];
	if (isComponentHost(tNode)) {
		const tracingService = lView[10].tracingService;
		if (tracingService && tracingService.componentCreate) {
			const def = tView.data[tNode.directiveStart + tNode.componentOffset];
			return tracingService.componentCreate(getComponentName(def), () => {
				initializeElement(index, name, lView, tNode, localRefsIndex);
				return ɵɵelementStart;
			});
		}
	}
	initializeElement(index, name, lView, tNode, localRefsIndex);
	return ɵɵelementStart;
}
function initializeElement(index, name, lView, tNode, localRefsIndex) {
	elementLikeStartShared(tNode, lView, index, name, _locateOrCreateElementNode);
	if (isDirectiveHost(tNode)) {
		const tView = lView[1];
		createDirectivesInstances(tView, lView, tNode);
		executeContentQueries(tView, tNode, lView);
	}
	if (localRefsIndex != null) saveResolvedLocalsInData(lView, tNode);
}
function ɵɵelementEnd() {
	const tView = getTView();
	const currentTNode = elementLikeEndShared(getCurrentTNode());
	if (tView.firstCreatePass) directiveHostEndFirstCreatePass(tView, currentTNode);
	if (isSkipHydrationRootTNode(currentTNode)) leaveSkipHydrationBlock();
	decreaseElementDepthCount();
	if (currentTNode.classesWithoutHost != null && hasClassInput(currentTNode)) setDirectiveInputsWhichShadowsStyling(tView, currentTNode, getLView(), currentTNode.classesWithoutHost, true);
	if (currentTNode.stylesWithoutHost != null && hasStyleInput(currentTNode)) setDirectiveInputsWhichShadowsStyling(tView, currentTNode, getLView(), currentTNode.stylesWithoutHost, false);
	return ɵɵelementEnd;
}
function ɵɵelement(index, name, attrsIndex, localRefsIndex) {
	ɵɵelementStart(index, name, attrsIndex, localRefsIndex);
	ɵɵelementEnd();
	return ɵɵelement;
}
function ɵɵdomElementStart(index, name, attrsIndex, localRefsIndex) {
	const lView = getLView();
	const tView = lView[1];
	const adjustedIndex = index + 27;
	const tNode = tView.firstCreatePass ? domOnlyFirstCreatePass(adjustedIndex, tView, 2, name, attrsIndex, localRefsIndex) : tView.data[adjustedIndex];
	elementLikeStartShared(tNode, lView, index, name, _locateOrCreateElementNode);
	if (localRefsIndex != null) saveResolvedLocalsInData(lView, tNode);
	return ɵɵdomElementStart;
}
function ɵɵdomElementEnd() {
	if (isSkipHydrationRootTNode(elementLikeEndShared(getCurrentTNode()))) leaveSkipHydrationBlock();
	decreaseElementDepthCount();
	return ɵɵdomElementEnd;
}
function ɵɵdomElement(index, name, attrsIndex, localRefsIndex) {
	ɵɵdomElementStart(index, name, attrsIndex, localRefsIndex);
	ɵɵdomElementEnd();
	return ɵɵdomElement;
}
var _locateOrCreateElementNode = (tView, lView, tNode, name, index) => {
	lastNodeWasCreated(true);
	return createElementNode(lView[11], name, getNamespace());
};
function ɵɵelementContainerStart(index, attrsIndex, localRefsIndex) {
	const lView = getLView();
	const tView = lView[1];
	const adjustedIndex = index + 27;
	const tNode = tView.firstCreatePass ? directiveHostFirstCreatePass(adjustedIndex, lView, 8, "ng-container", findDirectiveDefMatches, getBindingsEnabled(), attrsIndex, localRefsIndex) : tView.data[adjustedIndex];
	elementLikeStartShared(tNode, lView, index, "ng-container", _locateOrCreateElementContainerNode);
	if (isDirectiveHost(tNode)) {
		const tView = lView[1];
		createDirectivesInstances(tView, lView, tNode);
		executeContentQueries(tView, tNode, lView);
	}
	if (localRefsIndex != null) saveResolvedLocalsInData(lView, tNode);
	return ɵɵelementContainerStart;
}
function ɵɵelementContainerEnd() {
	const tView = getTView();
	const currentTNode = elementLikeEndShared(getCurrentTNode());
	if (tView.firstCreatePass) directiveHostEndFirstCreatePass(tView, currentTNode);
	return ɵɵelementContainerEnd;
}
function ɵɵelementContainer(index, attrsIndex, localRefsIndex) {
	ɵɵelementContainerStart(index, attrsIndex, localRefsIndex);
	ɵɵelementContainerEnd();
	return ɵɵelementContainer;
}
var _locateOrCreateElementContainerNode = (tView, lView, tNode, commentText, index) => {
	lastNodeWasCreated(true);
	return createCommentNode(lView[11], "");
};
function ɵɵgetCurrentView() {
	return getLView();
}
var u = void 0;
function plural(val) {
	const i = Math.floor(Math.abs(val)), v = val.toString().replace(/^[^.]*\.?/, "").length;
	if (i === 1 && v === 0) return 1;
	return 5;
}
var localeEn = [
	"en",
	[["a", "p"], ["AM", "PM"]],
	[["AM", "PM"]],
	[
		[
			"S",
			"M",
			"T",
			"W",
			"T",
			"F",
			"S"
		],
		[
			"Sun",
			"Mon",
			"Tue",
			"Wed",
			"Thu",
			"Fri",
			"Sat"
		],
		[
			"Sunday",
			"Monday",
			"Tuesday",
			"Wednesday",
			"Thursday",
			"Friday",
			"Saturday"
		],
		[
			"Su",
			"Mo",
			"Tu",
			"We",
			"Th",
			"Fr",
			"Sa"
		]
	],
	u,
	[
		[
			"J",
			"F",
			"M",
			"A",
			"M",
			"J",
			"J",
			"A",
			"S",
			"O",
			"N",
			"D"
		],
		[
			"Jan",
			"Feb",
			"Mar",
			"Apr",
			"May",
			"Jun",
			"Jul",
			"Aug",
			"Sep",
			"Oct",
			"Nov",
			"Dec"
		],
		[
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December"
		]
	],
	u,
	[
		["B", "A"],
		["BC", "AD"],
		["Before Christ", "Anno Domini"]
	],
	0,
	[6, 0],
	[
		"M/d/yy",
		"MMM d, y",
		"MMMM d, y",
		"EEEE, MMMM d, y"
	],
	[
		"h:mm a",
		"h:mm:ss a",
		"h:mm:ss a z",
		"h:mm:ss a zzzz"
	],
	[
		"{1}, {0}",
		u,
		u,
		u
	],
	[
		".",
		",",
		";",
		"%",
		"+",
		"-",
		"E",
		"×",
		"‰",
		"∞",
		"NaN",
		":"
	],
	[
		"#,##0.###",
		"#,##0%",
		"¤#,##0.00",
		"#E0"
	],
	"USD",
	"$",
	"US Dollar",
	{},
	"ltr",
	plural
];
var LOCALE_DATA = /* @__PURE__ */ Object.create(null);
function findLocaleData(locale) {
	const normalizedLocale = normalizeLocale(locale);
	let match = getLocaleData(normalizedLocale);
	if (match) return match;
	const parentLocale = normalizedLocale.split("-")[0];
	match = getLocaleData(parentLocale);
	if (match) return match;
	if (parentLocale === "en") return localeEn;
	throw new RuntimeError(701, false);
}
function getLocalePluralCase(locale) {
	return findLocaleData(locale)[LocaleDataIndex.PluralCase];
}
function getLocaleData(normalizedLocale) {
	if (!(normalizedLocale in LOCALE_DATA)) {
		const globalLocaleData = _global.ng && _global.ng.common && _global.ng.common.locales && _global.ng.common.locales[normalizedLocale];
		if (globalLocaleData !== void 0) LOCALE_DATA[normalizedLocale] = globalLocaleData;
		return globalLocaleData;
	}
	return LOCALE_DATA[normalizedLocale];
}
var LocaleDataIndex = {
	LocaleId: 0,
	DayPeriodsFormat: 1,
	DayPeriodsStandalone: 2,
	DaysFormat: 3,
	DaysStandalone: 4,
	MonthsFormat: 5,
	MonthsStandalone: 6,
	Eras: 7,
	FirstDayOfWeek: 8,
	WeekendRange: 9,
	DateFormat: 10,
	TimeFormat: 11,
	DateTimeFormat: 12,
	NumberSymbols: 13,
	NumberFormats: 14,
	CurrencyCode: 15,
	CurrencySymbol: 16,
	CurrencyName: 17,
	Currencies: 18,
	Directionality: 19,
	PluralCase: 20,
	ExtraData: 21
};
function normalizeLocale(locale) {
	return locale.toLowerCase().replace(/_/g, "-");
}
var DEFAULT_LOCALE_ID = "en-US";
var USD_CURRENCY_CODE = "USD";
function setLocaleId(localeId) {
	if (typeof localeId === "string") localeId.toLowerCase().replace(/_/g, "-");
}
function ɵɵlistener(eventName, listenerFn, eventTargetResolver) {
	const lView = getLView();
	const tView = getTView();
	const tNode = getCurrentTNode();
	listenerInternal(tView, lView, lView[11], tNode, eventName, listenerFn, eventTargetResolver);
	return ɵɵlistener;
}
function ɵɵdomListener(eventName, listenerFn, eventTargetResolver) {
	const lView = getLView();
	const tView = getTView();
	const tNode = getCurrentTNode();
	if (tNode.type & 3 || eventTargetResolver) listenToDomEvent(tNode, tView, lView, eventTargetResolver, lView[11], eventName, listenerFn, wrapListener(tNode, lView, listenerFn));
	return ɵɵdomListener;
}
function listenerInternal(tView, lView, renderer, tNode, eventName, listenerFn, eventTargetResolver) {
	let processOutputs = true;
	let wrappedListener = null;
	if (tNode.type & 3 || eventTargetResolver) {
		wrappedListener ?? (wrappedListener = wrapListener(tNode, lView, listenerFn));
		if (listenToDomEvent(tNode, tView, lView, eventTargetResolver, renderer, eventName, listenerFn, wrappedListener)) processOutputs = false;
	}
	if (processOutputs) {
		const outputConfig = tNode.outputs?.[eventName];
		const hostDirectiveOutputConfig = tNode.hostDirectiveOutputs?.[eventName];
		if (hostDirectiveOutputConfig && hostDirectiveOutputConfig.length) for (let i = 0; i < hostDirectiveOutputConfig.length; i += 2) {
			const index = hostDirectiveOutputConfig[i];
			const lookupName = hostDirectiveOutputConfig[i + 1];
			wrappedListener ?? (wrappedListener = wrapListener(tNode, lView, listenerFn));
			listenToOutput(tNode, lView, index, lookupName, eventName, wrappedListener);
		}
		if (outputConfig && outputConfig.length) for (const index of outputConfig) {
			wrappedListener ?? (wrappedListener = wrapListener(tNode, lView, listenerFn));
			listenToOutput(tNode, lView, index, eventName, eventName, wrappedListener);
		}
	}
}
function ɵɵnextContext(level = 1) {
	return nextContextImpl(level);
}
function matchingProjectionSlotIndex(tNode, projectionSlots) {
	let wildcardNgContentIndex = null;
	const ngProjectAsAttrVal = getProjectAsAttrValue(tNode);
	for (let i = 0; i < projectionSlots.length; i++) {
		const slotValue = projectionSlots[i];
		if (slotValue === "*") {
			wildcardNgContentIndex = i;
			continue;
		}
		if (ngProjectAsAttrVal === null ? isNodeMatchingSelectorList(tNode, slotValue, true) : isSelectorInSelectorList(ngProjectAsAttrVal, slotValue)) return i;
	}
	return wildcardNgContentIndex;
}
function ɵɵprojectionDef(projectionSlots) {
	const componentNode = getLView()[15][5];
	if (!componentNode.projection) {
		const projectionHeads = componentNode.projection = newArray(projectionSlots ? projectionSlots.length : 1, null);
		const tails = projectionHeads.slice();
		let componentChild = componentNode.child;
		while (componentChild !== null) {
			if (componentChild.type !== 128) {
				const slotIndex = projectionSlots ? matchingProjectionSlotIndex(componentChild, projectionSlots) : 0;
				if (slotIndex !== null) {
					if (tails[slotIndex]) tails[slotIndex].projectionNext = componentChild;
					else projectionHeads[slotIndex] = componentChild;
					tails[slotIndex] = componentChild;
				}
			}
			componentChild = componentChild.next;
		}
	}
}
function ɵɵprojection(nodeIndex, selectorIndex = 0, attrs, fallbackTemplateFn, fallbackDecls, fallbackVars) {
	const lView = getLView();
	const tView = getTView();
	const fallbackIndex = fallbackTemplateFn ? nodeIndex + 1 : null;
	if (fallbackIndex !== null) declareNoDirectiveHostTemplate(lView, tView, fallbackIndex, fallbackTemplateFn, fallbackDecls, fallbackVars, null, attrs);
	const tProjectionNode = getOrCreateTNode(tView, 27 + nodeIndex, 16, null, attrs || null);
	if (tProjectionNode.projection === null) tProjectionNode.projection = selectorIndex;
	setCurrentTNodeAsNotParent();
	const isNodeCreationMode = !lView[6] || isInSkipHydrationBlock$1();
	if (lView[15][5].projection[tProjectionNode.projection] === null && fallbackIndex !== null) insertFallbackContent(lView, tView, fallbackIndex);
	else if (isNodeCreationMode && !isDetachedByI18n(tProjectionNode)) applyProjection(tView, lView, tProjectionNode);
}
function insertFallbackContent(lView, tView, fallbackIndex) {
	const adjustedIndex = 27 + fallbackIndex;
	const fallbackTNode = tView.data[adjustedIndex];
	const fallbackLContainer = lView[adjustedIndex];
	const dehydratedView = findMatchingDehydratedView(fallbackLContainer, fallbackTNode.tView.ssrId);
	addLViewToLContainer(fallbackLContainer, createAndRenderEmbeddedLView(lView, fallbackTNode, void 0, { dehydratedView }), 0, shouldAddViewToDom(fallbackTNode, dehydratedView));
}
function ɵɵviewQuery(predicate, flags, read) {
	createViewQuery(predicate, flags, read);
	return ɵɵviewQuery;
}
function ɵɵqueryRefresh(queryList) {
	const lView = getLView();
	const tView = getTView();
	const queryIndex = getCurrentQueryIndex();
	setCurrentQueryIndex(queryIndex + 1);
	const tQuery = getTQuery(tView, queryIndex);
	if (queryList.dirty && isCreationMode(lView) === ((tQuery.metadata.flags & 2) === 2)) {
		if (tQuery.matches === null) queryList.reset([]);
		else {
			const result = getQueryResults(lView, queryIndex);
			queryList.reset(result, unwrapElementRef);
			queryList.notifyOnChanges();
		}
		return true;
	}
	return false;
}
function ɵɵloadQuery() {
	return loadQueryInternal(getLView(), getCurrentQueryIndex());
}
function ɵɵreference(index) {
	return load(getContextLView(), 27 + index);
}
function toTStylingRange(prev, next) {
	return prev << 17 | next << 2;
}
function getTStylingRangePrev(tStylingRange) {
	return tStylingRange >> 17 & 32767;
}
function getTStylingRangePrevDuplicate(tStylingRange) {
	return (tStylingRange & 2) == 2;
}
function setTStylingRangePrev(tStylingRange, previous) {
	return tStylingRange & 131071 | previous << 17;
}
function setTStylingRangePrevDuplicate(tStylingRange) {
	return tStylingRange | 2;
}
function getTStylingRangeNext(tStylingRange) {
	return (tStylingRange & 131068) >> 2;
}
function setTStylingRangeNext(tStylingRange, next) {
	return tStylingRange & -131069 | next << 2;
}
function getTStylingRangeNextDuplicate(tStylingRange) {
	return (tStylingRange & 1) === 1;
}
function setTStylingRangeNextDuplicate(tStylingRange) {
	return tStylingRange | 1;
}
function insertTStylingBinding(tData, tNode, tStylingKeyWithStatic, index, isHostBinding, isClassBinding) {
	let tBindings = isClassBinding ? tNode.classBindings : tNode.styleBindings;
	let tmplHead = getTStylingRangePrev(tBindings);
	let tmplTail = getTStylingRangeNext(tBindings);
	tData[index] = tStylingKeyWithStatic;
	let isKeyDuplicateOfStatic = false;
	let tStylingKey;
	if (Array.isArray(tStylingKeyWithStatic)) {
		const staticKeyValueArray = tStylingKeyWithStatic;
		tStylingKey = staticKeyValueArray[1];
		if (tStylingKey === null || keyValueArrayIndexOf(staticKeyValueArray, tStylingKey) > 0) isKeyDuplicateOfStatic = true;
	} else tStylingKey = tStylingKeyWithStatic;
	if (isHostBinding) {
		if (tmplTail !== 0) {
			const previousNode = getTStylingRangePrev(tData[tmplHead + 1]);
			tData[index + 1] = toTStylingRange(previousNode, tmplHead);
			if (previousNode !== 0) tData[previousNode + 1] = setTStylingRangeNext(tData[previousNode + 1], index);
			tData[tmplHead + 1] = setTStylingRangePrev(tData[tmplHead + 1], index);
		} else {
			tData[index + 1] = toTStylingRange(tmplHead, 0);
			if (tmplHead !== 0) tData[tmplHead + 1] = setTStylingRangeNext(tData[tmplHead + 1], index);
			tmplHead = index;
		}
	} else {
		tData[index + 1] = toTStylingRange(tmplTail, 0);
		if (tmplHead === 0) tmplHead = index;
		else tData[tmplTail + 1] = setTStylingRangeNext(tData[tmplTail + 1], index);
		tmplTail = index;
	}
	if (isKeyDuplicateOfStatic) tData[index + 1] = setTStylingRangePrevDuplicate(tData[index + 1]);
	markDuplicates(tData, tStylingKey, index, true);
	markDuplicates(tData, tStylingKey, index, false);
	markDuplicateOfResidualStyling(tNode, tStylingKey, tData, index, isClassBinding);
	tBindings = toTStylingRange(tmplHead, tmplTail);
	if (isClassBinding) tNode.classBindings = tBindings;
	else tNode.styleBindings = tBindings;
}
function markDuplicateOfResidualStyling(tNode, tStylingKey, tData, index, isClassBinding) {
	const residual = isClassBinding ? tNode.residualClasses : tNode.residualStyles;
	if (residual != null && typeof tStylingKey == "string" && keyValueArrayIndexOf(residual, tStylingKey) >= 0) tData[index + 1] = setTStylingRangeNextDuplicate(tData[index + 1]);
}
function markDuplicates(tData, tStylingKey, index, isPrevDir) {
	const tStylingAtIndex = tData[index + 1];
	const isMap = tStylingKey === null;
	let cursor = isPrevDir ? getTStylingRangePrev(tStylingAtIndex) : getTStylingRangeNext(tStylingAtIndex);
	let foundDuplicate = false;
	while (cursor !== 0 && (foundDuplicate === false || isMap)) {
		const tStylingValueAtCursor = tData[cursor];
		const tStyleRangeAtCursor = tData[cursor + 1];
		if (isStylingMatch(tStylingValueAtCursor, tStylingKey)) {
			foundDuplicate = true;
			tData[cursor + 1] = isPrevDir ? setTStylingRangeNextDuplicate(tStyleRangeAtCursor) : setTStylingRangePrevDuplicate(tStyleRangeAtCursor);
		}
		cursor = isPrevDir ? getTStylingRangePrev(tStyleRangeAtCursor) : getTStylingRangeNext(tStyleRangeAtCursor);
	}
	if (foundDuplicate) tData[index + 1] = isPrevDir ? setTStylingRangePrevDuplicate(tStylingAtIndex) : setTStylingRangeNextDuplicate(tStylingAtIndex);
}
function isStylingMatch(tStylingKeyCursor, tStylingKey) {
	if (tStylingKeyCursor === null || tStylingKey == null || (Array.isArray(tStylingKeyCursor) ? tStylingKeyCursor[1] : tStylingKeyCursor) === tStylingKey) return true;
	else if (Array.isArray(tStylingKeyCursor) && typeof tStylingKey === "string") return keyValueArrayIndexOf(tStylingKeyCursor, tStylingKey) >= 0;
	return false;
}
var parserState = {
	textEnd: 0,
	key: 0,
	keyEnd: 0,
	value: 0,
	valueEnd: 0
};
function getLastParsedKey(text) {
	return text.substring(parserState.key, parserState.keyEnd);
}
function parseClassName(text) {
	resetParserState(text);
	return parseClassNameNext(text, consumeWhitespace(text, 0, parserState.textEnd));
}
function parseClassNameNext(text, index) {
	const end = parserState.textEnd;
	if (end === index) return -1;
	index = parserState.keyEnd = consumeClassToken(text, parserState.key = index, end);
	return consumeWhitespace(text, index, end);
}
function resetParserState(text) {
	parserState.key = 0;
	parserState.keyEnd = 0;
	parserState.value = 0;
	parserState.valueEnd = 0;
	parserState.textEnd = text.length;
}
function consumeWhitespace(text, startIndex, endIndex) {
	while (startIndex < endIndex && text.charCodeAt(startIndex) <= 32) startIndex++;
	return startIndex;
}
function consumeClassToken(text, startIndex, endIndex) {
	while (startIndex < endIndex && text.charCodeAt(startIndex) > 32) startIndex++;
	return startIndex;
}
function ɵɵstyleProp(prop, value, suffix) {
	checkStylingProperty(prop, value, suffix, false);
	return ɵɵstyleProp;
}
function ɵɵclassProp(className, value) {
	checkStylingProperty(className, value, null, true);
	return ɵɵclassProp;
}
function ɵɵclassMap(classes) {
	checkStylingMap(classKeyValueArraySet, classStringParser, classes, true);
}
function classStringParser(keyValueArray, text) {
	for (let i = parseClassName(text); i >= 0; i = parseClassNameNext(text, i)) keyValueArraySet(keyValueArray, getLastParsedKey(text), true);
}
function checkStylingProperty(prop, value, suffix, isClassBased) {
	const lView = getLView();
	const tView = getTView();
	const bindingIndex = incrementBindingIndex(2);
	if (tView.firstUpdatePass) stylingFirstUpdatePass(tView, prop, bindingIndex, isClassBased);
	if (value !== NO_CHANGE && bindingUpdated(lView, bindingIndex, value)) {
		const tNode = tView.data[getSelectedIndex()];
		updateStyling(tView, tNode, lView, lView[11], prop, lView[bindingIndex + 1] = normalizeSuffix(value, suffix), isClassBased, bindingIndex);
	}
}
function checkStylingMap(keyValueArraySet, stringParser, value, isClassBased) {
	const tView = getTView();
	const bindingIndex = incrementBindingIndex(2);
	if (tView.firstUpdatePass) stylingFirstUpdatePass(tView, null, bindingIndex, isClassBased);
	const lView = getLView();
	if (value !== NO_CHANGE && bindingUpdated(lView, bindingIndex, value)) {
		const tNode = tView.data[getSelectedIndex()];
		if (hasStylingInputShadow(tNode, isClassBased) && !isInHostBindings(tView, bindingIndex)) {
			let staticPrefix = isClassBased ? tNode.classesWithoutHost : tNode.stylesWithoutHost;
			if (staticPrefix !== null) value = concatStringsWithSpace(staticPrefix, value ? value : "");
			setDirectiveInputsWhichShadowsStyling(tView, tNode, lView, value, isClassBased);
		} else updateStylingMap(tView, tNode, lView, lView[11], lView[bindingIndex + 1], lView[bindingIndex + 1] = toStylingKeyValueArray(keyValueArraySet, stringParser, value), isClassBased, bindingIndex);
	}
}
function isInHostBindings(tView, bindingIndex) {
	return bindingIndex >= tView.expandoStartIndex;
}
function stylingFirstUpdatePass(tView, tStylingKey, bindingIndex, isClassBased) {
	const tData = tView.data;
	if (tData[bindingIndex + 1] === null) {
		const tNode = tData[getSelectedIndex()];
		const isHostBindings = isInHostBindings(tView, bindingIndex);
		if (hasStylingInputShadow(tNode, isClassBased) && tStylingKey === null && !isHostBindings) tStylingKey = false;
		tStylingKey = wrapInStaticStylingKey(tData, tNode, tStylingKey, isClassBased);
		insertTStylingBinding(tData, tNode, tStylingKey, bindingIndex, isHostBindings, isClassBased);
	}
}
function wrapInStaticStylingKey(tData, tNode, stylingKey, isClassBased) {
	const hostDirectiveDef = getCurrentDirectiveDef(tData);
	let residual = isClassBased ? tNode.residualClasses : tNode.residualStyles;
	if (hostDirectiveDef === null) {
		if ((isClassBased ? tNode.classBindings : tNode.styleBindings) === 0) {
			stylingKey = collectStylingFromDirectives(null, tData, tNode, stylingKey, isClassBased);
			stylingKey = collectStylingFromTAttrs(stylingKey, tNode.attrs, isClassBased);
			residual = null;
		}
	} else {
		const directiveStylingLast = tNode.directiveStylingLast;
		if (directiveStylingLast === -1 || tData[directiveStylingLast] !== hostDirectiveDef) {
			stylingKey = collectStylingFromDirectives(hostDirectiveDef, tData, tNode, stylingKey, isClassBased);
			if (residual === null) {
				let templateStylingKey = getTemplateHeadTStylingKey(tData, tNode, isClassBased);
				if (templateStylingKey !== void 0 && Array.isArray(templateStylingKey)) {
					templateStylingKey = collectStylingFromDirectives(null, tData, tNode, templateStylingKey[1], isClassBased);
					templateStylingKey = collectStylingFromTAttrs(templateStylingKey, tNode.attrs, isClassBased);
					setTemplateHeadTStylingKey(tData, tNode, isClassBased, templateStylingKey);
				}
			} else residual = collectResidual(tData, tNode, isClassBased);
		}
	}
	if (residual !== void 0) isClassBased ? tNode.residualClasses = residual : tNode.residualStyles = residual;
	return stylingKey;
}
function getTemplateHeadTStylingKey(tData, tNode, isClassBased) {
	const bindings = isClassBased ? tNode.classBindings : tNode.styleBindings;
	if (getTStylingRangeNext(bindings) === 0) return;
	return tData[getTStylingRangePrev(bindings)];
}
function setTemplateHeadTStylingKey(tData, tNode, isClassBased, tStylingKey) {
	const bindings = isClassBased ? tNode.classBindings : tNode.styleBindings;
	tData[getTStylingRangePrev(bindings)] = tStylingKey;
}
function collectResidual(tData, tNode, isClassBased) {
	let residual = void 0;
	const directiveEnd = tNode.directiveEnd;
	for (let i = 1 + tNode.directiveStylingLast; i < directiveEnd; i++) {
		const attrs = tData[i].hostAttrs;
		residual = collectStylingFromTAttrs(residual, attrs, isClassBased);
	}
	return collectStylingFromTAttrs(residual, tNode.attrs, isClassBased);
}
function collectStylingFromDirectives(hostDirectiveDef, tData, tNode, stylingKey, isClassBased) {
	let currentDirective = null;
	const directiveEnd = tNode.directiveEnd;
	let directiveStylingLast = tNode.directiveStylingLast;
	if (directiveStylingLast === -1) directiveStylingLast = tNode.directiveStart;
	else directiveStylingLast++;
	while (directiveStylingLast < directiveEnd) {
		currentDirective = tData[directiveStylingLast];
		stylingKey = collectStylingFromTAttrs(stylingKey, currentDirective.hostAttrs, isClassBased);
		if (currentDirective === hostDirectiveDef) break;
		directiveStylingLast++;
	}
	if (hostDirectiveDef !== null) tNode.directiveStylingLast = directiveStylingLast;
	return stylingKey;
}
function collectStylingFromTAttrs(stylingKey, attrs, isClassBased) {
	const desiredMarker = isClassBased ? 1 : 2;
	let currentMarker = -1;
	if (attrs !== null) for (let i = 0; i < attrs.length; i++) {
		const item = attrs[i];
		if (typeof item === "number") currentMarker = item;
		else if (currentMarker === desiredMarker) {
			if (!Array.isArray(stylingKey)) stylingKey = stylingKey === void 0 ? [] : ["", stylingKey];
			keyValueArraySet(stylingKey, item, isClassBased ? true : attrs[++i]);
		}
	}
	return stylingKey === void 0 ? null : stylingKey;
}
function toStylingKeyValueArray(keyValueArraySet, stringParser, value) {
	if (value == null || value === "") return EMPTY_ARRAY;
	const styleKeyValueArray = [];
	const unwrappedValue = unwrapSafeValue(value);
	if (Array.isArray(unwrappedValue)) for (let i = 0; i < unwrappedValue.length; i++) keyValueArraySet(styleKeyValueArray, unwrappedValue[i], true);
	else if (unwrappedValue instanceof Set) for (const current of unwrappedValue) keyValueArraySet(styleKeyValueArray, current, true);
	else if (typeof unwrappedValue === "object") {
		for (const key in unwrappedValue) if (Object.hasOwn(unwrappedValue, key)) keyValueArraySet(styleKeyValueArray, key, unwrappedValue[key]);
	} else if (typeof unwrappedValue === "string") stringParser(styleKeyValueArray, unwrappedValue);
	return styleKeyValueArray;
}
function classKeyValueArraySet(keyValueArray, key, value) {
	const stringKey = String(key);
	if (stringKey !== "" && !stringKey.includes(" ")) keyValueArraySet(keyValueArray, stringKey, value);
}
function updateStylingMap(tView, tNode, lView, renderer, oldKeyValueArray, newKeyValueArray, isClassBased, bindingIndex) {
	if (oldKeyValueArray === NO_CHANGE) oldKeyValueArray = EMPTY_ARRAY;
	let oldIndex = 0;
	let newIndex = 0;
	let oldKey = 0 < oldKeyValueArray.length ? oldKeyValueArray[0] : null;
	let newKey = 0 < newKeyValueArray.length ? newKeyValueArray[0] : null;
	while (oldKey !== null || newKey !== null) {
		const oldValue = oldIndex < oldKeyValueArray.length ? oldKeyValueArray[oldIndex + 1] : void 0;
		const newValue = newIndex < newKeyValueArray.length ? newKeyValueArray[newIndex + 1] : void 0;
		let setKey = null;
		let setValue = void 0;
		if (oldKey === newKey) {
			oldIndex += 2;
			newIndex += 2;
			if (oldValue !== newValue) {
				setKey = newKey;
				setValue = newValue;
			}
		} else if (newKey === null || oldKey !== null && oldKey < newKey) {
			oldIndex += 2;
			setKey = oldKey;
		} else {
			newIndex += 2;
			setKey = newKey;
			setValue = newValue;
		}
		if (setKey !== null) updateStyling(tView, tNode, lView, renderer, setKey, setValue, isClassBased, bindingIndex);
		oldKey = oldIndex < oldKeyValueArray.length ? oldKeyValueArray[oldIndex] : null;
		newKey = newIndex < newKeyValueArray.length ? newKeyValueArray[newIndex] : null;
	}
}
function updateStyling(tView, tNode, lView, renderer, prop, value, isClassBased, bindingIndex) {
	if (!(tNode.type & 3)) return;
	const tData = tView.data;
	const tRange = tData[bindingIndex + 1];
	if (!isStylingValuePresent(getTStylingRangeNextDuplicate(tRange) ? findStylingValue(tData, tNode, lView, prop, getTStylingRangeNext(tRange), isClassBased) : void 0)) {
		if (!isStylingValuePresent(value)) {
			if (getTStylingRangePrevDuplicate(tRange)) value = findStylingValue(tData, null, lView, prop, bindingIndex, isClassBased);
		}
		applyStyling(renderer, isClassBased, getNativeByIndex(getSelectedIndex(), lView), prop, value);
	}
}
function findStylingValue(tData, tNode, lView, prop, index, isClassBased) {
	const isPrevDirection = tNode === null;
	let value = void 0;
	while (index > 0) {
		const rawKey = tData[index];
		const containsStatics = Array.isArray(rawKey);
		const key = containsStatics ? rawKey[1] : rawKey;
		const isStylingMap = key === null;
		let valueAtLViewIndex = lView[index + 1];
		if (valueAtLViewIndex === NO_CHANGE) valueAtLViewIndex = isStylingMap ? EMPTY_ARRAY : void 0;
		let currentValue = isStylingMap ? keyValueArrayGet(valueAtLViewIndex, prop) : key === prop ? valueAtLViewIndex : void 0;
		if (containsStatics && !isStylingValuePresent(currentValue)) currentValue = keyValueArrayGet(rawKey, prop);
		if (isStylingValuePresent(currentValue)) {
			value = currentValue;
			if (isPrevDirection) return value;
		}
		const tRange = tData[index + 1];
		index = isPrevDirection ? getTStylingRangePrev(tRange) : getTStylingRangeNext(tRange);
	}
	if (tNode !== null) {
		let residual = isClassBased ? tNode.residualClasses : tNode.residualStyles;
		if (residual != null) value = keyValueArrayGet(residual, prop);
	}
	return value;
}
function isStylingValuePresent(value) {
	return value !== void 0;
}
function normalizeSuffix(value, suffix) {
	if (value == null || value === "");
	else if (typeof suffix === "string") value = unwrapSafeValue(value) + suffix;
	else if (typeof value === "object") value = stringify(unwrapSafeValue(value));
	return value;
}
function hasStylingInputShadow(tNode, isClassBased) {
	return (tNode.flags & (isClassBased ? 8 : 16)) !== 0;
}
function ɵɵtext(index, value = "") {
	const lView = getLView();
	const tView = getTView();
	const adjustedIndex = index + 27;
	const tNode = tView.firstCreatePass ? getOrCreateTNode(tView, adjustedIndex, 1, value, null) : tView.data[adjustedIndex];
	const textNative = _locateOrCreateTextNode(tView, lView, tNode, value);
	lView[adjustedIndex] = textNative;
	if (wasLastNodeCreated()) appendChild(tView, lView, textNative, tNode);
	setCurrentTNode(tNode, false);
}
var _locateOrCreateTextNode = (tView, lView, tNode, value) => {
	lastNodeWasCreated(true);
	return createTextNode(lView[11], value);
};
function interpolation1(lView, prefix, v0, suffix = "") {
	return bindingUpdated(lView, nextBindingIndex(), v0) ? prefix + renderStringify(v0) + suffix : NO_CHANGE;
}
function interpolation2(lView, prefix, v0, i0, v1, suffix = "") {
	const different = bindingUpdated2(lView, getBindingIndex(), v0, v1);
	incrementBindingIndex(2);
	return different ? prefix + renderStringify(v0) + i0 + renderStringify(v1) + suffix : NO_CHANGE;
}
function ɵɵtextInterpolate(v0) {
	ɵɵtextInterpolate1("", v0);
	return ɵɵtextInterpolate;
}
function ɵɵtextInterpolate1(prefix, v0, suffix) {
	const lView = getLView();
	const interpolated = interpolation1(lView, prefix, v0, suffix);
	if (interpolated !== NO_CHANGE) textBindingInternal(lView, getSelectedIndex(), interpolated);
	return ɵɵtextInterpolate1;
}
function ɵɵtextInterpolate2(prefix, v0, i0, v1, suffix) {
	const lView = getLView();
	const interpolated = interpolation2(lView, prefix, v0, i0, v1, suffix);
	if (interpolated !== NO_CHANGE) textBindingInternal(lView, getSelectedIndex(), interpolated);
	return ɵɵtextInterpolate2;
}
function textBindingInternal(lView, index, value) {
	const element = getNativeByIndex(index, lView);
	updateTextNode(lView[11], element, value);
}
function ɵɵtwoWayProperty(propName, value, sanitizer) {
	if (isWritableSignal(value)) value = value();
	const lView = getLView();
	if (bindingUpdated(lView, nextBindingIndex(), value)) {
		getTView();
		setPropertyAndInputs(getSelectedTNode(), lView, propName, value, lView[11], sanitizer);
	}
	return ɵɵtwoWayProperty;
}
function ɵɵtwoWayBindingSet(target, value) {
	const canWrite = isWritableSignal(target);
	canWrite && target.set(value);
	return canWrite;
}
function ɵɵtwoWayListener(eventName, listenerFn) {
	const lView = getLView();
	const tView = getTView();
	const tNode = getCurrentTNode();
	listenerInternal(tView, lView, lView[11], tNode, eventName, listenerFn);
	return ɵɵtwoWayListener;
}
function providersResolver(def, providers, isViewProviders) {
	const tView = getTView();
	if (tView.firstCreatePass) resolveProvider(providers, tView.data, tView.blueprint, isComponentDef(def), isViewProviders);
}
function resolveProvider(provider, tInjectables, lInjectablesBlueprint, isComponent, isViewProvider) {
	provider = resolveForwardRef(provider);
	if (Array.isArray(provider)) for (let i = 0; i < provider.length; i++) resolveProvider(provider[i], tInjectables, lInjectablesBlueprint, isComponent, isViewProvider);
	else {
		const tView = getTView();
		const lView = getLView();
		const tNode = getCurrentTNode();
		let token = isTypeProvider(provider) ? provider : resolveForwardRef(provider.provide);
		const providerFactory = providerToFactory(provider);
		const beginIndex = tNode.providerIndexes & 1048575;
		const endIndex = tNode.directiveStart;
		const cptViewProvidersCount = tNode.providerIndexes >> 20;
		if (isTypeProvider(provider) || !provider.multi) {
			const factory = new NodeInjectorFactory(providerFactory, isViewProvider, ɵɵdirectiveInject, null);
			const existingFactoryIndex = indexOf(token, tInjectables, isViewProvider ? beginIndex : beginIndex + cptViewProvidersCount, endIndex);
			if (existingFactoryIndex === -1) {
				diPublicInInjector(getOrCreateNodeInjectorForNode(tNode, lView), tView, token);
				registerDestroyHooksIfSupported(tView, provider, tInjectables.length);
				tInjectables.push(token);
				tNode.directiveStart++;
				tNode.directiveEnd++;
				if (isViewProvider) tNode.providerIndexes += 1048576;
				lInjectablesBlueprint.push(factory);
				lView.push(factory);
			} else {
				lInjectablesBlueprint[existingFactoryIndex] = factory;
				lView[existingFactoryIndex] = factory;
			}
		} else {
			const existingProvidersFactoryIndex = indexOf(token, tInjectables, beginIndex + cptViewProvidersCount, endIndex);
			const existingViewProvidersFactoryIndex = indexOf(token, tInjectables, beginIndex, beginIndex + cptViewProvidersCount);
			const doesProvidersFactoryExist = existingProvidersFactoryIndex >= 0 && lInjectablesBlueprint[existingProvidersFactoryIndex];
			const doesViewProvidersFactoryExist = existingViewProvidersFactoryIndex >= 0 && lInjectablesBlueprint[existingViewProvidersFactoryIndex];
			if (isViewProvider && !doesViewProvidersFactoryExist || !isViewProvider && !doesProvidersFactoryExist) {
				diPublicInInjector(getOrCreateNodeInjectorForNode(tNode, lView), tView, token);
				const factory = multiFactory(isViewProvider ? multiViewProvidersFactoryResolver : multiProvidersFactoryResolver, lInjectablesBlueprint.length, isViewProvider, isComponent, providerFactory, provider);
				if (!isViewProvider && doesViewProvidersFactoryExist) lInjectablesBlueprint[existingViewProvidersFactoryIndex].providerFactory = factory;
				registerDestroyHooksIfSupported(tView, provider, tInjectables.length, 0);
				tInjectables.push(token);
				tNode.directiveStart++;
				tNode.directiveEnd++;
				if (isViewProvider) tNode.providerIndexes += 1048576;
				lInjectablesBlueprint.push(factory);
				lView.push(factory);
			} else {
				const indexInFactory = multiFactoryAdd(lInjectablesBlueprint[isViewProvider ? existingViewProvidersFactoryIndex : existingProvidersFactoryIndex], providerFactory, !isViewProvider && isComponent);
				registerDestroyHooksIfSupported(tView, provider, existingProvidersFactoryIndex > -1 ? existingProvidersFactoryIndex : existingViewProvidersFactoryIndex, indexInFactory);
			}
			if (!isViewProvider && isComponent && doesViewProvidersFactoryExist) lInjectablesBlueprint[existingViewProvidersFactoryIndex].componentProviders++;
		}
	}
}
function registerDestroyHooksIfSupported(tView, provider, contextIndex, indexInFactory) {
	const providerIsTypeProvider = isTypeProvider(provider);
	const providerIsClassProvider = isClassProvider(provider);
	if (providerIsTypeProvider || providerIsClassProvider) {
		const ngOnDestroy = (providerIsClassProvider ? resolveForwardRef(provider.useClass) : provider).prototype.ngOnDestroy;
		if (ngOnDestroy) {
			const hooks = tView.destroyHooks || (tView.destroyHooks = []);
			if (!providerIsTypeProvider && provider.multi) {
				const existingCallbacksIndex = hooks.indexOf(contextIndex);
				if (existingCallbacksIndex === -1) hooks.push(contextIndex, [indexInFactory, ngOnDestroy]);
				else hooks[existingCallbacksIndex + 1].push(indexInFactory, ngOnDestroy);
			} else hooks.push(contextIndex, ngOnDestroy);
		}
	}
}
function multiFactoryAdd(multiFactory, factory, isComponentProvider) {
	if (isComponentProvider) multiFactory.componentProviders++;
	return multiFactory.multi.push(factory) - 1;
}
function indexOf(item, arr, begin, end) {
	for (let i = begin; i < end; i++) if (arr[i] === item) return i;
	return -1;
}
function multiProvidersFactoryResolver(_, flags, tData, lData, tNode) {
	return multiResolve(this.multi, []);
}
function multiViewProvidersFactoryResolver(_, _flags, _tData, lView, tNode) {
	const factories = this.multi;
	let result;
	if (this.providerFactory) {
		const componentCount = this.providerFactory.componentProviders;
		const multiProviders = getNodeInjectable(lView, lView[1], this.providerFactory.index, tNode);
		result = multiProviders.slice(0, componentCount);
		multiResolve(factories, result);
		for (let i = componentCount; i < multiProviders.length; i++) result.push(multiProviders[i]);
	} else {
		result = [];
		multiResolve(factories, result);
	}
	return result;
}
function multiResolve(factories, result) {
	for (let i = 0; i < factories.length; i++) {
		const factory = factories[i];
		result.push(factory());
	}
	return result;
}
function multiFactory(factoryFn, index, isViewProvider, isComponent, f, provider) {
	const factory = new NodeInjectorFactory(factoryFn, isViewProvider, ɵɵdirectiveInject, null);
	factory.multi = [];
	factory.index = index;
	factory.componentProviders = 0;
	multiFactoryAdd(factory, f, isComponent && !isViewProvider);
	return factory;
}
function ɵɵProvidersFeature(providers, viewProviders) {
	return (definition) => {
		definition.providersResolver = (def, processProvidersFn) => providersResolver(def, processProvidersFn ? processProvidersFn(providers) : providers, false);
		if (viewProviders) definition.viewProvidersResolver = (def, processProvidersFn) => providersResolver(def, processProvidersFn ? processProvidersFn(viewProviders) : viewProviders, true);
	};
}
var _dehydratedBlockRegistryFactory = () => null;
function createDehydratedBlockRegistry() {
	return _dehydratedBlockRegistryFactory();
}
function ɵɵpureFunction0(slotOffset, pureFn) {
	const bindingIndex = getBindingRoot() + slotOffset;
	const lView = getLView();
	return lView[bindingIndex] === NO_CHANGE ? updateBinding(lView, bindingIndex, pureFn()) : getBinding(lView, bindingIndex);
}
function ɵɵpureFunction1(slotOffset, pureFn, exp) {
	return pureFunction1Internal(getLView(), getBindingRoot(), slotOffset, pureFn, exp);
}
function ɵɵpureFunction2(slotOffset, pureFn, exp1, exp2) {
	return pureFunction2Internal(getLView(), getBindingRoot(), slotOffset, pureFn, exp1, exp2);
}
function ɵɵpureFunction4(slotOffset, pureFn, exp1, exp2, exp3, exp4, thisArg) {
	return pureFunction4Internal(getLView(), getBindingRoot(), slotOffset, pureFn, exp1, exp2, exp3, exp4);
}
function getPureFunctionReturnValue(lView, returnValueIndex) {
	const lastReturnValue = lView[returnValueIndex];
	return lastReturnValue === NO_CHANGE ? void 0 : lastReturnValue;
}
function pureFunction1Internal(lView, bindingRoot, slotOffset, pureFn, exp, thisArg) {
	const bindingIndex = bindingRoot + slotOffset;
	return bindingUpdated(lView, bindingIndex, exp) ? updateBinding(lView, bindingIndex + 1, thisArg ? pureFn.call(thisArg, exp) : pureFn(exp)) : getPureFunctionReturnValue(lView, bindingIndex + 1);
}
function pureFunction2Internal(lView, bindingRoot, slotOffset, pureFn, exp1, exp2, thisArg) {
	const bindingIndex = bindingRoot + slotOffset;
	return bindingUpdated2(lView, bindingIndex, exp1, exp2) ? updateBinding(lView, bindingIndex + 2, thisArg ? pureFn.call(thisArg, exp1, exp2) : pureFn(exp1, exp2)) : getPureFunctionReturnValue(lView, bindingIndex + 2);
}
function pureFunction4Internal(lView, bindingRoot, slotOffset, pureFn, exp1, exp2, exp3, exp4, thisArg) {
	const bindingIndex = bindingRoot + slotOffset;
	return bindingUpdated4(lView, bindingIndex, exp1, exp2, exp3, exp4) ? updateBinding(lView, bindingIndex + 4, thisArg ? pureFn.call(thisArg, exp1, exp2, exp3, exp4) : pureFn(exp1, exp2, exp3, exp4)) : getPureFunctionReturnValue(lView, bindingIndex + 4);
}
function ɵɵtemplateRefExtractor(tNode, lView) {
	return createTemplateRef(tNode, lView);
}
var ChangeDetectionSchedulerImpl = /*#__PURE__*/ (() => {
	var _ChangeDetectionSchedulerImpl;
	class ChangeDetectionSchedulerImpl {
		constructor() {
			_defineProperty(this, "applicationErrorHandler", inject(INTERNAL_APPLICATION_ERROR_HANDLER));
			_defineProperty(this, "appRef", inject(ApplicationRef));
			_defineProperty(this, "taskService", inject(PendingTasksInternal));
			_defineProperty(this, "ngZone", inject(NgZone));
			_defineProperty(this, "zonelessEnabled", inject(ZONELESS_ENABLED));
			_defineProperty(this, "tracing", inject(TracingService, { optional: true }));
			_defineProperty(this, "zoneIsDefined", typeof Zone !== "undefined" && !!Zone.root.run);
			_defineProperty(this, "schedulerTickApplyArgs", [{ data: { "__scheduler_tick__": true } }]);
			_defineProperty(this, "subscriptions", new Subscription());
			_defineProperty(this, "angularZoneId", this.zoneIsDefined ? this.ngZone._inner?.get(angularZoneInstanceIdProperty) : null);
			_defineProperty(this, "scheduleInRootZone", !this.zonelessEnabled && this.zoneIsDefined && (inject(SCHEDULE_IN_ROOT_ZONE, { optional: true }) ?? false));
			_defineProperty(this, "cancelScheduledCallback", null);
			_defineProperty(this, "useMicrotaskScheduler", false);
			_defineProperty(this, "runningTick", false);
			_defineProperty(this, "pendingRenderTaskId", null);
			this.subscriptions.add(this.appRef.afterTick.subscribe(() => {
				const task = this.taskService.add();
				if (!this.runningTick) {
					this.cleanup();
					if (!this.zonelessEnabled || this.appRef.includeAllTestViews) {
						this.taskService.remove(task);
						return;
					}
				}
				this.switchToMicrotaskScheduler();
				this.taskService.remove(task);
			}));
			this.subscriptions.add(this.ngZone.onUnstable.subscribe(() => {
				if (!this.runningTick) this.cleanup();
			}));
		}
		switchToMicrotaskScheduler() {
			this.ngZone.runOutsideAngular(() => {
				const task = this.taskService.add();
				this.useMicrotaskScheduler = true;
				queueMicrotask(() => {
					this.useMicrotaskScheduler = false;
					this.taskService.remove(task);
				});
			});
		}
		notify(source) {
			if (!this.zonelessEnabled && source === 5) return;
			switch (source) {
				case 0:
				case 2:
					this.appRef.dirtyFlags |= 2;
					break;
				case 3:
				case 4:
				case 5:
				case 1:
					this.appRef.dirtyFlags |= 4;
					break;
				case 6:
					this.appRef.dirtyFlags |= 2;
					break;
				case 12:
					this.appRef.dirtyFlags |= 16;
					break;
				case 13:
					this.appRef.dirtyFlags |= 2;
					break;
				case 11: break;
				default: this.appRef.dirtyFlags |= 8;
			}
			this.appRef.tracingSnapshot = this.tracing?.snapshot(this.appRef.tracingSnapshot) ?? null;
			if (!this.shouldScheduleTick()) return;
			const scheduleCallback = this.useMicrotaskScheduler ? scheduleCallbackWithMicrotask : scheduleCallbackWithRafRace;
			this.pendingRenderTaskId = this.taskService.add();
			if (this.scheduleInRootZone) this.cancelScheduledCallback = Zone.root.run(() => scheduleCallback(() => this.tick()));
			else this.cancelScheduledCallback = this.ngZone.runOutsideAngular(() => scheduleCallback(() => this.tick()));
		}
		shouldScheduleTick() {
			if (this.appRef.destroyed) return false;
			if (this.pendingRenderTaskId !== null || this.runningTick || this.appRef._runningTick) return false;
			if (!this.zonelessEnabled && this.zoneIsDefined && Zone.current.get("isAngularZone_ID" + this.angularZoneId)) return false;
			return true;
		}
		tick() {
			if (this.runningTick || this.appRef.destroyed) return;
			if (this.appRef.dirtyFlags === 0) {
				this.cleanup();
				return;
			}
			if (!this.zonelessEnabled && this.appRef.dirtyFlags & 7) this.appRef.dirtyFlags |= 1;
			const task = this.taskService.add();
			try {
				this.ngZone.run(() => {
					this.runningTick = true;
					this.appRef._tick();
				}, void 0, this.schedulerTickApplyArgs);
			} catch (e) {
				this.applicationErrorHandler(e);
			} finally {
				this.taskService.remove(task);
				this.cleanup();
			}
		}
		ngOnDestroy() {
			this.subscriptions.unsubscribe();
			this.cleanup();
		}
		cleanup() {
			this.runningTick = false;
			this.cancelScheduledCallback?.();
			this.cancelScheduledCallback = null;
			if (this.pendingRenderTaskId !== null) {
				const taskId = this.pendingRenderTaskId;
				this.pendingRenderTaskId = null;
				this.taskService.remove(taskId);
			}
		}
	}
	_ChangeDetectionSchedulerImpl = ChangeDetectionSchedulerImpl;
	_defineProperty(ChangeDetectionSchedulerImpl, "ɵfac", function ChangeDetectionSchedulerImpl_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _ChangeDetectionSchedulerImpl)();
	});
	_defineProperty(ChangeDetectionSchedulerImpl, "ɵprov", /*@__PURE__*/ ɵɵdefineService({
		token: _ChangeDetectionSchedulerImpl,
		factory: _ChangeDetectionSchedulerImpl.ɵfac
	}));
	return ChangeDetectionSchedulerImpl;
})();
function provideZonelessChangeDetectionInternal() {
	return [
		{
			provide: ChangeDetectionScheduler,
			useExisting: ChangeDetectionSchedulerImpl
		},
		{
			provide: NgZone,
			useClass: NoopNgZone
		},
		{
			provide: ZONELESS_ENABLED,
			useValue: true
		}
	];
}
var Compiler = /*#__PURE__*/ (() => {
	var _Compiler;
	class Compiler {
		compileModuleSync(moduleType) {
			return new NgModuleFactory(moduleType);
		}
		compileModuleAsync(moduleType) {
			return Promise.resolve(this.compileModuleSync(moduleType));
		}
		clearCache() {}
		clearCacheFor(type) {}
		getModuleId(moduleType) {}
	}
	_Compiler = Compiler;
	_defineProperty(Compiler, "ɵfac", function Compiler_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _Compiler)();
	});
	_defineProperty(Compiler, "ɵprov", /*@__PURE__*/ ɵɵdefineService({
		token: _Compiler,
		factory: _Compiler.ɵfac
	}));
	return Compiler;
})();
function getGlobalLocale() {
	return typeof $localize !== "undefined" && $localize.locale || "en-US";
}
var LOCALE_ID = /*#__PURE__*/ new InjectionToken("", { factory: () => inject(LOCALE_ID, {
	optional: true,
	skipSelf: true
}) || getGlobalLocale() });
var DEFAULT_CURRENCY_CODE = /*#__PURE__*/ new InjectionToken("", { factory: () => USD_CURRENCY_CODE });
//#endregion
//#region node_modules/.pnpm/@angular+core@22.1.5_@angular+compiler@22.1.5_rxjs@7.8.2_zone.js@0.15.1/node_modules/@angular/core/fesm2022/_resource-chunk.mjs
/**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
var _ResourceParamsStatus;
var OutputEmitterRef = class {
	constructor() {
		_defineProperty(this, "destroyed", false);
		_defineProperty(this, "listeners", null);
		_defineProperty(this, "errorHandler", inject(ErrorHandler, { optional: true }));
		_defineProperty(this, "isEmitting", false);
		_defineProperty(this, "hasNullListeners", false);
		_defineProperty(this, "destroyRef", inject(DestroyRef));
		this.destroyRef.onDestroy(() => {
			this.destroyed = true;
			this.listeners = null;
		});
	}
	subscribe(callback) {
		if (this.destroyed) throw new RuntimeError(953, false);
		(this.listeners ?? (this.listeners = [])).push(callback);
		return { unsubscribe: () => {
			const index = this.listeners ? this.listeners.indexOf(callback) : -1;
			if (index > -1) {
				if (this.isEmitting) {
					this.hasNullListeners = true;
					this.listeners[index] = null;
				} else this.listeners.splice(index, 1);
			}
		} };
	}
	emit(value) {
		if (this.destroyed) {
			console.warn(formatRuntimeError(953, false));
			return;
		}
		if (this.listeners === null) return;
		this.isEmitting = true;
		const previousConsumer = setActiveConsumer(null);
		try {
			for (const listenerFn of this.listeners) try {
				if (listenerFn !== null) listenerFn(value);
			} catch (err) {
				this.errorHandler?.handleError(err);
			}
		} finally {
			if (this.hasNullListeners) {
				this.hasNullListeners = false;
				this.listeners && removeNullValues(this.listeners);
			}
			setActiveConsumer(previousConsumer);
			this.isEmitting = false;
		}
	}
};
function removeNullValues(arr) {
	let i = arr.length - 1;
	while (i > -1) {
		if (arr[i] === null) arr.splice(i, 1);
		i--;
	}
}
var CACHE_ACTIVE = /*#__PURE__*/ new InjectionToken("");
function computed(computation, options) {
	return createComputed(computation, options?.equal);
}
function untracked(nonReactiveReadsFn) {
	return untracked$1(nonReactiveReadsFn);
}
var ResourceParamsStatus = class extends Error {
	constructor(msg) {
		super(msg);
		_defineProperty(this, "_brand", void 0);
	}
};
_ResourceParamsStatus = ResourceParamsStatus;
_defineProperty(ResourceParamsStatus, "IDLE", new _ResourceParamsStatus("IDLE"));
_defineProperty(ResourceParamsStatus, "LOADING", new _ResourceParamsStatus("LOADING"));
var identityFn = (v) => v;
function linkedSignal(optionsOrComputation, options) {
	if (typeof optionsOrComputation === "function") return upgradeLinkedSignalGetter(createLinkedSignal(optionsOrComputation, identityFn, options?.equal), options?.debugName, options?.set);
	else return upgradeLinkedSignalGetter(createLinkedSignal(optionsOrComputation.source, optionsOrComputation.computation, optionsOrComputation.equal), optionsOrComputation.debugName, optionsOrComputation.set);
}
function upgradeLinkedSignalGetter(getter, debugName, customSet) {
	const node = getter[SIGNAL];
	const upgradedGetter = getter;
	if (customSet !== void 0) {
		const rawSet = (newValue) => linkedSignalSetFn(node, newValue);
		upgradedGetter.set = (newValue) => customSet(newValue, rawSet);
		upgradedGetter.update = (updateFn) => customSet(updateFn(untracked(getter)), rawSet);
	} else {
		upgradedGetter.set = (newValue) => linkedSignalSetFn(node, newValue);
		upgradedGetter.update = (updateFn) => linkedSignalUpdateFn(node, updateFn);
	}
	upgradedGetter.asReadonly = signalAsReadonlyFn.bind(getter);
	return upgradedGetter;
}
//#endregion
//#region node_modules/.pnpm/@angular+core@22.1.5_@angular+compiler@22.1.5_rxjs@7.8.2_zone.js@0.15.1/node_modules/@angular/core/fesm2022/primitives-event-dispatch.mjs
/**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
var EventType = {
	CLICK: "click",
	CLICKMOD: "clickmod",
	DBLCLICK: "dblclick",
	FOCUS: "focus",
	FOCUSIN: "focusin",
	BLUR: "blur",
	FOCUSOUT: "focusout",
	SUBMIT: "submit",
	KEYDOWN: "keydown",
	KEYPRESS: "keypress",
	KEYUP: "keyup",
	MOUSEOVER: "mouseover",
	MOUSEOUT: "mouseout",
	MOUSEENTER: "mouseenter",
	MOUSELEAVE: "mouseleave",
	POINTEROVER: "pointerover",
	POINTEROUT: "pointerout",
	POINTERENTER: "pointerenter",
	POINTERLEAVE: "pointerleave",
	ERROR: "error",
	LOAD: "load",
	TOUCHSTART: "touchstart",
	TOUCHEND: "touchend",
	TOUCHMOVE: "touchmove",
	TOGGLE: "toggle"
};
EventType.MOUSEENTER, EventType.MOUSELEAVE;
var BUBBLE_EVENT_TYPES = [
	EventType.CLICK,
	EventType.DBLCLICK,
	EventType.FOCUSIN,
	EventType.FOCUSOUT,
	EventType.KEYDOWN,
	EventType.KEYUP,
	EventType.KEYPRESS,
	EventType.MOUSEOVER,
	EventType.MOUSEOUT,
	EventType.SUBMIT,
	EventType.TOUCHSTART,
	EventType.TOUCHEND,
	EventType.TOUCHMOVE,
	"touchcancel",
	"auxclick",
	"change",
	"compositionstart",
	"compositionupdate",
	"compositionend",
	"beforeinput",
	"input",
	"select",
	"copy",
	"cut",
	"paste",
	"mousedown",
	"mouseup",
	"wheel",
	"contextmenu",
	"dragover",
	"dragenter",
	"dragleave",
	"drop",
	"dragstart",
	"dragend",
	"pointerdown",
	"pointermove",
	"pointerup",
	"pointercancel",
	"pointerover",
	"pointerout",
	"gotpointercapture",
	"lostpointercapture",
	"ended",
	"loadedmetadata",
	"pagehide",
	"pageshow",
	"visibilitychange",
	"beforematch"
];
var CAPTURE_EVENT_TYPES = [
	EventType.FOCUS,
	EventType.BLUR,
	EventType.ERROR,
	EventType.LOAD,
	EventType.TOGGLE
];
var isCaptureEventType = (eventType) => CAPTURE_EVENT_TYPES.indexOf(eventType) >= 0;
var EARLY_EVENT_TYPES = /*#__PURE__*/ BUBBLE_EVENT_TYPES.concat(CAPTURE_EVENT_TYPES);
var isEarlyEventType = (eventType) => EARLY_EVENT_TYPES.indexOf(eventType) >= 0;
typeof navigator !== "undefined" && navigator.userAgent;
EventType.CLICK;
//#endregion
//#region node_modules/.pnpm/@angular+core@22.1.5_@angular+compiler@22.1.5_rxjs@7.8.2_zone.js@0.15.1/node_modules/@angular/core/fesm2022/core.mjs
/**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
function createInputSignal(initialValue, options) {
	const node = Object.create(INPUT_SIGNAL_NODE);
	node.value = initialValue;
	node.transformFn = options?.transform;
	function inputValueFn() {
		producerAccessed(node);
		if (node.value === REQUIRED_UNSET_VALUE) throw new RuntimeError(-950, null);
		return node.value;
	}
	inputValueFn[SIGNAL] = node;
	return inputValueFn;
}
var HostAttributeToken = class {
	constructor(attributeName) {
		_defineProperty(this, "attributeName", void 0);
		_defineProperty(this, "__NG_ELEMENT_ID__", () => ɵɵinjectAttribute(this.attributeName));
		this.attributeName = attributeName;
	}
	toString() {
		return `HostAttributeToken ${this.attributeName}`;
	}
};
function maybeUnwrapDefaultExport(input) {
	return isWrappedDefaultExport(input) ? input["default"] : input;
}
function isWrappedDefaultExport(value) {
	return value && typeof value === "object" && "default" in value;
}
function output(opts) {
	return new OutputEmitterRef();
}
function inputFunction(initialValue, opts) {
	return createInputSignal(initialValue, opts);
}
function inputRequiredFunction(opts) {
	return createInputSignal(REQUIRED_UNSET_VALUE, opts);
}
var input = /*#__PURE__*/ (() => {
	inputFunction.required = inputRequiredFunction;
	return inputFunction;
})();
function mergeApplicationConfig(...configs) {
	return configs.reduce((prev, curr) => {
		return Object.assign(prev, curr, { providers: [...prev.providers, ...curr.providers] });
	}, { providers: [] });
}
function withEventReplay() {
	return [{
		provide: IS_EVENT_REPLAY_ENABLED,
		useFactory: () => {
			let isEnabled = true;
			performanceMarkFeature("NgEventReplay");
			return isEnabled;
		}
	}];
}
function collectDomEventsInfo(tView, lView, eventTypesToReplay) {
	const domEventsInfo = /* @__PURE__ */ new Map();
	const lCleanup = lView[7];
	const tCleanup = tView.cleanup;
	if (!tCleanup || !lCleanup) return domEventsInfo;
	for (let i = 0; i < tCleanup.length;) {
		const firstParam = tCleanup[i++];
		const secondParam = tCleanup[i++];
		if (typeof firstParam !== "string") continue;
		const eventType = firstParam;
		if (!isEarlyEventType(eventType)) continue;
		if (isCaptureEventType(eventType)) eventTypesToReplay.capture.add(eventType);
		else eventTypesToReplay.regular.add(eventType);
		const listenerElement = unwrapRNode(lView[secondParam]);
		i++;
		const useCaptureOrIndx = tCleanup[i++];
		if (!(typeof useCaptureOrIndx === "boolean" || useCaptureOrIndx >= 0)) continue;
		if (!domEventsInfo.has(listenerElement)) domEventsInfo.set(listenerElement, [eventType]);
		else domEventsInfo.get(listenerElement).push(eventType);
	}
	return domEventsInfo;
}
function withDomHydration() {
	return makeEnvironmentProviders([{
		provide: IS_HYDRATION_DOM_REUSE_ENABLED,
		useFactory: () => {
			let isEnabled = true;
			performanceMarkFeature("NgHydration");
			return isEnabled;
		}
	}, {
		provide: ENVIRONMENT_INITIALIZER,
		useValue: () => {
			setIsI18nHydrationSupportEnabled(false);
		},
		multi: true
	}]);
}
function withIncrementalHydration() {
	return [
		withEventReplay(),
		{
			provide: IS_INCREMENTAL_HYDRATION_ENABLED,
			useValue: true
		},
		{
			provide: DEHYDRATED_BLOCK_REGISTRY,
			useFactory: createDehydratedBlockRegistry
		}
	];
}
var DefaultIterableDifferFactory = class {
	supports(obj) {
		return isListLikeIterable(obj);
	}
	create(trackByFn) {
		return new DefaultIterableDiffer(trackByFn);
	}
};
var trackByIdentity = (index, item) => item;
var DefaultIterableDiffer = class {
	constructor(trackByFn) {
		_defineProperty(this, "length", 0);
		_defineProperty(this, "collection", void 0);
		_defineProperty(this, "_linkedRecords", null);
		_defineProperty(this, "_unlinkedRecords", null);
		_defineProperty(this, "_previousItHead", null);
		_defineProperty(this, "_itHead", null);
		_defineProperty(this, "_itTail", null);
		_defineProperty(this, "_additionsHead", null);
		_defineProperty(this, "_additionsTail", null);
		_defineProperty(this, "_movesHead", null);
		_defineProperty(this, "_movesTail", null);
		_defineProperty(this, "_removalsHead", null);
		_defineProperty(this, "_removalsTail", null);
		_defineProperty(this, "_identityChangesHead", null);
		_defineProperty(this, "_identityChangesTail", null);
		_defineProperty(this, "_trackByFn", void 0);
		this._trackByFn = trackByFn || trackByIdentity;
	}
	forEachItem(fn) {
		let record;
		for (record = this._itHead; record !== null; record = record._next) fn(record);
	}
	forEachOperation(fn) {
		let nextIt = this._itHead;
		let nextRemove = this._removalsHead;
		let addRemoveOffset = 0;
		let moveOffsets = null;
		while (nextIt || nextRemove) {
			const record = !nextRemove || nextIt && nextIt.currentIndex < getPreviousIndex(nextRemove, addRemoveOffset, moveOffsets) ? nextIt : nextRemove;
			const adjPreviousIndex = getPreviousIndex(record, addRemoveOffset, moveOffsets);
			const currentIndex = record.currentIndex;
			if (record === nextRemove) {
				addRemoveOffset--;
				nextRemove = nextRemove._nextRemoved;
			} else {
				nextIt = nextIt._next;
				if (record.previousIndex == null) addRemoveOffset++;
				else {
					if (!moveOffsets) moveOffsets = [];
					const localMovePreviousIndex = adjPreviousIndex - addRemoveOffset;
					const localCurrentIndex = currentIndex - addRemoveOffset;
					if (localMovePreviousIndex != localCurrentIndex) {
						for (let i = 0; i < localMovePreviousIndex; i++) {
							const offset = i < moveOffsets.length ? moveOffsets[i] : moveOffsets[i] = 0;
							const index = offset + i;
							if (localCurrentIndex <= index && index < localMovePreviousIndex) moveOffsets[i] = offset + 1;
						}
						const previousIndex = record.previousIndex;
						moveOffsets[previousIndex] = localCurrentIndex - localMovePreviousIndex;
					}
				}
			}
			if (adjPreviousIndex !== currentIndex) fn(record, adjPreviousIndex, currentIndex);
		}
	}
	forEachPreviousItem(fn) {
		let record;
		for (record = this._previousItHead; record !== null; record = record._nextPrevious) fn(record);
	}
	forEachAddedItem(fn) {
		let record;
		for (record = this._additionsHead; record !== null; record = record._nextAdded) fn(record);
	}
	forEachMovedItem(fn) {
		let record;
		for (record = this._movesHead; record !== null; record = record._nextMoved) fn(record);
	}
	forEachRemovedItem(fn) {
		let record;
		for (record = this._removalsHead; record !== null; record = record._nextRemoved) fn(record);
	}
	forEachIdentityChange(fn) {
		let record;
		for (record = this._identityChangesHead; record !== null; record = record._nextIdentityChange) fn(record);
	}
	diff(collection) {
		if (collection == null) collection = [];
		if (!isListLikeIterable(collection)) throw new RuntimeError(900, false);
		if (this.check(collection)) return this;
		else return null;
	}
	onDestroy() {}
	check(collection) {
		this._reset();
		let record = this._itHead;
		let mayBeDirty = false;
		let index;
		let item;
		let itemTrackBy;
		if (Array.isArray(collection)) {
			this.length = collection.length;
			for (let index = 0; index < this.length; index++) {
				item = collection[index];
				itemTrackBy = this._trackByFn(index, item);
				if (record === null || !Object.is(record.trackById, itemTrackBy)) {
					record = this._mismatch(record, item, itemTrackBy, index);
					mayBeDirty = true;
				} else {
					if (mayBeDirty) record = this._verifyReinsertion(record, item, itemTrackBy, index);
					if (!Object.is(record.item, item)) this._addIdentityChange(record, item);
				}
				record = record._next;
			}
		} else {
			index = 0;
			iterateListLike(collection, (item) => {
				itemTrackBy = this._trackByFn(index, item);
				if (record === null || !Object.is(record.trackById, itemTrackBy)) {
					record = this._mismatch(record, item, itemTrackBy, index);
					mayBeDirty = true;
				} else {
					if (mayBeDirty) record = this._verifyReinsertion(record, item, itemTrackBy, index);
					if (!Object.is(record.item, item)) this._addIdentityChange(record, item);
				}
				record = record._next;
				index++;
			});
			this.length = index;
		}
		this._truncate(record);
		this.collection = collection;
		return this.isDirty;
	}
	get isDirty() {
		return this._additionsHead !== null || this._movesHead !== null || this._removalsHead !== null || this._identityChangesHead !== null;
	}
	_reset() {
		if (this.isDirty) {
			let record;
			for (record = this._previousItHead = this._itHead; record !== null; record = record._next) record._nextPrevious = record._next;
			for (record = this._additionsHead; record !== null; record = record._nextAdded) record.previousIndex = record.currentIndex;
			this._additionsHead = this._additionsTail = null;
			for (record = this._movesHead; record !== null; record = record._nextMoved) record.previousIndex = record.currentIndex;
			this._movesHead = this._movesTail = null;
			this._removalsHead = this._removalsTail = null;
			this._identityChangesHead = this._identityChangesTail = null;
		}
	}
	_mismatch(record, item, itemTrackBy, index) {
		let previousRecord;
		if (record === null) previousRecord = this._itTail;
		else {
			previousRecord = record._prev;
			this._remove(record);
		}
		record = this._unlinkedRecords === null ? null : this._unlinkedRecords.get(itemTrackBy, null);
		if (record !== null) {
			if (!Object.is(record.item, item)) this._addIdentityChange(record, item);
			this._reinsertAfter(record, previousRecord, index);
		} else {
			record = this._linkedRecords === null ? null : this._linkedRecords.get(itemTrackBy, index);
			if (record !== null) {
				if (!Object.is(record.item, item)) this._addIdentityChange(record, item);
				this._moveAfter(record, previousRecord, index);
			} else record = this._addAfter(new IterableChangeRecord_(item, itemTrackBy), previousRecord, index);
		}
		return record;
	}
	_verifyReinsertion(record, item, itemTrackBy, index) {
		let reinsertRecord = this._unlinkedRecords === null ? null : this._unlinkedRecords.get(itemTrackBy, null);
		if (reinsertRecord !== null) record = this._reinsertAfter(reinsertRecord, record._prev, index);
		else if (record.currentIndex != index) {
			record.currentIndex = index;
			this._addToMoves(record, index);
		}
		return record;
	}
	_truncate(record) {
		while (record !== null) {
			const nextRecord = record._next;
			this._addToRemovals(this._unlink(record));
			record = nextRecord;
		}
		if (this._unlinkedRecords !== null) this._unlinkedRecords.clear();
		if (this._additionsTail !== null) this._additionsTail._nextAdded = null;
		if (this._movesTail !== null) this._movesTail._nextMoved = null;
		if (this._itTail !== null) this._itTail._next = null;
		if (this._removalsTail !== null) this._removalsTail._nextRemoved = null;
		if (this._identityChangesTail !== null) this._identityChangesTail._nextIdentityChange = null;
	}
	_reinsertAfter(record, prevRecord, index) {
		if (this._unlinkedRecords !== null) this._unlinkedRecords.remove(record);
		const prev = record._prevRemoved;
		const next = record._nextRemoved;
		if (prev === null) this._removalsHead = next;
		else prev._nextRemoved = next;
		if (next === null) this._removalsTail = prev;
		else next._prevRemoved = prev;
		this._insertAfter(record, prevRecord, index);
		this._addToMoves(record, index);
		return record;
	}
	_moveAfter(record, prevRecord, index) {
		this._unlink(record);
		this._insertAfter(record, prevRecord, index);
		this._addToMoves(record, index);
		return record;
	}
	_addAfter(record, prevRecord, index) {
		this._insertAfter(record, prevRecord, index);
		if (this._additionsTail === null) this._additionsTail = this._additionsHead = record;
		else this._additionsTail = this._additionsTail._nextAdded = record;
		return record;
	}
	_insertAfter(record, prevRecord, index) {
		const next = prevRecord === null ? this._itHead : prevRecord._next;
		record._next = next;
		record._prev = prevRecord;
		if (next === null) this._itTail = record;
		else next._prev = record;
		if (prevRecord === null) this._itHead = record;
		else prevRecord._next = record;
		if (this._linkedRecords === null) this._linkedRecords = new _DuplicateMap();
		this._linkedRecords.put(record);
		record.currentIndex = index;
		return record;
	}
	_remove(record) {
		return this._addToRemovals(this._unlink(record));
	}
	_unlink(record) {
		if (this._linkedRecords !== null) this._linkedRecords.remove(record);
		const prev = record._prev;
		const next = record._next;
		if (prev === null) this._itHead = next;
		else prev._next = next;
		if (next === null) this._itTail = prev;
		else next._prev = prev;
		return record;
	}
	_addToMoves(record, toIndex) {
		if (record.previousIndex === toIndex) return record;
		if (this._movesTail === null) this._movesTail = this._movesHead = record;
		else this._movesTail = this._movesTail._nextMoved = record;
		return record;
	}
	_addToRemovals(record) {
		if (this._unlinkedRecords === null) this._unlinkedRecords = new _DuplicateMap();
		this._unlinkedRecords.put(record);
		record.currentIndex = null;
		record._nextRemoved = null;
		if (this._removalsTail === null) {
			this._removalsTail = this._removalsHead = record;
			record._prevRemoved = null;
		} else {
			record._prevRemoved = this._removalsTail;
			this._removalsTail = this._removalsTail._nextRemoved = record;
		}
		return record;
	}
	_addIdentityChange(record, item) {
		record.item = item;
		if (this._identityChangesTail === null) this._identityChangesTail = this._identityChangesHead = record;
		else this._identityChangesTail = this._identityChangesTail._nextIdentityChange = record;
		return record;
	}
};
var IterableChangeRecord_ = class {
	constructor(item, trackById) {
		_defineProperty(this, "item", void 0);
		_defineProperty(this, "trackById", void 0);
		_defineProperty(this, "currentIndex", null);
		_defineProperty(this, "previousIndex", null);
		_defineProperty(this, "_nextPrevious", null);
		_defineProperty(this, "_prev", null);
		_defineProperty(this, "_next", null);
		_defineProperty(this, "_prevDup", null);
		_defineProperty(this, "_nextDup", null);
		_defineProperty(this, "_prevRemoved", null);
		_defineProperty(this, "_nextRemoved", null);
		_defineProperty(this, "_nextAdded", null);
		_defineProperty(this, "_nextMoved", null);
		_defineProperty(this, "_nextIdentityChange", null);
		this.item = item;
		this.trackById = trackById;
	}
};
var _DuplicateItemRecordList = class {
	constructor() {
		_defineProperty(this, "_head", null);
		_defineProperty(this, "_tail", null);
	}
	add(record) {
		if (this._head === null) {
			this._head = this._tail = record;
			record._nextDup = null;
			record._prevDup = null;
		} else {
			this._tail._nextDup = record;
			record._prevDup = this._tail;
			record._nextDup = null;
			this._tail = record;
		}
	}
	get(trackById, atOrAfterIndex) {
		let record;
		for (record = this._head; record !== null; record = record._nextDup) if ((atOrAfterIndex === null || atOrAfterIndex <= record.currentIndex) && Object.is(record.trackById, trackById)) return record;
		return null;
	}
	remove(record) {
		const prev = record._prevDup;
		const next = record._nextDup;
		if (prev === null) this._head = next;
		else prev._nextDup = next;
		if (next === null) this._tail = prev;
		else next._prevDup = prev;
		return this._head === null;
	}
};
var _DuplicateMap = class {
	constructor() {
		_defineProperty(this, "map", /* @__PURE__ */ new Map());
	}
	put(record) {
		const key = record.trackById;
		let duplicates = this.map.get(key);
		if (!duplicates) {
			duplicates = new _DuplicateItemRecordList();
			this.map.set(key, duplicates);
		}
		duplicates.add(record);
	}
	get(trackById, atOrAfterIndex) {
		const key = trackById;
		const recordList = this.map.get(key);
		return recordList ? recordList.get(trackById, atOrAfterIndex) : null;
	}
	remove(record) {
		const key = record.trackById;
		if (this.map.get(key).remove(record)) this.map.delete(key);
		return record;
	}
	get isEmpty() {
		return this.map.size === 0;
	}
	clear() {
		this.map.clear();
	}
};
function getPreviousIndex(item, addRemoveOffset, moveOffsets) {
	const previousIndex = item.previousIndex;
	if (previousIndex === null) return previousIndex;
	let moveOffset = 0;
	if (moveOffsets && previousIndex < moveOffsets.length) moveOffset = moveOffsets[previousIndex];
	return previousIndex + addRemoveOffset + moveOffset;
}
var DefaultKeyValueDifferFactory = class {
	supports(obj) {
		return obj instanceof Map || isJsObject(obj);
	}
	create() {
		return new DefaultKeyValueDiffer();
	}
};
var DefaultKeyValueDiffer = class {
	constructor() {
		_defineProperty(this, "_records", /* @__PURE__ */ new Map());
		_defineProperty(this, "_mapHead", null);
		_defineProperty(this, "_appendAfter", null);
		_defineProperty(this, "_previousMapHead", null);
		_defineProperty(this, "_changesHead", null);
		_defineProperty(this, "_changesTail", null);
		_defineProperty(this, "_additionsHead", null);
		_defineProperty(this, "_additionsTail", null);
		_defineProperty(this, "_removalsHead", null);
	}
	get isDirty() {
		return this._additionsHead !== null || this._changesHead !== null || this._removalsHead !== null;
	}
	forEachItem(fn) {
		let record;
		for (record = this._mapHead; record !== null; record = record._next) fn(record);
	}
	forEachPreviousItem(fn) {
		let record;
		for (record = this._previousMapHead; record !== null; record = record._nextPrevious) fn(record);
	}
	forEachChangedItem(fn) {
		let record;
		for (record = this._changesHead; record !== null; record = record._nextChanged) fn(record);
	}
	forEachAddedItem(fn) {
		let record;
		for (record = this._additionsHead; record !== null; record = record._nextAdded) fn(record);
	}
	forEachRemovedItem(fn) {
		let record;
		for (record = this._removalsHead; record !== null; record = record._nextRemoved) fn(record);
	}
	diff(map) {
		if (!map) map = /* @__PURE__ */ new Map();
		else if (!(map instanceof Map || isJsObject(map))) throw new RuntimeError(900, false);
		return this.check(map) ? this : null;
	}
	check(map) {
		this._reset();
		let insertBefore = this._mapHead;
		this._appendAfter = null;
		this._forEach(map, (value, key) => {
			if (insertBefore && insertBefore.key === key) {
				this._maybeAddToChanges(insertBefore, value);
				this._appendAfter = insertBefore;
				insertBefore = insertBefore._next;
			} else {
				const record = this._getOrCreateRecordForKey(key, value);
				insertBefore = this._insertBeforeOrAppend(insertBefore, record);
			}
		});
		if (insertBefore) {
			if (insertBefore._prev) insertBefore._prev._next = null;
			this._removalsHead = insertBefore;
			for (let record = insertBefore; record !== null; record = record._nextRemoved) {
				if (record === this._mapHead) this._mapHead = null;
				this._records.delete(record.key);
				record._nextRemoved = record._next;
				record.previousValue = record.currentValue;
				record.currentValue = null;
				record._prev = null;
				record._next = null;
			}
		}
		if (this._changesTail) this._changesTail._nextChanged = null;
		if (this._additionsTail) this._additionsTail._nextAdded = null;
		return this.isDirty;
	}
	_insertBeforeOrAppend(before, record) {
		if (before) {
			const prev = before._prev;
			record._next = before;
			record._prev = prev;
			before._prev = record;
			if (prev) prev._next = record;
			if (before === this._mapHead) this._mapHead = record;
			this._appendAfter = before;
			return before;
		}
		if (this._appendAfter) {
			this._appendAfter._next = record;
			record._prev = this._appendAfter;
		} else this._mapHead = record;
		this._appendAfter = record;
		return null;
	}
	_getOrCreateRecordForKey(key, value) {
		if (this._records.has(key)) {
			const record = this._records.get(key);
			this._maybeAddToChanges(record, value);
			const prev = record._prev;
			const next = record._next;
			if (prev) prev._next = next;
			if (next) next._prev = prev;
			record._next = null;
			record._prev = null;
			return record;
		}
		const record = new KeyValueChangeRecord_(key);
		this._records.set(key, record);
		record.currentValue = value;
		this._addToAdditions(record);
		return record;
	}
	_reset() {
		if (this.isDirty) {
			let record;
			this._previousMapHead = this._mapHead;
			for (record = this._previousMapHead; record !== null; record = record._next) record._nextPrevious = record._next;
			for (record = this._changesHead; record !== null; record = record._nextChanged) record.previousValue = record.currentValue;
			for (record = this._additionsHead; record != null; record = record._nextAdded) record.previousValue = record.currentValue;
			this._changesHead = this._changesTail = null;
			this._additionsHead = this._additionsTail = null;
			this._removalsHead = null;
		}
	}
	_maybeAddToChanges(record, newValue) {
		if (!Object.is(newValue, record.currentValue)) {
			record.previousValue = record.currentValue;
			record.currentValue = newValue;
			this._addToChanges(record);
		}
	}
	_addToAdditions(record) {
		if (this._additionsHead === null) this._additionsHead = this._additionsTail = record;
		else {
			this._additionsTail._nextAdded = record;
			this._additionsTail = record;
		}
	}
	_addToChanges(record) {
		if (this._changesHead === null) this._changesHead = this._changesTail = record;
		else {
			this._changesTail._nextChanged = record;
			this._changesTail = record;
		}
	}
	_forEach(obj, fn) {
		if (obj instanceof Map) obj.forEach(fn);
		else Object.keys(obj).forEach((k) => fn(obj[k], k));
	}
};
var KeyValueChangeRecord_ = class {
	constructor(key) {
		_defineProperty(this, "key", void 0);
		_defineProperty(this, "previousValue", null);
		_defineProperty(this, "currentValue", null);
		_defineProperty(this, "_nextPrevious", null);
		_defineProperty(this, "_next", null);
		_defineProperty(this, "_prev", null);
		_defineProperty(this, "_nextAdded", null);
		_defineProperty(this, "_nextRemoved", null);
		_defineProperty(this, "_nextChanged", null);
		this.key = key;
	}
};
function defaultIterableDiffersFactory() {
	return new IterableDiffers([new DefaultIterableDifferFactory()]);
}
var IterableDiffers = /*#__PURE__*/ (() => {
	var _IterableDiffers;
	class IterableDiffers {
		constructor(factories) {
			_defineProperty(this, "factories", void 0);
			this.factories = factories;
		}
		static create(factories, parent) {
			if (parent != null) {
				const copied = parent.factories.slice();
				factories = factories.concat(copied);
			}
			return new IterableDiffers(factories);
		}
		static extend(factories) {
			return {
				provide: IterableDiffers,
				useFactory: () => {
					const parent = inject(IterableDiffers, {
						optional: true,
						skipSelf: true
					});
					return IterableDiffers.create(factories, parent || defaultIterableDiffersFactory());
				}
			};
		}
		find(iterable) {
			const factory = this.factories.find((f) => f.supports(iterable));
			if (factory != null) return factory;
			else throw new RuntimeError(901, false);
		}
	}
	_IterableDiffers = IterableDiffers;
	_defineProperty(IterableDiffers, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _IterableDiffers,
		providedIn: "root",
		factory: defaultIterableDiffersFactory
	}));
	return IterableDiffers;
})();
function defaultKeyValueDiffersFactory() {
	return new KeyValueDiffers([new DefaultKeyValueDifferFactory()]);
}
var KeyValueDiffers = /*#__PURE__*/ (() => {
	var _KeyValueDiffers;
	class KeyValueDiffers {
		constructor(factories) {
			_defineProperty(this, "factories", void 0);
			this.factories = factories;
		}
		static create(factories, parent) {
			if (parent) {
				const copied = parent.factories.slice();
				factories = factories.concat(copied);
			}
			return new KeyValueDiffers(factories);
		}
		static extend(factories) {
			return {
				provide: KeyValueDiffers,
				useFactory: () => {
					const parent = inject(KeyValueDiffers, {
						optional: true,
						skipSelf: true
					});
					return KeyValueDiffers.create(factories, parent || defaultKeyValueDiffersFactory());
				}
			};
		}
		find(kv) {
			const factory = this.factories.find((f) => f.supports(kv));
			if (factory) return factory;
			throw new RuntimeError(901, false);
		}
	}
	_KeyValueDiffers = KeyValueDiffers;
	_defineProperty(KeyValueDiffers, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _KeyValueDiffers,
		providedIn: "root",
		factory: defaultKeyValueDiffersFactory
	}));
	return KeyValueDiffers;
})();
var ChangeDetectorRef = /*#__PURE__*/ (() => {
	class ChangeDetectorRef {}
	_defineProperty(ChangeDetectorRef, "__NG_ELEMENT_ID__", injectChangeDetectorRef);
	return ChangeDetectorRef;
})();
function injectChangeDetectorRef(flags) {
	return createViewRef(getCurrentTNode(), getLView(), (flags & 16) === 16);
}
function createViewRef(tNode, lView, isPipe) {
	if (isComponentHost(tNode) && !isPipe) {
		const componentView = getComponentLViewByIndex(tNode.index, lView);
		return new ViewRef(componentView, componentView);
	} else if (tNode.type & 175) {
		const hostComponentView = lView[15];
		return new ViewRef(hostComponentView, lView);
	}
	return null;
}
function compileNgModuleFactory(injector, options, moduleType) {
	const moduleFactory = new NgModuleFactory(moduleType);
	return Promise.resolve(moduleFactory);
}
var PLATFORM_DESTROY_LISTENERS = /*#__PURE__*/ new InjectionToken("");
var ENABLE_ROOT_COMPONENT_BOOTSTRAP = /*#__PURE__*/ new InjectionToken("");
function isApplicationBootstrapConfig(config) {
	return !config.moduleRef;
}
function bootstrap(config) {
	const envInjector = isApplicationBootstrapConfig(config) ? config.r3Injector : config.moduleRef.injector;
	const ngZone = envInjector.get(NgZone);
	return ngZone.run(() => {
		if (isApplicationBootstrapConfig(config)) config.r3Injector.resolveInjectorInitializers();
		else config.moduleRef.resolveInjectorInitializers();
		const exceptionHandler = envInjector.get(INTERNAL_APPLICATION_ERROR_HANDLER);
		let onErrorSubscription;
		ngZone.runOutsideAngular(() => {
			onErrorSubscription = ngZone.onError.subscribe({ next: exceptionHandler });
		});
		if (isApplicationBootstrapConfig(config)) {
			const destroyListener = () => envInjector.destroy();
			const onPlatformDestroyListeners = config.platformInjector.get(PLATFORM_DESTROY_LISTENERS);
			onPlatformDestroyListeners.add(destroyListener);
			envInjector.onDestroy(() => {
				onErrorSubscription.unsubscribe();
				onPlatformDestroyListeners.delete(destroyListener);
			});
		} else {
			const destroyListener = () => config.moduleRef.destroy();
			const onPlatformDestroyListeners = config.platformInjector.get(PLATFORM_DESTROY_LISTENERS);
			onPlatformDestroyListeners.add(destroyListener);
			config.moduleRef.onDestroy(() => {
				remove(config.allPlatformModules, config.moduleRef);
				onErrorSubscription.unsubscribe();
				onPlatformDestroyListeners.delete(destroyListener);
			});
		}
		return _callAndReportToErrorHandler(exceptionHandler, ngZone, () => {
			const pendingTasks = envInjector.get(PendingTasksInternal);
			const taskId = pendingTasks.add();
			const initStatus = envInjector.get(ApplicationInitStatus);
			initStatus.runInitializers();
			return initStatus.donePromise.then(() => {
				setLocaleId(envInjector.get(LOCALE_ID, DEFAULT_LOCALE_ID) || "en-US");
				if (!envInjector.get(ENABLE_ROOT_COMPONENT_BOOTSTRAP, true)) {
					if (isApplicationBootstrapConfig(config)) return envInjector.get(ApplicationRef);
					config.allPlatformModules.push(config.moduleRef);
					return config.moduleRef;
				}
				if (isApplicationBootstrapConfig(config)) {
					const appRef = envInjector.get(ApplicationRef);
					if (config.rootComponent !== void 0) appRef.bootstrap(config.rootComponent);
					return appRef;
				} else {
					moduleBootstrapImpl?.(config.moduleRef, config.allPlatformModules);
					return config.moduleRef;
				}
			}).finally(() => void pendingTasks.remove(taskId));
		});
	});
}
var moduleBootstrapImpl;
function setModuleBootstrapImpl() {
	moduleBootstrapImpl = _moduleDoBootstrap;
}
function _moduleDoBootstrap(moduleRef, allPlatformModules) {
	const appRef = moduleRef.injector.get(ApplicationRef);
	if (moduleRef._bootstrapComponents.length > 0) moduleRef._bootstrapComponents.forEach((f) => appRef.bootstrap(f));
	else if (moduleRef.instance.ngDoBootstrap) moduleRef.instance.ngDoBootstrap(appRef);
	else throw new RuntimeError(-403, false);
	allPlatformModules.push(moduleRef);
}
function _callAndReportToErrorHandler(errorHandler, ngZone, callback) {
	try {
		const result = callback();
		if (isPromise(result)) return result.catch((e) => {
			ngZone.runOutsideAngular(() => errorHandler(e));
			throw e;
		});
		return result;
	} catch (e) {
		ngZone.runOutsideAngular(() => errorHandler(e));
		throw e;
	}
}
var PlatformRef = /*#__PURE__*/ (() => {
	var _PlatformRef;
	class PlatformRef {
		constructor(_injector) {
			_defineProperty(this, "_injector", void 0);
			_defineProperty(this, "_modules", []);
			_defineProperty(this, "_destroyListeners", []);
			_defineProperty(this, "_destroyed", false);
			this._injector = _injector;
		}
		bootstrapModuleFactory(moduleFactory, options) {
			const allAppProviders = [
				provideZonelessChangeDetectionInternal(),
				...options?.applicationProviders ?? [],
				errorHandlerEnvironmentInitializer,
				...[]
			];
			const moduleRef = createNgModuleRefWithProviders(moduleFactory.moduleType, this.injector, allAppProviders);
			setModuleBootstrapImpl();
			return bootstrap({
				moduleRef,
				allPlatformModules: this._modules,
				platformInjector: this.injector
			});
		}
		bootstrapModule(moduleType, compilerOptions = []) {
			const options = optionsReducer({}, compilerOptions);
			setModuleBootstrapImpl();
			return compileNgModuleFactory(this.injector, options, moduleType).then((moduleFactory) => this.bootstrapModuleFactory(moduleFactory, options));
		}
		onDestroy(callback) {
			this._destroyListeners.push(callback);
		}
		get injector() {
			return this._injector;
		}
		destroy() {
			if (this._destroyed) throw new RuntimeError(404, false);
			this._modules.slice().forEach((module) => module.destroy());
			this._destroyListeners.forEach((listener) => listener());
			const destroyListeners = this._injector.get(PLATFORM_DESTROY_LISTENERS, null);
			if (destroyListeners) {
				destroyListeners.forEach((listener) => listener());
				destroyListeners.clear();
			}
			this._destroyed = true;
		}
		get destroyed() {
			return this._destroyed;
		}
	}
	_PlatformRef = PlatformRef;
	_defineProperty(PlatformRef, "ɵfac", function PlatformRef_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _PlatformRef)(ɵɵinject(Injector));
	});
	_defineProperty(PlatformRef, "ɵprov", /*@__PURE__*/ ɵɵdefineInjectable({
		token: _PlatformRef,
		factory: _PlatformRef.ɵfac,
		providedIn: "platform"
	}));
	return PlatformRef;
})();
var _platformInjector = null;
function createPlatform(injector) {
	if (getPlatform()) throw new RuntimeError(400, false);
	publishSignalConfiguration();
	_platformInjector = null;
	const platform = injector.get(PlatformRef);
	runPlatformInitializers(injector);
	return platform;
}
function createPlatformFactory(parentPlatformFactory, name, providers = []) {
	const desc = `Platform: ${name}`;
	const marker = new InjectionToken(desc);
	return (extraProviders = []) => {
		let platform = getPlatform();
		if (!platform) {
			const platformProviders = [
				...providers,
				...extraProviders,
				{
					provide: marker,
					useValue: true
				}
			];
			platform = parentPlatformFactory?.(platformProviders) ?? createPlatform(createPlatformInjector(platformProviders, desc));
		}
		return platform;
	};
}
function createPlatformInjector(providers = [], name) {
	return Injector.create({
		name,
		providers: [
			{
				provide: INJECTOR_SCOPE,
				useValue: "platform"
			},
			{
				provide: PLATFORM_DESTROY_LISTENERS,
				useValue: /* @__PURE__ */ new Set([() => _platformInjector = null])
			},
			...providers
		]
	});
}
function getPlatform() {
	return null;
}
function createOrReusePlatformInjector(providers = []) {
	if (_platformInjector) return _platformInjector;
	const injector = createPlatformInjector(providers);
	publishSignalConfiguration();
	runPlatformInitializers(injector);
	return injector;
}
function runPlatformInitializers(injector) {
	const inits = injector.get(PLATFORM_INITIALIZER, null);
	runInInjectionContext(injector, () => {
		inits?.forEach((init) => init());
	});
}
function internalCreateApplication(config) {
	const { rootComponent, appProviders, platformProviders, platformRef } = config;
	profiler(ProfilerEvent.BootstrapApplicationStart);
	if (!platformRef) throw new RuntimeError(-401, false);
	try {
		const platformInjector = platformRef?.injector ?? createOrReusePlatformInjector(platformProviders);
		return bootstrap({
			r3Injector: new EnvironmentNgModuleRefAdapter({
				providers: [
					provideZonelessChangeDetectionInternal(),
					errorHandlerEnvironmentInitializer,
					...[],
					...appProviders || []
				],
				parent: platformInjector,
				debugName: "",
				runEnvironmentInitializers: false
			}).injector,
			platformInjector,
			rootComponent
		});
	} catch (e) {
		return Promise.reject(e);
	} finally {
		profiler(ProfilerEvent.BootstrapApplicationEnd);
	}
}
var SerializedViewCollection = class {
	constructor() {
		_defineProperty(this, "views", []);
		_defineProperty(this, "indexByContent", /* @__PURE__ */ new Map());
	}
	add(serializedView) {
		const viewAsString = JSON.stringify(serializedView);
		if (!this.indexByContent.has(viewAsString)) {
			const index = this.views.length;
			this.views.push(serializedView);
			this.indexByContent.set(viewAsString, index);
			return index;
		}
		return this.indexByContent.get(viewAsString);
	}
	getAll() {
		return this.views;
	}
};
var tViewSsrId = 0;
function getSsrId(tView) {
	if (!tView.ssrId) tView.ssrId = `t${tViewSsrId++}`;
	return tView.ssrId;
}
function calcNumRootNodes(tView, lView, tNode) {
	const rootNodes = [];
	collectNativeNodes(tView, lView, tNode, rootNodes);
	return rootNodes.length;
}
function calcNumRootNodesInLContainer(lContainer) {
	const rootNodes = [];
	collectNativeNodesInLContainer(lContainer, rootNodes);
	return rootNodes.length;
}
function annotateComponentLViewForHydration(lView, context) {
	const hostElement = lView[0];
	if (hostElement && !hostElement.hasAttribute("ngSkipHydration")) return annotateHostElementForHydration(hostElement, lView, null, context);
	return null;
}
function annotateLContainerForHydration(lContainer, context) {
	const componentLView = unwrapLView(lContainer[0]);
	const componentLViewNghIndex = annotateComponentLViewForHydration(componentLView, context);
	if (componentLViewNghIndex === null) return;
	const hostElement = unwrapRNode(componentLView[0]);
	const rootLView = lContainer[3];
	const rootLViewNghIndex = annotateHostElementForHydration(hostElement, rootLView, null, context);
	const renderer = componentLView[11];
	const finalIndex = `${componentLViewNghIndex}|${rootLViewNghIndex}`;
	renderer.setAttribute(hostElement, "ngh", finalIndex);
}
function annotateForHydration(appRef, doc) {
	const injector = appRef.injector;
	const isI18nHydrationEnabledVal = isI18nHydrationEnabled(injector);
	const isIncrementalHydrationEnabledVal = isIncrementalHydrationEnabled(injector);
	const serializedViewCollection = new SerializedViewCollection();
	const corruptedTextNodes = /* @__PURE__ */ new Map();
	const viewRefs = appRef._views;
	const shouldReplayEvents = injector.get(IS_EVENT_REPLAY_ENABLED, false);
	const eventTypesToReplay = {
		regular: /* @__PURE__ */ new Set(),
		capture: /* @__PURE__ */ new Set()
	};
	const deferBlocks = /* @__PURE__ */ new Map();
	appRef.injector.get(APP_ID);
	for (const viewRef of viewRefs) {
		const lNode = getLNodeForHydration(viewRef);
		if (lNode !== null) {
			const context = {
				serializedViewCollection,
				corruptedTextNodes,
				isI18nHydrationEnabled: isI18nHydrationEnabledVal,
				isIncrementalHydrationEnabled: isIncrementalHydrationEnabledVal,
				i18nChildren: /* @__PURE__ */ new Map(),
				eventTypesToReplay,
				shouldReplayEvents,
				deferBlocks
			};
			if (isLContainer(lNode)) annotateLContainerForHydration(lNode, context);
			else annotateComponentLViewForHydration(lNode, context);
			insertCorruptedTextNodeMarkers(corruptedTextNodes, doc);
		}
	}
	const serializedViews = serializedViewCollection.getAll();
	const transferState = injector.get(TransferState);
	transferState.set(NGH_DATA_KEY, serializedViews);
	if (deferBlocks.size > 0) {
		const blocks = {};
		for (const [id, info] of deferBlocks.entries()) blocks[id] = info;
		transferState.set(NGH_DEFER_BLOCKS_KEY, blocks);
	}
	return eventTypesToReplay;
}
function serializeLContainer(lContainer, tNode, lView, parentDeferBlockId, context) {
	const views = [];
	let lastViewAsString = "";
	for (let i = 10; i < lContainer.length; i++) {
		let childLView = lContainer[i];
		let template;
		let numRootNodes;
		let serializedView;
		if (isRootView(childLView)) {
			childLView = childLView[27];
			if (isLContainer(childLView)) {
				numRootNodes = calcNumRootNodesInLContainer(childLView) + 2;
				annotateLContainerForHydration(childLView, context);
				const componentLView = unwrapLView(childLView[0]);
				serializedView = {
					["i"]: componentLView[1].ssrId,
					["r"]: numRootNodes
				};
			}
		}
		if (!serializedView) {
			const childTView = childLView[1];
			if (childTView.type === 1) {
				template = childTView.ssrId;
				numRootNodes = 1;
			} else {
				template = getSsrId(childTView);
				numRootNodes = calcNumRootNodes(childTView, childLView, childTView.firstChild);
			}
			serializedView = {
				["i"]: template,
				["r"]: numRootNodes
			};
			let isHydrateNeverBlock = false;
			if (isDeferBlock(lView[1], tNode)) {
				const lDetails = getLDeferBlockDetails(lView, tNode);
				const tDetails = getTDeferBlockDetails(lView[1], tNode);
				if (context.isIncrementalHydrationEnabled && tDetails.hydrateTriggers !== null) {
					const deferBlockId = `d${context.deferBlocks.size}`;
					if (tDetails.hydrateTriggers.has(7)) isHydrateNeverBlock = true;
					let rootNodes = [];
					collectNativeNodesInLContainer(lContainer, rootNodes);
					const deferBlockInfo = {
						["r"]: rootNodes.length,
						["s"]: lDetails[1]
					};
					const serializedTriggers = serializeHydrateTriggers(tDetails.hydrateTriggers);
					if (serializedTriggers.length > 0) deferBlockInfo["t"] = serializedTriggers;
					if (parentDeferBlockId !== null) deferBlockInfo["p"] = parentDeferBlockId;
					context.deferBlocks.set(deferBlockId, deferBlockInfo);
					const node = unwrapRNode(lContainer);
					if (node !== void 0) {
						if (node.nodeType === Node.COMMENT_NODE) annotateDeferBlockAnchorForHydration(node, deferBlockId);
					} else annotateDeferBlockAnchorForHydration(node, deferBlockId);
					if (!isHydrateNeverBlock) annotateDeferBlockRootNodesWithJsAction(tDetails, rootNodes, deferBlockId, context);
					parentDeferBlockId = deferBlockId;
					serializedView["di"] = deferBlockId;
				}
				serializedView["s"] = lDetails[1];
			}
			if (!isHydrateNeverBlock) {
				const childHostElement = unwrapRNode(childLView[0]);
				if (childLView[1].type !== 1 || childHostElement === null || !childHostElement.hasAttribute("ngSkipHydration")) Object.assign(serializedView, serializeLView(lContainer[i], parentDeferBlockId, context));
			}
		}
		const currentViewAsString = JSON.stringify(serializedView);
		if (views.length > 0 && currentViewAsString === lastViewAsString) {
			const previousView = views[views.length - 1];
			previousView["x"] ?? (previousView["x"] = 1);
			previousView["x"]++;
		} else {
			lastViewAsString = currentViewAsString;
			views.push(serializedView);
		}
	}
	return views;
}
function serializeHydrateTriggers(triggerMap) {
	const serializableDeferBlockTrigger = /* @__PURE__ */ new Set([
		0,
		1,
		2,
		5
	]);
	let triggers = [];
	for (let [trigger, details] of triggerMap) if (serializableDeferBlockTrigger.has(trigger)) {
		if (details === null) triggers.push(trigger);
		else if (details.type === 5) triggers.push({
			trigger,
			delay: details.delay
		});
		else triggers.push({
			trigger,
			intersectionObserverOptions: details.intersectionObserverOptions
		});
	}
	return triggers;
}
function appendSerializedNodePath(ngh, tNode, lView, excludedParentNodes) {
	var _ngh$NODES;
	const noOffsetIndex = tNode.index - 27;
	ngh["n"] ?? (ngh["n"] = {});
	(_ngh$NODES = ngh["n"])[noOffsetIndex] ?? (_ngh$NODES[noOffsetIndex] = calcPathForNode(tNode, lView, excludedParentNodes));
}
function appendDisconnectedNodeIndex(ngh, tNodeOrNoOffsetIndex) {
	const noOffsetIndex = typeof tNodeOrNoOffsetIndex === "number" ? tNodeOrNoOffsetIndex : tNodeOrNoOffsetIndex.index - 27;
	ngh["d"] ?? (ngh["d"] = []);
	if (!ngh["d"].includes(noOffsetIndex)) ngh["d"].push(noOffsetIndex);
}
function serializeLView(lView, parentDeferBlockId = null, context) {
	const ngh = {};
	const tView = lView[1];
	const i18nChildren = getOrComputeI18nChildren(tView, context);
	const nativeElementsToEventTypes = context.shouldReplayEvents ? collectDomEventsInfo(tView, lView, context.eventTypesToReplay) : null;
	for (let i = 27; i < tView.bindingStartIndex; i++) {
		const tNode = tView.data[i];
		const noOffsetIndex = i - 27;
		const i18nData = trySerializeI18nBlock(lView, i, context);
		if (i18nData) {
			ngh["l"] ?? (ngh["l"] = {});
			ngh["l"][noOffsetIndex] = i18nData.caseQueue;
			for (const nodeNoOffsetIndex of i18nData.disconnectedNodes) appendDisconnectedNodeIndex(ngh, nodeNoOffsetIndex);
			for (const nodeNoOffsetIndex of i18nData.disjointNodes) {
				const tNode = tView.data[nodeNoOffsetIndex + 27];
				appendSerializedNodePath(ngh, tNode, lView, i18nChildren);
			}
			continue;
		}
		if (!isTNodeShape(tNode)) continue;
		if (isDetachedByI18n(tNode)) continue;
		if (isLContainer(lView[i]) && tNode.tView) {
			ngh["t"] ?? (ngh["t"] = {});
			ngh["t"][noOffsetIndex] = getSsrId(tNode.tView);
		}
		if (isDisconnectedNode(tNode, lView) && isContentProjectedNode(tNode)) {
			appendDisconnectedNodeIndex(ngh, tNode);
			continue;
		}
		if (Array.isArray(tNode.projection)) for (const projectionHeadTNode of tNode.projection) {
			if (!projectionHeadTNode) continue;
			if (!Array.isArray(projectionHeadTNode)) {
				if (!isProjectionTNode(projectionHeadTNode) && !isInSkipHydrationBlock(projectionHeadTNode)) {
					if (isDisconnectedNode(projectionHeadTNode, lView)) appendDisconnectedNodeIndex(ngh, projectionHeadTNode);
					else appendSerializedNodePath(ngh, projectionHeadTNode, lView, i18nChildren);
				}
			} else throw unsupportedProjectionOfDomNodes(unwrapRNode(lView[i]));
		}
		conditionallyAnnotateNodePath(ngh, tNode, lView, i18nChildren);
		if (isLContainer(lView[i])) {
			const hostNode = lView[i][0];
			if (Array.isArray(hostNode)) {
				const targetNode = unwrapRNode(hostNode);
				if (!targetNode.hasAttribute("ngSkipHydration")) annotateHostElementForHydration(targetNode, hostNode, parentDeferBlockId, context);
			}
			ngh["c"] ?? (ngh["c"] = {});
			ngh["c"][noOffsetIndex] = serializeLContainer(lView[i], tNode, lView, parentDeferBlockId, context);
		} else if (Array.isArray(lView[i]) && !isLetDeclaration(tNode)) {
			const targetNode = unwrapRNode(lView[i][0]);
			if (!targetNode.hasAttribute("ngSkipHydration")) annotateHostElementForHydration(targetNode, lView[i], parentDeferBlockId, context);
		} else if (tNode.type & 8) {
			ngh["e"] ?? (ngh["e"] = {});
			ngh["e"][noOffsetIndex] = calcNumRootNodes(tView, lView, tNode.child);
		} else if (tNode.type & 144) {
			let nextTNode = tNode.next;
			while (nextTNode !== null && nextTNode.type & 144) nextTNode = nextTNode.next;
			if (nextTNode && !isInSkipHydrationBlock(nextTNode)) appendSerializedNodePath(ngh, nextTNode, lView, i18nChildren);
		} else if (tNode.type & 1) processTextNodeBeforeSerialization(context, unwrapRNode(lView[i]));
		if (nativeElementsToEventTypes && tNode.type & 2) {
			const nativeElement = unwrapRNode(lView[i]);
			if (nativeElementsToEventTypes.has(nativeElement)) setJSActionAttributes(nativeElement, nativeElementsToEventTypes.get(nativeElement), parentDeferBlockId);
		}
	}
	return ngh;
}
function conditionallyAnnotateNodePath(ngh, tNode, lView, excludedParentNodes) {
	if (isProjectionTNode(tNode)) return;
	if (tNode.projectionNext && tNode.projectionNext !== tNode.next && !isInSkipHydrationBlock(tNode.projectionNext)) appendSerializedNodePath(ngh, tNode.projectionNext, lView, excludedParentNodes);
	if (tNode.prev === null && tNode.parent !== null && isDisconnectedNode(tNode.parent, lView) && !isDisconnectedNode(tNode, lView)) appendSerializedNodePath(ngh, tNode, lView, excludedParentNodes);
}
function componentUsesShadowDomEncapsulation(lView) {
	const instance = lView[8];
	if (!instance?.constructor) return false;
	const def = getComponentDef(instance.constructor);
	return def?.encapsulation === ViewEncapsulation.ShadowDom || def?.encapsulation === ViewEncapsulation.ExperimentalIsolatedShadowDom;
}
function annotateHostElementForHydration(element, lView, parentDeferBlockId, context) {
	const renderer = lView[11];
	if (hasI18n(lView) && !isI18nHydrationSupportEnabled() || componentUsesShadowDomEncapsulation(lView)) {
		renderer.setAttribute(element, SKIP_HYDRATION_ATTR_NAME, "");
		return null;
	} else {
		const ngh = serializeLView(lView, parentDeferBlockId, context);
		const index = context.serializedViewCollection.add(ngh);
		renderer.setAttribute(element, "ngh", index.toString());
		return index;
	}
}
function annotateDeferBlockAnchorForHydration(comment, deferBlockId) {
	comment.textContent = `ngh=${deferBlockId}`;
}
function insertCorruptedTextNodeMarkers(corruptedTextNodes, doc) {
	for (const [textNode, marker] of corruptedTextNodes) textNode.after(doc.createComment(marker));
}
function isContentProjectedNode(tNode) {
	let currentTNode = tNode;
	while (currentTNode != null) {
		if (isComponentHost(currentTNode)) return true;
		currentTNode = currentTNode.parent;
	}
	return false;
}
function annotateDeferBlockRootNodesWithJsAction(tDetails, rootNodes, parentDeferBlockId, context) {
	const actionList = convertHydrateTriggersToJsAction(tDetails.hydrateTriggers);
	for (let et of actionList) context.eventTypesToReplay.regular.add(et);
	if (actionList.length > 0) {
		const elementNodes = rootNodes.filter((rn) => rn.nodeType === Node.ELEMENT_NODE);
		for (let rNode of elementNodes) setJSActionAttributes(rNode, actionList, parentDeferBlockId);
	}
}
var PERFORMANCE_MARK_PREFIX = "🅰️";
var enablePerfLogging = false;
function startMeasuring(label) {
	if (!enablePerfLogging) return;
	const { startLabel } = labels(label);
	performance.mark(startLabel);
}
function stopMeasuring(label) {
	if (!enablePerfLogging) return;
	const { startLabel, labelName, endLabel } = labels(label);
	performance.mark(endLabel);
	performance.measure(labelName, startLabel, endLabel);
	performance.clearMarks(startLabel);
	performance.clearMarks(endLabel);
}
function labels(label) {
	const labelName = `${PERFORMANCE_MARK_PREFIX}:${label}`;
	return {
		labelName,
		startLabel: `start:${labelName}`,
		endLabel: `end:${labelName}`
	};
}
function booleanAttribute(value) {
	return typeof value === "boolean" ? value : value != null && value !== "false";
}
var platformCore = /*#__PURE__*/ createPlatformFactory(null, "core", []);
function enableProdMode() {}
//#endregion
//#region node_modules/.pnpm/@angular+common@22.1.5_@angular+core@22.1.5_@angular+compiler@22.1.5_rxjs@7.8.2_zone.js@0.15.1__rxjs@7.8.2/node_modules/@angular/common/fesm2022/_platform_location-chunk.mjs
/**
* @license Angular v22.1.5
* (c) 2010-2026 Google LLC. https://angular.dev/
* License: MIT
*/
var _DOM = null;
function getDOM() {
	return _DOM;
}
function setRootDomAdapter(adapter) {
	_DOM ?? (_DOM = adapter);
}
var DomAdapter = class {};
var PlatformLocation = /*#__PURE__*/ (() => {
	var _PlatformLocation;
	class PlatformLocation {
		historyGo(relativePosition) {
			throw new Error("");
		}
	}
	_PlatformLocation = PlatformLocation;
	_defineProperty(PlatformLocation, "ɵfac", function PlatformLocation_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _PlatformLocation)();
	});
	_defineProperty(PlatformLocation, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _PlatformLocation,
		factory: () => (() => inject(BrowserPlatformLocation))(),
		providedIn: "platform"
	}));
	return PlatformLocation;
})();
var BrowserPlatformLocation = /*#__PURE__*/ (() => {
	var _BrowserPlatformLocation;
	class BrowserPlatformLocation extends PlatformLocation {
		constructor() {
			super();
			_defineProperty(this, "_location", void 0);
			_defineProperty(this, "_history", void 0);
			_defineProperty(this, "_doc", inject(DOCUMENT$1));
			this._location = window.location;
			this._history = window.history;
		}
		getBaseHrefFromDOM() {
			return getDOM().getBaseHref(this._doc);
		}
		onPopState(fn) {
			const window = getDOM().getGlobalEventTarget(this._doc, "window");
			window.addEventListener("popstate", fn, false);
			return () => window.removeEventListener("popstate", fn);
		}
		onHashChange(fn) {
			const window = getDOM().getGlobalEventTarget(this._doc, "window");
			window.addEventListener("hashchange", fn, false);
			return () => window.removeEventListener("hashchange", fn);
		}
		get href() {
			return this._location.href;
		}
		get protocol() {
			return this._location.protocol;
		}
		get hostname() {
			return this._location.hostname;
		}
		get port() {
			return this._location.port;
		}
		get pathname() {
			return this._location.pathname;
		}
		get search() {
			return this._location.search;
		}
		get hash() {
			return this._location.hash;
		}
		set pathname(newPath) {
			this._location.pathname = newPath;
		}
		pushState(state, title, url) {
			this._history.pushState(state, title, url);
		}
		replaceState(state, title, url) {
			this._history.replaceState(state, title, url);
		}
		forward() {
			this._history.forward();
		}
		back() {
			this._history.back();
		}
		historyGo(relativePosition = 0) {
			this._history.go(relativePosition);
		}
		getState() {
			return this._history.state;
		}
	}
	_BrowserPlatformLocation = BrowserPlatformLocation;
	_defineProperty(BrowserPlatformLocation, "ɵfac", function BrowserPlatformLocation_Factory(__ngFactoryType__) {
		return new (__ngFactoryType__ || _BrowserPlatformLocation)();
	});
	_defineProperty(BrowserPlatformLocation, "ɵprov", /* @__PURE__ */ ɵɵdefineInjectable({
		token: _BrowserPlatformLocation,
		factory: () => (() => new _BrowserPlatformLocation())(),
		providedIn: "platform"
	}));
	return BrowserPlatformLocation;
})();
//#endregion
export { createNgModule as $, ɵɵsanitizeUrl as $t, Compiler as A, TransferState as An, ɵɵelementContainerEnd as At, RendererFactory2 as B, signal as Bn, ɵɵprojection as Bt, withIncrementalHydration as C, Injector as Cn, ɵɵdirectiveInject as Ct, untracked as D, PendingTasks as Dn, ɵɵdomListener as Dt, linkedSignal as E, PLATFORM_INITIALIZER as En, ɵɵdomElementStart as Et, LOCALE_ID as F, isInjectable as Fn, ɵɵgetInheritedFactory as Ft, TemplateRef as G, ɵɵrestoreView as Gn, ɵɵpureFunction2 as Gt, SHARED_STYLES_HOST as H, ɵɵdefineInjector as Hn, ɵɵproperty as Ht, LocaleDataIndex as I, makeEnvironmentProviders as In, ɵɵinjectAttribute as It, ViewContainerRef as J, ɵɵreference as Jt, Testability as K, _defineProperty as Kn, ɵɵpureFunction4 as Kt, NgModuleFactory$1 as L, makeStateKey as Ln, ɵɵlistener as Lt, DEFAULT_CURRENCY_CODE as M, formatRuntimeError as Mn, ɵɵelementEnd as Mt, ElementRef as N, forwardRef as Nn, ɵɵelementStart as Nt, APP_BOOTSTRAP_LISTENER as O, PendingTasksInternal as On, ɵɵelement as Ot, IS_HYDRATION_DOM_REUSE_ENABLED as P, inject as Pn, ɵɵgetCurrentView as Pt, createEnvironmentInjector as Q, ɵɵrepeaterTrackByIndex as Qt, NgModuleRef$1 as R, provideBrowserGlobalErrorListeners as Rn, ɵɵloadQuery as Rt, withEventReplay as S, InjectionToken as Sn, ɵɵdefineService as St, computed as T, PLATFORM_ID as Tn, ɵɵdomElementEnd as Tt, SSR_CONTENT_INTEGRITY_MARKER as U, ɵɵinject as Un, ɵɵpureFunction0 as Ut, RendererStyleFlags2 as V, ɵɵdefineInjectable as Vn, ɵɵprojectionDef as Vt, TESTABILITY as W, ɵɵresetView as Wn, ɵɵpureFunction1 as Wt, afterNextRender as X, ɵɵrepeaterCreate as Xt, ViewEncapsulation as Y, ɵɵrepeater as Yt, allLeavingAnimations as Z, ɵɵrepeaterTrackByIdentity as Zt, output as _, EnvironmentInjector as _n, ɵɵcontrolCreate as _t, ChangeDetectorRef as a, ɵɵtextInterpolate as an, setDocument as at, stopMeasuring as b, INJECTOR_SCOPE as bn, ɵɵdefineNgModule as bt, KeyValueDiffers as c, ɵɵtwoWayBindingSet as cn, ɵɵNgOnChangesFeature as ct, createPlatformFactory as d, ɵɵviewQuery as dn, ɵɵattribute as dt, ɵɵsanitizeUrlOrResourceUrl as en, findLocaleData as et, enableProdMode as f, APP_ID as fn, ɵɵclassMap as ft, mergeApplicationConfig as g, ENVIRONMENT_INITIALIZER as gn, ɵɵcontrol as gt, maybeUnwrapDefaultExport as h, DestroyRef as hn, ɵɵconditionalCreate as ht, setRootDomAdapter as i, ɵɵtext as in, performanceMarkFeature as it, Console as j, effect as jn, ɵɵelementContainerStart as jt, ApplicationRef as k, RuntimeError as kn, ɵɵelementContainer as kt, annotateForHydration as l, ɵɵtwoWayListener as ln, ɵɵProvidersFeature as lt, internalCreateApplication as m, DOCUMENT$1 as mn, ɵɵconditional as mt, PlatformLocation as n, ɵɵtemplate as nn, isPromise as nt, HostAttributeToken as o, ɵɵtextInterpolate1 as on, ɵɵControlFeature as ot, input as p, CSP_NONCE as pn, ɵɵclassProp as pt, TracingService as q, ɵɵqueryRefresh as qt, getDOM as r, ɵɵtemplateRefExtractor as rn, isSubscribable as rt, IterableDiffers as s, ɵɵtextInterpolate2 as sn, ɵɵInheritDefinitionFeature as st, DomAdapter as t, ɵɵstyleProp as tn, getLocalePluralCase as tt, booleanAttribute as u, ɵɵtwoWayProperty as un, ɵɵadvance as ut, platformCore as v, ErrorHandler as vn, ɵɵdefineComponent as vt, CACHE_ACTIVE as w, NgZone as wn, ɵɵdomElement as wt, withDomHydration as x, INTERNAL_APPLICATION_ERROR_HANDLER as xn, ɵɵdefinePipe as xt, startMeasuring as y, EventEmitter as yn, ɵɵdefineDirective as yt, Renderer2 as z, runInInjectionContext as zn, ɵɵnextContext as zt };
