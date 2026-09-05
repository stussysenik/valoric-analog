import { Component, computed, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  type ChildEntry,
  type Node,
  NodeKind,
  type NodeKindData,
  Role,
  type Val,
  ValKind,
  type VRec,
} from '@valoric/kernel/ir';
import {
  nodeKindToClasses,
  roleToTag,
  styleToClasses,
} from '@valoric/kernel/render';
import {
  getCell,
  resolveSlot,
  valToStr,
  type Rt,
} from '@valoric/kernel/runtime';

@Component({
  selector: 'app-valoric-node',
  // Self-import for recursion: each container spawns child renderers.
  // biome-ignore lint/correctness/noInvalidUseBeforeDeclaration: Angular self-reference
  imports: [CommonModule, ValoricNodeComponent],
  templateUrl: './valoric-node.component.html',
})
export class ValoricNodeComponent {
  // -- inputs -------------------------------------------------------------
  node = input.required<Node>();
  rt = input.required<Rt>();
  editMode = input.required<boolean>();
  selectedId = input<string | null>(null);
  hoveredId = input<string | null>(null);
  nodeId = input<string>();
  instancePrefix = input<string>();

  // -- outputs (bubble up to the CMS page) -------------------------------
  select = output<string>();
  hover = output<string | null>();
  textEdit = output<{ nodeId: string; text: string }>();

  // Exposed for the template's ngSwitch comparisons.
  protected readonly NodeKind = NodeKind;
  protected readonly Role = Role;

  // -- core derived values ------------------------------------------------
  protected k = computed(() => this.node().k);

  protected nid = computed(() => {
    const prefix = this.instancePrefix();
    return prefix
      ? `${prefix}__${this.nodeId() ?? 'root'}`
      : (this.nodeId() ?? 'root');
  });

  protected isSelected = computed(() => this.selectedId() === this.nodeId());
  protected isHovered = computed(() => this.hoveredId() === this.nodeId());

  protected styleClasses = computed(() => styleToClasses(this.node().style));
  protected containerClasses = computed(() => nodeKindToClasses(this.k()));
  protected textClasses = computed(() => [
    'v-text',
    ...styleToClasses(this.node().style),
  ]);

  protected dataRole = computed(() => {
    const r = this.node().role;
    return r !== undefined ? Role[r].toLowerCase() : undefined;
  });

  // Slot-overridable text (mirrors the kernel's resolveSlot contract).
  protected textContent = computed(() => {
    const fromSlot = resolveSlot(this.rt(), this.nid(), 'text');
    if (fromSlot) return fromSlot;
    const k = this.k();
    if (k.kind === NodeKind.NText) return k.content;
    return '';
  });

  protected labelContent = computed(() => {
    const fromSlot = resolveSlot(this.rt(), this.nid(), 'label');
    if (fromSlot) return fromSlot;
    const k = this.k();
    if (k.kind === NodeKind.NButton) return k.label;
    return '';
  });

  // Container children (the 4 kinds that hold kids).
  protected children = computed((): ChildEntry[] => {
    const k = this.k();
    switch (k.kind) {
      case NodeKind.NStack:
      case NodeKind.NEach:
      case NodeKind.NGrid:
      case NodeKind.NScreen:
        return k.kids;
      default:
        return [];
    }
  });

  // NEach: resolve the bound list cell into item values.
  protected eachItems = computed((): Val[] => {
    const k = this.k();
    if (k.kind !== NodeKind.NEach) return [];
    const cell = getCell(this.rt(), k.src);
    if (cell.kind === ValKind.VList) return cell.items;
    return [];
  });

  protected eachNode = (_i: number): Node => {
    const c = this.children()[0];
    return {
      id: c?.id ?? 'item',
      k: c?.k ?? ({ kind: NodeKind.NText, content: '' } as NodeKindData),
      style: c?.style,
      role: c?.role,
    };
  };

  protected eachNodeId = (i: number): string => {
    const base = this.children()[0]?.id ?? 'item';
    return this.editMode() ? `${base}__${i}` : base;
  };

