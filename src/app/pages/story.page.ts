import {
  Component,
  computed,
  signal,
  type OnInit,
  type OnDestroy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Location } from '@angular/common';
import {
  type App,
  type ChildEntry,
  NodeKind,
  type NodeKindData,
  ValKind,
} from '@valoric/kernel/ir';
import { parseIntent } from '@valoric/kernel/parser';
import { fold, type Rt } from '@valoric/kernel/runtime';
import { compile as compileSSG } from '@valoric/ssg';
import { StoryPreviewComponent } from '../components/story-preview.component';

interface Step {
  id: string;
  label: string;
  icon: string;
  desc: string;
}

const STEPS: Step[] = [
  { id: 'intent', label: 'Intent', icon: '⌘', desc: 'What you want' },
  { id: 'parse', label: 'Parse', icon: '⧉', desc: 'Structured meaning' },
  { id: 'ir', label: 'IR', icon: '◇', desc: 'Typed substrate' },
  { id: 'fold', label: 'Fold', icon: '⊞', desc: 'Data resolved' },
  { id: 'render', label: 'Render', icon: '◉', desc: 'Live page' },
  { id: 'ssg', label: 'Export', icon: '⬇', desc: 'Static HTML' },
];

const EXAMPLES = [
  'a restaurant called Marios with pizza pasta salad burrata',
  'a saas called Pulse with typed IR edge runtime BYOK',
  'a shop called Goods with t-shirt hoodie cap mug',
  'a portfolio for Studio North with branding web app editorial',
  'a fitness studio called Move with yoga HIIT strength pilates',
];

