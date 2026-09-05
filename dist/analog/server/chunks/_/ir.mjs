var Dir;
(function(Dir2) {
  Dir2[Dir2["DH"] = 0] = "DH";
  Dir2[Dir2["DV"] = 1] = "DV";
})(Dir || (Dir = {}));
var Cols;
(function(Cols2) {
  Cols2[Cols2["C2"] = 0] = "C2";
  Cols2[Cols2["C3"] = 1] = "C3";
  Cols2[Cols2["C4"] = 2] = "C4";
  Cols2[Cols2["C6"] = 3] = "C6";
})(Cols || (Cols = {}));
var SpaceRank;
(function(SpaceRank2) {
  SpaceRank2[SpaceRank2["Micro"] = 0] = "Micro";
  SpaceRank2[SpaceRank2["Inline"] = 1] = "Inline";
  SpaceRank2[SpaceRank2["Within"] = 2] = "Within";
  SpaceRank2[SpaceRank2["GroupPad"] = 3] = "GroupPad";
  SpaceRank2[SpaceRank2["Between"] = 4] = "Between";
  SpaceRank2[SpaceRank2["Sections"] = 5] = "Sections";
  SpaceRank2[SpaceRank2["Page"] = 6] = "Page";
})(SpaceRank || (SpaceRank = {}));
var TyKind;
(function(TyKind2) {
  TyKind2[TyKind2["TInt"] = 0] = "TInt";
  TyKind2[TyKind2["TStr"] = 1] = "TStr";
  TyKind2[TyKind2["TBool"] = 2] = "TBool";
  TyKind2[TyKind2["TList"] = 3] = "TList";
  TyKind2[TyKind2["TRec"] = 4] = "TRec";
})(TyKind || (TyKind = {}));
var ExprKind;
(function(ExprKind2) {
  ExprKind2[ExprKind2["XLit"] = 0] = "XLit";
  ExprKind2[ExprKind2["XCell"] = 1] = "XCell";
  ExprKind2[ExprKind2["XField"] = 2] = "XField";
  ExprKind2[ExprKind2["XBin"] = 3] = "XBin";
  ExprKind2[ExprKind2["XFn"] = 4] = "XFn";
})(ExprKind || (ExprKind = {}));
var Bin;
(function(Bin2) {
  Bin2[Bin2["BAdd"] = 0] = "BAdd";
  Bin2[Bin2["BSub"] = 1] = "BSub";
  Bin2[Bin2["BMul"] = 2] = "BMul";
  Bin2[Bin2["BDiv"] = 3] = "BDiv";
  Bin2[Bin2["BMod"] = 4] = "BMod";
})(Bin || (Bin = {}));
var FnKind;
(function(FnKind2) {
  FnKind2[FnKind2["FIdStr"] = 0] = "FIdStr";
  FnKind2[FnKind2["FUpper"] = 1] = "FUpper";
  FnKind2[FnKind2["FShowInt"] = 2] = "FShowInt";
  FnKind2[FnKind2["FShowBool"] = 3] = "FShowBool";
  FnKind2[FnKind2["FReadInt"] = 4] = "FReadInt";
  FnKind2[FnKind2["FCount"] = 5] = "FCount";
  FnKind2[FnKind2["FProject"] = 6] = "FProject";
  FnKind2[FnKind2["FSort"] = 7] = "FSort";
  FnKind2[FnKind2["FFilter"] = 8] = "FFilter";
})(FnKind || (FnKind = {}));
var Ord;
(function(Ord2) {
  Ord2[Ord2["Up"] = 0] = "Up";
  Ord2[Ord2["Down"] = 1] = "Down";
})(Ord || (Ord = {}));
var ValKind;
(function(ValKind2) {
  ValKind2[ValKind2["VInt"] = 0] = "VInt";
  ValKind2[ValKind2["VStr"] = 1] = "VStr";
  ValKind2[ValKind2["VBool"] = 2] = "VBool";
  ValKind2[ValKind2["VList"] = 3] = "VList";
  ValKind2[ValKind2["VRec"] = 4] = "VRec";
})(ValKind || (ValKind = {}));
var Slot;
(function(Slot2) {
  Slot2[Slot2["SText"] = 0] = "SText";
  Slot2[Slot2["SLabel"] = 1] = "SLabel";
})(Slot || (Slot = {}));
var SourceKind;
(function(SourceKind2) {
  SourceKind2[SourceKind2["SCell"] = 0] = "SCell";
  SourceKind2[SourceKind2["SField"] = 1] = "SField";
})(SourceKind || (SourceKind = {}));
var ActionKind;
(function(ActionKind2) {
  ActionKind2[ActionKind2["ASet"] = 0] = "ASet";
  ActionKind2[ActionKind2["AToggle"] = 1] = "AToggle";
  ActionKind2[ActionKind2["AIncr"] = 2] = "AIncr";
  ActionKind2[ActionKind2["AAppend"] = 3] = "AAppend";
  ActionKind2[ActionKind2["ADrop"] = 4] = "ADrop";
  ActionKind2[ActionKind2["APatch"] = 5] = "APatch";
  ActionKind2[ActionKind2["AMove"] = 6] = "AMove";
})(ActionKind || (ActionKind = {}));
var StepKind;
(function(StepKind2) {
  StepKind2[StepKind2["PKey"] = 0] = "PKey";
  StepKind2[StepKind2["PField"] = 1] = "PField";
  StepKind2[StepKind2["PRow"] = 2] = "PRow";
})(StepKind || (StepKind = {}));
var Role;
(function(Role2) {
  Role2[Role2["RHead"] = 0] = "RHead";
  Role2[Role2["RSub"] = 1] = "RSub";
  Role2[Role2["RBody"] = 2] = "RBody";
  Role2[Role2["RNote"] = 3] = "RNote";
  Role2[Role2["RNav"] = 4] = "RNav";
  Role2[Role2["RItem"] = 5] = "RItem";
  Role2[Role2["RMedia"] = 6] = "RMedia";
  Role2[Role2["RVal"] = 7] = "RVal";
  Role2[Role2["RNone"] = 8] = "RNone";
})(Role || (Role = {}));
var NodeKind;
(function(NodeKind2) {
  NodeKind2[NodeKind2["NStack"] = 0] = "NStack";
  NodeKind2[NodeKind2["NText"] = 1] = "NText";
  NodeKind2[NodeKind2["NButton"] = 2] = "NButton";
  NodeKind2[NodeKind2["NInput"] = 3] = "NInput";
  NodeKind2[NodeKind2["NEach"] = 4] = "NEach";
  NodeKind2[NodeKind2["NImg"] = 5] = "NImg";
  NodeKind2[NodeKind2["NGrid"] = 6] = "NGrid";
  NodeKind2[NodeKind2["NScreen"] = 7] = "NScreen";
  NodeKind2[NodeKind2["NCheckout"] = 8] = "NCheckout";
  NodeKind2[NodeKind2["NTable"] = 9] = "NTable";
  NodeKind2[NodeKind2["NMetric"] = 10] = "NMetric";
  NodeKind2[NodeKind2["NSheet"] = 11] = "NSheet";
})(NodeKind || (NodeKind = {}));
const str = (s) => ({ kind: ValKind.VStr, s });
const list = (of, items) => ({
  kind: ValKind.VList,
  of,
  items
});
const rec = (fields) => ({
  kind: ValKind.VRec,
  fields
});
const tyStr = { kind: TyKind.TStr };
({ kind: TyKind.TInt });
({ kind: TyKind.TBool });
const tyList = (of) => ({ kind: TyKind.TList, of });
const tyRec = (fields) => ({
  kind: TyKind.TRec,
  fields
});
const cell = (id, ty, init) => ({
  id,
  ty,
  init
});
const text = (id, content, style, role) => ({
  id,
  k: { kind: NodeKind.NText, content },
  style,
  role
});
const stack = (id, dir, gap, kids, style, role) => ({
  id,
  k: { kind: NodeKind.NStack, dir, gap, kids },
  style,
  role
});
const button = (id, label, act, style) => ({
  id,
  k: { kind: NodeKind.NButton, label, act },
  style
});
const input = (id, cellId, placeholder, style) => ({
  id,
  k: { kind: NodeKind.NInput, cell: cellId, placeholder },
  style
});
const each = (id, src, kids, style, role) => ({
  id,
  k: { kind: NodeKind.NEach, src, kids },
  style,
  role
});
const child = (id, node, pos, style, role) => ({
  id,
  pos,
  k: "k" in node ? node.k : node,
  style: style != null ? style : "k" in node ? node.style : void 0,
  role: role != null ? role : "k" in node ? node.role : void 0
});
const edge = (src, fn, dst, slot = Slot.SText) => ({
  src,
  fn,
  dst,
  slot
});
const app = (cells, edges, root) => ({
  v: 0,
  cells,
  edges,
  root
});

export { Cols as C, Dir as D, NodeKind as N, Role as R, SpaceRank as S, TyKind as T, ValKind as V, tyList as a, Slot as b, cell as c, child as d, edge as e, stack as f, text as g, each as h, input as i, button as j, tyStr as k, list as l, app as m, rec as r, str as s, tyRec as t };
//# sourceMappingURL=ir.mjs.map