  protected eachPrefix = (i: number): string => `${this.nid()}__${i}`;

  // NTable: resolve the bound list cell into record rows.
  protected tableRows = computed((): VRec[] => {
    const k = this.k();
    if (k.kind !== NodeKind.NTable) return [];
    const cell = getCell(this.rt(), k.src);
    if (cell.kind !== ValKind.VList) return [];
    return cell.items.map((item) =>
      item.kind === ValKind.VRec
        ? item
        : ({ kind: ValKind.VRec, fields: { value: item } } as VRec),
    );
  });

  // NMetric: slot-overridable value.
  protected metricValue = computed(() => {
    const k = this.k();
    if (k.kind !== NodeKind.NMetric) return '';
    const fromSlot = resolveSlot(this.rt(), this.nid(), 'text');
    return fromSlot || k.value;
  });

  // NSheet: resolve the bound record cell's fields.
  protected sheetFields = computed((): Record<string, Val> => {
    const k = this.k();
    if (k.kind !== NodeKind.NSheet) return {};
    const cell = getCell(this.rt(), k.src);
    if (cell.kind !== ValKind.VRec) return {};
    return cell.fields;
  });

  // Kind-specific template values (narrow k() once, expose to template).
  protected placeholder = computed(() => {
    const k = this.k();
    return k.kind === NodeKind.NInput ? k.placeholder : '';
  });
  protected imgSrc = computed(() => {
    const k = this.k();
    return k.kind === NodeKind.NImg ? k.src : '';
  });
  protected imgAlt = computed(() => {
    const k = this.k();
    return k.kind === NodeKind.NImg ? k.alt : '';
  });
  protected checkoutLabel = computed(() => {
    const k = this.k();
    return k.kind === NodeKind.NCheckout ? k.label : '';
  });
  protected columns = computed(() => {
    const k = this.k();
    return k.kind === NodeKind.NTable ? k.columns : [];
  });
  protected metricLabel = computed(() => {
    const k = this.k();
    return k.kind === NodeKind.NMetric ? k.label : '';
  });
  protected metricDelta = computed(() => {
    const k = this.k();
    return k.kind === NodeKind.NMetric ? k.delta : undefined;
  });
  protected metricTrend = computed(() => {
    const k = this.k();
    return k.kind === NodeKind.NMetric ? k.trend : undefined;
  });
  protected sheetFieldList = computed(() => {
    const k = this.k();
    return k.kind === NodeKind.NSheet ? k.fields : [];
  });

  // Human-readable kind label for the selection tag.
  protected kindLabel = computed(() => {
    const k = this.k();
    switch (k.kind) {
      case NodeKind.NText:
        return 'Text';
      case NodeKind.NButton:
        return 'Button';
      case NodeKind.NInput:
        return 'Input';
      case NodeKind.NStack:
        return k.dir === 0 ? 'Row' : 'Column';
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
      default:
        return 'Node';
    }
  });

  // -- event handlers -----------------------------------------------------
  protected onSelect(e: MouseEvent) {
    if (!this.editMode()) return;
    e.stopPropagation();
    this.select.emit(this.nodeId() ?? 'root');
  }

  protected onHover() {
    if (!this.editMode()) return;
    this.hover.emit(this.nodeId() ?? 'root');
  }

  protected onUnhover() {
    if (!this.editMode()) return;
    this.hover.emit(null);
  }

  protected onTextEdit(event: Event) {
    const text = (event.target as HTMLElement).textContent ?? '';
    this.textEdit.emit({ nodeId: this.nid(), text });
  }

  protected roleTag(role?: Role): string {
    return roleToTag(role ?? Role.RNone);
  }

  protected trackById(_i: number, c: ChildEntry): string {
    return c.id;
  }

  protected trackByIndex(i: number): number {
    return i;
  }

  // Exposed for the template (Angular templates bind to component members only).
  protected valToStr(v: Val): string {
    return valToStr(v);
  }
}
