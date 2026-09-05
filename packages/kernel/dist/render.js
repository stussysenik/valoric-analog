import { Cols, Dir, NodeKind, Role, SpaceRank, } from "./ir.js";
const EACH_GRID_COLS = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6';
const STEP_CLASSES = {
    '-2': 'text-xs leading-tight',
    '-1': 'text-xs sm:text-sm leading-snug',
    '0': 'text-sm sm:text-base leading-normal',
    '1': 'text-base sm:text-lg leading-relaxed',
    '2': 'text-lg sm:text-xl md:text-2xl leading-relaxed',
    '3': 'text-xl sm:text-2xl md:text-3xl leading-tight',
    '4': 'text-2xl sm:text-3xl md:text-4xl leading-tight',
    '5': 'text-3xl sm:text-4xl md:text-5xl leading-none',
    mono0: 'text-xs sm:text-sm font-mono leading-snug',
    mono1: 'text-sm sm:text-base font-mono leading-normal',
};
const FG_CLASSES = {
    'ink-10': 'text-ink-10',
    'ink-20': 'text-ink-20',
    'ink-30': 'text-ink-30',
    'ink-40': 'text-ink-40',
    'ink-50': 'text-ink-50',
    'ink-60': 'text-ink-60',
    'ink-70': 'text-ink-70',
    'ink-80': 'text-ink-80',
    'ink-90': 'text-ink-90',
    'ink-100': 'text-ink-100',
    accent: 'text-accent',
};
const BG_CLASSES = {
    'paper-10': 'bg-paper-10',
    'paper-20': 'bg-paper-20',
    'paper-30': 'bg-paper-30',
    'ink-100': 'bg-ink-100',
    'ink-90': 'bg-ink-90',
    accent: 'bg-accent',
    'accent-surface': 'bg-accent-surface',
    'status-success': 'bg-status-success',
    'status-success-surface': 'bg-status-success-surface',
    'status-warning': 'bg-status-warning',
    'status-warning-surface': 'bg-status-warning-surface',
    'status-danger': 'bg-status-danger',
    'status-danger-surface': 'bg-status-danger-surface',
    'status-info': 'bg-status-info',
    'status-info-surface': 'bg-status-info-surface',
};
const PAD_CLASSES = {
    [SpaceRank.Micro]: 'p-1',
    [SpaceRank.Inline]: 'px-3 py-2',
    [SpaceRank.Within]: 'p-3 sm:p-4',
    [SpaceRank.GroupPad]: 'p-4 sm:p-6',
    [SpaceRank.Between]: 'p-4 sm:p-6 lg:p-8',
    [SpaceRank.Sections]: 'py-8 px-4 sm:py-12 sm:px-6 md:py-16',
    [SpaceRank.Page]: 'p-4 sm:p-8 md:p-12 lg:p-16',
};
const WEIGHT_CLASSES = {
    '400': 'font-normal',
    '500': 'font-medium',
    '600': 'font-semibold',
    '700': 'font-bold',
    '800': 'font-extrabold',
};
const ALIGN_CLASSES = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
};
const RADIUS_CLASSES = {
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full',
};
const SHADOW_CLASSES = {
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
};
const BORDER_CLASSES = {
    default: 'border border-default',
    strong: 'border border-strong',
    none: 'border-0',
};
export function styleToClasses(style) {
    if (!style)
        return [];
    const classes = [];
    if (style.step && STEP_CLASSES[style.step])
        classes.push(STEP_CLASSES[style.step]);
    if (style.fg)
        classes.push(FG_CLASSES[style.fg]);
    if (style.bg)
        classes.push(BG_CLASSES[style.bg]);
    if (style.pad !== undefined && PAD_CLASSES[style.pad])
        classes.push(PAD_CLASSES[style.pad]);
    if (style.weight && WEIGHT_CLASSES[style.weight])
        classes.push(WEIGHT_CLASSES[style.weight]);
    if (style.align && ALIGN_CLASSES[style.align])
        classes.push(ALIGN_CLASSES[style.align]);
    if (style.radius)
        classes.push(RADIUS_CLASSES[style.radius]);
    if (style.family === 'mono')
        classes.push('font-mono');
    if (style.shadow)
        classes.push(SHADOW_CLASSES[style.shadow]);
    if (style.border)
        classes.push(BORDER_CLASSES[style.border]);
    if (style.label)
        classes.push('v-label');
    if (style.media)
        classes.push('v-media');
    if (style.measure === 'text')
        classes.push('max-w-prose w-full mx-auto');
    if (style.track)
        classes.push(`tracking-${style.track}`);
    return classes;
}
export function roleToTag(role) {
    switch (role) {
        case Role.RHead:
            return 'h1';
        case Role.RSub:
            return 'h2';
        case Role.RBody:
            return 'p';
        case Role.RNote:
            return 'span';
        case Role.RNav:
            return 'nav';
        case Role.RItem:
            return 'div';
        case Role.RMedia:
            return 'figure';
        case Role.RVal:
            return 'data';
        default:
            return 'div';
    }
}
export function nodeKindToClasses(k) {
    switch (k.kind) {
        case NodeKind.NStack: {
            const gap = gapToClass(k.gap);
            if (k.dir === Dir.DH) {
                // Horizontal stacks: stack vertically on mobile, horizontal on sm+
                return [
                    'flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center',
                    gap,
                ];
            }
            return ['flex flex-col', gap];
        }
        case NodeKind.NGrid: {
            const gap = gapToClass(k.gap);
            return ['grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3', gap];
        }
        case NodeKind.NEach:
            // Repeaters render as a responsive grid
            return [EACH_GRID_COLS];
        case NodeKind.NScreen:
            return ['min-h-[60vh]'];
        case NodeKind.NTable:
            return ['w-full overflow-x-auto'];
        case NodeKind.NMetric:
            return ['flex flex-col gap-1'];
        case NodeKind.NSheet:
            return ['flex flex-col'];
        default:
            return [];
    }
}
export function colsToClass(c) {
    switch (c) {
        case Cols.C2:
            return 'grid-cols-2';
        case Cols.C3:
            return 'grid-cols-3';
        case Cols.C4:
            return 'grid-cols-4';
        case Cols.C6:
            return 'grid-cols-6';
    }
}
export function gapToClass(gap) {
    if (gap === undefined)
        return 'gap-4';
    switch (gap) {
        case SpaceRank.Micro:
            return 'gap-1';
        case SpaceRank.Inline:
            return 'gap-2';
        case SpaceRank.Within:
            return 'gap-3';
        case SpaceRank.GroupPad:
            return 'gap-4';
        case SpaceRank.Between:
            return 'gap-6';
        case SpaceRank.Sections:
            return 'gap-12';
        case SpaceRank.Page:
            return 'gap-16';
    }
}
//# sourceMappingURL=render.js.map