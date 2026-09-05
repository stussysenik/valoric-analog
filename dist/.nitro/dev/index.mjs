import process from 'node:process';globalThis._importMeta_={url:import.meta.url,env:process.env};import { tmpdir } from 'node:os';
import destr from 'file:///data/valoric-analog/node_modules/.pnpm/destr@2.0.5/node_modules/destr/dist/index.mjs';
import { defineEventHandler, handleCacheHeaders, splitCookiesString, createEvent, fetchWithEvent, isEvent, eventHandler, setHeaders, createError, sendRedirect, proxyRequest, getRequestURL, getRequestHeader, getResponseHeader, getRequestHeaders, setResponseHeaders, setResponseStatus, send, removeResponseHeader, appendResponseHeader, setResponseHeader, createApp, createRouter as createRouter$1, toNodeListener, lazyEventHandler, getRouterParam, readBody, getQuery as getQuery$1 } from 'file:///data/valoric-analog/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import { createHooks } from 'file:///data/valoric-analog/node_modules/.pnpm/hookable@5.5.3/node_modules/hookable/dist/index.mjs';
import { createFetch, Headers as Headers$1 } from 'file:///data/valoric-analog/node_modules/.pnpm/ofetch@1.5.1/node_modules/ofetch/dist/node.mjs';
import { fetchNodeRequestHandler, callNodeRequestHandler } from 'file:///data/valoric-analog/node_modules/.pnpm/node-mock-http@1.0.5/node_modules/node-mock-http/dist/index.mjs';
import { parseURL, withoutBase, joinURL, getQuery, withQuery, decodePath, withLeadingSlash, withoutTrailingSlash } from 'file:///data/valoric-analog/node_modules/.pnpm/ufo@1.6.4/node_modules/ufo/dist/index.mjs';
import { createStorage, prefixStorage } from 'file:///data/valoric-analog/node_modules/.pnpm/unstorage@1.17.5_db0@0.3.4_ioredis@5.11.1/node_modules/unstorage/dist/index.mjs';
import unstorage_47drivers_47fs from 'file:///data/valoric-analog/node_modules/.pnpm/unstorage@1.17.5_db0@0.3.4_ioredis@5.11.1/node_modules/unstorage/drivers/fs.mjs';
import { digest } from 'file:///data/valoric-analog/node_modules/.pnpm/ohash@2.0.12/node_modules/ohash/dist/index.mjs';
import { klona } from 'file:///data/valoric-analog/node_modules/.pnpm/klona@2.0.6/node_modules/klona/dist/index.mjs';
import defu, { defuFn } from 'file:///data/valoric-analog/node_modules/.pnpm/defu@6.1.7/node_modules/defu/dist/defu.mjs';
import { snakeCase } from 'file:///data/valoric-analog/node_modules/.pnpm/scule@1.3.0/node_modules/scule/dist/index.mjs';
import { getContext } from 'file:///data/valoric-analog/node_modules/.pnpm/unctx@2.5.0/node_modules/unctx/dist/index.mjs';
import { toRouteMatcher, createRouter } from 'file:///data/valoric-analog/node_modules/.pnpm/radix3@1.1.2/node_modules/radix3/dist/index.mjs';
import { readFile } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
import consola from 'file:///data/valoric-analog/node_modules/.pnpm/consola@3.4.2/node_modules/consola/dist/index.mjs';
import { ErrorParser } from 'file:///data/valoric-analog/node_modules/.pnpm/youch-core@0.3.3/node_modules/youch-core/build/index.js';
import { Youch } from 'file:///data/valoric-analog/node_modules/.pnpm/youch@4.1.1/node_modules/youch/build/index.js';
import { SourceMapConsumer } from 'file:///data/valoric-analog/node_modules/.pnpm/source-map@0.7.6/node_modules/source-map/source-map.js';
import { promises, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname as dirname$1, resolve as resolve$1 } from 'file:///data/valoric-analog/node_modules/.pnpm/pathe@2.0.3/node_modules/pathe/dist/index.mjs';
import { Server } from 'node:http';
import nodeCrypto from 'node:crypto';
import { parentPort, threadId } from 'node:worker_threads';
import { getCell, valToStr, resolveSlot, fold } from 'file:///data/valoric-analog/packages/kernel/dist/runtime.js';
import { NodeKind, ValKind, Dir, Cols, SpaceRank, Role, tyRec, tyStr, cell, tyList, list, rec, str, edge, Slot, child, stack, text, each, input, button } from 'file:///data/valoric-analog/packages/kernel/dist/ir.js';
import { parseIntent } from 'file:///data/valoric-analog/packages/kernel/dist/parser.js';
import { DatabaseSync } from 'node:sqlite';

const serverAssets = [{"baseName":"server","dir":"/data/valoric-analog/src/server/assets"}];

const assets$1 = createStorage();

for (const asset of serverAssets) {
  assets$1.mount(asset.baseName, unstorage_47drivers_47fs({ base: asset.dir, ignore: (asset?.ignore || []) }));
}

const storage = createStorage({});

storage.mount('/assets', assets$1);