@Component({
  selector: 'app-story',
  imports: [CommonModule, FormsModule, StoryPreviewComponent],
  template: `
    <div class="story-page">
      <!-- Progress nav -->
      <nav class="story-nav">
        <a class="story-brand" (click)="regenerate()">
          <span class="brand-mark">◇</span>
          <span class="brand-name">Valoric</span>
        </a>

        <div class="story-steps">
          @for (step of STEPS; track step.id; let i = $index) {
            <button
              class="story-step-btn"
              [class.step-active]="stepIndex() === i"
              [class.step-done]="stepIndex() > i"
              [class.step-disabled]="!generated() && i > 0"
              [disabled]="!generated() && i > 0"
              (click)="goStep(i)"
            >
              <span class="step-name">{{ step.label }}</span>
            </button>
          }
        </div>

        <div class="story-actions">
          <button class="story-reset" (click)="regenerate()">↺ New</button>
        </div>
      </nav>

      <!-- Main content -->
      <main class="story-main">
        <!-- STEP 0: Intent -->
        @if (stepIndex() === 0) {
          <section class="story-section story-intent-step">
            <div class="step-hero">
              <h1 class="step-title">What page do<br />you need?</h1>
              <p class="step-sub">
                Describe it in a sentence. The compiler turns your intent into a
                typed document model — no templates, no dragging, no guessing.
              </p>
            </div>

            <div class="intent-input-wrap">
              <input
                class="intent-input"
                [ngModel]="intent()"
                (ngModelChange)="intent.set($event)"
                placeholder="a restaurant called Marios with pizza pasta salad"
                (keydown.enter)="generate()"
              />
              <button class="intent-generate" [disabled]="!intent().trim() || isGenerating()" (click)="generate()">
                {{ isGenerating() ? '···' : 'Generate →' }}
              </button>
            </div>

            <div class="intent-examples">
              <span class="examples-label">Try:</span>
              @for (ex of examples; track ex) {
                <button class="example-chip" (click)="intent.set(ex)">
                  {{ ex.length > 38 ? (ex.slice(0, 38) + '…') : ex }}
                </button>
              }
            </div>

            <div class="step-connection">
              <span class="connection-line"></span>
              <span class="connection-label">Your sentence becomes structured data</span>
              <span class="connection-line"></span>
            </div>
          </section>
        }

        <!-- STEP 1: Parse -->
        @if (stepIndex() === 1) {
          <section class="story-section">
            <div class="step-header">
              <h2 class="step-h2">Parse</h2>
              <p class="step-p">
                Rule-based archetype detection + entity extraction. No LLM.
                Deterministic. Your sentence becomes a structured intent object.
              </p>
            </div>

            <div class="panel-split">
              <div class="panel-left">
                <h3 class="panel-h3">Raw Input</h3>
                <pre class="code-block">{{ intent() }}</pre>
              </div>
              <div class="panel-right">
                <h3 class="panel-h3">Parsed Intent</h3>
                @if (parsed(); as p) {
                  <pre class="code-block">{{ stringify(p) }}</pre>
                }
              </div>
            </div>

            <div class="step-connection">
              <span class="connection-line"></span>
              <span class="connection-label">The archetype determines which builder runs</span>
              <span class="connection-line"></span>
            </div>

            @if (parsed(); as p) {
              <div class="archetype-showcase">
                <div class="arch-card">
                  <span class="arch-name">{{ p.archetype }}</span>
                  <span class="arch-arrow">→</span>
                  <span class="arch-result">build{{ capitalize(p.archetype) }}()</span>
                </div>
              </div>
            }
          </section>
        }

        <!-- STEP 2: IR -->
        @if (stepIndex() === 2 && irApp(); as app) {
          <section class="story-section">
            <div class="step-header">
              <h2 class="step-h2">IR — The Typed Substrate</h2>
              <p class="step-p">
                Everything is a typed document. Cells (data), Edges (wiring), Nodes (tree).
                This is the source of truth — the page is a pure function of this object.
              </p>
            </div>

            <div class="panel-split">
              <div class="panel-left">
                <h3 class="panel-h3">Node Tree</h3>
                <pre class="code-block code-sm">{{ irTreeSummary(app) }}</pre>
              </div>
              <div class="panel-right">
                <div class="ir-subsection">
                  <h3 class="panel-h3">Cells (Data)</h3>
                  <pre class="code-block code-sm">{{ cellsSummary() }}</pre>
                </div>
                <div class="ir-subsection">
                  <h3 class="panel-h3">Edges (Wiring)</h3>
                  <pre class="code-block code-sm">{{ edgesSummary() }}</pre>
                </div>
              </div>
            </div>

            <div class="step-connection">
              <span class="connection-line"></span>
              <span class="connection-label">Edges resolve data from cells into node slots</span>
              <span class="connection-line"></span>
            </div>
          </section>
        }

        <!-- STEP 3: Fold -->
        @if (stepIndex() === 3 && irApp() && rtResult()) {
          <section class="story-section">
            <div class="step-header">
              <h2 class="step-h2">Fold — Data Resolved</h2>
              <p class="step-p">
                <code>fold(App) → Rt</code>. A pure function evaluates the IR:
                initializes cells, resolves edges, instantiates repeaters.
              </p>
            </div>

            <div class="panel-split">
              <div class="panel-left">
                <h3 class="panel-h3">Resolved Slots</h3>
                <pre class="code-block code-sm">{{ slotsSummary() }}</pre>
              </div>
              <div class="panel-right">
                <h3 class="panel-h3">Cell Values</h3>
                <pre class="code-block code-sm">{{ cellValuesSummary() }}</pre>
              </div>
            </div>

            <div class="step-connection">
              <span class="connection-line"></span>
              <span class="connection-label">Now render: each node maps to HTML, style maps to classes</span>
              <span class="connection-line"></span>
            </div>
          </section>
        }

        <!-- STEP 4: Render -->
        @if (stepIndex() === 4 && rtResult(); as rt) {
          <section class="story-section">
            <div class="step-header">
              <h2 class="step-h2">Render — The Live Page</h2>
              <p class="step-p">
                IR + Rt → HTML. Every alignment, every spacing role, every pixel
                is determined by the typed IR. Nothing is accidental.
              </p>
            </div>

            <div class="render-preview">
              <div class="render-frame">
                <div class="render-inner">
                  @if (rootPreview(); as preview) {
                    <app-story-preview [node]="preview" [rt]="rt" [nodeId]="irApp()!.root.id" />
                  }
                </div>
              </div>
            </div>

            <div class="step-connection">
              <span class="connection-line"></span>
              <span class="connection-label">The same IR compiles to static HTML — zero runtime</span>
              <span class="connection-line"></span>
            </div>
          </section>
        }

        <!-- STEP 5: SSG -->
        @if (stepIndex() === 5 && ssgResult() && stats(); as s) {
          <section class="story-section">
            <div class="step-header">
              <h2 class="step-h2">Static HTML Export</h2>
              <p class="step-p">
                The IR you saw IS the code that ships. No framework runtime. No JavaScript.
                Just a self-contained HTML file with baked CSS.
              </p>
            </div>

            <div class="ssg-stats">
              <div class="ssg-stat"><span class="ssg-num">{{ s.nodes }}</span><span class="ssg-label">nodes</span></div>
              <div class="ssg-stat"><span class="ssg-num">{{ s.cells }}</span><span class="ssg-label">cells</span></div>
              <div class="ssg-stat"><span class="ssg-num">{{ s.edges }}</span><span class="ssg-label">edges</span></div>
              <div class="ssg-stat"><span class="ssg-num">{{ s.slots }}</span><span class="ssg-label">slots</span></div>
              <div class="ssg-stat ssg-stat-highlight"><span class="ssg-num">{{ formatBytes(s.bytes) }}</span><span class="ssg-label">self-contained</span></div>
            </div>

            <div class="ssg-code-wrap">
              <div class="ssg-code-header">
                <span class="ssg-filename">index.html</span>
                <span class="ssg-note">IR → HTML. No runtime. No JS. No framework.</span>
              </div>
              <pre class="ssg-code"><code>{{ ssgResult()!.html.slice(0, 5000) }}{{ ssgResult()!.html.length > 5000 ? '…(truncated)' : '' }}</code></pre>
            </div>

            <div class="ssg-actions">
              <button class="ssg-btn-primary" (click)="downloadHtml()">↓ Download .html</button>
              <button class="ssg-btn" (click)="copyHtml()">{{ copyLabel() }}</button>
            </div>

            <div class="story-reset-wrap">
              <button class="story-start-over" (click)="regenerate()">↺ Start over with new intent</button>
            </div>
          </section>
        }
      </main>

      <!-- Footer nav -->
      <footer class="story-footer">
        <button class="nav-btn" (click)="prevStep()" [disabled]="stepIndex() === 0">← Back</button>
        <span class="nav-progress">{{ stepIndex() + 1 }} / {{ STEPS.length }}</span>
        <button class="nav-btn nav-btn-next" (click)="nextStep()" [disabled]="stepIndex() === STEPS.length - 1">
          {{ stepIndex() === 0 ? 'Generate' : 'Next' }} →
        </button>
      </footer>
    </div>
  `,
})
export default class StoryPage implements OnInit, OnDestroy {
  private location = inject(Location);

