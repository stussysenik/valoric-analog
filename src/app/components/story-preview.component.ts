import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  type ChildEntry,
  NodeKind,
  type NodeKindData,
  Role,
  type SpaceRank,
  type Style,
} from '@valoric/kernel/ir';
import { type Rt, resolveSlot, getCell } from '@valoric/kernel/runtime';

interface PreviewNode {
  id: string;
  k: NodeKindData;
  style?: Style;
  role?: Role;
}

@Component({
  selector: 'app-story-preview',
  // biome-ignore lint/correctness/noInvalidUseBeforeDeclaration: Angular self-reference
  imports: [CommonModule, StoryPreviewComponent],
  template: `@if (node(); as node) {@if (rt(); as rt) {@if (nid(); as nid) {
    @switch (node.k.kind) {
      @case (NodeKind.NText) {
        @if (textContent(node.k, nid, rt); as content) {
          @switch (node.role) {
            @case (Role.RHead) { <h1 [class]="styleToClass(node.style)">{{ content }}</h1> }
            @case (Role.RSub) { <h2 [class]="styleToClass(node.style)">{{ content }}</h2> }
            @case (Role.RBody) { <p [class]="styleToClass(node.style)">{{ content }}</p> }
            @case (Role.RNote) { <span [class]="styleToClass(node.style)">{{ content }}</span> }
            @case (Role.RNav) { <nav [class]="styleToClass(node.style)">{{ content }}</nav> }
            @case (Role.RItem) { <div [class]="styleToClass(node.style)">{{ content }}</div> }
            @case (Role.RMedia) { <figure [class]="styleToClass(node.style)">{{ content }}</figure> }
            @case (Role.RVal) { <data [class]="styleToClass(node.style)">{{ content }}</data> }
            @default { <div [class]="styleToClass(node.style)">{{ content }}</div> }
          }
        }
      }
      @case (NodeKind.NButton) {
        <button [class]="styleToClass(node.style)">{{ buttonLabel(node.k, nid, rt) }}</button>
      }
      @case (NodeKind.NInput) {
        <input [placeholder]="inputPlaceholder(node.k)" [class]="styleToClass(node.style)" />
      }
      @case (NodeKind.NStack) {
        <div [class]="stackClass(node.k, node.style)">
          @for (child of kidsOf(node.k); track child.id) {
            <app-story-preview [node]="toPreview(child)" [rt]="rt" [nodeId]="nid + '__' + child.id" [instancePrefix]="''" />
          }
        </div>
      }
      @case (NodeKind.NGrid) {
        <div [class]="gridClass(node.k, node.style)">
          @for (child of kidsOf(node.k); track child.id) {
            <app-story-preview [node]="toPreview(child)" [rt]="rt" [nodeId]="nid + '__' + child.id" [instancePrefix]="''" />
          }
        </div>
      }
      @case (NodeKind.NEach) {
        <div [class]="eachClass(node.style)">
          @for (item of eachItems(node.k, rt); track $index) {
            @for (tmpl of kidsOf(node.k); track tmpl.id) {
              <app-story-preview [node]="toPreview(tmpl)" [rt]="rt" [nodeId]="nid + '__' + $index + '__' + tmpl.id" [instancePrefix]="''" />
            }
          }
        </div>
      }
      @case (NodeKind.NScreen) {
        <div [class]="screenClass(node.style)">
          @for (child of kidsOf(node.k); track child.id) {
            <app-story-preview [node]="toPreview(child)" [rt]="rt" [nodeId]="nid + '__' + child.id" [instancePrefix]="''" />
          }
        </div>
      }
    }
  } } }
  `,
})
export class StoryPreviewComponent {
  node = input.required<PreviewNode>();
  rt = input.required<Rt>();
  nodeId = input<string>('root');
  instancePrefix = input<string>('');

  protected readonly NodeKind = NodeKind;
  protected readonly Role = Role;

  protected nid(): string {
    const prefix = this.instancePrefix();
    const id = this.nodeId();
    return prefix ? `${prefix}__${id}` : id;
  }

  protected toPreview(entry: ChildEntry): PreviewNode {
    return { id: entry.id, k: entry.k, style: entry.style, role: entry.role };
  }

  protected textContent(k: NodeKindData, nid: string, rt: Rt): string {
    if (k.kind !== NodeKind.NText) return '';
    return resolveSlot(rt, nid, 'text') || k.content;
  }

  protected buttonLabel(k: NodeKindData, nid: string, rt: Rt): string {
    if (k.kind !== NodeKind.NButton) return '';
    return resolveSlot(rt, nid, 'label') || k.label;
  }

