import { Injectable } from '@angular/core';
import {
  type App,
  type ChildEntry,
  type Node,
  NodeKind,
  type NodeKindData,
  Role,
  SpaceRank,
  type Style,
} from '@valoric/kernel/ir';
import { Dir } from '@valoric/kernel/ir';
import { Cols } from '@valoric/kernel/ir';

export interface HistoryState {
  past: App[];
  present: App;
  future: App[];
}

@Injectable({ providedIn: 'root' })
export class BuilderService {
  createHistory(initial: App): HistoryState {
    return { past: [], present: initial, future: [] };
  }

  pushHistory(state: HistoryState, next: App): HistoryState {
    return {
      past: [...state.past, state.present].slice(-50),
      present: next,
      future: [],
    };
  }

  undo(state: HistoryState): HistoryState {
    if (state.past.length === 0) return state;
    const previous = state.past[state.past.length - 1];
    return {
      past: state.past.slice(0, -1),
      present: previous,
      future: [state.present, ...state.future],
    };
  }

  redo(state: HistoryState): HistoryState {
    if (state.future.length === 0) return state;
    const next = state.future[0];
    return {
      past: [...state.past, state.present],
      present: next,
      future: state.future.slice(1),
    };
  }

  canUndo(state: HistoryState | null): boolean {
    return !!state && state.past.length > 0;
  }

  canRedo(state: HistoryState | null): boolean {
    return !!state && state.future.length > 0;
  }

  findNode(app: App, id: string): WalkEntry | null {
    const walk = (
      node: Node,
      parent: NodeKindData | null,
      index: number,
    ): WalkEntry | null => {
      if (node.id === id) return { node, parent, index };
      const kids = this.kidsOf(node.k);
      for (let i = 0; i < kids.length; i++) {
        const childNode: Node = {
          id: kids[i].id,
          k: kids[i].k,
          style: kids[i].style,
          role: kids[i].role,
        };
        const found = walk(childNode, node.k, i);
        if (found) return found;
      }
      return null;
    };
    return walk(app.root, null, -1);
  }

  updateNode(app: App, id: string, fn: (node: Node) => Node): App {
    const walk = (node: Node): Node => {
      if (node.id === id) return fn(node);
      const kids = this.kidsOf(node.k);
      if (kids.length === 0) return node;
      let changed = false;
      const newKids = kids.map((c) => {
        const walked = walk({ id: c.id, k: c.k, style: c.style, role: c.role });
        if (walked.k !== c.k) changed = true;
        return walked.k === c.k ? c : { ...c, k: walked.k };
      });
      if (!changed) return node;
      return { ...node, k: this.withKids(node.k, newKids) };
    };
    return { ...app, root: walk(app.root) };
  }

  removeNode(app: App, id: string): App {
    const walk = (node: Node): Node => {
      const kids = this.kidsOf(node.k);
      if (kids.length === 0) return node;
      const newKids: ChildEntry[] = [];
      let changed = false;
      for (const c of kids) {
        if (c.id === id) {
          changed = true;
          continue;
        }
        const walked = walk({ id: c.id, k: c.k, style: c.style, role: c.role });
        if (walked.k !== c.k) changed = true;
        newKids.push(walked.k === c.k ? c : { ...c, k: walked.k });
      }
      if (!changed) return node;
      return { ...node, k: this.withKids(node.k, newKids) };
    };
    const newRoot = walk(app.root);
    if (newRoot === app.root) return app;
    return { ...app, root: newRoot };
  }

  addChild(app: App, parentId: string, child: Node, index?: number): App {
    return this.updateNode(app, parentId, (node) => {
      const kids = this.kidsOf(node.k);
      const entry: ChildEntry = {
        id: child.id,
        pos: 'a0',
        k: child.k,
        style: child.style,
        role: child.role,
      };
      const newKids =
        index !== undefined
          ? [...kids.slice(0, index), entry, ...kids.slice(index)]
          : [...kids, entry];
      return { ...node, k: this.withKids(node.k, newKids) };
    });
  }

  patchStyle(app: App, id: string, style: Partial<Style>): App {
    return this.updateNode(app, id, (node) => ({
      ...node,
      style: { ...node.style, ...style },
    }));
  }