  protected readonly STEPS = STEPS;
  protected readonly examples = EXAMPLES;
  protected readonly NodeKind = NodeKind;

  protected stepIndex = signal(0);
  protected intent = signal(
    'a restaurant called Marios with pizza pasta salad burrata',
  );
  protected isGenerating = signal(false);
  protected generated = signal(false);
  protected copyLabel = signal('Copy HTML');

  // Stage 2: Parse (rule-based, mirrors the Nuxt page's inline parser)
  protected parsed = computed(() => {
    const raw = this.intent().trim();
    if (!raw) return null;
    const lower = raw.toLowerCase();
    let archetype = 'landing';
    if (/(restaurant|cafe|pizza|burger|food|menu)/.test(lower))
      archetype = 'restaurant';
    else if (/(portfolio|artist|designer|studio)/.test(lower))
      archetype = 'portfolio';
    else if (/(shop|store|sell|product)/.test(lower)) archetype = 'shop';
    else if (/(saas|app|software|tool)/.test(lower)) archetype = 'saas';
    let name = 'Untitled';
    const nameMatch = raw.match(
      /(?:called|named|for)\s+["']?([A-Z][A-Za-z0-9'\s]{1,40})["']?/,
    );
    if (nameMatch) name = nameMatch[1].trim();
    const params: Record<string, string> = {};
    const itemsMatch = raw.match(
      /(?:with|featuring|including|offering)\s+(.+?)(?:\.|$)/i,
    );
    if (itemsMatch) params['items'] = itemsMatch[1].trim();
    return { archetype, name, params, raw };
  });

  // Stage 3: IR
  protected irApp = computed((): App | null => {
    if (!this.generated()) return null;
    return parseIntent(this.intent());
  });

  // Stage 4: Fold
  protected rtResult = computed((): Rt | null => {
    const app = this.irApp();
    if (!app) return null;
    return fold(app);
  });

  // Stage 5: SSG
  protected ssgResult = computed(() => {
    const app = this.irApp();
    const rt = this.rtResult();
    if (!app || !rt) return null;
    return compileSSG(app, rt, {
      title: this.parsed()?.name || 'Page',
      inlineCss: true,
    });
  });

  protected stats = computed(() => {
    const app = this.irApp();
    const rt = this.rtResult();
    if (!app || !rt) return null;
    let nodes = 0;
    const count = (k: NodeKindData) => {
      nodes++;
      for (const c of kidsOf(k)) count(c.k);
    };
    count(app.root.k);
    return {
      nodes,
      cells: app.cells.length,
      edges: app.edges.length,
      slots: Object.keys(rt.slots).length,
      bytes: this.ssgResult()?.stats.bytes ?? 0,
    };
  });

  protected cellsSummary = computed(() => {
    const app = this.irApp();
    if (!app) return '';
    return app.cells
      .map((c) => {
        const init = c.init as { items?: unknown[] } | undefined;
        return `${c.id}: ${init?.items ? `List<${init.items.length}>` : c.ty.kind}`;
      })
      .join('\n');
  });

  protected edgesSummary = computed(() => {
    const app = this.irApp();
    if (!app) return '';
    return app.edges
      .map((e) => {
        const src =
          e.src.kind === 0
            ? `cell:${e.src.id}`
            : `field:${(e.src as { name?: string }).name}`;
        return `${src} → ${e.dst}`;
      })
      .join('\n');
  });

  protected slotsSummary = computed(() => {
    const rt = this.rtResult();
    if (!rt) return '';
    return Object.entries(rt.slots)
      .flatMap(([nid, slots]) =>
        Object.entries(slots).map(
          ([s, v]) =>
            `${nid}.${s} = "${v.slice(0, 40)}${v.length > 40 ? '…' : ''}"`,
        ),
      )
      .join('\n');
  });

  protected cellValuesSummary = computed(() => {
    const rt = this.rtResult();
    if (!rt) return '';
    return Object.entries(rt.cells)
      .map(([id, v]) => {
        if (v.kind === ValKind.VList) return `${id}: [${v.items.length} items]`;
        if (v.kind === ValKind.VStr) return `${id}: "${v.s.slice(0, 30)}"`;
        return `${id}: ${v.kind}`;
      })
      .join('\n');
  });

  protected rootPreview = computed(() => {
    const app = this.irApp();
    if (!app) return null;
    return {
      id: app.root.id,
      k: app.root.k,
      style: app.root.style,
      role: app.root.role,
    };
  });

  private hashListener = () => this.syncFromHash();

  ngOnInit(): void {
    this.syncFromHash();
    window.addEventListener('hashchange', this.hashListener);
  }

  ngOnDestroy(): void {
    window.removeEventListener('hashchange', this.hashListener);
  }

  protected stringify(value: unknown): string {
    return JSON.stringify(value, null, 2);
  }

  protected capitalize(s: string): string {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  protected formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  protected irTreeSummary(app: App): string {
    const lines: string[] = [];
    const walk = (k: NodeKindData, depth: number) => {
      const indent = '  '.repeat(depth);
      const kind = NodeKind[k.kind];
      if (k.kind === NodeKind.NText)
        lines.push(
          `${indent}${kind}("${k.content.slice(0, 30)}${k.content.length > 30 ? '…' : ''}")`,
        );
      else if (k.kind === NodeKind.NButton)
        lines.push(`${indent}${kind}("${k.label}")`);
      else if (k.kind === NodeKind.NStack)
        lines.push(
          `${indent}${kind}(${k.dir === 0 ? 'H' : 'V'}, [${k.kids.length}])`,
        );
      else if (k.kind === NodeKind.NGrid)
        lines.push(
          `${indent}Grid(${[2, 3, 4, 6][k.c]}cols, [${k.kids.length}])`,
        );
      else if (k.kind === NodeKind.NEach)
        lines.push(`${indent}Each(src:${k.src}, [${k.kids.length}])`);
      else lines.push(`${indent}${kind}`);
      for (const c of kidsOf(k)) walk(c.k, depth + 1);
    };
    walk(app.root.k, 0);
    return lines.join('\n');
  }

  protected goStep(i: number): void {
    this.stepIndex.set(i);
    this.location.go(`#${STEPS[i].id}`);
  }

  protected nextStep(): void {
    const i = this.stepIndex();
    if (i < STEPS.length - 1) this.goStep(i + 1);
  }

  protected prevStep(): void {
    const i = this.stepIndex();
    if (i > 0) this.goStep(i - 1);
  }

  protected generate(): void {
    if (!this.intent().trim() || this.isGenerating()) return;
    this.isGenerating.set(true);
    setTimeout(() => {
      this.generated.set(true);
      this.isGenerating.set(false);
      this.goStep(1);
    }, 400);
  }

  protected regenerate(): void {
    this.generated.set(false);
    this.stepIndex.set(0);
    this.location.go('');
  }

  protected downloadHtml(): void {
    const result = this.ssgResult();
    if (!result) return;
    const blob = new Blob([result.html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(this.parsed()?.name || 'page').toLowerCase().replace(/\s+/g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }

  protected copyHtml(): void {
    const result = this.ssgResult();
    if (result?.html && navigator.clipboard) {
      navigator.clipboard.writeText(result.html);
      this.copyLabel.set('Copied!');
      setTimeout(() => this.copyLabel.set('Copy HTML'), 2000);
    }
  }

  private syncFromHash(): void {
    const hash = window.location.hash.replace('#', '');
    const idx = STEPS.findIndex((s) => s.id === hash);
    if (idx >= 0) this.stepIndex.set(idx);
  }
}

function kidsOf(k: NodeKindData): ChildEntry[] {
  if ('kids' in k) return k.kids;
  return [];
}
