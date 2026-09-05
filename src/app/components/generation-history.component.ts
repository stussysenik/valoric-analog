import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import type { App } from '@valoric/kernel/ir';
import type { Rt } from '@valoric/kernel/runtime';

export interface GenerationEntry {
  id: string;
  intent: string;
  app: App;
  rt: Rt;
  createdAt: number;
}

@Component({
  selector: 'app-generation-history',
  imports: [CommonModule],
  templateUrl: './generation-history.component.html',
})
export class GenerationHistoryComponent {
  generations = input.required<GenerationEntry[]>();

  load = output<GenerationEntry>();
  remove = output<string>();

  protected formatTime(ts: number): string {
    const d = new Date(ts);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    if (diff < 60000) return 'just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  protected nodeCount(app: App): number {
    let count = 0;
    const walk = (k: { kids?: Array<{ k: unknown }> }) => {
      count++;
      if (k.kids)
        for (const c of k.kids) walk(c.k as { kids?: Array<{ k: unknown }> });
    };
    walk(app.root.k as { kids?: Array<{ k: unknown }> });
    return count;
  }
}