storage.mount('root', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"/data/valoric-analog"}));
storage.mount('src', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"/data/valoric-analog/src/server"}));
storage.mount('build', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"/data/valoric-analog/dist/.nitro"}));
storage.mount('cache', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"/data/valoric-analog/dist/.nitro/cache"}));
storage.mount('data', unstorage_47drivers_47fs({"driver":"fs","base":"/data/valoric-analog/.data/kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage, base) : storage;
}

const Hasher = /* @__PURE__ */ (() => {
  class Hasher2 {
    buff = "";
    #context = /* @__PURE__ */ new Map();
    write(str) {
      this.buff += str;
    }
    dispatch(value) {
      const type = value === null ? "null" : typeof value;
      return this[type](value);
    }
    object(object) {
      if (object && typeof object.toJSON === "function") {
        return this.object(object.toJSON());
      }
      const objString = Object.prototype.toString.call(object);
      let objType = "";
      const objectLength = objString.length;
      objType = objectLength < 10 ? "unknown:[" + objString + "]" : objString.slice(8, objectLength - 1);
      objType = objType.toLowerCase();
      let objectNumber = null;
      if ((objectNumber = this.#context.get(object)) === void 0) {
        this.#context.set(object, this.#context.size);
      } else {
        return this.dispatch("[CIRCULAR:" + objectNumber + "]");
      }
      if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
        this.write("buffer:");
        return this.write(object.toString("utf8"));
      }
      if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
        if (this[objType]) {
          this[objType](object);
        } else {
          this.unknown(object, objType);
        }
      } else {
        const keys = Object.keys(object).sort();
        const extraKeys = [];
        this.write("object:" + (keys.length + extraKeys.length) + ":");
        const dispatchForKey = (key) => {
          this.dispatch(key);
          this.write(":");
          this.dispatch(object[key]);
          this.write(",");
        };
        for (const key of keys) {
          dispatchForKey(key);
        }
        for (const key of extraKeys) {
          dispatchForKey(key);
        }
      }
    }
    array(arr, unordered) {
      unordered = unordered === void 0 ? false : unordered;
      this.write("array:" + arr.length + ":");
      if (!unordered || arr.length <= 1) {
        for (const entry of arr) {
          this.dispatch(entry);
        }
        return;
      }
      const contextAdditions = /* @__PURE__ */ new Map();
      const entries = arr.map((entry) => {
        const hasher = new Hasher2();
        hasher.dispatch(entry);
        for (const [key, value] of hasher.#context) {
          contextAdditions.set(key, value);
        }
        return hasher.toString();
      });
      this.#context = contextAdditions;
      entries.sort();
      return this.array(entries, false);
    }
    date(date) {
      return this.write("date:" + date.toJSON());
    }
    symbol(sym) {
      return this.write("symbol:" + sym.toString());
    }
    unknown(value, type) {
      this.write(type);
      if (!value) {
        return;
      }
      this.write(":");
      if (value && typeof value.entries === "function") {
        return this.array(
          [...value.entries()],
          true
          /* ordered */
        );
      }
    }
    error(err) {
      return this.write("error:" + err.toString());
    }
    boolean(bool) {
      return this.write("bool:" + bool);
    }
    string(string) {
      this.write("string:" + string.length + ":");
      this.write(string);
    }
    function(fn) {
      this.write("fn:");
      if (isNativeFunction(fn)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(fn.toString());
      }
    }
    number(number) {
      return this.write("number:" + number);
    }
    null() {
      return this.write("Null");
    }
    undefined() {
      return this.write("Undefined");
    }
    regexp(regex) {
      return this.write("regex:" + regex.toString());
    }
    arraybuffer(arr) {
      this.write("arraybuffer:");
      return this.dispatch(new Uint8Array(arr));
    }
    url(url) {
      return this.write("url:" + url.toString());
    }
    map(map) {
      this.write("map:");
      const arr = [...map];
      return this.array(arr, false);
    }
    set(set) {
      this.write("set:");
      const arr = [...set];
      return this.array(arr, false);
    }
    bigint(number) {
      return this.write("bigint:" + number.toString());
    }
  }
  for (const type of [
    "uint8array",
    "uint8clampedarray",
    "unt8array",
    "uint16array",
    "unt16array",
    "uint32array",
    "unt32array",
    "float32array",
    "float64array"
  ]) {
    Hasher2.prototype[type] = function(arr) {
      this.write(type + ":");
      return this.array([...arr], false);
    };
  }
  function isNativeFunction(f) {
    if (typeof f !== "function") {
      return false;
    }
    return Function.prototype.toString.call(f).slice(
      -15
      /* "[native code] }".length */
    ) === "[native code] }";
  }
  return Hasher2;
})();
function serialize(object) {
  const hasher = new Hasher();
  hasher.dispatch(object);
  return hasher.buff;
}
function hash(value) {
  return digest(typeof value === "string" ? value : serialize(value)).replace(/[-_]/g, "").slice(0, 10);
}

function defaultCacheOptions() {
  return {
    name: "_",
    base: "/cache",
    swr: true,
    maxAge: 1
  };
}
function defineCachedFunction(fn, opts = {}) {
  opts = { ...defaultCacheOptions(), ...opts };
  const pending = {};
  const group = opts.group || "nitro/functions";
  const name = opts.name || fn.name || "_";
  const integrity = opts.integrity || hash([fn, opts]);
  const validate = opts.validate || ((entry) => entry.value !== void 0);
  async function get(key, resolver, shouldInvalidateCache, event) {
    const cacheKey = [opts.base, group, name, key + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
    let entry = await useStorage().getItem(cacheKey).catch((error) => {
      console.error(`[cache] Cache read error.`, error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }) || {};
    if (typeof entry !== "object") {
      entry = {};
      const error = new Error("Malformed data read from cache.");
      console.error("[cache]", error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }
    const ttl = (opts.maxAge ?? 0) * 1e3;
    if (ttl) {
      entry.expires = Date.now() + ttl;
    }
    const expired = shouldInvalidateCache || entry.integrity !== integrity || ttl && Date.now() - (entry.mtime || 0) > ttl || validate(entry) === false;
    const _resolve = async () => {
      const isPending = pending[key];
      if (!isPending) {
        if (entry.value !== void 0 && (opts.staleMaxAge || 0) >= 0 && opts.swr === false) {
          entry.value = void 0;
          entry.integrity = void 0;
          entry.mtime = void 0;
          entry.expires = void 0;
        }
        pending[key] = Promise.resolve(resolver());
      }
      try {
        entry.value = await pending[key];
      } catch (error) {
        if (!isPending) {
          delete pending[key];
        }
        throw error;
      }
      if (!isPending) {
        entry.mtime = Date.now();
        entry.integrity = integrity;
        delete pending[key];
        if (validate(entry) !== false) {
          let setOpts;
          if (opts.maxAge && !opts.swr) {
            setOpts = { ttl: opts.maxAge };
          }
          const promise = useStorage().setItem(cacheKey, entry, setOpts).catch((error) => {
            console.error(`[cache] Cache write error.`, error);
            useNitroApp().captureError(error, { event, tags: ["cache"] });
          });
          if (event?.waitUntil) {
            event.waitUntil(promise);
          }
        }
      }
    };
    const _resolvePromise = expired ? _resolve() : Promise.resolve();
    if (entry.value === void 0) {
      await _resolvePromise;
    } else if (expired && event && event.waitUntil) {
      event.waitUntil(_resolvePromise);
    }
    if (opts.swr && validate(entry) !== false) {
      _resolvePromise.catch((error) => {
        console.error(`[cache] SWR handler error.`, error);
        useNitroApp().captureError(error, { event, tags: ["cache"] });
      });
      return entry;
    }
    return _resolvePromise.then(() => entry);
  }
  return async (...args) => {
    const shouldBypassCache = await opts.shouldBypassCache?.(...args);
    if (shouldBypassCache) {
      return fn(...args);
    }
    const key = await (opts.getKey || getKey)(...args);
    const shouldInvalidateCache = await opts.shouldInvalidateCache?.(...args);
    const entry = await get(
      key,
      () => fn(...args),
      shouldInvalidateCache,
      args[0] && isEvent(args[0]) ? args[0] : void 0
    );
    let value = entry.value;
    if (opts.transform) {
      value = await opts.transform(entry, ...args) || value;
    }
    return value;
  };
}
function cachedFunction(fn, opts = {}) {
  return defineCachedFunction(fn, opts);
}
function getKey(...args) {
  return args.length > 0 ? hash(args) : "";
}
function escapeKey(key) {
  return String(key).replace(/\W/g, "");
}
function defineCachedEventHandler(handler, opts = defaultCacheOptions()) {
  const variableHeaderNames = (opts.varies || []).filter(Boolean).map((h) => h.toLowerCase()).sort();
  const _opts = {
    ...opts,
    getKey: async (event) => {
      const customKey = await opts.getKey?.(event);
      if (customKey) {
        return escapeKey(customKey);
      }
      const _path = event.node.req.originalUrl || event.node.req.url || event.path;
      let _pathname;
      try {
        _pathname = escapeKey(decodeURI(parseURL(_path).pathname)).slice(0, 16) || "index";
      } catch {
        _pathname = "-";
      }
      const _hashedPath = `${_pathname}.${hash(_path)}`;
      const _headers = variableHeaderNames.map((header) => [header, event.node.req.headers[header]]).map(([name, value]) => `${escapeKey(name)}.${hash(value)}`);
      return [_hashedPath, ..._headers].join(":");
    },
    validate: (entry) => {
      if (!entry.value) {
        return false;
      }
      if (entry.value.code >= 400) {
        return false;
      }
      if (entry.value.body === void 0) {
        return false;
      }
      if (entry.value.headers.etag === "undefined" || entry.value.headers["last-modified"] === "undefined") {
        return false;
      }
      return true;
    },
    group: opts.group || "nitro/handlers",
    integrity: opts.integrity || hash([handler, opts])
  };
  const _cachedHandler = cachedFunction(
    async (incomingEvent) => {
      const variableHeaders = {};
      for (const header of variableHeaderNames) {
        const value = incomingEvent.node.req.headers[header];
        if (value !== void 0) {
          variableHeaders[header] = value;
        }
      }
      const reqProxy = cloneWithProxy(incomingEvent.node.req, {
        headers: variableHeaders
      });
      const resHeaders = {};
      let _resSendBody;
      const resProxy = cloneWithProxy(incomingEvent.node.res, {
        statusCode: 200,
        writableEnded: false,
        writableFinished: false,
        headersSent: false,
        closed: false,
        getHeader(name) {
          return resHeaders[name];
        },
        setHeader(name, value) {
          resHeaders[name] = value;
          return this;
        },
        getHeaderNames() {
          return Object.keys(resHeaders);
        },
        hasHeader(name) {
          return name in resHeaders;
        },
        removeHeader(name) {
          delete resHeaders[name];
        },
        getHeaders() {
          return resHeaders;
        },
        end(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2();
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return this;
        },
        write(chunk, arg2, arg3) {
          if (typeof chunk === "string") {
            _resSendBody = chunk;
          }
          if (typeof arg2 === "function") {
            arg2(void 0);
          }
          if (typeof arg3 === "function") {
            arg3();
          }
          return true;
        },
        writeHead(statusCode, headers2) {
          this.statusCode = statusCode;
          if (headers2) {
            if (Array.isArray(headers2) || typeof headers2 === "string") {
              throw new TypeError("Raw headers  is not supported.");
            }
            for (const header in headers2) {
              const value = headers2[header];
              if (value !== void 0) {
                this.setHeader(
                  header,
                  value
                );
              }
            }
          }
          return this;
        }
      });
      const event = createEvent(reqProxy, resProxy);
      event.fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: useNitroApp().localFetch
      });
      event.$fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
        fetch: globalThis.$fetch
      });
      event.waitUntil = incomingEvent.waitUntil;
      event.context = incomingEvent.context;
      event.context.cache = {
        options: _opts
      };
      const body = await handler(event) || _resSendBody;
      const headers = event.node.res.getHeaders();
      headers.etag = String(
        headers.Etag || headers.etag || `W/"${hash(body)}"`
      );
      headers["last-modified"] = String(
        headers["Last-Modified"] || headers["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString()
      );
      const cacheControl = [];
      if (opts.swr) {
        if (opts.maxAge) {
          cacheControl.push(`s-maxage=${opts.maxAge}`);
        }
        if (opts.staleMaxAge) {
          cacheControl.push(`stale-while-revalidate=${opts.staleMaxAge}`);
        } else {
          cacheControl.push("stale-while-revalidate");
        }
      } else if (opts.maxAge) {
        cacheControl.push(`max-age=${opts.maxAge}`);
      }
      if (cacheControl.length > 0) {
        headers["cache-control"] = cacheControl.join(", ");
      }
      const cacheEntry = {
        code: event.node.res.statusCode,
        headers,
        body
      };
      return cacheEntry;
    },
    _opts
  );
  return defineEventHandler(async (event) => {
    if (opts.headersOnly) {
      if (handleCacheHeaders(event, { maxAge: opts.maxAge })) {
        return;
      }
      return handler(event);
    }
    const response = await _cachedHandler(
      event
    );
    if (event.node.res.headersSent || event.node.res.writableEnded) {
      return response.body;
    }
    if (handleCacheHeaders(event, {
      modifiedTime: new Date(response.headers["last-modified"]),
      etag: response.headers.etag,
      maxAge: opts.maxAge
    })) {
      return;
    }
    event.node.res.statusCode = response.code;
    for (const name in response.headers) {
      const value = response.headers[name];
      if (name === "set-cookie") {
        event.node.res.appendHeader(
          name,
          splitCookiesString(value)
        );
      } else {
        if (value !== void 0) {
          event.node.res.setHeader(name, value);
        }
      }
    }
    return response.body;
  });
}
function cloneWithProxy(obj, overrides) {
  return new Proxy(obj, {
    get(target, property, receiver) {
      if (property in overrides) {
        return overrides[property];
      }
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      if (property in overrides) {
        overrides[property] = value;
        return true;
      }
      return Reflect.set(target, property, value, receiver);
    }
  });
}
const cachedEventHandler = defineCachedEventHandler;

const inlineAppConfig = {};



const appConfig = defuFn(inlineAppConfig);

function getEnv(key, opts) {
  const envKey = snakeCase(key).toUpperCase();
  return destr(
    process.env[opts.prefix + envKey] ?? process.env[opts.altPrefix + envKey]
  );
}
function _isObject(input) {
  return typeof input === "object" && !Array.isArray(input);
}
function applyEnv(obj, opts, parentKey = "") {
  for (const key in obj) {
    const subKey = parentKey ? `${parentKey}_${key}` : key;
    const envValue = getEnv(subKey, opts);
    if (_isObject(obj[key])) {
      if (_isObject(envValue)) {
        obj[key] = { ...obj[key], ...envValue };
        applyEnv(obj[key], opts, subKey);
      } else if (envValue === void 0) {
        applyEnv(obj[key], opts, subKey);
      } else {
        obj[key] = envValue ?? obj[key];
      }
    } else {
      obj[key] = envValue ?? obj[key];
    }
    if (opts.envExpansion && typeof obj[key] === "string") {
      obj[key] = _expandFromEnv(obj[key]);
    }
  }
  return obj;
}
const envExpandRx = /\{\{([^{}]*)\}\}/g;
function _expandFromEnv(value) {
  return value.replace(envExpandRx, (match, key) => {
    return process.env[key] || match;
  });
}

const _inlineRuntimeConfig = {
  "app": {
    "baseURL": "/"
  },
  "nitro": {
    "routeRules": {}
  },
  "apiPrefix": "api",
  "prefix": ""
};
const envOptions = {
  prefix: "NITRO_",
  altPrefix: _inlineRuntimeConfig.nitro.envPrefix ?? process.env.NITRO_ENV_PREFIX ?? "_",
  envExpansion: _inlineRuntimeConfig.nitro.envExpansion ?? process.env.NITRO_ENV_EXPANSION ?? false
};
const _sharedRuntimeConfig = _deepFreeze(
  applyEnv(klona(_inlineRuntimeConfig), envOptions)
);
function useRuntimeConfig(event) {
  {
    return _sharedRuntimeConfig;
  }
}
_deepFreeze(klona(appConfig));
function _deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (const name of propNames) {
    const value = object[name];
    if (value && typeof value === "object") {
      _deepFreeze(value);
    }
  }
  return Object.freeze(object);
}
new Proxy(/* @__PURE__ */ Object.create(null), {
  get: (_, prop) => {
    console.warn(
      "Please use `useRuntimeConfig()` instead of accessing config directly."
    );
    const runtimeConfig = useRuntimeConfig();
    if (prop in runtimeConfig) {
      return runtimeConfig[prop];
    }
    return void 0;
  }
});

getContext("nitro-app", {
  asyncContext: undefined,
  AsyncLocalStorage: void 0
});