  protected inputPlaceholder(k: NodeKindData): string {
    return k.kind === NodeKind.NInput ? k.placeholder : '';
  }

  protected kidsOf(k: NodeKindData): ChildEntry[] {
    if ('kids' in k) return k.kids;
    return [];
  }

  protected eachItems(k: NodeKindData, rt: Rt): unknown[] {
    if (k.kind !== NodeKind.NEach) return [];
    const cell = getCell(rt, k.src) as { items?: unknown[] };
    return cell.items ? cell.items : [];
  }

  protected stackClass(k: NodeKindData, style?: Style): string {
    if (k.kind !== NodeKind.NStack) return '';
    const dirClass = k.dir === 0 ? 'v-row' : 'v-col';
    const gapClass = gapToClass(k.gap);
    return [dirClass, gapClass, styleToClass(style)].filter(Boolean).join(' ');
  }

  protected gridClass(k: NodeKindData, style?: Style): string {
    if (k.kind !== NodeKind.NGrid) return '';
    const colsClass = ['cols2', 'cols3', 'cols4', 'cols6'][k.c] ?? 'cols3';
    const gapClass = gapToClass(k.gap);
    return ['v-grid', colsClass, gapClass, styleToClass(style)]
      .filter(Boolean)
      .join(' ');
  }

  protected eachClass(style?: Style): string {
    return ['v-each', 'v-each-cols', 'g6', styleToClass(style)]
      .filter(Boolean)
      .join(' ');
  }

  protected screenClass(style?: Style): string {
    return ['v-screen', styleToClass(style)].filter(Boolean).join(' ');
  }

  protected styleToClass(style?: Style): string {
    return styleToClass(style);
  }
}

function gapToClass(gap?: SpaceRank): string {
  const m: Record<number, string> = {
    0: 'g1',
    1: 'g2',
    2: 'g3',
    3: 'g4',
    4: 'g6',
    5: 'g12',
    6: 'g16',
  };
  return gap !== undefined ? (m[gap] ?? 'g4') : 'g4';
}

function styleToClass(style?: Style): string {
  if (!style) return '';
  const cls: string[] = [];
  if (style.step) {
    const m: Record<string, string> = {
      '-2': 'step-xs',
      '-1': 'step-sm',
      '0': 'step-base',
      '1': 'step-lg',
      '2': 'step-xl',
      '3': 'step-2xl',
      '4': 'step-3xl',
      '5': 'step-4xl',
      mono0: 'step-sm mono',
      mono1: 'step-base mono',
    };
    if (m[style.step]) cls.push(m[style.step]);
  }
  if (style.fg) {
    const m: Record<string, string> = {
      'ink-100': 'c-i100',
      'ink-90': 'c-i90',
      'ink-80': 'c-i80',
      'ink-70': 'c-i70',
      'ink-60': 'c-i60',
      'ink-50': 'c-i50',
      'ink-40': 'c-i40',
      'ink-30': 'c-i30',
    };
    if (m[style.fg]) cls.push(m[style.fg]);
  }
  if (style.weight) {
    const m: Record<string, string> = {
      '400': 'fw400',
      '500': 'fw500',
      '600': 'fw600',
      '700': 'fw700',
      '800': 'fw800',
    };
    if (m[style.weight]) cls.push(m[style.weight]);
  }
  if (style.align) {
    const m: Record<string, string> = {
      left: 'ta-left',
      center: 'ta-center',
      right: 'ta-right',
    };
    if (m[style.align]) cls.push(m[style.align]);
  }
  if (style.radius) {
    const m: Record<string, string> = {
      '4px': 'r-sm',
      '6px': 'r-sm',
      '8px': 'r-md',
      '12px': 'r-lg',
      '9999px': 'r-full',
    };
    if (m[style.radius]) cls.push(m[style.radius]);
  }
  if (style.family === 'mono') cls.push('mono');
  if (style.label) cls.push('label');
  if (style.media) cls.push('v-media');
  if (style.measure === 'text') cls.push('max-w-text');
  if (style.bg) {
    const m: Record<string, string> = {
      'paper-10': 'bg-p10',
      'paper-20': 'bg-p20',
      'ink-100': 'bg-i100',
    };
    if (m[style.bg]) cls.push(m[style.bg]);
  }
  if (style.pad !== undefined) {
    const m: Record<number, string> = {
      0: 'p1',
      1: 'p2',
      2: 'p3',
      3: 'p4',
      4: 'p6',
      5: 'py12',
      6: 'p16',
    };
    if (m[style.pad]) cls.push(m[style.pad]);
  }
  return cls.join(' ');
}