  patchContent(app: App, id: string, patch: Partial<NodeKindData>): App {
    return this.updateNode(app, id, (node) => ({
      ...node,
      k: { ...node.k, ...patch } as NodeKindData,
    }));
  }

  countNodes(app: App): number {
    let count = 0;
    const walk = (k: NodeKindData) => {
      count++;
      for (const c of this.kidsOf(k)) walk(c.k);
    };
    walk(app.root.k);
    return count;
  }

  makeNode(kind: NodeKind, label?: string): Node {
    switch (kind) {
      case NodeKind.NText:
        return {
          id: this.nextId('t'),
          k: { kind: NodeKind.NText, content: label || 'New text' },
          style: { step: '1', fg: 'ink-90' },
          role: Role.RBody,
        };
      case NodeKind.NButton:
        return {
          id: this.nextId('b'),
          k: {
            kind: NodeKind.NButton,
            label: label || 'Click',
            act: { kind: 0, cell: this.nextId('c'), to: { kind: 2, b: false } },
          },
          style: {
            bg: 'ink-100',
            fg: 'ink-10',
            pad: SpaceRank.Within,
            radius: 'lg',
            weight: '600',
          },
        };
      case NodeKind.NInput:
        return {
          id: this.nextId('i'),
          k: {
            kind: NodeKind.NInput,
            cell: this.nextId('c'),
            placeholder: label || 'Type here…',
          },
          style: { pad: SpaceRank.Within, border: 'strong', radius: 'md' },
        };
      case NodeKind.NStack:
        return {
          id: this.nextId('s'),
          k: {
            kind: NodeKind.NStack,
            dir: Dir.DV,
            gap: SpaceRank.Within,
            kids: [],
          },
          style: { pad: SpaceRank.Within },
        };
      case NodeKind.NGrid:
        return {
          id: this.nextId('g'),
          k: {
            kind: NodeKind.NGrid,
            c: Cols.C3,
            gap: SpaceRank.Within,
            kids: [],
          },
          style: { pad: SpaceRank.Within },
        };
      case NodeKind.NImg:
        return {
          id: this.nextId('im'),
          k: { kind: NodeKind.NImg, src: '', alt: label || 'Image' },
          style: { media: true, radius: 'lg' },
        };
      case NodeKind.NTable:
        return {
          id: this.nextId('tb'),
          k: {
            kind: NodeKind.NTable,
            src: this.nextId('src'),
            columns: [
              { field: 'name', label: 'Name' },
              { field: 'value', label: 'Value' },
            ],
          },
          style: { border: 'default', radius: 'lg', pad: SpaceRank.Within },
        };
      case NodeKind.NMetric:
        return {
          id: this.nextId('m'),
          k: { kind: NodeKind.NMetric, label: label || 'Metric', value: '0' },
          style: { border: 'default', radius: 'lg', pad: SpaceRank.Within },
        };
      case NodeKind.NSheet:
        return {
          id: this.nextId('sh'),
          k: {
            kind: NodeKind.NSheet,
            src: this.nextId('src'),
            fields: [{ field: 'name', label: 'Name' }],
          },
          style: { border: 'default', radius: 'lg', pad: SpaceRank.Within },
        };
      default:
        return {
          id: this.nextId('t'),
          k: { kind: NodeKind.NText, content: label || 'New text' },
          style: { step: '1', fg: 'ink-90' },
        };
    }
  }

  kidsOf(k: NodeKindData): ChildEntry[] {
    switch (k.kind) {
      case NodeKind.NStack:
      case NodeKind.NGrid:
      case NodeKind.NEach:
      case NodeKind.NScreen:
        return k.kids;
      default:
        return [];
    }
  }

  private withKids(k: NodeKindData, kids: ChildEntry[]): NodeKindData {
    switch (k.kind) {
      case NodeKind.NStack:
      case NodeKind.NGrid:
      case NodeKind.NEach:
      case NodeKind.NScreen:
        return { ...k, kids };
      default:
        return k;
    }
  }

  private idCounter = 0;
  private nextId(prefix = 'n'): string {
    this.idCounter += 1;
    return `${prefix}${Date.now().toString(36)}${this.idCounter.toString(36)}`;
  }
}

export interface WalkEntry {
  node: Node;
  parent: NodeKindData | null;
  index: number;
}
