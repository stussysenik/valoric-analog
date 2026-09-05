import { computed, Component, inject, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  type App,
  Cols,
  Dir,
  type Node,
  NodeKind,
  type NodeKindData,
  Role,
  SpaceRank,
  type Style,
} from '@valoric/kernel/ir';
import { BuilderService } from '../services/builder.service';
import { AIChatPanelComponent } from './ai-chat-panel.component';

interface LayerItem {
  id: string;
  kind: string;
  label: string;
  depth: number;
  isContainer: boolean;
}

@Component({
  selector: 'app-builder-panel',
  imports: [CommonModule, FormsModule, AIChatPanelComponent],
  template: `
    <aside class="builder-panel">
      <div class="panel-tabs">
        <button class="panel-tab" [class.tab-active]="activeTab === 'properties'" (click)="activeTab = 'properties'">✎ Design</button>
        <button class="panel-tab" [class.tab-active]="activeTab === 'ai'" (click)="activeTab = 'ai'">⚡ AI Edit</button>
      </div>

      @if (activeTab === 'properties') {
        <div class="panel-scroll">
          <!-- Layers -->
          <div class="panel-section">
            <div class="panel-head"><span class="panel-title">Layers</span></div>
            <div class="layer-tree">
              @for (layer of layers(); track layer.id) {
                <div class="layer-item" [class.layer-active]="layer.id === selectedId()"
                  [style.px.paddingLeft]="layer.depth * 14 + 8" (click)="select.emit(layer.id)">
                  <span class="layer-kind">{{ layer.kind }}</span>
                  <span class="layer-label">{{ layer.label }}</span>
                </div>
              }
            </div>
          </div>

          @if (selectedNode(); as sn) {
            <div class="panel-section">
              <div class="panel-head">
                <span class="panel-title">{{ kindShort(sn.k) }}</span>
                <span class="panel-id">{{ sn.id }}</span>
              </div>
              <div class="prop-group">
                @switch (sn.k.kind) {
                  @case (NodeKind.NText) {
                    <label class="prop-label">Text</label>
                    <textarea class="prop-textarea" rows="3" [value]="sn.k.content"
                      (input)="updateContent('content', $any($event.target).value)"></textarea>
                  }
                  @case (NodeKind.NButton) {
                    <label class="prop-label">Label</label>
                    <input class="prop-input" [value]="sn.k.label"
                      (input)="updateContent('label', $any($event.target).value)" />
                  }
                  @case (NodeKind.NInput) {
                    <label class="prop-label">Placeholder</label>
                    <input class="prop-input" [value]="sn.k.placeholder"
                      (input)="updateContent('placeholder', $any($event.target).value)" />
                  }
                  @case (NodeKind.NImg) {
                    <label class="prop-label">Alt text</label>
                    <input class="prop-input" [value]="sn.k.alt"
                      (input)="updateContent('alt', $any($event.target).value)" />
                  }
                }
              </div>

              @if (sn.k.kind === NodeKind.NText) {
                <div class="prop-group">
                  <label class="prop-label">Role</label>
                  <div class="seg">
                    @for (r of roleOptions; track r.v) {
                      <button class="seg-btn" [class.seg-active]="sn.role === r.v" (click)="setRole(r.v)">{{ r.label }}</button>
                    }
                  </div>
                </div>
              }

              @if (sn.k.kind === NodeKind.NStack) {
                <div class="prop-group">
                  <label class="prop-label">Direction</label>
                  <div class="seg">
                    <button class="seg-btn" [class.seg-active]="sn.k.dir === Dir.DV" (click)="toggleDir()">Col</button>
                    <button class="seg-btn" [class.seg-active]="sn.k.dir === Dir.DH" (click)="toggleDir()">Row</button>
                  </div>
                </div>
              }

              @if (sn.k.kind === NodeKind.NGrid) {
                <div class="prop-group">
                  <label class="prop-label">Columns</label>
                  <div class="seg">
                    @for (c of colOptions; track c.v) {
                      <button class="seg-btn" [class.seg-active]="gridCols() === c.v" (click)="setCols(c.v)">{{ c.label }}</button>
                    }
                  </div>
                </div>
              }

              @if (sn.k.kind === NodeKind.NStack || sn.k.kind === NodeKind.NGrid) {
                <div class="prop-group">
                  <label class="prop-label">Gap</label>
                  <div class="seg">
                    @for (g of gapOptions; track g.v) {
                      <button class="seg-btn" [class.seg-active]="nodeGap() === g.v" (click)="setGap(g.v)">{{ g.label }}</button>
                    }
                  </div>
                </div>
              }
            </div>

            @if (sn.style) {
              <div class="panel-section">
                <div class="panel-head"><span class="panel-title">Style</span></div>
                <div class="prop-group">
                  <label class="prop-label">Size</label>
                  <div class="seg">
                    @for (s of stepOptions; track s.v) {
                      <button class="seg-btn" [class.seg-active]="sn.style?.step === s.v" (click)="updateStyle('step', s.v)">{{ s.label }}</button>
                    }
                  </div>
                </div>
                <div class="prop-group">
                  <label class="prop-label">Color</label>
                  <div class="seg seg-wrap">
                    @for (c of fgOptions; track c) {
                      <button class="seg-btn seg-sm" [class.seg-active]="sn.style?.fg === c" (click)="updateStyle('fg', c)">
                        <span class="swatch"></span>{{ c.replace('ink-', '') }}
                      </button>
                    }
                  </div>
                </div>
                <div class="prop-group">
                  <label class="prop-label">Weight</label>
                  <div class="seg">
                    @for (w of weightOptions; track w) {
                      <button class="seg-btn" [class.seg-active]="sn.style?.weight === w" (click)="updateStyle('weight', w)">{{ w }}</button>
                    }
                  </div>
                </div>
                <div class="prop-group">
                  <label class="prop-label">Align</label>
                  <div class="seg">
                    @for (a of alignOptions; track a.v) {
                      <button class="seg-btn" [class.seg-active]="sn.style?.align === a.v" (click)="updateStyle('align', a.v)">{{ a.label }}</button>
                    }
                  </div>
                </div>
                <div class="prop-group">
                  <label class="prop-label">Padding</label>
                  <div class="seg">
                    @for (p of padOptions; track p.v) {
                      <button class="seg-btn" [class.seg-active]="sn.style?.pad === p.v" (click)="updateStyle('pad', p.v)">{{ p.label }}</button>
                    }
                  </div>
                </div>
                <div class="prop-group">
                  <label class="prop-label">Radius</label>
                  <div class="seg">
                    @for (r of radiusOptions; track r.v) {
                      <button class="seg-btn" [class.seg-active]="sn.style?.radius === r.v" (click)="updateStyle('radius', r.v)">{{ r.label }}</button>
                    }
                  </div>
                </div>
              </div>
            }

            @if (isContainer()) {
              <div class="panel-section">
                <div class="panel-head"><span class="panel-title">Add element</span></div>
                <div class="add-grid">
                  <button class="add-btn" (click)="addChildKind(NodeKind.NText)">Text</button>
                  <button class="add-btn" (click)="addChildKind(NodeKind.NButton)">Button</button>
                  <button class="add-btn" (click)="addChildKind(NodeKind.NInput)">Input</button>
                  <button class="add-btn" (click)="addChildKind(NodeKind.NStack)">Column</button>
                  <button class="add-btn" (click)="addChildKind(NodeKind.NGrid)">Grid</button>
                  <button class="add-btn" (click)="addChildKind(NodeKind.NImg)">Image</button>
                </div>
              </div>
            }

            <div class="panel-section panel-actions">
              <button class="action-btn-dup" (click)="duplicateSelected()" title="Duplicate element">⎘ Duplicate</button>
              <button class="delete-btn" (click)="deleteSelected()" title="Delete element">Delete</button>
            </div>
          } @else {
            <div class="panel-empty">
              <p>Click any element on the canvas to edit it.</p>
              <p class="panel-hint">Use the layers list above to navigate.</p>
              <p class="panel-hint">Or switch to AI Edit for conversational changes.</p>
            </div>
          }
        </div>
      } @else {
        <div class="panel-ai">
          <app-ai-chat-panel [app]="app()" [selectedId]="selectedId()" (mutate)="mutate.emit($event)" (select)="select.emit($event)" />
        </div>
      }
    </aside>
  `,
})
export class BuilderPanelComponent {
  app = input.required<App>();
  selectedId = input<string | null>(null);

