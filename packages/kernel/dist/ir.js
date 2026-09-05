export var Dir;
(function (Dir) {
    Dir[Dir["DH"] = 0] = "DH";
    Dir[Dir["DV"] = 1] = "DV";
})(Dir || (Dir = {}));
export var Cols;
(function (Cols) {
    Cols[Cols["C2"] = 0] = "C2";
    Cols[Cols["C3"] = 1] = "C3";
    Cols[Cols["C4"] = 2] = "C4";
    Cols[Cols["C6"] = 3] = "C6";
})(Cols || (Cols = {}));
export var SpaceRank;
(function (SpaceRank) {
    SpaceRank[SpaceRank["Micro"] = 0] = "Micro";
    SpaceRank[SpaceRank["Inline"] = 1] = "Inline";
    SpaceRank[SpaceRank["Within"] = 2] = "Within";
    SpaceRank[SpaceRank["GroupPad"] = 3] = "GroupPad";
    SpaceRank[SpaceRank["Between"] = 4] = "Between";
    SpaceRank[SpaceRank["Sections"] = 5] = "Sections";
    SpaceRank[SpaceRank["Page"] = 6] = "Page";
})(SpaceRank || (SpaceRank = {}));
export var TyKind;
(function (TyKind) {
    TyKind[TyKind["TInt"] = 0] = "TInt";
    TyKind[TyKind["TStr"] = 1] = "TStr";
    TyKind[TyKind["TBool"] = 2] = "TBool";
    TyKind[TyKind["TList"] = 3] = "TList";
    TyKind[TyKind["TRec"] = 4] = "TRec";
})(TyKind || (TyKind = {}));
export var ExprKind;
(function (ExprKind) {
    ExprKind[ExprKind["XLit"] = 0] = "XLit";
    ExprKind[ExprKind["XCell"] = 1] = "XCell";
    ExprKind[ExprKind["XField"] = 2] = "XField";
    ExprKind[ExprKind["XBin"] = 3] = "XBin";
    ExprKind[ExprKind["XFn"] = 4] = "XFn";
})(ExprKind || (ExprKind = {}));
export var Bin;
(function (Bin) {
    Bin[Bin["BAdd"] = 0] = "BAdd";
    Bin[Bin["BSub"] = 1] = "BSub";
    Bin[Bin["BMul"] = 2] = "BMul";
    Bin[Bin["BDiv"] = 3] = "BDiv";
    Bin[Bin["BMod"] = 4] = "BMod";
})(Bin || (Bin = {}));
export var FnKind;
(function (FnKind) {
    FnKind[FnKind["FIdStr"] = 0] = "FIdStr";
    FnKind[FnKind["FUpper"] = 1] = "FUpper";
    FnKind[FnKind["FShowInt"] = 2] = "FShowInt";
    FnKind[FnKind["FShowBool"] = 3] = "FShowBool";
    FnKind[FnKind["FReadInt"] = 4] = "FReadInt";
    FnKind[FnKind["FCount"] = 5] = "FCount";
    FnKind[FnKind["FProject"] = 6] = "FProject";
    FnKind[FnKind["FSort"] = 7] = "FSort";
    FnKind[FnKind["FFilter"] = 8] = "FFilter";
})(FnKind || (FnKind = {}));
export var Ord;
(function (Ord) {
    Ord[Ord["Up"] = 0] = "Up";
    Ord[Ord["Down"] = 1] = "Down";
})(Ord || (Ord = {}));
export var ValKind;
(function (ValKind) {
    ValKind[ValKind["VInt"] = 0] = "VInt";
    ValKind[ValKind["VStr"] = 1] = "VStr";
    ValKind[ValKind["VBool"] = 2] = "VBool";
    ValKind[ValKind["VList"] = 3] = "VList";
    ValKind[ValKind["VRec"] = 4] = "VRec";
})(ValKind || (ValKind = {}));
export var Slot;
(function (Slot) {
    Slot[Slot["SText"] = 0] = "SText";
    Slot[Slot["SLabel"] = 1] = "SLabel";
})(Slot || (Slot = {}));
export var SourceKind;
(function (SourceKind) {
    SourceKind[SourceKind["SCell"] = 0] = "SCell";
    SourceKind[SourceKind["SField"] = 1] = "SField";
})(SourceKind || (SourceKind = {}));
export var ActionKind;
(function (ActionKind) {
    ActionKind[ActionKind["ASet"] = 0] = "ASet";
    ActionKind[ActionKind["AToggle"] = 1] = "AToggle";
    ActionKind[ActionKind["AIncr"] = 2] = "AIncr";
    ActionKind[ActionKind["AAppend"] = 3] = "AAppend";
    ActionKind[ActionKind["ADrop"] = 4] = "ADrop";
    ActionKind[ActionKind["APatch"] = 5] = "APatch";
    ActionKind[ActionKind["AMove"] = 6] = "AMove";
})(ActionKind || (ActionKind = {}));
export var StepKind;
(function (StepKind) {
    StepKind[StepKind["PKey"] = 0] = "PKey";
    StepKind[StepKind["PField"] = 1] = "PField";
    StepKind[StepKind["PRow"] = 2] = "PRow";
})(StepKind || (StepKind = {}));
/** Semantic role drives typography + spacing. Closed set. */
export var Role;
(function (Role) {
    Role[Role["RHead"] = 0] = "RHead";
    Role[Role["RSub"] = 1] = "RSub";
    Role[Role["RBody"] = 2] = "RBody";
    Role[Role["RNote"] = 3] = "RNote";
    Role[Role["RNav"] = 4] = "RNav";
    Role[Role["RItem"] = 5] = "RItem";
    Role[Role["RMedia"] = 6] = "RMedia";
    Role[Role["RVal"] = 7] = "RVal";
    Role[Role["RNone"] = 8] = "RNone";
})(Role || (Role = {}));
/**
 * The 12 node constructors. A new kind is the only extension point.
 * B2B set (NTable/NMetric/NSheet) sits beside the editorial set — same
 * contract, same exhaustive-match law. Add a kind here, then handle it
 * everywhere NodeKindData is matched or the compiler will complain.
 */
