import { computed, Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { DemoConfig } from '@valoric/kernel/demos';
import type { App, NodeKindData, ChildEntry } from '@valoric/kernel/ir';
import { parseIntent } from '@valoric/kernel/parser';
import { fold, type Rt } from '@valoric/kernel/runtime';
import type { SsgResult } from '@valoric/ssg';
import { BuilderService, type HistoryState } from './builder.service';
import { UrlStateService } from './url-state.service';

interface Generation {
  id: string;
  intent: string;
  app: App;
  rt: Rt;
  createdAt: number;
}

const STORAGE_KEY = 'valoric-generations';

// Imported lazily to keep the service file a clean Tier-3 port.
import * as _demos from '@valoric/kernel/demos';
import * as _ssg from '@valoric/ssg';

@Injectable({ providedIn: 'root' })
export class ValoricAppService {
  // -- core signals --
  intent = signal('');
  mode = signal<'intent' | 'url'>('intent');
  currentApp = signal<App | null>(null);
  rt = signal<Rt | null>(null);
  showDemo = signal(true);
  transitioning = signal(false);
  inputFocused = signal(false);

  // Generation history
  generations = signal<Generation[]>([]);
  showHistory = signal(true);
  generating = signal(false);
  generationError = signal<string | null>(null);

  // Builder state
  viewMode = signal<'edit' | 'preview'>('edit');
  selectedId = signal<string | null>(null);
  hoveredId = signal<string | null>(null);
  deviceWidth = signal<number | null>(null);

  // Undo/redo
  historyState = signal<HistoryState | null>(null);
  canUndo = computed(() => this.builder.canUndo(this.historyState()));
  canRedo = computed(() => this.builder.canRedo(this.historyState()));

  // Demos
  activeDemo = signal<DemoConfig | null>(null);

  // Share
  shareUrl = signal('');
  copiedLink = signal(false);
  activeGenerationId = signal<string | null>(null);

  // SSG export
  showExport = signal(false);
  exportedHtml = signal('');
  exportedCss = signal('');
  exportStats = signal<SsgResult['stats'] | null>(null);
  copyState = signal('Copy HTML');

  // Placeholder cycling
  activePlaceholder = signal('');

  // Status
  statusText = computed(() => {
    const app = this.currentApp();
    if (!app) return 'ready';
    let nodeCount = 0;
    const count = (n: NodeKindData) => {
      nodeCount++;
      for (const k of this.kidsOf(n)) count(k.k);
    };
    count(app.root.k);
    return `${nodeCount} nodes · ${app.cells.length} cells · ${app.edges.length} edges`;
  });

  readonly demos: DemoConfig[] = _demos.demos;

  readonly devicePresets = [
    { label: 'Desktop', width: null as number | null },
    { label: 'Tablet', width: 768 },
    { label: 'Mobile', width: 375 },
  ];

  private urlUpdateTimer: ReturnType<typeof setTimeout> | null = null;
  private lastIntentForUrl = '';

  // Placeholder typing state
  private phTimer: ReturnType<typeof setTimeout> | null = null;
  private phIndex = 0;
  private phChar = 0;
  private phDeleting = false;

  private readonly placeholderExamples = [
    'a restaurant called Marios with pizza pasta salad',
    'a saas called Pulse with typed IR and edge runtime',
    'a shop called Goods with t-shirt hoodie cap mug',
    'a portfolio for Studio North with branding web app',
    'a fitness studio called Move with yoga HIIT strength',
    'an event called Merge 2025 with workshops talks',
  ];

  private builder = inject(BuilderService);
  private urlState = inject(UrlStateService);
  private http = inject(HttpClient);

  // -- history persistence --
  loadGenerations(): Generation[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Generation[]) : [];
  }

  saveGenerations() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.generations()));
  }

  addToHistory(app: App, folded: Rt, intentText: string) {
    this.generations.update((g) => {
      const next = [
        {
          id: `gen_${Date.now().toString(36)}`,
          intent: intentText,
          app,
          rt: folded,
          createdAt: Date.now(),
        },
        ...g,
      ];
      return next.length > 20 ? next.slice(0, 20) : next;
    });
    this.saveGenerations();
  }

  loadGeneration(gen: Generation) {
    this.transitioning.set(true);
    this.activeDemo.set(null);
    this.activeGenerationId.set(gen.id);
    const url = new URL(window.location.href);
    url.searchParams.delete('demo');
    window.history.pushState({}, '', url.toString());
    setTimeout(() => {
      this.currentApp.set(gen.app);
      this.rt.set(gen.rt);
      this.initHistory(gen.app);
      this.showDemo.set(true);
      this.viewMode.set('edit');
      this.selectedId.set(null);
      this.lastIntentForUrl = gen.intent;
      this.urlState.updateUrlForApp(gen.app, gen.intent, true);
      this.shareUrl.set(this.urlState.buildShareUrl(gen.app, gen.intent));
      this.transitioning.set(false);
    }, 150);
  }

  removeGeneration(id: string) {
    this.generations.update((g) => g.filter((gen) => gen.id !== id));
    this.saveGenerations();
  }

  // -- undo/redo --
  initHistory(app: App) {
    this.historyState.set(this.builder.createHistory(app));
  }

  pushToHistory(app: App) {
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

  // -- placeholder cycling --
  startPlaceholderCycle() {
    this.stopPlaceholderCycle();
    this.phTimer = setTimeout(() => this.tickPlaceholder(), 800);
  }

  stopPlaceholderCycle() {
    if (this.phTimer) clearTimeout(this.phTimer);
    this.phTimer = null;
  }

  private tickPlaceholder() {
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
    this.phTimer = setTimeout(
      () => this.tickPlaceholder(),
      this.phDeleting ? 28 : 46,
    );
  }

  // -- demos --
  loadDemo(demo: DemoConfig) {
    this.transitioning.set(true);
    this.activeDemo.set(demo);
    this.activeGenerationId.set(null);
    const url = new URL(window.location.href);
    url.searchParams.set('demo', demo.id);
    window.history.pushState({}, '', url.toString());
    setTimeout(() => {
      const app = demo.build();
      this.currentApp.set(app);
      this.rt.set(fold(app));
      this.initHistory(app);
      this.showDemo.set(true);
      this.viewMode.set('edit');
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
    url.searchParams.delete('demo');
    url.searchParams.delete('d');
    url.searchParams.delete('i');
    window.history.pushState({}, '', url.toString());
    this.shareUrl.set('');
    this.lastIntentForUrl = '';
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

  navigateDemo(direction: 1 | -1) {
    const currentIdx = this.demos.findIndex(
      (d) => d.id === this.activeDemo()?.id,
    );
    const nextIdx = currentIdx + direction;
    if (nextIdx >= 0 && nextIdx < this.demos.length)
      this.loadDemo(this.demos[nextIdx]);
  }

  onDemoKeydown(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      this.navigateDemo(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.navigateDemo(-1);
    } else if (e.key === 'Escape') {
      this.selectedId.set(null);
    }
  }

  // -- compile / generate --
  async compileIntent(input: string) {
    if (!input.trim()) return;
    this.generating.set(true);
    this.generationError.set(null);
    const startTime = performance.now();
    try {
      const result = await this.http
        .post<{ app: App; mode: string }>('/api/generate', { intent: input })
        .toPromise()
        .catch(() => null);
      const app = result?.app || parseIntent(input);
      const folded = fold(app);
      const generatedMs = Math.round(performance.now() - startTime);
      this.currentApp.set(app);
      this.rt.set(folded);
      this.activeDemo.set(null);
      this.activeGenerationId.set(null);
      this.initHistory(app);
      this.addToHistory(app, folded, input);

      const appId = `app_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
      this.http
        .post('/api/apps', {
          id: appId,
          name: this.extractName(input),
          archetype: this.detectArchetype(input),
          intent: input,
          ir: app,
          generatedMs,
          tags: ['generated', this.detectArchetype(input)],
        })
        .subscribe({ error: () => {} });

      this.showDemo.set(true);
      this.viewMode.set('edit');
      this.selectedId.set(null);
      this.intent.set('');
      this.lastIntentForUrl = input;
      this.urlState.updateUrlForApp(app, input, true);
      this.shareUrl.set(this.urlState.buildShareUrl(app, input));
    } catch (e: unknown) {
      this.generationError.set(
        e instanceof Error ? e.message : 'Generation failed',
      );
    } finally {
      this.generating.set(false);
    }
  }

  async onSubmit() {
    if (this.mode() === 'intent') await this.compileIntent(this.intent());
    else await this.ingestUrl(this.intent());
  }

  async ingestUrl(url: string) {
    try {
      const domain = new URL(url.startsWith('http') ? url : `https://${url}`)
        .hostname;
      const name = domain.split('.')[0];
      await this.compileIntent(
        `a landing page for ${name.charAt(0).toUpperCase() + name.slice(1)} — imported from ${domain}`,
      );
    } catch {
      await this.compileIntent(`a landing page for ${url}`);
    }
  }

  toggleMode() {
    this.mode.update((m) => (m === 'intent' ? 'url' : 'intent'));
    this.intent.set('');
  }

  // -- mutations --
  handleMutate(app: App) {
    this.currentApp.set(app);
    this.rt.set(fold(app));
    this.pushToHistory(app);
    this.scheduleUrlUpdate();
  }

  handleSelect(nodeId: string | null) {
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

  onTextEdit(nodeId: string, text: string) {
    const rt = this.rt();
    if (rt) {
      if (!rt.slots[nodeId]) rt.slots[nodeId] = {};
      rt.slots[nodeId]['text'] = text;
    }
  }

  // -- share --
  getShareUrl(): string {
    const demo = this.activeDemo();
    return demo ? `${window.location.origin}?demo=${demo.id}` : '';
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
    setTimeout(() => this.copiedLink.set(false), 2000);
  }

  // -- SSG export --
  exportHTML() {
    const app = this.currentApp();
    const rt = this.rt();
    if (!app || !rt) return;
    const result = _ssg.compile(app, rt, {
      title: this.activeDemo()?.name || 'Valoric Page',
      inlineCss: true,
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
    const html = this.exportedHtml();
    if (!html) return;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(this.activeDemo()?.name || 'page').toLowerCase().replace(/\s+/g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }

  copyExport() {
    const html = this.exportedHtml();
    if (html && navigator.clipboard) {
      navigator.clipboard.writeText(html);
      this.copyState.set('Copied!');
      setTimeout(() => this.copyState.set('Copy HTML'), 2000);
    }
  }

  // -- URL sync --
  scheduleUrlUpdate() {
    if (this.urlUpdateTimer) clearTimeout(this.urlUpdateTimer);
    this.urlUpdateTimer = setTimeout(() => {
      const app = this.currentApp();
      if (app) {
        this.urlState.updateUrlForApp(app, this.lastIntentForUrl, false);
        this.shareUrl.set(
          this.urlState.buildShareUrl(app, this.lastIntentForUrl),
        );
      }
    }, 600);
  }

  setIntentForUrl(intent: string) {
    this.lastIntentForUrl = intent;
  }

  // -- device presets --
  setDevice(width: number | null) {
    this.deviceWidth.set(width);
  }

  formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  // -- helpers --
  private extractName(input: string): string {
    const match = input.match(
      /(?:called|named|for)\s+["']?([A-Z][A-Za-z0-9'\s]{1,40})["']?/,
    );
    return match ? match[1].trim() : 'Untitled';
  }

  private detectArchetype(input: string): string {
    const lower = input.toLowerCase();
    if (/(restaurant|cafe|pizza|burger|food|menu)/.test(lower))
      return 'restaurant';
    if (/(portfolio|artist|designer|studio)/.test(lower)) return 'portfolio';
    if (/(shop|store|sell|product)/.test(lower)) return 'shop';
    if (/(saas|app|software|tool)/.test(lower)) return 'saas';
    return 'landing';
  }

  kidsOf(k: NodeKindData): ChildEntry[] {
    return this.builder.kidsOf(k);
  }

  // -- lifecycle (call from page onInit/onDestroy) --
  init() {
    this.generations.set(this.loadGenerations());
    if (!this.showDemo()) this.startPlaceholderCycle();
    window.addEventListener('keydown', this.onDemoKeydown.bind(this));

    const urlParams = new URLSearchParams(window.location.search);
    const demoId = urlParams.get('demo');
    if (demoId) {
      const demo = _demos.getDemo(demoId);
      if (demo) {
        this.loadDemo(demo);
        return;
      }
    }

    const appId = urlParams.get('app');
    if (appId) {
      this.http
        .get<{ ir_json?: string; intent?: string }>(`/api/apps/${appId}`)
        .subscribe({
          next: (stored) => {
            if (stored?.ir_json) {
              const ir = JSON.parse(stored.ir_json) as App;
              this.transitioning.set(true);
              this.activeDemo.set(null);
              this.currentApp.set(ir);
              this.rt.set(fold(ir));
              this.lastIntentForUrl = stored.intent || '';
              this.initHistory(ir);
              this.shareUrl.set(
                this.urlState.buildShareUrl(ir, stored.intent || ''),
              );
              setTimeout(() => {
                this.showDemo.set(true);
                this.viewMode.set('edit');
                this.selectedId.set(null);
                this.transitioning.set(false);
              }, 150);
            }
          },
          error: () => {},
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
        this.viewMode.set('edit');
        this.selectedId.set(null);
        this.transitioning.set(false);
      }, 150);
    }

    window.addEventListener('popstate', () => {
      const fromUrl = this.urlState.parseShareFromUrl();
      if (fromUrl) {
        this.currentApp.set(fromUrl.app);
        this.rt.set(fromUrl.rt);
        this.lastIntentForUrl = fromUrl.intent;
        this.initHistory(fromUrl.app);
        this.showDemo.set(true);
        this.shareUrl.set(
          this.urlState.buildShareUrl(fromUrl.app, fromUrl.intent),
        );
      } else {
        this.currentApp.set(null);
        this.rt.set(null);
        this.showDemo.set(false);
        this.shareUrl.set('');
      }
    });
  }

  destroy() {
    window.removeEventListener('keydown', this.onDemoKeydown.bind(this));
    this.stopPlaceholderCycle();
    if (this.urlUpdateTimer) clearTimeout(this.urlUpdateTimer);
  }
}
