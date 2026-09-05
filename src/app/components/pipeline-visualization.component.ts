import { Component, computed, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  type App,
  type ChildEntry,
  NodeKind,
  type NodeKindData,
} from '@valoric/kernel/ir';
import { fold, type Rt } from '@valoric/kernel/runtime';
import { ValoricNodeComponent } from './valoric-node.component';
import { buildIR, parseIntent, type ParsedIntent } from '../lib/pipeline';

interface Stage {
  id: string;
  label: string;
  icon: string;
  desc: string;
}

const STAGES: Stage[] = [
  { id: 'input', label: 'Intent', icon: '⌘', desc: 'Natural language input' },
  { id: 'parse', label: 'Parse', icon: '⧉', desc: 'Archetype + entities' },
  { id: 'ir', label: 'IR', icon: '◇', desc: 'Typed document model' },
  { id: 'fold', label: 'Fold', icon: '⊞', desc: 'Evaluate + resolve' },
  { id: 'render', label: 'Render', icon: '◉', desc: 'Live page output' },
];

@Component({
  selector: 'app-pipeline-visualization',
  imports: [CommonModule, ValoricNodeComponent],
  templateUrl: './pipeline-visualization.component.html',
})
export class PipelineVisualizationComponent {
  protected readonly STAGES = STAGES;
  protected readonly NodeKind = NodeKind;

  intent = input('');

  protected stringify(value: unknown): string {
    return JSON.stringify(value, null, 2);
  }

  protected readonly activeStage = signal(0);
  protected readonly isAnimating = signal(false);
  private autoPlayDone = false;
  private autoPlayTimer: ReturnType<typeof setInterval> | null = null;

  // Stage 1: Raw input
  protected rawInput = computed(() => this.intent());

  // Stage 2: Parse — extract intent
  protected parsed = computed((): ParsedIntent | null => {
    if (!this.intent().trim()) return null;
    return parseIntent(this.intent());
  });

  // Stage 3: IR — the typed substrate
  protected irApp = computed((): App | null => {
    const p = this.parsed();
    if (!p) return null;
    return buildIR(p);
  });

  // Stage 4: Fold — evaluate
  protected rtResult = computed((): Rt | null => {
    const app = this.irApp();
    if (!app) return null;
    return fold(app);
  });

  // Stage 5: Render stats
  protected renderStats = computed(() => {
    const app = this.irApp();
    const rt = this.rtResult();
    if (!app || !rt) return null;
    let nodeCount = 0;
    const count = (k: NodeKindData) => {
      nodeCount++;
      for (const c of kidsOf(k)) count(c.k);
    };
    count(app.root.k);
    return {
      nodes: nodeCount,
      cells: app.cells.length,
      edges: app.edges.length,
      slots: Object.keys(rt.slots).length,
    };
  });

  constructor() {
    // Auto-play on mount once an intent is present.
    queueMicrotask(() => {
      if (this.intent().trim()) {
        setTimeout(() => this.playFullPipeline(), 400);
      }
    });
  }

  // Navigate stages
  protected nextStage() {
    if (this.activeStage() < STAGES.length - 1)
      this.activeStage.update((s) => s + 1);
  }

  protected prevStage() {
    if (this.activeStage() > 0) this.activeStage.update((s) => s - 1);
  }

  protected goToStage(i: number) {
    this.activeStage.set(i);
  }

  // Auto-advance animation
  protected playFullPipeline() {
    if (this.isAnimating() || !this.intent().trim() || this.autoPlayDone)
      return;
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

  // IR tree display helper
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
        lines.push(`${indent}${kind}(${k.c + 1}cols, [${k.kids.length}])`);
      else if (k.kind === NodeKind.NEach)
        lines.push(`${indent}${kind}(src:${k.src}, [${k.kids.length}])`);
      else lines.push(`${indent}${kind}`);
      for (const c of kidsOf(k)) walk(c.k, depth + 1);
    };
    walk(app.root.k, 0);
    return lines.join('\n');
  }

  protected cellSummary(app: App): string {
    return app.cells
      .map((c) => {
        const init = c.init as { items?: unknown[] } | undefined;
        return init?.items
          ? `${c.id}: List<${init.items.length}>`
          : `${c.id}: ${c.ty.kind}`;
      })
      .join('\n');
  }

  protected edgeSummary(app: App): string {
    return app.edges
      .map((e) => {
        const src =
          e.src.kind === 0
            ? `cell:${e.src.id}`
            : `field:${(e.src as { name?: string }).name}`;
        return `${src} → ${e.dst}`;
      })
      .join('\n');
  }

  protected slotSummary(rt: Rt): string {
    const lines: string[] = [];
    for (const [nodeId, slots] of Object.entries(rt.slots)) {
      for (const [slot, val] of Object.entries(slots)) {
        lines.push(
          `${nodeId}.${slot} = "${val.slice(0, 40)}${val.length > 40 ? '…' : ''}"`,
        );
      }
    }
    return lines.join('\n');
  }
}

function kidsOf(k: NodeKindData): ChildEntry[] {
  if ('kids' in k) return k.kids;
  return [];
}