  mutate = output<App>();
  select = output<string | null>();

  activeTab: 'properties' | 'ai' = 'properties';

  NodeKind = NodeKind;
  Dir = Dir;

  stepOptions = [
    { v: '-2', label: 'XS' },
    { v: '-1', label: 'S' },
    { v: '0', label: 'M' },
    { v: '1', label: 'L' },
    { v: '2', label: 'XL' },
    { v: '3', label: '2XL' },
    { v: '4', label: '3XL' },
    { v: '5', label: '4XL' },
  ];
  fgOptions = [
    'ink-100',
    'ink-90',
    'ink-80',
    'ink-70',
    'ink-60',
    'ink-50',
    'ink-40',
    'ink-30',
  ];
  weightOptions = ['400', '500', '600', '700', '800'];
  alignOptions: { v: Style['align']; label: string }[] = [
    { v: 'left', label: 'Left' },
    { v: 'center', label: 'Center' },
    { v: 'right', label: 'Right' },
  ];
  roleOptions: { v: Role; label: string }[] = [
    { v: Role.RHead, label: 'Heading' },
    { v: Role.RSub, label: 'Subhead' },
    { v: Role.RBody, label: 'Body' },
    { v: Role.RNote, label: 'Caption' },
    { v: Role.RNone, label: 'None' },
  ];
  gapOptions: { v: SpaceRank; label: string }[] = [
    { v: SpaceRank.Micro, label: '0' },
    { v: SpaceRank.Inline, label: '1' },
    { v: SpaceRank.Within, label: '2' },
    { v: SpaceRank.GroupPad, label: '3' },
    { v: SpaceRank.Between, label: '4' },
    { v: SpaceRank.Sections, label: '5' },
  ];
  colOptions: { v: Cols; label: string }[] = [
    { v: Cols.C2, label: '2' },
    { v: Cols.C3, label: '3' },
    { v: Cols.C4, label: '4' },
    { v: Cols.C6, label: '6' },
  ];
  padOptions: { v: SpaceRank; label: string }[] = [
    { v: SpaceRank.Micro, label: 'XS' },
    { v: SpaceRank.Inline, label: 'S' },
    { v: SpaceRank.Within, label: 'M' },
    { v: SpaceRank.GroupPad, label: 'L' },
    { v: SpaceRank.Between, label: 'XL' },
    { v: SpaceRank.Sections, label: '2XL' },
    { v: SpaceRank.Page, label: 'Page' },
  ];
  radiusOptions = [
    { v: '0', label: 'None' },
    { v: '4px', label: 'S' },
    { v: '6px', label: 'M' },
    { v: '8px', label: 'L' },
    { v: '12px', label: 'XL' },
    { v: '9999px', label: 'Full' },
  ];

