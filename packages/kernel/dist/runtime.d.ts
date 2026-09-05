import { type App, type CellId, type ChildEntry, type NodeKindData, type Val } from './ir';
/** Folded runtime state. What the renderer reads. `slots` holds resolved text per node. */
export interface Rt {
    cells: Record<CellId, Val>;
    slots: Record<string, Record<string, string>>;
}
export declare function fold(app: App): Rt;
export declare function valToStr(v: Val): string;
export declare function walkNodes(app: App, fn: (node: NodeKindData, id: string, parent?: ChildEntry) => void): void;
export declare function resolveSlot(rt: Rt, nodeId: string, slot: 'text' | 'label'): string;
export declare function getCell(rt: Rt, id: CellId): Val;
//# sourceMappingURL=runtime.d.ts.map