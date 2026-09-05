import { Injectable } from '@angular/core';
import type { App } from '@valoric/kernel/ir';
import { fold, type Rt } from '@valoric/kernel/runtime';
import {
  compressToEncodedURIComponent,
  decompressFromEncodedURIComponent,
} from 'lz-string';

export interface SharedState {
  app: App;
  rt: Rt;
  intent: string;
  ts: number;
}

const SHARE_PARAM = 'd';
const INTENT_PARAM = 'i';

@Injectable({ providedIn: 'root' })
export class UrlStateService {
  encodeApp(app: App): string {
    return compressToEncodedURIComponent(JSON.stringify(app));
  }

  decodeApp(encoded: string): App | null {
    try {
      const json = decompressFromEncodedURIComponent(encoded);
      if (!json) return null;
      return JSON.parse(json) as App;
    } catch {
      return null;
    }
  }

  buildShareUrl(app: App, intent?: string): string {
    const url = new URL(window.location.href);
    url.searchParams.set(SHARE_PARAM, this.encodeApp(app));
    if (intent) {
      url.searchParams.set(INTENT_PARAM, intent.slice(0, 200));
    } else {
      url.searchParams.delete(INTENT_PARAM);
    }
    url.hash = '';
    return url.toString();
  }

  parseShareFromUrl(): SharedState | null {
    const url = new URL(window.location.href);
    const encoded = url.searchParams.get(SHARE_PARAM);
    if (!encoded) return null;

    const app = this.decodeApp(encoded);
    if (!app) return null;

    const rt = fold(app);
    const intent = url.searchParams.get(INTENT_PARAM) || '';
    return { app, rt, intent, ts: Date.now() };
  }

  updateUrlForApp(app: App, intent?: string, replace = false): void {
    const url = this.buildShareUrl(app, intent);
    if (replace) {
      window.history.replaceState({}, '', url);
    } else {
      window.history.pushState({}, '', url);
    }
  }

  async copyShareLink(app: App, intent?: string): Promise<boolean> {
    const url = this.buildShareUrl(app, intent);
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      return false;
    }
  }
}