function isPathInScope(pathname, base) {
  let canonical;
  try {
    const pre = pathname.replace(/%2f/gi, "/").replace(/%5c/gi, "\\");
    canonical = new URL(pre, "http://_").pathname;
  } catch {
    return false;
  }
  return !base || canonical === base || canonical.startsWith(base + "/");
}

const config = useRuntimeConfig();
const _routeRulesMatcher = toRouteMatcher(
  createRouter({ routes: config.nitro.routeRules })
);
function createRouteRulesHandler(ctx) {
  return eventHandler((event) => {
    const routeRules = getRouteRules(event);
    if (routeRules.headers) {
      setHeaders(event, routeRules.headers);
    }
    if (routeRules.redirect) {
      let target = routeRules.redirect.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.redirect._redirectStripBase;
        if (strpBase) {
          if (!isPathInScope(event.path.split("?")[0], strpBase)) {
            throw createError({ statusCode: 400 });
          }
          targetPath = withoutBase(targetPath, strpBase);
        } else if (targetPath.startsWith("//")) {
          targetPath = targetPath.replace(/^\/+/, "/");
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery(event.path);
        target = withQuery(target, query);
      }
      return sendRedirect(event, target, routeRules.redirect.statusCode);
    }
    if (routeRules.proxy) {
      let target = routeRules.proxy.to;
      if (target.endsWith("/**")) {
        let targetPath = event.path;
        const strpBase = routeRules.proxy._proxyStripBase;
        if (strpBase) {
          if (!isPathInScope(event.path.split("?")[0], strpBase)) {
            throw createError({ statusCode: 400 });
          }
          targetPath = withoutBase(targetPath, strpBase);
        } else if (targetPath.startsWith("//")) {
          targetPath = targetPath.replace(/^\/+/, "/");
        }
        target = joinURL(target.slice(0, -3), targetPath);
      } else if (event.path.includes("?")) {
        const query = getQuery(event.path);
        target = withQuery(target, query);
      }
      return proxyRequest(event, target, {
        fetch: ctx.localFetch,
        ...routeRules.proxy
      });
    }
  });
}
function getRouteRules(event) {
  event.context._nitro = event.context._nitro || {};
  if (!event.context._nitro.routeRules) {
    event.context._nitro.routeRules = getRouteRulesForPath(
      withoutBase(event.path.split("?")[0], useRuntimeConfig().app.baseURL)
    );
  }
  return event.context._nitro.routeRules;
}
function getRouteRulesForPath(path) {
  return defu({}, ..._routeRulesMatcher.matchAll(path).reverse());
}

function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}
function joinHeaders(value) {
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function normalizeFetchResponse(response) {
  if (!response.headers.has("set-cookie")) {
    return response;
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: normalizeCookieHeaders(response.headers)
  });
}
function normalizeCookieHeader(header = "") {
  return splitCookiesString(joinHeaders(header));
}
function normalizeCookieHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of headers) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}

function defineNitroErrorHandler(handler) {
  return handler;
}

const errorHandler$0 = defineNitroErrorHandler(
  async function defaultNitroErrorHandler(error, event) {
    const res = await defaultHandler(error, event);
    if (!event.node?.res.headersSent) {
      setResponseHeaders(event, res.headers);
    }
    setResponseStatus(event, res.status, res.statusText);
    return send(
      event,
      typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2)
    );
  }
);
async function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled || error.fatal;
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage || "Server Error";
  const url = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  if (statusCode === 404) {
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  await loadStackTrace(error).catch(consola.error);
  const youch = new Youch();
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]", error.fatal && "[fatal]"].filter(Boolean).join(" ");
    const ansiError = await (await youch.toANSI(error)).replaceAll(process.cwd(), ".");
    consola.error(
      `[request error] ${tags} [${event.method}] ${url}

`,
      ansiError
    );
  }
  const useJSON = opts?.json ?? !getRequestHeader(event, "accept")?.includes("text/html");
  const headers = {
    "content-type": useJSON ? "application/json" : "text/html",
    // Prevent browser from guessing the MIME types of resources.
    "x-content-type-options": "nosniff",
    // Prevent error page from being embedded in an iframe
    "x-frame-options": "DENY",
    // Prevent browsers from sending the Referer header
    "referrer-policy": "no-referrer",
    // Disable the execution of any js
    "content-security-policy": "script-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self';"
  };
  if (statusCode === 404 || !getResponseHeader(event, "cache-control")) {
    headers["cache-control"] = "no-cache";
  }
  const body = useJSON ? {
    error: true,
    url,
    statusCode,
    statusMessage,
    message: error.message,
    data: error.data,
    stack: error.stack?.split("\n").map((line) => line.trim())
  } : await youch.toHTML(error, {
    request: {
      url: url.href,
      method: event.method,
      headers: getRequestHeaders(event)
    }
  });
  return {
    status: statusCode,
    statusText: statusMessage,
    headers,
    body
  };
}
async function loadStackTrace(error) {
  if (!(error instanceof Error)) {
    return;
  }
  const parsed = await new ErrorParser().defineSourceLoader(sourceLoader).parse(error);
  const stack = error.message + "\n" + parsed.frames.map((frame) => fmtFrame(frame)).join("\n");
  Object.defineProperty(error, "stack", { value: stack });
  if (error.cause) {
    await loadStackTrace(error.cause).catch(consola.error);
  }
}
async function sourceLoader(frame) {
  if (!frame.fileName || frame.fileType !== "fs" || frame.type === "native") {
    return;
  }
  if (frame.type === "app") {
    const rawSourceMap = await readFile(`${frame.fileName}.map`, "utf8").catch(() => {
    });
    if (rawSourceMap) {
      const consumer = await new SourceMapConsumer(rawSourceMap);
      const originalPosition = consumer.originalPositionFor({ line: frame.lineNumber, column: frame.columnNumber });
      if (originalPosition.source && originalPosition.line) {
        frame.fileName = resolve(dirname(frame.fileName), originalPosition.source);
        frame.lineNumber = originalPosition.line;
        frame.columnNumber = originalPosition.column || 0;
      }
    }
  }
  const contents = await readFile(frame.fileName, "utf8").catch(() => {
  });
  return contents ? { contents } : void 0;
}
function fmtFrame(frame) {
  if (frame.type === "native") {
    return frame.raw;
  }
  const src = `${frame.fileName || ""}:${frame.lineNumber}:${frame.columnNumber})`;
  return frame.functionName ? `at ${frame.functionName} (${src}` : `at ${src}`;
}

const errorHandlers = [errorHandler$0];

async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      await handler(error, event, { defaultHandler });
      if (event.handled) {
        return; // Response handled
      }
    } catch(error) {
      // Handler itself thrown, log and continue
      console.error(error);
    }
  }
  // H3 will handle fallback
}

const plugins = [
  
];

const assets = {
  "/assets/_common_module-chunk-BY4N3U-Y.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"a7b3-7aTcMamNdkZCv5siQOIeHXpCF00\"",
    "mtime": "2026-09-05T15:25:22.611Z",
    "size": 42931,
    "path": "../../analog/public/assets/_common_module-chunk-BY4N3U-Y.js"
  },
  "/index.html": {
    "type": "text/html; charset=utf-8",
    "etag": "\"3186-jJRqdexP73La7/zwraTDWEUxvGM\"",
    "mtime": "2026-09-05T15:25:23.468Z",
    "size": 12678,
    "path": "../../analog/public/index.html"
  },
  "/assets/apps.page-DcrVwyku.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"dd0-TTC0Rx4reWyeWzhAIdx3KkzqozI\"",
    "mtime": "2026-09-05T15:25:22.611Z",
    "size": 3536,
    "path": "../../analog/public/assets/apps.page-DcrVwyku.js"
  },
  "/assets/_platform_location-chunk-DtLuLBcc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"306b9-87ZYcuRPPeTBNCdhHVeqx5pkhqI\"",
    "mtime": "2026-09-05T15:25:22.611Z",
    "size": 198329,
    "path": "../../analog/public/assets/_platform_location-chunk-DtLuLBcc.js"
  },
  "/assets/cms.page-Bak8v4Mb.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"13450-+BtXp6ycjs+a9C7jqKsFYJnvLGk\"",
    "mtime": "2026-09-05T15:25:22.611Z",
    "size": 78928,
    "path": "../../analog/public/assets/cms.page-Bak8v4Mb.js"
  },
  "/assets/forms-jvWJdRzS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"ff3f-7/NxHcxsPOuoCIDAmEoFko4d2EA\"",
    "mtime": "2026-09-05T15:25:22.611Z",
    "size": 65343,
    "path": "../../analog/public/assets/forms-jvWJdRzS.js"
  },
  "/assets/index-DPhnzaTU.css": {
    "type": "text/css; charset=utf-8",
    "etag": "\"da06-rADe2UucaPRARsKwBrT/R635254\"",
    "mtime": "2026-09-05T15:25:22.612Z",
    "size": 55814,
    "path": "../../analog/public/assets/index-DPhnzaTU.css"
  },
  "/assets/index.page-DfBAq6GS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"35eb-IzCiFAZJSFbvT0X93h5sUu+Ribg\"",
    "mtime": "2026-09-05T15:25:22.612Z",
    "size": 13803,
    "path": "../../analog/public/assets/index.page-DfBAq6GS.js"
  },
  "/assets/runtime-uJ7HuwC9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"4b47-iwW4EtOvM6uN148v+stwrt2/c2U\"",
    "mtime": "2026-09-05T15:25:22.612Z",
    "size": 19271,
    "path": "../../analog/public/assets/runtime-uJ7HuwC9.js"
  },
  "/assets/index-DHnUcZ82.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"2172d-aZTroFIKlTRU0e2UWBwFY115nWs\"",
    "mtime": "2026-09-05T15:25:22.612Z",
    "size": 137005,
    "path": "../../analog/public/assets/index-DHnUcZ82.js"
  },
  "/assets/story.page-5I5x9x1H.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"5092-R6YqduweY3rSI3KIMBZPWlSZOaU\"",
    "mtime": "2026-09-05T15:25:22.612Z",
    "size": 20626,
    "path": "../../analog/public/assets/story.page-5I5x9x1H.js"
  },
  "/assets/valoric-node.component-CvbWZMt9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": "\"d4c5-pSl1I/rkjsRoThqBEqqjjyLGrhg\"",
    "mtime": "2026-09-05T15:25:22.612Z",
    "size": 54469,
    "path": "../../analog/public/assets/valoric-node.component-CvbWZMt9.js"
  }
};

function readAsset (id) {
  const serverDir = dirname$1(fileURLToPath(globalThis._importMeta_.url));
  return promises.readFile(resolve$1(serverDir, assets[id].path))
}

const publicAssetBases = {};