export var NodeKind;
(function (NodeKind) {
    NodeKind[NodeKind["NStack"] = 0] = "NStack";
    NodeKind[NodeKind["NText"] = 1] = "NText";
    NodeKind[NodeKind["NButton"] = 2] = "NButton";
    NodeKind[NodeKind["NInput"] = 3] = "NInput";
    NodeKind[NodeKind["NEach"] = 4] = "NEach";
    NodeKind[NodeKind["NImg"] = 5] = "NImg";
    NodeKind[NodeKind["NGrid"] = 6] = "NGrid";
    NodeKind[NodeKind["NScreen"] = 7] = "NScreen";
    NodeKind[NodeKind["NCheckout"] = 8] = "NCheckout";
    NodeKind[NodeKind["NTable"] = 9] = "NTable";
    NodeKind[NodeKind["NMetric"] = 10] = "NMetric";
    NodeKind[NodeKind["NSheet"] = 11] = "NSheet";
})(NodeKind || (NodeKind = {}));
export const str = (s) => ({ kind: ValKind.VStr, s });
export const int = (i) => ({ kind: ValKind.VInt, i });
export const bool = (b) => ({ kind: ValKind.VBool, b });
export const list = (of, items) => ({
    kind: ValKind.VList,
    of,
    items,
});
export const rec = (fields) => ({
    kind: ValKind.VRec,
    fields,
});
export const tyStr = { kind: TyKind.TStr };
export const tyInt = { kind: TyKind.TInt };
export const tyBool = { kind: TyKind.TBool };
export const tyList = (of) => ({ kind: TyKind.TList, of });
export const tyRec = (fields) => ({
    kind: TyKind.TRec,
    fields,
});
export const cell = (id, ty, init) => ({
    id,
    ty,
    init,
});
export const text = (id, content, style, role) => ({
    id,
    k: { kind: NodeKind.NText, content },
    style,
    role,
});
export const stack = (id, dir, gap, kids, style, role) => ({
    id,
    k: { kind: NodeKind.NStack, dir, gap, kids },
    style,
    role,
});
export const button = (id, label, act, style) => ({
    id,
    k: { kind: NodeKind.NButton, label, act },
    style,
});
export const input = (id, cellId, placeholder, style) => ({
    id,
    k: { kind: NodeKind.NInput, cell: cellId, placeholder },
    style,
});
export const each = (id, src, kids, style, role) => ({
    id,
    k: { kind: NodeKind.NEach, src, kids },
    style,
    role,
});
export const img = (id, src, alt, style) => ({
    id,
    k: { kind: NodeKind.NImg, src, alt },
    style,
});
export const grid = (id, c, gap, kids, style) => ({
    id,
    k: { kind: NodeKind.NGrid, c, gap, kids },
    style,
});
export const screen = (id, at, kids, style) => ({
    id,
    k: { kind: NodeKind.NScreen, at, kids },
    style,
});
export const checkout = (id, label, list, style) => ({
    id,
    k: { kind: NodeKind.NCheckout, label, list },
    style,
});
export const table = (id, src, columns, style, sortBy) => ({
    id,
    k: { kind: NodeKind.NTable, src, columns, sortBy },
    style,
});
export const metric = (id, label, value, style, delta, trend) => ({
    id,
    k: { kind: NodeKind.NMetric, label, value, delta, trend },
    style,
});
export const sheet = (id, src, fields, style) => ({
    id,
    k: { kind: NodeKind.NSheet, src, fields },
    style,
});
export const child = (id, node, pos, style, role) => ({
    id,
    pos,
    k: 'k' in node ? node.k : node,
    style: style ?? ('k' in node ? node.style : undefined),
    role: role ?? ('k' in node ? node.role : undefined),
});
export const edge = (src, fn, dst, slot = Slot.SText) => ({
    src,
    fn,
    dst,
    slot,
});
export const app = (cells, edges, root) => ({
    v: 0,
    cells,
    edges,
    root,
});
//# sourceMappingURL=ir.js.map