  selectedNode = computed<Node | null>(() => {
    const id = this.selectedId();
    if (!id) return null;
    return this.findNodeById(this.app().root, id);
  });

  layers = computed<LayerItem[]>(() => {
    const items: LayerItem[] = [];
    const walk = (node: Node, depth: number) => {
      const k = node.k;
      const isContainer =
        k.kind === NodeKind.NStack ||
        k.kind === NodeKind.NGrid ||
        k.kind === NodeKind.NEach ||
        k.kind === NodeKind.NScreen;
      let label = this.kindShort(k);
      if (k.kind === NodeKind.NText && k.content)
        label = k.content.slice(0, 28);
      else if (k.kind === NodeKind.NButton) label = k.label.slice(0, 28);
      items.push({
        id: node.id,
        kind: NodeKind[k.kind],
        label,
        depth,
        isContainer,
      });
      for (const c of this.builder.kidsOf(k))
        walk({ id: c.id, k: c.k, style: c.style, role: c.role }, depth + 1);
    };
    walk(this.app().root, 0);
    return items;
  });

  isContainer = computed(() => {
    const k = this.selectedNode()?.k;
    return (
      !!k &&
      (k.kind === NodeKind.NStack ||
        k.kind === NodeKind.NGrid ||
        k.kind === NodeKind.NScreen)
    );
  });