function isPublicAssetURL(id = '') {
  if (assets[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _iMOo3m = eventHandler((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      removeResponseHeader(event, "Cache-Control");
      throw createError({ statusCode: 404 });
    }
    return;
  }
  if (asset.encoding !== void 0) {
    appendResponseHeader(event, "Vary", "Accept-Encoding");
  }
  const ifNotMatch = getRequestHeader(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader(event, "Content-Type")) {
    setResponseHeader(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader(event, "ETag")) {
    setResponseHeader(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader(event, "Last-Modified")) {
    setResponseHeader(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader(event, "Content-Encoding")) {
    setResponseHeader(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader(event, "Content-Length")) {
    setResponseHeader(event, "Content-Length", asset.size);
  }
  return readAsset(id);
});

const _lazy_XUhfnq = () => Promise.resolve().then(function () { return analytics_get$1; });
const _lazy_ddY3mR = () => Promise.resolve().then(function () { return apps_get$1; });
const _lazy_2I3jE1 = () => Promise.resolve().then(function () { return apps_post$1; });
const _lazy_Gu8ERN = () => Promise.resolve().then(function () { return _id__delete$1; });
const _lazy_ESsOgB = () => Promise.resolve().then(function () { return _id__get$1; });
const _lazy_d9aMn_ = () => Promise.resolve().then(function () { return edit_post$1; });
const _lazy_JqxNWN = () => Promise.resolve().then(function () { return generate_post$1; });
const _lazy_Z91Eqh = () => Promise.resolve().then(function () { return stats_get$1; });

const handlers = [
  { route: '', handler: _iMOo3m, lazy: false, middleware: true, method: undefined },
  { route: '/api/analytics', handler: _lazy_XUhfnq, lazy: true, middleware: false, method: "get" },
  { route: '/api/apps', handler: _lazy_ddY3mR, lazy: true, middleware: false, method: "get" },
  { route: '/api/apps', handler: _lazy_2I3jE1, lazy: true, middleware: false, method: "post" },
  { route: '/api/apps/:id', handler: _lazy_Gu8ERN, lazy: true, middleware: false, method: "delete" },
  { route: '/api/apps/:id', handler: _lazy_ESsOgB, lazy: true, middleware: false, method: "get" },
  { route: '/api/edit', handler: _lazy_d9aMn_, lazy: true, middleware: false, method: "post" },
  { route: '/api/generate', handler: _lazy_JqxNWN, lazy: true, middleware: false, method: "post" },
  { route: '/api/stats', handler: _lazy_Z91Eqh, lazy: true, middleware: false, method: "get" }
];

function createNitroApp() {
  const config = useRuntimeConfig();
  const hooks = createHooks();
  const captureError = (error, context = {}) => {
    const promise = hooks.callHookParallel("error", error, context).catch((error_) => {
      console.error("Error while capturing another error", error_);
    });
    if (context.event && isEvent(context.event)) {
      const errors = context.event.context.nitro?.errors;
      if (errors) {
        errors.push({ error, context });
      }
      if (context.event.waitUntil) {
        context.event.waitUntil(promise);
      }
    }
  };
  const h3App = createApp({
    debug: destr(true),
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    },
    onRequest: async (event) => {
      event.context.nitro = event.context.nitro || { errors: [] };
      const fetchContext = event.node.req?.__unenv__;
      if (fetchContext?._platform) {
        event.context = {
          _platform: fetchContext?._platform,
          // #3335
          ...fetchContext._platform,
          ...event.context
        };
      }
      if (!event.context.waitUntil && fetchContext?.waitUntil) {
        event.context.waitUntil = fetchContext.waitUntil;
      }
      event.fetch = (req, init) => fetchWithEvent(event, req, init, { fetch: localFetch });
      event.$fetch = (req, init) => fetchWithEvent(event, req, init, {
        fetch: $fetch
      });
      event.waitUntil = (promise) => {
        if (!event.context.nitro._waitUntilPromises) {
          event.context.nitro._waitUntilPromises = [];
        }
        event.context.nitro._waitUntilPromises.push(promise);
        if (event.context.waitUntil) {
          event.context.waitUntil(promise);
        }
      };
      event.captureError = (error, context) => {
        captureError(error, { event, ...context });
      };
      await nitroApp$1.hooks.callHook("request", event).catch((error) => {
        captureError(error, { event, tags: ["request"] });
      });
    },
    onBeforeResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("beforeResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    },
    onAfterResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("afterResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    }
  });
  const router = createRouter$1({
    preemptive: true
  });
  const nodeHandler = toNodeListener(h3App);
  const localCall = (aRequest) => callNodeRequestHandler(
    nodeHandler,
    aRequest
  );
  const localFetch = (input, init) => {
    if (!input.toString().startsWith("/")) {
      return globalThis.fetch(input, init);
    }
    return fetchNodeRequestHandler(
      nodeHandler,
      input,
      init
    ).then((response) => normalizeFetchResponse(response));
  };
  const $fetch = createFetch({
    fetch: localFetch,
    Headers: Headers$1,
    defaults: { baseURL: config.app.baseURL }
  });
  globalThis.$fetch = $fetch;
  h3App.use(createRouteRulesHandler({ localFetch }));
  for (const h of handlers) {
    let handler = h.lazy ? lazyEventHandler(h.handler) : h.handler;
    if (h.middleware || !h.route) {
      const middlewareBase = (config.app.baseURL + (h.route || "/")).replace(
        /\/+/g,
        "/"
      );
      h3App.use(middlewareBase, handler);
    } else {
      const routeRules = getRouteRulesForPath(
        h.route.replace(/:\w+|\*\*/g, "_")
      );
      if (routeRules.cache) {
        handler = cachedEventHandler(handler, {
          group: "nitro/routes",
          ...routeRules.cache
        });
      }
      router.use(h.route, handler, h.method);
    }
  }
  h3App.use(config.app.baseURL, router.handler);
  const app = {
    hooks,
    h3App,
    router,
    localCall,
    localFetch,
    captureError
  };
  return app;
}
function runNitroPlugins(nitroApp2) {
  for (const plugin of plugins) {
    try {
      plugin(nitroApp2);
    } catch (error) {
      nitroApp2.captureError(error, { tags: ["plugin"] });
      throw error;
    }
  }
}
const nitroApp$1 = createNitroApp();
function useNitroApp() {
  return nitroApp$1;
}
runNitroPlugins(nitroApp$1);

const scheduledTasks = false;

const tasks = {
  
};

const __runningTasks__ = {};
async function runTask(name, {
  payload = {},
  context = {}
} = {}) {
  if (__runningTasks__[name]) {
    return __runningTasks__[name];
  }
  if (!(name in tasks)) {
    throw createError({
      message: `Task \`${name}\` is not available!`,
      statusCode: 404
    });
  }
  if (!tasks[name].resolve) {
    throw createError({
      message: `Task \`${name}\` is not implemented!`,
      statusCode: 501
    });
  }
  const handler = await tasks[name].resolve();
  const taskEvent = { name, payload, context };
  __runningTasks__[name] = handler.run(taskEvent);
  try {
    const res = await __runningTasks__[name];
    return res;
  } finally {
    delete __runningTasks__[name];
  }
}

if (!globalThis.crypto) {
  globalThis.crypto = nodeCrypto.webcrypto;
}
const { NITRO_NO_UNIX_SOCKET, NITRO_DEV_WORKER_ID } = process.env;
trapUnhandledNodeErrors();
parentPort?.on("message", (msg) => {
  if (msg && msg.event === "shutdown") {
    shutdown();
  }
});
const nitroApp = useNitroApp();
const server = new Server(toNodeListener(nitroApp.h3App));
let listener;
listen().catch(() => listen(
  true
  /* use random port */
)).catch((error) => {
  console.error("Dev worker failed to listen:", error);
  return shutdown();
});
nitroApp.router.get(
  "/_nitro/tasks",
  defineEventHandler(async (event) => {
    const _tasks = await Promise.all(
      Object.entries(tasks).map(async ([name, task]) => {
        const _task = await task.resolve?.();
        return [name, { description: _task?.meta?.description }];
      })
    );
    return {
      tasks: Object.fromEntries(_tasks),
      scheduledTasks
    };
  })
);
nitroApp.router.use(
  "/_nitro/tasks/:name",
  defineEventHandler(async (event) => {
    const name = getRouterParam(event, "name");
    const payload = {
      ...getQuery$1(event),
      ...await readBody(event).then((r) => r?.payload).catch(() => ({}))
    };
    return await runTask(name, { payload });
  })
);
function listen(useRandomPort = Boolean(
  NITRO_NO_UNIX_SOCKET || process.versions.webcontainer || "Bun" in globalThis && process.platform === "win32"
)) {
  return new Promise((resolve, reject) => {
    try {
      listener = server.listen(useRandomPort ? 0 : getSocketAddress(), () => {
        const address = server.address();
        parentPort?.postMessage({
          event: "listen",
          address: typeof address === "string" ? { socketPath: address } : { host: "localhost", port: address?.port }
        });
        resolve();
      });
    } catch (error) {
      reject(error);
    }
  });
}
function getSocketAddress() {
  const socketName = `nitro-worker-${process.pid}-${threadId}-${NITRO_DEV_WORKER_ID}-${Math.round(Math.random() * 1e4)}.sock`;
  if (process.platform === "win32") {
    return join(String.raw`\\.\pipe`, socketName);
  }
  if (process.platform === "linux") {
    const nodeMajor = Number.parseInt(process.versions.node.split(".")[0], 10);
    if (nodeMajor >= 20) {
      return `\0${socketName}`;
    }
  }
  return join(tmpdir(), socketName);
}
async function shutdown() {
  server.closeAllConnections?.();
  await Promise.all([
    new Promise((resolve) => listener?.close(resolve)),
    nitroApp.hooks.callHook("close").catch(console.error)
  ]);
  parentPort?.postMessage({ event: "exit" });
}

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
    const nodeCount = countNodes$1((_b = (_a = ir.root) == null ? void 0 : _a.k) != null ? _b : ir.root);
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
function countNodes$1(k) {
  if (!k || typeof k !== "object") return 0;
  let count = 1;
  const kids = k.kids;
  if (kids) for (const kid of kids) count += countNodes$1(kid.k);
  return count;
}
let _storage = null;
function getStorage(dbPath) {
  if (!_storage) _storage = new ValoricStorage(dbPath);
  return _storage;
}

const analytics_get = defineEventHandler((event) => {
  const query = getQuery$1(event);
  const type = query.type || "overview";
  const storage = getStorage();
  switch (type) {
    case "cells": {
      return storage.getCellAnalytics();
    }
    case "edge-functions": {
      return storage.query(`
        SELECT fn_kind, COUNT(*) as total, COUNT(DISTINCT app_id) as apps_using
        FROM edges GROUP BY fn_kind ORDER BY total DESC
      `);
    }
    case "cell-types": {
      return storage.query(`
        SELECT cell_type, COUNT(*) as total_cells,
               COUNT(DISTINCT app_id) as apps_using
        FROM cells GROUP BY cell_type ORDER BY total_cells DESC
      `);
    }
    case "generation-timeline": {
      return storage.query(`
        SELECT app_id, archetype, node_count, created_at,
               created_at - LAG(created_at) OVER (ORDER BY created_at) as gap_ms
        FROM generations ORDER BY created_at DESC LIMIT 50
      `);
    }
    case "size-distribution": {
      return storage.query(`
        SELECT
          CASE
            WHEN node_count < 15 THEN 'small'
            WHEN node_count < 40 THEN 'medium'
            ELSE 'large'
          END as size_bucket,
          COUNT(*) as count,
          ROUND(AVG(byte_size), 0) as avg_bytes
        FROM apps GROUP BY size_bucket
      `);
    }
    default:
      return storage.getStats();
  }
});

const analytics_get$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: analytics_get
});

const apps_get = defineEventHandler((event) => {
  const query = getQuery$1(event);
  const limit = Math.min(Number(query.limit) || 50, 100);
  const offset = Number(query.offset) || 0;
  const archetype = query.archetype;
  const storage = getStorage();
  if (archetype) {
    return storage.listByArchetype(archetype, limit);
  }
  return storage.listApps(limit, offset);
});

const apps_get$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: apps_get
});

function compile(app, rt, options = {}) {
  var _a, _b, _c, _d;
  const inlineCss = (_a = options.inlineCss) != null ? _a : true;
  const showGrid = (_b = options.showGrid) != null ? _b : false;
  const title = (_c = options.title) != null ? _c : "Valoric Page";
  const viewport = (_d = options.viewport) != null ? _d : "width=device-width, initial-scale=1";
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
  const rootEntry = {
    id: app.root.id,
    k: app.root.k,
    style: app.root.style,
    role: app.root.role
  };
  const rootHtml = renderEntry(rootEntry, 0, void 0, rt, walk);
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
      const slotVal = resolveSlot(rt, nid, "text");
      const content = slotVal || k.content;
      if (!content) return "";
      const tag = roleToTag(role);
      const cls = styleToClass(style);
      const roleAttr = `data-tag="${tag}"`;
      return `  <${tag}${cls ? ` class="${cls}"` : ""} ${roleAttr}>${esc(content)}</${tag}>`;
    }
    case NodeKind.NButton: {
      const slotVal = resolveSlot(rt, nid, "label");
      const label = slotVal || k.label;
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
      const dirClass = k.dir === Dir.DH ? "v-row" : "v-col";
      const gapClass = gapToClass(k.gap);
      const layoutClasses = `${dirClass} ${gapClass}`;
      const styleClasses = styleToClass(style);
      const fullCls = mergeClasses(layoutClasses, styleClasses);
      const kids = [];
      for (const child of k.kids) {
        kids.push(walk(child, depth + 1, nid));
      }
      return `  <div class="${fullCls}">
${kids.join("\n")}
  </div>`;
    }
    case NodeKind.NGrid: {
      const colsClass = colsToClass(k.c);
      const gapClass = gapToClass(k.gap);
      const styleClasses = styleToClass(style);
      const fullCls = mergeClasses(
        `v-grid ${colsClass} ${gapClass}`,
        styleClasses
      );
      const kids = [];
      for (const child of k.kids) {
        kids.push(walk(child, depth + 1, nid));
      }
      return `  <div class="${fullCls}">
${kids.join("\n")}
  </div>`;
    }
    case NodeKind.NEach: {
      const cell = getCell(rt, k.src);
      if (cell.kind !== ValKind.VList) {
        return `  <div class="v-each"></div>`;
      }
      const styleClasses = styleToClass(style);
      const fullCls = mergeClasses("v-each v-each-cols g6", styleClasses);
      const kids = [];
      cell.items.forEach((_item, i) => {
        for (const tmpl of k.kids) {
          kids.push(walk(tmpl, depth + 1, `${nid}__${i}`));
        }
      });
      return `  <div class="${fullCls}">
${kids.join("\n")}
  </div>`;
    }
    case NodeKind.NScreen: {
      const styleClasses = styleToClass(style);
      const fullCls = mergeClasses("v-screen", styleClasses);
      const kids = [];
      for (const child of k.kids) {
        kids.push(walk(child, depth + 1, nid));
      }
      return `  <div class="${fullCls}">
${kids.join("\n")}
  </div>`;
    }
    case NodeKind.NCheckout: {
      const cls = styleToClass(style);
      return `  <div class="v-checkout${cls ? ` ${cls}` : ""}">
    <span>${esc(k.label)}</span>
  </div>`;
    }
    case NodeKind.NTable: {
      const cls = styleToClass(style);
      const cell = getCell(rt, k.src);
      const rows = cell.kind === ValKind.VList ? cell.items : [];
      const ths = k.columns.map(
        (c) => {
          var _a;
          return `<th data-align="${(_a = c.align) != null ? _a : "left"}">${esc(c.label)}</th>`;
        }
      ).join("");
      const trs = rows.map((row) => {
        const fields = row.kind === ValKind.VRec ? row.fields : { value: row };
        const tds = k.columns.map((c) => {
          var _a, _b;
          const v = (_a = fields[c.field]) != null ? _a : { kind: ValKind.VStr, s: "" };
          return `<td data-align="${(_b = c.align) != null ? _b : "left"}">${esc(valToStr(v))}</td>`;
        }).join("");
        return `    <tr>${tds}</tr>`;
      }).join("\n");
      return `  <div class="v-table${cls ? ` ${cls}` : ""}">
  <table>
    <thead>
      <tr>${ths}</tr>
    </thead>
    <tbody>
${trs}
    </tbody>
  </table>
  </div>`;
    }
    case NodeKind.NMetric: {
      const cls = styleToClass(style);
      const slotVal = resolveSlot(rt, nid, "text");
      const value = slotVal || k.value;
      const trendCls = k.trend === "up" ? "metric-up" : k.trend === "down" ? "metric-down" : "";
      const deltaHtml = k.delta ? `<span class="metric-delta ${trendCls}">${esc(k.delta)}</span>` : "";
      return `  <div class="v-metric${cls ? ` ${cls}` : ""}">
    <span class="metric-label">${esc(k.label)}</span>
    <span class="metric-value">${esc(value)}</span>
    ${deltaHtml}
  </div>`;
    }
    case NodeKind.NSheet: {
      const cls = styleToClass(style);
      const cell = getCell(rt, k.src);
      const fields = cell.kind === ValKind.VRec ? cell.fields : {};
      const rows = k.fields.map((f) => {
        var _a;
        const v = (_a = fields[f.field]) != null ? _a : { kind: ValKind.VStr, s: "" };
        return `    <div class="sheet-row"><span class="sheet-key">${esc(f.label)}</span><span class="sheet-val">${esc(valToStr(v))}</span></div>`;
      }).join("\n");
      return `  <div class="v-sheet${cls ? ` ${cls}` : ""}">
${rows}
  </div>`;
    }
    default:
      return "";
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
  var _a;
  const map = {
    [SpaceRank.Micro]: "p1",
    [SpaceRank.Inline]: "p2",
    [SpaceRank.Within]: "p3",
    [SpaceRank.GroupPad]: "p4",
    [SpaceRank.Between]: "p6",
    [SpaceRank.Sections]: "py12",
    [SpaceRank.Page]: "p16"
  };
  return (_a = map[pad]) != null ? _a : "";
}
function gapToClass(gap) {
  var _a;
  const map = {
    [SpaceRank.Micro]: "g1",
    [SpaceRank.Inline]: "g2",
    [SpaceRank.Within]: "g3",
    [SpaceRank.GroupPad]: "g4",
    [SpaceRank.Between]: "g6",
    [SpaceRank.Sections]: "g12",
    [SpaceRank.Page]: "g16"
  };
  return gap !== void 0 ? (_a = map[gap]) != null ? _a : "g4" : "g4";
}
function colsToClass(c) {
  switch (c) {
    case Cols.C2:
      return "cols2";
    case Cols.C3:
      return "cols3";
    case Cols.C4:
      return "cols4";
    case Cols.C6:
      return "cols6";
    default:
      return "cols3";
  }
}
function roleToTag(role) {
  switch (role) {
    case Role.RHead:
      return "h1";
    case Role.RSub:
      return "h2";
    case Role.RBody:
      return "p";
    case Role.RNote:
      return "span";
    case Role.RNav:
      return "nav";
    case Role.RItem:
      return "div";
    case Role.RMedia:
      return "figure";
    case Role.RVal:
      return "data";
    default:
      return "div";
  }
}
function mergeClasses(layout, style) {
  if (!style) return layout;
  return `${layout} ${style}`.trim();
}
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const CSS_RESET = `*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
body{margin:0;font-family:"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:var(--p10);color:var(--i100);line-height:1.5}
img{max-width:100%;display:block}
button,input{font:inherit}
h1,h2,h3,h4,h5,h6,p{margin:0;padding:0}`;
const CSS_TOKENS = `:root{
  --i100:#0a0a0a;--i90:#1a1a1a;--i80:#2a2a2a;--i70:#4a4a4a;
  --i60:#6a6a6a;--i50:#8a8a8a;--i40:#a0a0a0;--i30:#c0c0c0;--i25:#d0d0d0;
  --i20:#e0e0e0;--i15:#e8e8e8;--i12:#ececec;--i10:#f0f0f0;--i8:#f4f4f4;
  --p10:#ffffff;--p20:#fafafa;
  --accent:#2563eb;
  --t-xs:0.75rem;--t-sm:0.875rem;--t-base:1rem;--t-lg:1.125rem;
  --t-xl:1.25rem;--t-2xl:1.5rem;--t-3xl:1.875rem;--t-4xl:2.25rem;--t-5xl:3rem;
  --s1:4px;--s2:8px;--s3:12px;--s4:16px;--s6:24px;--s12:48px;--s16:64px
}`;
const CSS_UTILITIES = `.v-col{display:flex;flex-direction:column}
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
const CSS_ROLES = `[data-tag="h1"]{font-size:var(--t-5xl);line-height:1.05;font-weight:800;letter-spacing:-.04em;color:var(--i100)}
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
const CSS_NODES = `button,.ssg-btn{display:inline-flex;align-items:center;justify-content:center;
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
const CSS_EDITORIAL = `.v-root{max-width:1200px;margin:0 auto;padding:var(--s16) var(--s6)}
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
const CSS_GRID_OVERLAY = `body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:9999;
  background-image:linear-gradient(to bottom,rgba(37,99,235,.06) 1px,transparent 1px);
  background-size:100% 8px}`;

const apps_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { id, name, archetype, intent, ir } = body;
  if (!id || !name || !intent || !ir) {
    return { error: "Missing required fields: id, name, intent, ir" };
  }
  const rt = fold(ir);
  const ssgResult = compile(ir, rt, { title: name, inlineCss: true });
  const storage = getStorage();
  const appId = storage.saveApp({
    id,
    name,
    archetype: archetype || "generated",
    intent,
    ir,
    ssgHtml: ssgResult.html,
    generatedMs: body.generatedMs,
    tags: body.tags
  });
  return { id: appId, saved: true, bytes: ssgResult.stats.bytes };
});

