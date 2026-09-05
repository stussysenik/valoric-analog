import {
  Component,
  input,
  output,
  ViewChild,
  type ElementRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import type { App, ChildEntry, NodeKindData } from '@valoric/kernel/ir';
import type { Rt } from '@valoric/kernel/runtime';

interface Generation {
  id: string;
  intent: string;
  app: App;
  rt: Rt;
  createdAt: number;
}

interface MiniNode {
  kind: string;
  width: number;
  height: number;
  children?: MiniNode[];
}

@Component({
  selector: 'app-page-explorer',
  imports: [CommonModule],
  template: `
    @if (generations().length > 0) {
      <div class="page-explorer">
        <button class="explorer-scroll explorer-scroll-left" (click)="scrollBy(-1)" title="Scroll left">⟨</button>
        <button class="explorer-scroll explorer-scroll-right" (click)="scrollBy(1)" title="Scroll right">⟩</button>

        <div #track class="explorer-track">
          @for (gen of generations(); track gen.id) {
            <div class="page-card" [class.page-active]="gen.id === activeId()" (click)="load.emit(gen)">
              <div class="page-thumb" [style.background]="pageColor(gen.app)">
                <div class="thumb-inner">
                  @for (node of buildMiniPreview(gen.app); track $index) {
                    <div class="thumb-node" [class]="'thumb-' + node.kind" [style.width.%]="node.width" [style.height.px]="node.height">
                      @if (node.children) {
                        <div class="thumb-children">
                          @for (child of node.children; track $index) {
                            <div class="thumb-child" [class]="'thumb-child-' + child.kind" [style.width.%]="child.width" [style.height.px]="child.height"></div>
                          }
                        </div>
                      }
                    </div>
                  }
                </div>
                @if (gen.id === activeId()) {
                  <div class="page-active-dot"></div>
                }
              </div>
              <div class="page-info">
                <span class="page-intent">{{ gen.intent.slice(0, 42) }}{{ gen.intent.length > 42 ? '…' : '' }}</span>
                <span class="page-meta">
                  <span class="page-archetype">{{ archetypeLabel(gen.app) }}</span>
                  <span class="page-dot">·</span>
                  <span class="page-nodes">{{ nodeCount(gen.app) }}n</span>
                  <span class="page-dot">·</span>
                  <span class="page-time">{{ formatTime(gen.createdAt) }}</span>
                </span>
              </div>
              <button class="page-remove" (click.stop)="remove.emit(gen.id)" title="Remove">×</button>
            </div>
          }
        </div>
      </div>
    }
  `,
})
export class PageExplorerComponent {
  generations = input.required<Generation[]>();
  activeId = input<string | null>(null);

  load = output<Generation>();
  remove = output<string>();

  @ViewChild('track') trackRef!: ElementRef<HTMLElement>;

  scrollBy(direction: 1 | -1): void {
    this.trackRef?.nativeElement.scrollBy({
      left: direction * 280,
      behavior: 'smooth',
    });
  }

  nodeCount(app: App): number {
    let count = 0;
    const walk = (k: NodeKindData) => {
      count++;
      if ('kids' in k) for (const c of k.kids) walk(c.k);
    };
    walk(app.root.k);
    return count;
  }

  archetypeLabel(app: App): string {
    const k = app.root.k;
    if (k.kind === 0) {
      const kids = k.kids;
      if (kids.length > 6) return 'landing';
      if (kids.some((c: ChildEntry) => c.id.includes('pricing'))) return 'saas';
      if (kids.some((c: ChildEntry) => c.id.includes('menu')))
        return 'restaurant';
      if (kids.some((c: ChildEntry) => c.id.includes('product'))) return 'shop';
    }
    return 'page';
  }

  formatTime(ts: number): string {
    const diff = Date.now() - ts;
    if (diff < 60000) return 'now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h`;
    return new Date(ts).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  }

  pageColor(app: App): string {
    const hue = (app.cells.length * 37 + app.edges.length * 73) % 360;
    return `hsl(${hue}, 12%, 94%)`;
  }

  private getKindName(k: NodeKindData): string {
    const map: Record<number, string> = {
      0: 'stack',
      1: 'text',
      2: 'button',
      3: 'input',
      4: 'grid',
      5: 'each',
      6: 'img',
      7: 'screen',
      8: 'checkout',
    };
    return map[k.kind] || 'node';
  }

  buildMiniPreview(app: App): MiniNode[] {
    const walk = (k: NodeKindData, depth: number): MiniNode | null => {
      if (depth > 3) return null;
      const kind = this.getKindName(k);
      const node: MiniNode = {
        kind,
        width: kind === 'text' ? 60 + Math.random() * 30 : 100,
        height: kind === 'text' ? 6 : kind === 'button' ? 22 : 10,
      };
      if ('kids' in k && k.kids.length > 0 && depth < 3) {
        node.children = k.kids
          .slice(0, 4)
          .map((c) => walk(c.k, depth + 1))
          .filter(Boolean) as MiniNode[];
      }
      return node;
    };
    return walk(app.root.k, 0)?.children || [];
  }
}
