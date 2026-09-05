import { NodeKind, TyKind, ValKind, } from "./ir.js";
export function fold(app) {
    const cells = {};
    for (const c of app.cells) {
        cells[c.id] = c.init ? cloneVal(c.init) : defaultVal(c.ty);
    }
    const slots = {};
    for (const e of app.edges) {
        if (e.src.kind === 0) {
            const srcVal = cells[e.src.id] ?? { kind: ValKind.VStr, s: '' };
            const result = applyFn(e.fn, srcVal, cells);
            if (!slots[e.dst])
                slots[e.dst] = {};
            slots[e.dst][e.slot === 0 ? 'text' : 'label'] = valToStr(result);
        }
    }
    instantiateEach(app.root.k, app.root.id, app, cells, slots);
    return { cells, slots };
}
function instantiateEach(k, id, app, cells, slots) {
    switch (k.kind) {
        case NodeKind.NStack:
        case NodeKind.NGrid:
        case NodeKind.NScreen:
            for (const kid of k.kids) {
                instantiateEach(kid.k, kid.id, app, cells, slots);
            }
            break;
        case NodeKind.NEach: {
            const listVal = cells[k.src] ?? {
                kind: ValKind.VList,
                of: { kind: TyKind.TStr },
                items: [],
            };
            if (listVal.kind !== ValKind.VList)
                break;
            const fieldEdges = app.edges.filter((e) => e.src.kind === 1);
            listVal.items.forEach((item, idx) => {
                const itemRec = item.kind === ValKind.VRec
                    ? item
                    : { kind: ValKind.VRec, fields: { value: item } };
                const instanceId = `${id}__${idx}`;
                for (const e of fieldEdges) {
                    const fieldName = e.src.kind === 1 ? e.src.name : '';
                    const fieldVal = itemRec.fields[fieldName] ?? {
                        kind: ValKind.VStr,
                        s: '',
                    };
                    const result = applyFn(e.fn, fieldVal, cells);
                    const templateKid = findTemplateKid(k.kids, e.dst);
                    if (templateKid) {
                        const instanceKidId = `${instanceId}__${e.dst}`;
                        if (!slots[instanceKidId])
                            slots[instanceKidId] = {};
                        slots[instanceKidId][e.slot === 0 ? 'text' : 'label'] =
                            valToStr(result);
                    }
                }
                for (const kid of k.kids) {
                    instantiateEach(kid.k, `${instanceId}__${kid.id}`, app, cells, slots);
                }
            });
            break;
        }
    }
}
function findTemplateKid(kids, id) {
    for (const k of kids) {
        if (k.id === id)
            return k;
        const found = findTemplateKid(kidsOf(k.k), id);
        if (found)
            return found;
    }
    return undefined;
}
function kidsOf(k) {
    switch (k.kind) {
        case NodeKind.NStack:
            return k.kids;
        case NodeKind.NEach:
            return k.kids;
        case NodeKind.NGrid:
            return k.kids;
        case NodeKind.NScreen:
            return k.kids;
        default:
            return [];
    }
}
function defaultVal(ty) {
    switch (ty.kind) {
        case TyKind.TInt:
            return { kind: ValKind.VInt, i: 0 };
        case TyKind.TStr:
            return { kind: ValKind.VStr, s: '' };
        case TyKind.TBool:
            return { kind: ValKind.VBool, b: false };
        case TyKind.TList:
            return { kind: ValKind.VList, of: ty.of, items: [] };
        case TyKind.TRec: {
            const fields = {};
            for (const f of ty.fields)
                fields[f.name] = defaultVal(f.ty);
            return { kind: ValKind.VRec, fields };
        }
    }
}
function cloneVal(v) {
    switch (v.kind) {
        case ValKind.VInt:
            return { kind: ValKind.VInt, i: v.i };
        case ValKind.VStr:
            return { kind: ValKind.VStr, s: v.s };
        case ValKind.VBool:
            return { kind: ValKind.VBool, b: v.b };
        case ValKind.VList:
            return { kind: ValKind.VList, of: v.of, items: v.items.map(cloneVal) };
        case ValKind.VRec: {
            const fields = {};
            for (const k of Object.keys(v.fields))
                fields[k] = cloneVal(v.fields[k]);
            return { kind: ValKind.VRec, fields };
        }
    }
}
function applyFn(fn, val, _cells) {
    switch (fn.kind) {
        case 0:
            return val; // FIdStr
        case 1: // FUpper
            return { kind: ValKind.VStr, s: valToStr(val).toUpperCase() };
        case 2: // FShowInt
            return { kind: ValKind.VStr, s: String(val.i) };
        case 3: // FShowBool
            return { kind: ValKind.VStr, s: val.b ? 'yes' : 'no' };
        case 4: // FReadInt
            return { kind: ValKind.VInt, i: parseInt(valToStr(val), 10) || 0 };
        case 5: // FCount
            return { kind: ValKind.VInt, i: val.items.length };
        case 6: // FProject
            return val.fields[fn.field] ?? { kind: ValKind.VStr, s: '' };
        case 7: {
            // FSort
            const items = [...val.items];
            items.sort((a, b) => {
                const av = valToStr(a.fields[fn.field] ?? { kind: ValKind.VStr, s: '' });
                const bv = valToStr(b.fields[fn.field] ?? { kind: ValKind.VStr, s: '' });
                return fn.dir === 0 ? av.localeCompare(bv) : bv.localeCompare(av);
            });
            return { kind: ValKind.VList, of: val.of, items };
        }
        case 8: // FFilter
            return {
                kind: ValKind.VList,
                of: val.of,
                items: val.items.filter((item) => {
                    const fieldVal = item.fields[fn.pred.field];
                    return (valToStr(fieldVal ?? { kind: ValKind.VStr, s: '' }) ===
                        valToStr(evalExpr(fn.pred.to, _cells)));
                }),
            };
        default:
            return val;
    }
}
function evalExpr(expr, cells) {
    switch (expr.kind) {
        case 0:
            return expr.v; // XLit
        case 1:
            return cells[expr.c] ?? { kind: ValKind.VStr, s: '' }; // XCell
        case 2:
            return { kind: ValKind.VStr, s: '' }; // XField (needs repeater context)
        case 3: {
            // XBin
            const l = evalExpr(expr.l, cells);
            const r = evalExpr(expr.r, cells);
            const li = l.i ?? (parseInt(valToStr(l), 10) || 0);
            const ri = r.i ?? (parseInt(valToStr(r), 10) || 0);
            switch (expr.op) {
                case 0:
                    return { kind: ValKind.VInt, i: li + ri };
                case 1:
                    return { kind: ValKind.VInt, i: li - ri };
                case 2:
                    return { kind: ValKind.VInt, i: li * ri };
                case 3:
                    return { kind: ValKind.VInt, i: ri !== 0 ? Math.floor(li / ri) : 0 };
                case 4:
                    return { kind: ValKind.VInt, i: ri !== 0 ? li % ri : 0 };
                default:
                    return { kind: ValKind.VInt, i: 0 };
            }
        }
        case 4:
            return applyFn(expr.f, evalExpr(expr.of, cells), cells); // XFn
    }
    return { kind: ValKind.VStr, s: '' };
}
export function valToStr(v) {
    switch (v.kind) {
        case ValKind.VInt:
            return String(v.i);
        case ValKind.VStr:
            return v.s;
        case ValKind.VBool:
            return v.b ? 'true' : 'false';
        case ValKind.VList:
            return v.items.map(valToStr).join(', ');
        case ValKind.VRec:
            return Object.entries(v.fields)
                .map(([k, val]) => `${k}: ${valToStr(val)}`)
                .join(', ');
    }
}
export function walkNodes(app, fn) {
    function walkNode(id, k, parent) {
        fn(k, id, parent);
        const kids = kidsOf(k);
        for (const c of kids)
            walkNode(c.id, c.k, c);
    }
    walkNode(app.root.id, app.root.k);
}
export function resolveSlot(rt, nodeId, slot) {
    return rt.slots[nodeId]?.[slot] ?? '';
}
export function getCell(rt, id) {
    return rt.cells[id] ?? { kind: ValKind.VStr, s: '' };
}
//# sourceMappingURL=runtime.js.map