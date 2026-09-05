import { describe, expect, it } from 'vitest';
import { Cols, Dir, NodeKind, Role, SpaceRank } from '../ir';
import { gapToClass, nodeKindToClasses, roleToTag, styleToClasses, } from '../render';
describe('styleToClasses', () => {
    it('returns empty for undefined', () => {
        expect(styleToClasses(undefined)).toEqual([]);
    });
    it('maps step to typography class', () => {
        expect(styleToClasses({ step: '5' })).toContain('text-3xl sm:text-4xl md:text-5xl leading-none');
    });
    it('maps fg to text color', () => {
        expect(styleToClasses({ fg: 'ink-100' })).toContain('text-ink-100');
        expect(styleToClasses({ fg: 'ink-50' })).toContain('text-ink-50');
        expect(styleToClasses({ fg: 'accent' })).toContain('text-accent');
    });
    it('maps bg to background', () => {
        expect(styleToClasses({ bg: 'paper-10' })).toContain('bg-paper-10');
        expect(styleToClasses({ bg: 'ink-100' })).toContain('bg-ink-100');
        expect(styleToClasses({ bg: 'accent-surface' })).toContain('bg-accent-surface');
    });
    it('maps pad to spacing class', () => {
        expect(styleToClasses({ pad: SpaceRank.Within })).toContain('p-3 sm:p-4');
        expect(styleToClasses({ pad: SpaceRank.Sections })).toContain('py-8 px-4 sm:py-12 sm:px-6 md:py-16');
    });
    it('maps weight to font-weight', () => {
        expect(styleToClasses({ weight: '700' })).toContain('font-bold');
        expect(styleToClasses({ weight: '800' })).toContain('font-extrabold');
    });
    it('maps align to text-align', () => {
        expect(styleToClasses({ align: 'center' })).toContain('text-center');
        expect(styleToClasses({ align: 'right' })).toContain('text-right');
    });
    it('maps radius', () => {
        expect(styleToClasses({ radius: 'lg' })).toContain('rounded-lg');
        expect(styleToClasses({ radius: 'xl' })).toContain('rounded-xl');
    });
    it('maps family mono', () => {
        expect(styleToClasses({ family: 'mono' })).toContain('font-mono');
    });
    it('maps label flag', () => {
        expect(styleToClasses({ label: true })).toContain('v-label');
    });
    it('maps media flag', () => {
        expect(styleToClasses({ media: true })).toContain('v-media');
    });
    it('maps measure text', () => {
        expect(styleToClasses({ measure: 'text' })).toContain('max-w-prose w-full mx-auto');
    });
    it('maps border token', () => {
        expect(styleToClasses({ border: 'default' })).toContain('border border-default');
        expect(styleToClasses({ border: 'strong' })).toContain('border border-strong');
        expect(styleToClasses({ border: 'none' })).toContain('border-0');
    });
    it('maps tracking', () => {
        expect(styleToClasses({ track: 'wide' })).toContain('tracking-wide');
    });
    it('combines multiple style props', () => {
        const s = {
            step: '3',
            fg: 'ink-100',
            weight: '700',
            align: 'center',
        };
        const classes = styleToClasses(s);
        expect(classes).toContain('text-xl sm:text-2xl md:text-3xl leading-tight');
        expect(classes).toContain('text-ink-100');
        expect(classes).toContain('font-bold');
        expect(classes).toContain('text-center');
    });
});
describe('roleToTag', () => {
    it('maps roles to HTML tags', () => {
        expect(roleToTag(Role.RHead)).toBe('h1');
        expect(roleToTag(Role.RSub)).toBe('h2');
        expect(roleToTag(Role.RBody)).toBe('p');
        expect(roleToTag(Role.RNote)).toBe('span');
        expect(roleToTag(Role.RNav)).toBe('nav');
        expect(roleToTag(Role.RItem)).toBe('div');
        expect(roleToTag(Role.RMedia)).toBe('figure');
        expect(roleToTag(Role.RVal)).toBe('data');
        expect(roleToTag(Role.RNone)).toBe('div');
    });
});
describe('nodeKindToClasses', () => {
    it('NStack DV is flex col', () => {
        const classes = nodeKindToClasses({
            kind: NodeKind.NStack,
            dir: Dir.DV,
            gap: SpaceRank.Within,
            kids: [],
        });
        expect(classes).toContain('flex flex-col');
    });
    it('NStack DH is responsive flex', () => {
        const classes = nodeKindToClasses({
            kind: NodeKind.NStack,
            dir: Dir.DH,
            gap: SpaceRank.Between,
            kids: [],
        });
        expect(classes).toContain('flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center');
    });
    it('NGrid is responsive grid', () => {
        const classes = nodeKindToClasses({
            kind: NodeKind.NGrid,
            c: Cols.C3,
            gap: SpaceRank.Between,
            kids: [],
        });
        expect(classes).toContain('grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3');
    });
    it('NEach is grid', () => {
        const classes = nodeKindToClasses({
            kind: NodeKind.NEach,
            src: 'cell',
            kids: [],
        });
        expect(classes.some((c) => c.includes('grid'))).toBe(true);
    });
    it('NScreen has min-height', () => {
        const classes = nodeKindToClasses({
            kind: NodeKind.NScreen,
            at: 'cell',
            kids: [],
        });
        expect(classes).toContain('min-h-[60vh]');
    });
    it('NText has no container classes', () => {
        expect(nodeKindToClasses({ kind: NodeKind.NText, content: 'hi' })).toEqual([]);
    });
});
describe('gapToClass', () => {
    it('maps all space ranks', () => {
        expect(gapToClass(SpaceRank.Micro)).toBe('gap-1');
        expect(gapToClass(SpaceRank.Inline)).toBe('gap-2');
        expect(gapToClass(SpaceRank.Within)).toBe('gap-3');
        expect(gapToClass(SpaceRank.GroupPad)).toBe('gap-4');
        expect(gapToClass(SpaceRank.Between)).toBe('gap-6');
        expect(gapToClass(SpaceRank.Sections)).toBe('gap-12');
        expect(gapToClass(SpaceRank.Page)).toBe('gap-16');
    });
    it('defaults to gap-4 for undefined', () => {
        expect(gapToClass(undefined)).toBe('gap-4');
    });
});
//# sourceMappingURL=render.test.js.map