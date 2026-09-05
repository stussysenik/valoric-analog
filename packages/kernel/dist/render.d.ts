import { Cols, type NodeKindData, Role, SpaceRank, type Style } from './ir';
export declare function styleToClasses(style?: Style): string[];
export declare function roleToTag(role: Role): string;
export declare function nodeKindToClasses(k: NodeKindData): string[];
export declare function colsToClass(c: Cols): string;
export declare function gapToClass(gap?: SpaceRank): string;
//# sourceMappingURL=render.d.ts.map