const apps_post$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: apps_post
});

const _id__delete = defineEventHandler((event) => {
  const id = getRouterParam(event, "id");
  if (!id) return { error: "No id provided" };
  const storage = getStorage();
  const deleted = storage.deleteApp(id);
  return { id, deleted };
});

const _id__delete$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: _id__delete
});

const _id__get = defineEventHandler((event) => {
  const id = getRouterParam(event, "id");
  if (!id) return { error: "No id provided" };
  const storage = getStorage();
  const app = storage.getApp(id);
  if (!app) return { error: "App not found" };
  return app;
});

const _id__get$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: _id__get
});

const LONGCAT_BASE$1 = "https://api.longcat.ai/openai/v1";
const LONGCAT_MODEL$1 = "LongCat-2.0";
const edit_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { app, instruction, selectedId } = body;
  if (!app || !instruction) {
    return { error: "Missing required fields: app, instruction" };
  }
  const apiKey = process.env.LONGCAT_API_KEY || "";
  if (!apiKey) {
    const result = applyRuleEdit(app, instruction);
    return { ...result, mode: "rule-based" };
  }
  try {
    const result = await callLlm(app, instruction, selectedId, apiKey);
    return { ...result, mode: "llm" };
  } catch {
    const result = applyRuleEdit(app, instruction);
    return { ...result, mode: "rule-based-fallback" };
  }
});
async function callLlm(app, instruction, selectedId, apiKey) {
  var _a, _b, _c;
  const systemPrompt = `You are a web page editor AI. You modify a structured IR (intermediate representation) of a web page.

The IR has:
- root: a stack node with kids (child entries)
- cells: data lists (menu items, products, features, etc.)
- edges: wiring from cells to text nodes

Available operations (respond with JSON):
- "addPricingSection" : adds a 3-tier pricing section
- "addTestimonialsSection" : adds testimonials with quotes
- "addFooterSection" : adds a footer with links
- "addContactSection" : adds a contact form
- "addFeaturesSection" : adds a features grid
- "addCTASection" : adds a call-to-action section
- "enhanceHero" : makes the hero text bigger/bolder
- "makeMinimal" : increases whitespace
- "makeSpacious" : adds more breathing room
- "makeBold" : bolder text weights
- "makeCompact" : tighter layout
- "removeSection" : params: { name: "hero" | "pricing" | ... }
- "addGenericSection" : params: { title: string, body: string }
- "changeHeroText" : params: { text: string }
- "changeColorScheme" : params: { scheme: "dark" | "warm" | "cool" }

Respond with ONLY a JSON object like: {"operation": "addPricingSection", "params": {}}
No markdown, no explanation, just JSON.`;
  const userMessage = `Current IR summary: ${summarizeApp(app)}
Selected node: ${selectedId || "none"}
User instruction: "${instruction}"

Return the operation JSON:`;
  const response = await fetch(`${LONGCAT_BASE$1}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: LONGCAT_MODEL$1,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage }
      ],
      max_tokens: 200,
      temperature: 0.3
    })
  });
  if (!response.ok) throw new Error(`LLM error: ${response.status}`);
  const data = await response.json();
  const content = ((_c = (_b = (_a = data.choices) == null ? void 0 : _a[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) || '{"operation": "unknown"}';
  const parsed = parseLlmResponse(content);
  return executeOperation(app, parsed, instruction);
}
function parseLlmResponse(content) {
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return { operation: "unknown" };
  try {
    return JSON.parse(jsonMatch[0]);
  } catch {
    return { operation: "unknown" };
  }
}
function executeOperation(app, op, originalInstruction) {
  var _a, _b, _c, _d, _e;
  switch (op.operation) {
    case "addPricingSection":
      return addPricingSection(app);
    case "addTestimonialsSection":
      return addTestimonialsSection(app);
    case "addFooterSection":
      return addFooterSection(app);
    case "addContactSection":
      return addContactSection(app);
    case "addFeaturesSection":
      return addFeaturesSection(app);
    case "addCTASection":
      return addCTASection(app);
    case "enhanceHero":
      return enhanceHero(app);
    case "makeMinimal":
      return makeMinimal(app);
    case "makeSpacious":
      return makeSpacious(app);
    case "makeBold":
      return makeBold(app);
    case "makeCompact":
      return makeCompact(app);
    case "removeSection":
      return removeSection(app, ((_a = op.params) == null ? void 0 : _a.name) || "hero");
    case "addGenericSection":
      return addGenericSection(
        app,
        ((_b = op.params) == null ? void 0 : _b.title) || originalInstruction.slice(0, 60),
        ((_c = op.params) == null ? void 0 : _c.body) || originalInstruction
      );
    case "changeHeroText":
      return changeHeroText(app, ((_d = op.params) == null ? void 0 : _d.text) || "Welcome");
    case "changeColorScheme":
      return changeColorScheme(app, ((_e = op.params) == null ? void 0 : _e.scheme) || "dark");
    default:
      return addGenericSection(
        app,
        originalInstruction.slice(0, 60),
        originalInstruction
      );
  }
}
function summarizeApp(app) {
  const kidIds = getRootKids(app).map((k) => k.id).join(", ");
  const cells = app.cells.map((c) => c.id).join(", ");
  return `Sections: [${kidIds}]. Data cells: [${cells}]. Nodes: ${countNodes(app.root.k)}.`;
}
function countNodes(k) {
  let count = 1;
  if (k.kids) for (const kid of k.kids) count += countNodes(kid.k);
  return count;
}
function getRootKids(app) {
  const k = app.root.k;
  if (k.kind === 0) return k.kids;
  return [];
}
function rebuildRoot(currentApp, kids, cells, edges) {
  const rootK = currentApp.root.k;
  return {
    ...currentApp,
    root: { ...currentApp.root, k: { ...rootK, kids } },
    cells: cells || currentApp.cells,
    edges: edges || currentApp.edges
  };
}
function addPricingSection(currentApp) {
  const kids = getRootKids(currentApp);
  const priceTy = tyRec([
    { name: "key", ty: tyStr },
    { name: "tier", ty: tyStr },
    { name: "price", ty: tyStr },
    { name: "per", ty: tyStr },
    { name: "feat", ty: tyStr }
  ]);
  const cells = [
    ...currentApp.cells,
    cell(
      "pricing_data",
      tyList(priceTy),
      list(priceTy, [
        rec({
          key: str("p0"),
          tier: str("Starter"),
          price: str("0"),
          per: str("free"),
          feat: str("3 pages, 1 user")
        }),
        rec({
          key: str("p1"),
          tier: str("Pro"),
          price: str("29"),
          per: str("/mo"),
          feat: str("Unlimited, 5 users, API")
        }),
        rec({
          key: str("p2"),
          tier: str("Team"),
          price: str("99"),
          per: str("/mo"),
          feat: str("Everything, SSO, support")
        })
      ])
    )
  ];
  const edges = [
    ...currentApp.edges,
    edge({ kind: 1, name: "tier" }, { kind: 0 }, "price-tier", Slot.SText),
    edge({ kind: 1, name: "price" }, { kind: 0 }, "price-amt", Slot.SText),
    edge({ kind: 1, name: "per" }, { kind: 0 }, "price-per", Slot.SText),
    edge({ kind: 1, name: "feat" }, { kind: 0 }, "price-feat", Slot.SText)
  ];
  kids.push(
    child(
      "pricing-section",
      stack(
        "pricing-section",
        Dir.DV,
        SpaceRank.Between,
        [
          child(
            "price-label",
            text("price-label", "Pricing", {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            }),
            "a0",
            {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            },
            Role.RNote
          ),
          child(
            "price-head",
            text("price-head", "Simple, transparent pricing", {
              step: "3",
              fg: "ink-100",
              weight: "700",
              align: "center"
            }),
            "aG",
            { step: "3", fg: "ink-100", weight: "700", align: "center" },
            Role.RSub
          ),
          child(
            "price-grid",
            each(
              "price-grid",
              "pricing_data",
              [
                child(
                  "price-card",
                  stack(
                    "price-card",
                    Dir.DV,
                    SpaceRank.Within,
                    [
                      child(
                        "price-tier",
                        text("price-tier", "", {
                          step: "1",
                          fg: "ink-100",
                          weight: "700"
                        }),
                        "a0",
                        { step: "1", fg: "ink-100", weight: "700" }
                      ),
                      child(
                        "price-amt",
                        text("price-amt", "", {
                          step: "4",
                          fg: "ink-100",
                          weight: "800"
                        }),
                        "aG",
                        { step: "4", fg: "ink-100", weight: "800" }
                      ),
                      child(
                        "price-per",
                        text("price-per", "", { step: "0", fg: "ink-40" }),
                        "aV",
                        { step: "0", fg: "ink-40" },
                        Role.RNote
                      ),
                      child(
                        "price-feat",
                        text("price-feat", "", { step: "0", fg: "ink-50" }),
                        "bD",
                        { step: "0", fg: "ink-50" },
                        Role.RBody
                      )
                    ],
                    {
                      pad: SpaceRank.GroupPad,
                      border: "default",
                      radius: "xl"
                    }
                  ),
                  "a0",
                  {
                    pad: SpaceRank.GroupPad,
                    border: "default",
                    radius: "xl"
                  },
                  Role.RItem
                )
              ],
              { pad: SpaceRank.Between }
            ),
            "aV",
            { pad: SpaceRank.Between }
          )
        ],
        { pad: SpaceRank.Page }
      ),
      "aV",
      { pad: SpaceRank.Page }
    )
  );
  return {
    app: rebuildRoot(currentApp, kids, cells, edges),
    reply: "Added a pricing section with 3 tiers."
  };
}
function addTestimonialsSection(currentApp) {
  const kids = getRootKids(currentApp);
  const testTy = tyRec([
    { name: "key", ty: tyStr },
    { name: "quote", ty: tyStr },
    { name: "name", ty: tyStr },
    { name: "role", ty: tyStr }
  ]);
  const cells = [
    ...currentApp.cells,
    cell(
      "testimonials_data",
      tyList(testTy),
      list(testTy, [
        rec({
          key: str("t0"),
          quote: str(
            "This tool changed how we build pages. From idea to production in minutes."
          ),
          name: str("Sarah Chen"),
          role: str("CTO, Meridian")
        }),
        rec({
          key: str("t1"),
          quote: str(
            "The typed IR approach means no more broken layouts. Everything just works."
          ),
          name: str("Alex Rivera"),
          role: str("Founder, Northwind")
        }),
        rec({
          key: str("t2"),
          quote: str(
            "We replaced three tools with this. The conversational editing is incredible."
          ),
          name: str("Maya Patel"),
          role: str("Lead, Scale")
        })
      ])
    )
  ];
  const edges = [
    ...currentApp.edges,
    edge({ kind: 1, name: "quote" }, { kind: 0 }, "test-quote", Slot.SText),
    edge({ kind: 1, name: "name" }, { kind: 0 }, "test-name", Slot.SText),
    edge({ kind: 1, name: "role" }, { kind: 0 }, "test-role", Slot.SText)
  ];
  kids.push(
    child(
      "testimonials-section",
      stack(
        "testimonials-section",
        Dir.DV,
        SpaceRank.Between,
        [
          child(
            "test-label",
            text("test-label", "Testimonials", {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            }),
            "a0",
            {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            },
            Role.RNote
          ),
          child(
            "test-head",
            text("test-head", "What people are saying", {
              step: "3",
              fg: "ink-100",
              weight: "700",
              align: "center"
            }),
            "aG",
            { step: "3", fg: "ink-100", weight: "700", align: "center" },
            Role.RSub
          ),
          child(
            "test-grid",
            each(
              "test-grid",
              "testimonials_data",
              [
                child(
                  "test-card",
                  stack(
                    "test-card",
                    Dir.DV,
                    SpaceRank.Within,
                    [
                      child(
                        "test-quote",
                        text("test-quote", "", { step: "1", fg: "ink-70" }),
                        "a0",
                        { step: "1", fg: "ink-70" },
                        Role.RBody
                      ),
                      child(
                        "test-name",
                        text("test-name", "", {
                          step: "0",
                          fg: "ink-100",
                          weight: "600"
                        }),
                        "aG",
                        { step: "0", fg: "ink-100", weight: "600" }
                      ),
                      child(
                        "test-role",
                        text("test-role", "", { step: "mono0", fg: "ink-40" }),
                        "aV",
                        { step: "mono0", fg: "ink-40" },
                        Role.RNote
                      )
                    ],
                    {
                      pad: SpaceRank.Within,
                      border: "default",
                      radius: "xl"
                    }
                  ),
                  "a0",
                  {
                    pad: SpaceRank.Within,
                    border: "default",
                    radius: "xl"
                  },
                  Role.RItem
                )
              ],
              { pad: SpaceRank.Between }
            ),
            "aV",
            { pad: SpaceRank.Between }
          )
        ],
        { pad: SpaceRank.Page }
      ),
      "aV",
      { pad: SpaceRank.Page }
    )
  );
  return {
    app: rebuildRoot(currentApp, kids, cells, edges),
    reply: "Added a testimonials section with 3 quotes."
  };
}
function addFooterSection(currentApp) {
  const kids = getRootKids(currentApp);
  kids.push(
    child(
      "footer-section",
      stack(
        "footer-section",
        Dir.DV,
        SpaceRank.Within,
        [
          child(
            "footer-links",
            stack(
              "footer-links",
              Dir.DH,
              SpaceRank.Between,
              [
                child(
                  "footer-col1",
                  text("footer-col1", "Product", {
                    step: "0",
                    fg: "ink-50",
                    weight: "600"
                  }),
                  "a0",
                  { step: "0", fg: "ink-50", weight: "600" }
                ),
                child(
                  "footer-col2",
                  text("footer-col2", "Company", {
                    step: "0",
                    fg: "ink-50",
                    weight: "600"
                  }),
                  "aG",
                  { step: "0", fg: "ink-50", weight: "600" }
                ),
                child(
                  "footer-col3",
                  text("footer-col3", "Legal", {
                    step: "0",
                    fg: "ink-50",
                    weight: "600"
                  }),
                  "aV",
                  { step: "0", fg: "ink-50", weight: "600" }
                )
              ],
              { pad: SpaceRank.Within }
            ),
            "a0",
            { pad: SpaceRank.Within }
          ),
          child(
            "footer-copy",
            text("footer-copy", "\xA9 2025 \u2014 Built with Valoric", {
              step: "mono0",
              fg: "ink-30",
              align: "center"
            }),
            "aG",
            { step: "mono0", fg: "ink-30", align: "center" },
            Role.RNote
          )
        ],
        { pad: SpaceRank.Page, border: "default" }
      ),
      "nb",
      { pad: SpaceRank.Page, border: "default" }
    )
  );
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Added a footer with links and copyright."
  };
}
function addContactSection(currentApp) {
  const kids = getRootKids(currentApp);
  kids.push(
    child(
      "contact-section",
      stack(
        "contact-section",
        Dir.DV,
        SpaceRank.Within,
        [
          child(
            "contact-label",
            text("contact-label", "Contact", {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            }),
            "a0",
            {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            },
            Role.RNote
          ),
          child(
            "contact-head",
            text("contact-head", "Let's talk", {
              step: "3",
              fg: "ink-100",
              weight: "700",
              align: "center"
            }),
            "aG",
            { step: "3", fg: "ink-100", weight: "700", align: "center" },
            Role.RSub
          ),
          child(
            "contact-sub",
            text(
              "contact-sub",
              "Fill out the form and we'll get back within 24 hours.",
              { step: "0", fg: "ink-50", align: "center" }
            ),
            "aV",
            { step: "0", fg: "ink-50", align: "center" },
            Role.RBody
          ),
          child(
            "contact-name",
            input("contact-name", "name", "Your name", {
              pad: SpaceRank.Within,
              border: "strong",
              radius: "lg"
            }),
            "aG",
            {
              pad: SpaceRank.Within,
              border: "strong",
              radius: "lg"
            }
          ),
          child(
            "contact-email",
            input("contact-email", "email", "you@company.com", {
              pad: SpaceRank.Within,
              border: "strong",
              radius: "lg"
            }),
            "aV",
            {
              pad: SpaceRank.Within,
              border: "strong",
              radius: "lg"
            }
          ),
          child(
            "contact-btn",
            button(
              "contact-btn",
              "Send Message",
              { kind: 0, cell: "sent", to: str("sent") },
              {
                bg: "ink-100",
                fg: "ink-10",
                pad: SpaceRank.Within,
                radius: "lg",
                weight: "600"
              }
            ),
            "bC",
            {
              bg: "ink-100",
              fg: "ink-10",
              pad: SpaceRank.Within,
              radius: "lg",
              weight: "600"
            }
          )
        ],
        { pad: SpaceRank.Page, align: "center" }
      ),
      "bD",
      { pad: SpaceRank.Page, align: "center" }
    )
  );
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Added a contact section with name, email, and message form."
  };
}
function addFeaturesSection(currentApp) {
  const kids = getRootKids(currentApp);
  const featTy = tyRec([
    { name: "key", ty: tyStr },
    { name: "name", ty: tyStr },
    { name: "desc", ty: tyStr }
  ]);
  const cells = [
    ...currentApp.cells,
    cell(
      "features_data",
      tyList(featTy),
      list(featTy, [
        rec({
          key: str("f0"),
          name: str("Fast"),
          desc: str("Sub-second generation. No waiting, no loading states.")
        }),
        rec({
          key: str("f1"),
          name: str("Portable"),
          desc: str("Pure JSON IR. No lock-in, no proprietary format.")
        }),
        rec({
          key: str("f2"),
          name: str("Editable"),
          desc: str("Click anything to edit. Visual + conversational.")
        }),
        rec({
          key: str("f3"),
          name: str("Typed"),
          desc: str("Structural correctness guaranteed before render.")
        }),
        rec({
          key: str("f4"),
          name: str("Offline"),
          desc: str("Runs entirely in the browser. No server needed.")
        }),
        rec({
          key: str("f5"),
          name: str("Composable"),
          desc: str("Sections snap together. Reuse, remix, rebuild.")
        })
      ])
    )
  ];
  const edges = [
    ...currentApp.edges,
    edge({ kind: 1, name: "name" }, { kind: 0 }, "feat-name", Slot.SText),
    edge({ kind: 1, name: "desc" }, { kind: 0 }, "feat-desc", Slot.SText)
  ];
  kids.push(
    child(
      "features-section",
      stack(
        "features-section",
        Dir.DV,
        SpaceRank.Between,
        [
          child(
            "feat-label",
            text("feat-label", "Features", {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            }),
            "a0",
            {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            },
            Role.RNote
          ),
          child(
            "feat-head",
            text("feat-head", "Everything you need", {
              step: "3",
              fg: "ink-100",
              weight: "700",
              align: "center"
            }),
            "aG",
            { step: "3", fg: "ink-100", weight: "700", align: "center" },
            Role.RSub
          ),
          child(
            "feat-grid",
            each(
              "feat-grid",
              "features_data",
              [
                child(
                  "feat-card",
                  stack(
                    "feat-card",
                    Dir.DV,
                    SpaceRank.Within,
                    [
                      child(
                        "feat-name",
                        text("feat-name", "", {
                          step: "1",
                          fg: "ink-100",
                          weight: "700"
                        }),
                        "a0",
                        { step: "1", fg: "ink-100", weight: "700" }
                      ),
                      child(
                        "feat-desc",
                        text("feat-desc", "", { step: "0", fg: "ink-50" }),
                        "aG",
                        { step: "0", fg: "ink-50" },
                        Role.RBody
                      )
                    ],
                    {
                      pad: SpaceRank.Within,
                      border: "default",
                      radius: "xl"
                    }
                  ),
                  "a0",
                  {
                    pad: SpaceRank.Within,
                    border: "default",
                    radius: "xl"
                  },
                  Role.RItem
                )
              ],
              { pad: SpaceRank.Between }
            ),
            "aV",
            { pad: SpaceRank.Between }
          )
        ],
        { pad: SpaceRank.Page }
      ),
      "aV",
      { pad: SpaceRank.Page }
    )
  );
  return {
    app: rebuildRoot(currentApp, kids, cells, edges),
    reply: "Added a features section with 6 cards."
  };
}
function addCTASection(currentApp) {
  const kids = getRootKids(currentApp);
  kids.push(
    child(
      "cta-section",
      stack(
        "cta-section",
        Dir.DV,
        SpaceRank.Within,
        [
          child(
            "cta-head",
            text("cta-head", "Ready to build?", {
              step: "3",
              fg: "ink-100",
              weight: "700",
              align: "center"
            }),
            "a0",
            { step: "3", fg: "ink-100", weight: "700", align: "center" },
            Role.RSub
          ),
          child(
            "cta-sub",
            text("cta-sub", "Start creating. No signup, no limits.", {
              step: "0",
              fg: "ink-50",
              align: "center"
            }),
            "aG",
            { step: "0", fg: "ink-50", align: "center" },
            Role.RBody
          ),
          child(
            "cta-btn",
            button(
              "cta-btn",
              "Get Started",
              { kind: 0, cell: "cta", to: str("clicked") },
              {
                bg: "ink-100",
                fg: "ink-10",
                pad: SpaceRank.Within,
                radius: "lg",
                weight: "600"
              }
            ),
            "aV",
            {
              bg: "ink-100",
              fg: "ink-10",
              pad: SpaceRank.Within,
              radius: "lg",
              weight: "600"
            }
          )
        ],
        { pad: SpaceRank.Sections, align: "center" }
      ),
      "bD",
      { pad: SpaceRank.Sections, align: "center" }
    )
  );
  return { app: rebuildRoot(currentApp, kids), reply: "Added a CTA section." };
}
function enhanceHero(currentApp) {
  const kids = getRootKids(currentApp);
  for (let i = 0; i < kids.length; i++) {
    const k = kids[i].k;
    if (k.kind === 1 && kids[i].id.includes("hero")) {
      kids[i] = { ...kids[i], style: { ...k, step: "5", weight: "800" } };
    }
  }
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Enhanced the hero section."
  };
}
function makeMinimal(currentApp) {
  var _a;
  const kids = getRootKids(currentApp);
  for (const kid of kids) {
    if (((_a = kid.style) == null ? void 0 : _a.pad) !== void 0 && kid.style.pad < SpaceRank.Page) {
      kid.style = {
        ...kid.style,
        pad: Math.min(kid.style.pad + 1, SpaceRank.Page)
      };
    }
  }
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Made the design more minimal \u2014 increased whitespace, reduced noise."
  };
}
function makeSpacious(currentApp) {
  var _a;
  const kids = getRootKids(currentApp);
  for (const kid of kids) {
    if (((_a = kid.style) == null ? void 0 : _a.pad) !== void 0) {
      kid.style = {
        ...kid.style,
        pad: Math.min(kid.style.pad + 2, SpaceRank.Page)
      };
    }
  }
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Added more breathing room between sections."
  };
}
function makeBold(currentApp) {
  var _a;
  const kids = getRootKids(currentApp);
  for (const kid of kids) {
    if (((_a = kid.style) == null ? void 0 : _a.weight) && Number(kid.style.weight) < 700) {
      kid.style = { ...kid.style, weight: "700" };
    }
  }
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Made text bolder for more impact."
  };
}
function makeCompact(currentApp) {
  var _a;
  const kids = getRootKids(currentApp);
  for (const kid of kids) {
    if (((_a = kid.style) == null ? void 0 : _a.pad) !== void 0 && kid.style.pad > SpaceRank.Within) {
      kid.style = {
        ...kid.style,
        pad: Math.max(kid.style.pad - 1, SpaceRank.Within)
      };
    }
  }
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Made the layout more compact."
  };
}
function removeSection(currentApp, name) {
  const kids = getRootKids(currentApp).filter((k) => !k.id.includes(name));
  return {
    app: rebuildRoot(currentApp, kids),
    reply: `Removed the ${name} section.`
  };
}
function addGenericSection(currentApp, title, body) {
  const kids = getRootKids(currentApp);
  const sectionId = `section_${Date.now().toString(36)}`;
  kids.push(
    child(
      sectionId,
      stack(
        sectionId,
        Dir.DV,
        SpaceRank.Within,
        [
          child(
            `${sectionId}-head`,
            text(`${sectionId}-head`, title, {
              step: "3",
              fg: "ink-100",
              weight: "700",
              align: "center"
            }),
            "a0",
            { step: "3", fg: "ink-100", weight: "700", align: "center" },
            Role.RSub
          ),
          child(
            `${sectionId}-body`,
            text(`${sectionId}-body`, body, {
              step: "0",
              fg: "ink-60",
              align: "center"
            }),
            "aG",
            { step: "0", fg: "ink-60", align: "center" },
            Role.RBody
          )
        ],
        { pad: SpaceRank.Page, align: "center" }
      ),
      "aV",
      { pad: SpaceRank.Page, align: "center" }
    )
  );
  return {
    app: rebuildRoot(currentApp, kids),
    reply: `Added a new section: "${title.slice(0, 40)}"`
  };
}
function changeHeroText(currentApp, newText) {
  const kids = getRootKids(currentApp);
  for (let i = 0; i < kids.length; i++) {
    const k = kids[i].k;
    if (k.kind === 1 && kids[i].id.includes("hero")) {
      kids[i] = { ...kids[i], k: { ...k, content: newText } };
    }
  }
  return {
    app: rebuildRoot(currentApp, kids),
    reply: `Changed hero text to "${newText}".`
  };
}
function changeColorScheme(currentApp, scheme) {
  var _a, _b;
  const kids = getRootKids(currentApp);
  const bgMap = {
    dark: "ink-100",
    warm: "status-warning-surface",
    cool: "accent-surface"
  };
  const fgMap = {
    dark: "ink-10",
    warm: "ink-90",
    cool: "ink-90"
  };
  const bg = (_a = bgMap[scheme]) != null ? _a : "paper-10";
  const fg = (_b = fgMap[scheme]) != null ? _b : "ink-100";
  for (const kid of kids) {
    if (kid.style) {
      kid.style = { ...kid.style, fg };
    }
  }
  return {
    app: {
      ...currentApp,
      root: { ...currentApp.root, style: { ...currentApp.root.style, bg } }
    },
    reply: `Applied ${scheme} color scheme.`
  };
}
function applyRuleEdit(currentApp, instruction, _selectedId) {
  const lower = instruction.toLowerCase();
  if (/(add|insert).*(pricing|price)/.test(lower))
    return addPricingSection(currentApp);
  if (/(add|insert).*(testimonial|review)/.test(lower))
    return addTestimonialsSection(currentApp);
  if (/(add|insert).*(footer)/.test(lower)) return addFooterSection(currentApp);
  if (/(add|insert).*(contact|form)/.test(lower))
    return addContactSection(currentApp);
  if (/(add|insert).*(feature)/.test(lower))
    return addFeaturesSection(currentApp);
  if (/(add|insert).*(cta|call.to.action)/.test(lower))
    return addCTASection(currentApp);
  if (/(make|more).*(minimal|clean|simple)/.test(lower))
    return makeMinimal(currentApp);
  if (/(make|more).*(spacious|whitespace|breathing)/.test(lower))
    return makeSpacious(currentApp);
  if (/(make|more).*(bold|strong|impactful)/.test(lower))
    return makeBold(currentApp);
  if (/(make|more).*(compact|dense|tight)/.test(lower))
    return makeCompact(currentApp);
  if (/(improve|enhance|better).*(hero)/.test(lower))
    return enhanceHero(currentApp);
  if (/(remove|delete).*(hero)/.test(lower))
    return removeSection(currentApp, "hero");
  return addGenericSection(currentApp, instruction.slice(0, 60), instruction);
}

const edit_post$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: edit_post
});

const TAVILY_BASE = "https://api.tavily.com";
const LONGCAT_BASE = "https://api.longcat.ai/openai/v1";
const LONGCAT_MODEL = "LongCat-2.0";
const generate_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { intent } = body;
  if (!(intent == null ? void 0 : intent.trim())) {
    return { error: "Missing required field: intent" };
  }
  const apiKey = process.env.LONGCAT_API_KEY || "";
  const tavilyKey = process.env.TAVILY_API_KEY || "";
  if (!apiKey) {
    const app = parseIntent(intent);
    return { app, mode: "rule-based" };
  }
  try {
    const enhanced = await enhanceWithLlm(
      intent,
      apiKey,
      tavilyKey || void 0
    );
    return { app: enhanced, mode: "llm" };
  } catch {
    const app = parseIntent(intent);
    return { app, mode: "rule-based-fallback" };
  }
});
async function enhanceWithLlm(intent, apiKey, tavilyKey) {
  var _a, _b, _c, _d;
  const systemPrompt = `You are an intent parser for a web page generator. Extract structured data from natural language.

Given a user's description, return JSON with:
- "archetype": one of: landing, restaurant, portfolio, shop, blog, saas, event, comic, fitness
- "name": the entity name (e.g. "Marios", "Studio North")
- "tagline": a short tagline if mentioned
- "items": array of items if mentioned (menu items, products, features, etc.)
- "email": email if found
- "phone": phone if found

Respond with ONLY JSON. No markdown, no explanation.

Example: "a restaurant called Marios with pizza pasta salad and steak"
Returns: {"archetype":"restaurant","name":"Marios","items":["pizza","pasta","salad","steak"]}`;
  const response = await fetch(`${LONGCAT_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: LONGCAT_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: intent }
      ],
      max_tokens: 150,
      temperature: 0.2
    })
  });
  if (!response.ok) throw new Error(`LLM error: ${response.status}`);
  const data = await response.json();
  const content = ((_c = (_b = (_a = data.choices) == null ? void 0 : _a[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) || "{}";
  const parsed = JSON.parse(((_d = content.match(/\{[\s\S]*\}/)) == null ? void 0 : _d[0]) || "{}");
  let structuredIntent = `a ${parsed.archetype || "landing"} page`;
  if (parsed.name) structuredIntent += ` called ${parsed.name}`;
  if (parsed.tagline) structuredIntent += ` \u2014 ${parsed.tagline}`;
  if (parsed.items && Array.isArray(parsed.items) && parsed.items.length > 0) {
    structuredIntent += ` with ${parsed.items.join(" ")}`;
  }
  if (parsed.email) structuredIntent += ` email ${parsed.email}`;
  if (tavilyKey && parsed.archetype && parsed.name) {
    const enriched = await enrichItemsWithTavily(
      parsed.archetype,
      parsed.name,
      parsed.items || [],
      tavilyKey
    );
    if (enriched.length > 0) {
      structuredIntent = `a ${parsed.archetype} page`;
      if (parsed.name) structuredIntent += ` called ${parsed.name}`;
      if (parsed.tagline) structuredIntent += ` \u2014 ${parsed.tagline}`;
      structuredIntent += ` with ${enriched.join(" ")}`;
      if (parsed.email) structuredIntent += ` email ${parsed.email}`;
    }
  }
  return parseIntent(structuredIntent);
}
async function enrichItemsWithTavily(archetype, name, items, apiKey) {
  const query = buildTavilyQuery(archetype, name, items);
  try {
    const res = await fetch(`${TAVILY_BASE}/search`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: apiKey,
        query,
        max_results: 3,
        include_answer: true,
        search_depth: "basic"
      })
    });
    if (!res.ok) return items;
    const data = await res.json();
    if (!data.answer) return items;
    const extracted = extractItemsFromText(data.answer, 6);
    const merged = [...items];
    for (const item of extracted) {
      if (!merged.some(
        (existing) => existing.toLowerCase() === item.toLowerCase()
      )) {
        merged.push(item);
      }
    }
    return merged;
  } catch {
    return items;
  }
}
function buildTavilyQuery(archetype, name, items) {
  const itemStr = items.length > 0 ? items.join(", ") : "";
  switch (archetype) {
    case "restaurant":
      return `${name} restaurant menu popular dishes ${itemStr}`;
    case "shop":
      return `${name} store products merchandise ${itemStr}`;
    case "portfolio":
      return `${name} studio portfolio projects ${itemStr}`;
    case "saas":
      return `${name} software features capabilities ${itemStr}`;
    case "event":
      return `${name} conference schedule speakers ${itemStr}`;
    case "fitness":
      return `${name} fitness classes programs ${itemStr}`;
    default:
      return `${name} ${itemStr || "landing page features"}`;
  }
}
function extractItemsFromText(text, max) {
  const numbered = text.match(/(?:^|\n)\s*\d+[.)]\s*(.+)/g);
  if (numbered && numbered.length >= 2) {
    return numbered.map((l) => l.replace(/^\s*\d+[.)]\s*/, "").trim()).filter((l) => l.length > 2 && l.length < 60).slice(0, max);
  }
  const parts = text.split(/[,;]/).map((s) => s.trim());
  if (parts.length >= 3) {
    return parts.filter((p) => p.length > 2 && p.length < 60).slice(0, max);
  }
  return text.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.length > 10 && s.length < 60).slice(0, max);
}

const generate_post$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: generate_post
});

const stats_get = defineEventHandler(() => {
  const storage = getStorage();
  return storage.getStats();
});

const stats_get$1 = /*#__PURE__*/Object.freeze({
  __proto__: null,
  default: stats_get
});
//# sourceMappingURL=index.mjs.map