  gridCols = computed(() => {
    const k = this.selectedNode()?.k;
    return k?.kind === NodeKind.NGrid ? k.c : undefined;
  });

  nodeGap = computed(() => {
    const k = this.selectedNode()?.k;
    if (k?.kind === NodeKind.NStack || k?.kind === NodeKind.NGrid) return k.gap;
    return undefined;
  });

  private builder = inject(BuilderService);

  private findNodeById(node: Node, id: string): Node | null {
    if (node.id === id) return node;
    for (const c of this.builder.kidsOf(node.k)) {
      const found = this.findNodeById(
        { id: c.id, k: c.k, style: c.style, role: c.role },
        id,
      );
      if (found) return found;
    }
    return null;
  }

  kindShort(k: NodeKindData): string {
    switch (k.kind) {
      case NodeKind.NText:
        return 'Text';
      case NodeKind.NButton:
        return 'Button';
      case NodeKind.NInput:
        return 'Input';
      case NodeKind.NStack:
        return k.dir === Dir.DH ? 'Row' : 'Column';
      case NodeKind.NGrid:
        return 'Grid';
      case NodeKind.NEach:
        return 'Repeat';
      case NodeKind.NImg:
        return 'Image';
      case NodeKind.NScreen:
        return 'Screen';
      case NodeKind.NCheckout:
        return 'Checkout';
      case NodeKind.NTable:
        return 'Table';
      case NodeKind.NMetric:
        return 'Metric';
      case NodeKind.NSheet:
        return 'Sheet';
      default:
        return 'Node';
    }
  }

  private emitMutate(fn: (app: App) => App) {
    this.mutate.emit(fn(this.app()));
  }

  updateContent(key: string, value: string) {
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) =>
      this.builder.patchContent(app, id, {
        [key]: value,
      } as Partial<NodeKindData>),
    );
  }

  updateStyle(key: keyof Style, value: string | number | boolean | undefined) {
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) =>
      this.builder.patchStyle(app, id, { [key]: value } as Partial<Style>),
    );
  }

  setRole(role: Role) {
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) =>
      this.builder.updateNode(app, id, (n) => ({ ...n, role })),
    );
  }

  toggleDir() {
    const sn = this.selectedNode();
    if (!sn || sn.k.kind !== NodeKind.NStack) return;
    const stack = sn.k;
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) =>
      this.builder.patchContent(app, id, {
        dir: stack.dir === Dir.DH ? Dir.DV : Dir.DH,
      } as Partial<NodeKindData>),
    );
  }

  setCols(c: Cols) {
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) =>
      this.builder.patchContent(app, id, { c } as Partial<NodeKindData>),
    );
  }

  setGap(gap: SpaceRank) {
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) =>
      this.builder.patchContent(app, id, { gap } as Partial<NodeKindData>),
    );
  }

  addChildKind(kind: NodeKind) {
    const id = this.selectedId();
    if (!id) return;
    const child = this.builder.makeNode(kind);
    this.emitMutate((app) => this.builder.addChild(app, id, child));
  }

  deleteSelected() {
    const id = this.selectedId();
    if (!id) return;
    this.emitMutate((app) => this.builder.removeNode(app, id));
    this.select.emit(null);
  }

  duplicateSelected() {
    const id = this.selectedId();
    if (!id) return;
    const sn = this.selectedNode();
    if (!sn) return;
    const clone: Node = {
      id: `d${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      k: { ...sn.k },
      style: sn.style ? { ...sn.style } : undefined,
      role: sn.role,
    };
    this.emitMutate((app) =>
      this.builder.addChild(
        app,
        this.findParentId(app, id) ?? app.root.id,
        clone,
      ),
    );
  }

  private findParentId(app: App, id: string): string | null {
    const walk = (node: Node): string | null => {
      for (const c of this.builder.kidsOf(node.k))
        if (c.id === id) return node.id;
      for (const c of this.builder.kidsOf(node.k)) {
        const found = walk({ id: c.id, k: c.k, style: c.style, role: c.role });
        if (found) return found;
      }
      return null;
    };
    return walk(app.root);
  }
}
