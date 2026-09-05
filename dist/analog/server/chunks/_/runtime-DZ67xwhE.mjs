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
var str = (s) => ({
  kind: ValKind.VStr,
  s
});
var list = (of, items) => ({
  kind: ValKind.VList,
  of,
  items
});
var rec = (fields) => ({
  kind: ValKind.VRec,
  fields
});
var tyStr = { kind: TyKind.TStr };
TyKind.TInt;
TyKind.TBool;
var tyList = (of) => ({
  kind: TyKind.TList,
  of
});
var tyRec = (fields) => ({
  kind: TyKind.TRec,
  fields
});
var cell = (id, ty, init) => ({
  id,
  ty,
  init
});
var text = (id, content, style, role) => ({
  id,
  k: {
    kind: NodeKind.NText,
    content
  },
  style,
  role
});
var stack = (id, dir, gap, kids, style, role) => ({
  id,
  k: {
    kind: NodeKind.NStack,
    dir,
    gap,
    kids
  },
  style,
  role
});
var button = (id, label, act, style) => ({
  id,
  k: {
    kind: NodeKind.NButton,
    label,
    act
  },
  style
});
var input = (id, cellId, placeholder, style) => ({
  id,
  k: {
    kind: NodeKind.NInput,
    cell: cellId,
    placeholder
  },
  style
});
var each = (id, src, kids, style, role) => ({
  id,
  k: {
    kind: NodeKind.NEach,
    src,
    kids
  },
  style,
  role
});
var table = (id, src, columns, style, sortBy) => ({
  id,
  k: {
    kind: NodeKind.NTable,
    src,
    columns,
    sortBy
  },
  style
});
var metric = (id, label, value, style, delta, trend) => ({
  id,
  k: {
    kind: NodeKind.NMetric,
    label,
    value,
    delta,
    trend
  },
  style
});
var sheet = (id, src, fields, style) => ({
  id,
  k: {
    kind: NodeKind.NSheet,
    src,
    fields
  },
  style
});
var child = (id, node, pos, style, role) => ({
  id,
  pos,
  k: "k" in node ? node.k : node,
  style: style != null ? style : "k" in node ? node.style : void 0,
  role: role != null ? role : "k" in node ? node.role : void 0
});
var edge = (src, fn, dst, slot = Slot.SText) => ({
  src,
  fn,
  dst,
  slot
});
var app = (cells, edges, root) => ({
  v: 0,
  cells,
  edges,
  root
});
function parseIntent(input2) {
  return buildFromIntent(extractIntent(input2));
}
function extractIntent(input2) {
  const raw = input2.trim();
  const lower = raw.toLowerCase();
  let archetype = "landing";
  if (/(restaurant|cafe|pizza|burger|food|menu|dining)/.test(lower)) archetype = "restaurant";
  else if (/(fitness|gym|health|workout|yoga)/.test(lower)) archetype = "fitness";
  else if (/(shop|store|sell|product|commerce|buy|cart)/.test(lower)) archetype = "shop";
  else if (/(blog|article|write|journal|post|news)/.test(lower)) archetype = "blog";
  else if (/(saas|app|software|tool|platform|dashboard)/.test(lower)) archetype = "saas";
  else if (/(event|wedding|conference|meetup|festival|party)/.test(lower)) archetype = "event";
  else if (/(comic|book|library|read|story)/.test(lower)) archetype = "comic";
  else if (/(portfolio|artist|designer|photographer|creative|studio)/.test(lower)) archetype = "portfolio";
  let name = "Untitled";
  const nameMatch = raw.match(/(?:called|named|for)\s+["']?([A-Z][A-Za-z0-9']+(?:\s+[A-Z0-9][A-Za-z0-9']*){0,2})(?:\s*[,.—]|\s+with\s|$)/);
  if (nameMatch) name = nameMatch[1].trim();
  else {
    const forMatch = raw.match(/^([A-Z][A-Za-z0-9']+(?:\s+[A-Z0-9][A-Za-z0-9']*){0,2})\s+(is|has|with|—)/);
    if (forMatch) name = forMatch[1].trim();
  }
  const params = {};
  const itemsMatch = raw.match(/(?:with|featuring|including|offering)\s+(.+?)(?:\.|$)/i);
  if (itemsMatch) params.items = itemsMatch[1].trim();
  const taglineMatch = raw.match(/(?:tagline|slogan|about|description)[:\s]+["']?(.+?)["']?(?:\.|$)/i);
  if (taglineMatch) params.tagline = taglineMatch[1].trim();
  const emailMatch = raw.match(/([\w.+-]+@[\w-]+\.\w+)/);
  if (emailMatch) params.email = emailMatch[1];
  const phoneMatch = raw.match(/(\+?\d[\d\s-]{7,15}\d)/);
  if (phoneMatch) params.phone = phoneMatch[1].trim();
  return {
    archetype,
    name,
    params,
    raw
  };
}
function buildFromIntent(intent) {
  switch (intent.archetype) {
    case "restaurant":
      return buildRestaurant(intent);
    case "portfolio":
      return buildPortfolio(intent);
    case "shop":
      return buildShop(intent);
    case "blog":
      return buildBlog(intent);
    case "saas":
      return buildSaas(intent);
    case "event":
      return buildEvent(intent);
    case "comic":
      return buildComic(intent);
    case "fitness":
      return buildFitness(intent);
    default:
      return buildLanding(intent);
  }
}
function buildLanding(intent) {
  const tagline = intent.params.tagline || "Built with intent.";
  const items = parseItems(intent.params.items);
  const cells = [];
  const edges = [];
  if (items.length > 0) {
    const recTy = tyRec([{
      name: "key",
      ty: tyStr
    }, {
      name: "label",
      ty: tyStr
    }]);
    cells.push(cell("features", tyList(recTy), list(recTy, items.map((item, i) => rec({
      key: str(`f${i}`),
      label: str(item)
    })))));
  }
  const kids = [child("hero-title", text("hero-title", intent.name, {
    step: "3",
    fg: "ink-100",
    weight: "700"
  }), "a0", {
    step: "3",
    fg: "ink-100",
    weight: "700"
  }, Role.RHead), child("hero-tag", text("hero-tag", tagline, {
    step: "1",
    fg: "ink-60"
  }), "aG", {
    step: "1",
    fg: "ink-60"
  }, Role.RBody)];
  if (items.length > 0) {
    kids.push(child("feat-list", each("feat-list", "features", [child("feat-item", text("feat-item", "", {
      step: "0",
      fg: "ink-90"
    }), "a0", {
      step: "0",
      fg: "ink-90"
    }, Role.RItem)], { pad: SpaceRank.Within }, Role.RNone), "aV", { pad: SpaceRank.Within }));
    edges.push(edge({
      kind: 1,
      name: "label"
    }, { kind: 0 }, "feat-item", Slot.SText));
  }
  if (intent.params.email) kids.push(child("contact", text("contact", intent.params.email, {
    step: "mono0",
    fg: "ink-50"
  }), "nb", {
    step: "mono0",
    fg: "ink-50"
  }, Role.RNote));
  return app(cells, edges, stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  }));
}
function buildRestaurant(intent) {
  const tagline = intent.params.tagline || "Good food, made with care.";
  const rawItems = parseItems(intent.params.items);
  const menuItems = rawItems.length > 0 ? rawItems : [
    "Pasta",
    "Pizza",
    "Salad",
    "Soup",
    "Steak",
    "Dessert"
  ];
  const recTy = tyRec([
    {
      name: "key",
      ty: tyStr
    },
    {
      name: "name",
      ty: tyStr
    },
    {
      name: "price",
      ty: tyStr
    },
    {
      name: "desc",
      ty: tyStr
    }
  ]);
  const prices = [
    "12",
    "14",
    "10",
    "8",
    "22",
    "9"
  ];
  const descs = [
    "House specialty",
    "Wood-fired",
    "Fresh daily",
    "Seasonal",
    "Prime cut",
    "Sweet finish"
  ];
  const cells = [cell("menu", tyList(recTy), list(recTy, menuItems.map((item, i) => rec({
    key: str(`m${i}`),
    name: str(item),
    price: str(prices[i] || "12"),
    desc: str(descs[i] || "Delicious")
  }))))];
  const kids = [
    child("hero", text("hero", intent.name, {
      step: "4",
      fg: "ink-100",
      weight: "800"
    }), "a0", {
      step: "4",
      fg: "ink-100",
      weight: "800"
    }, Role.RHead),
    child("tag", text("tag", tagline, {
      step: "1",
      fg: "ink-60"
    }), "aG", {
      step: "1",
      fg: "ink-60"
    }, Role.RBody),
    child("menu-section", text("menu-section", "Menu", {
      step: "2",
      fg: "ink-100",
      weight: "700"
    }), "aV", {
      step: "2",
      fg: "ink-100",
      weight: "700"
    }, Role.RSub),
    child("menu-list", each("menu-list", "menu", [child("menu-row", stack("menu-row", Dir.DH, SpaceRank.Inline, [
      child("m-name", text("m-name", "", {
        step: "1",
        fg: "ink-90",
        weight: "600"
      }), "a0", {
        step: "1",
        fg: "ink-90",
        weight: "600"
      }),
      child("m-dots", text("m-dots", "\xB7".repeat(4), {
        step: "0",
        fg: "ink-30"
      }), "aG", {
        step: "0",
        fg: "ink-30"
      }),
      child("m-price", text("m-price", "", {
        step: "1",
        fg: "ink-70",
        weight: "600"
      }), "aV", {
        step: "1",
        fg: "ink-70",
        weight: "600"
      })
    ], { pad: SpaceRank.Inline }), "a0", { pad: SpaceRank.Inline }), child("m-desc", text("m-desc", "", {
      step: "0",
      fg: "ink-50"
    }), "aG", {
      step: "0",
      fg: "ink-50"
    }, Role.RNote)], { pad: SpaceRank.Within }, Role.RItem), "bC", { pad: SpaceRank.Within })
  ];
  const edges = [
    edge({
      kind: 1,
      name: "name"
    }, { kind: 0 }, "m-name", Slot.SText),
    edge({
      kind: 1,
      name: "price"
    }, { kind: 0 }, "m-price", Slot.SText),
    edge({
      kind: 1,
      name: "desc"
    }, { kind: 0 }, "m-desc", Slot.SText)
  ];
  if (intent.params.email) kids.push(child("contact", text("contact", intent.params.email, {
    step: "mono0",
    fg: "ink-50"
  }), "nb", {
    step: "mono0",
    fg: "ink-50"
  }, Role.RNote));
  return app(cells, edges, stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  }));
}
function buildPortfolio(intent) {
  const tagline = intent.params.tagline || "Design and software, made in one place.";
  const rawItems = parseItems(intent.params.items);
  const projects = rawItems.length > 0 ? rawItems : [
    "Brand Identity",
    "Web App",
    "Editorial",
    "Motion"
  ];
  const recTy = tyRec([
    {
      name: "key",
      ty: tyStr
    },
    {
      name: "title",
      ty: tyStr
    },
    {
      name: "note",
      ty: tyStr
    }
  ]);
  const notes = [
    "2024 \u2014 ongoing",
    "Selected work",
    "Collaborations",
    "Everything else"
  ];
  const cells = [cell("proj", tyList(recTy), list(recTy, projects.map((p, i) => rec({
    key: str(`p${i}`),
    title: str(p),
    note: str(notes[i] || "")
  }))))];
  const kids = [
    child("who", text("who", intent.name, {
      step: "3",
      fg: "ink-100",
      weight: "700"
    }), "a0", {
      step: "3",
      fg: "ink-100",
      weight: "700"
    }, Role.RHead),
    child("say", text("say", tagline, {
      step: "1",
      fg: "ink-70"
    }), "aG", {
      step: "1",
      fg: "ink-70"
    }, Role.RBody),
    child("proj-list", each("proj-list", "proj", [child("proj-row", stack("proj-row", Dir.DH, SpaceRank.Between, [child("p-title", text("p-title", "", {
      step: "1",
      fg: "ink-100",
      weight: "600"
    }), "a0", {
      step: "1",
      fg: "ink-100",
      weight: "600"
    }), child("p-note", text("p-note", "", {
      step: "mono0",
      fg: "ink-50"
    }), "aV", {
      step: "mono0",
      fg: "ink-50"
    }, Role.RNote)], { pad: SpaceRank.Within }), "a0", { pad: SpaceRank.Within }, Role.RItem)], { pad: SpaceRank.Between }, Role.RNone), "bC", { pad: SpaceRank.Between })
  ];
  const edges = [edge({
    kind: 1,
    name: "title"
  }, { kind: 0 }, "p-title", Slot.SText), edge({
    kind: 1,
    name: "note"
  }, { kind: 0 }, "p-note", Slot.SText)];
  if (intent.params.email) kids.push(child("mail", text("mail", intent.params.email, {
    step: "mono0",
    fg: "ink-70"
  }), "nb", {
    step: "mono0",
    fg: "ink-70"
  }, Role.RNote));
  return app(cells, edges, stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  }));
}
function buildShop(intent) {
  const tagline = intent.params.tagline || "Curated goods, shipped to you.";
  const rawItems = parseItems(intent.params.items);
  const products = rawItems.length > 0 ? rawItems : [
    "T-Shirt",
    "Hoodie",
    "Cap",
    "Sticker Pack",
    "Poster",
    "Mug"
  ];
  const recTy = tyRec([
    {
      name: "key",
      ty: tyStr
    },
    {
      name: "name",
      ty: tyStr
    },
    {
      name: "price",
      ty: tyStr
    }
  ]);
  const prices = [
    "29",
    "59",
    "24",
    "12",
    "18",
    "15"
  ];
  const cells = [cell("products", tyList(recTy), list(recTy, products.map((p, i) => rec({
    key: str(`p${i}`),
    name: str(p),
    price: str(prices[i] || "29")
  }))))];
  const kids = [
    child("hero", text("hero", intent.name, {
      step: "4",
      fg: "ink-100",
      weight: "800"
    }), "a0", {
      step: "4",
      fg: "ink-100",
      weight: "800"
    }, Role.RHead),
    child("tag", text("tag", tagline, {
      step: "1",
      fg: "ink-60"
    }), "aG", {
      step: "1",
      fg: "ink-60"
    }, Role.RBody),
    child("grid", each("grid", "products", [child("card", stack("card", Dir.DV, SpaceRank.Within, [
      child("card-img", text("card-img", "\u25AA", {
        step: "4",
        fg: "ink-20",
        align: "center"
      }), "a0", {
        step: "4",
        fg: "ink-20",
        align: "center"
      }),
      child("card-name", text("card-name", "", {
        step: "1",
        fg: "ink-90",
        weight: "600"
      }), "aG", {
        step: "1",
        fg: "ink-90",
        weight: "600"
      }),
      child("card-price", text("card-price", "", {
        step: "0",
        fg: "ink-60"
      }), "aV", {
        step: "0",
        fg: "ink-60"
      })
    ], {
      pad: SpaceRank.Within,
      border: "default",
      radius: "lg"
    }), "a0", {
      pad: SpaceRank.Within,
      border: "default",
      radius: "lg"
    }, Role.RItem)], { pad: SpaceRank.Between }, Role.RNone), "aV", { pad: SpaceRank.Between })
  ];
  return app(cells, [edge({
    kind: 1,
    name: "name"
  }, { kind: 0 }, "card-name", Slot.SText), edge({
    kind: 1,
    name: "price"
  }, { kind: 1 }, "card-price", Slot.SText)], stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  }));
}
function buildBlog(intent) {
  const tagline = intent.params.tagline || "Writing on design, code, and craft.";
  const rawItems = parseItems(intent.params.items);
  const posts = rawItems.length > 0 ? rawItems : [
    "Starting Fresh",
    "The Art of Less",
    "Why Typed",
    "On Craft"
  ];
  const recTy = tyRec([
    {
      name: "key",
      ty: tyStr
    },
    {
      name: "title",
      ty: tyStr
    },
    {
      name: "date",
      ty: tyStr
    },
    {
      name: "excerpt",
      ty: tyStr
    }
  ]);
  const dates = [
    "Jan 15",
    "Feb 3",
    "Mar 22",
    "Apr 8"
  ];
  const excerpts = [
    "A new beginning in design.",
    "Less is more when done right.",
    "Types catch bugs before they ship.",
    "The details make the work."
  ];
  const cells = [cell("posts", tyList(recTy), list(recTy, posts.map((p, i) => rec({
    key: str(`b${i}`),
    title: str(p),
    date: str(dates[i] || ""),
    excerpt: str(excerpts[i] || "")
  }))))];
  const kids = [
    child("hero", text("hero", intent.name, {
      step: "4",
      fg: "ink-100",
      weight: "800"
    }), "a0", {
      step: "4",
      fg: "ink-100",
      weight: "800"
    }, Role.RHead),
    child("tag", text("tag", tagline, {
      step: "1",
      fg: "ink-60"
    }), "aG", {
      step: "1",
      fg: "ink-60"
    }, Role.RBody),
    child("post-list", each("post-list", "posts", [child("post-row", stack("post-row", Dir.DV, SpaceRank.Inline, [
      child("b-title", text("b-title", "", {
        step: "2",
        fg: "ink-100",
        weight: "700"
      }), "a0", {
        step: "2",
        fg: "ink-100",
        weight: "700"
      }),
      child("b-excerpt", text("b-excerpt", "", {
        step: "0",
        fg: "ink-60"
      }), "aG", {
        step: "0",
        fg: "ink-60"
      }),
      child("b-date", text("b-date", "", {
        step: "mono0",
        fg: "ink-40"
      }), "aV", {
        step: "mono0",
        fg: "ink-40"
      }, Role.RNote)
    ], { pad: SpaceRank.Within }), "a0", { pad: SpaceRank.Within }, Role.RItem)], { pad: SpaceRank.Between }, Role.RNone), "bC", { pad: SpaceRank.Between })
  ];
  return app(cells, [
    edge({
      kind: 1,
      name: "title"
    }, { kind: 0 }, "b-title", Slot.SText),
    edge({
      kind: 1,
      name: "excerpt"
    }, { kind: 0 }, "b-excerpt", Slot.SText),
    edge({
      kind: 1,
      name: "date"
    }, { kind: 0 }, "b-date", Slot.SText)
  ], stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  }));
}
function buildSaas(intent) {
  const tagline = intent.params.tagline || "Ship faster with less.";
  const rawItems = parseItems(intent.params.items);
  const features = rawItems.length > 0 ? rawItems : [
    "Typed IR",
    "One-page deploy",
    "BYOK pricing",
    "Edge runtime"
  ];
  const recTy = tyRec([{
    name: "key",
    ty: tyStr
  }, {
    name: "label",
    ty: tyStr
  }]);
  const cells = [cell("features", tyList(recTy), list(recTy, features.map((f, i) => rec({
    key: str(`f${i}`),
    label: str(f)
  }))))];
  const kids = [
    child("hero", text("hero", intent.name, {
      step: "4",
      fg: "ink-100",
      weight: "800",
      align: "center"
    }), "a0", {
      step: "4",
      fg: "ink-100",
      weight: "800",
      align: "center"
    }, Role.RHead),
    child("tag", text("tag", tagline, {
      step: "1",
      fg: "ink-60",
      align: "center"
    }), "aG", {
      step: "1",
      fg: "ink-60",
      align: "center"
    }, Role.RBody),
    child("cta", button("cta", "Get Started", {
      kind: 0,
      cell: "cta",
      to: str("clicked")
    }, {
      bg: "ink-100",
      fg: "ink-10",
      pad: SpaceRank.Within,
      radius: "md",
      weight: "600"
    }), "aV", {
      bg: "ink-100",
      fg: "ink-10",
      pad: SpaceRank.Within,
      radius: "md",
      weight: "600"
    }),
    child("feat-list", each("feat-list", "features", [child("feat-item", text("feat-item", "", {
      step: "1",
      fg: "ink-80"
    }), "a0", {
      step: "1",
      fg: "ink-80"
    }, Role.RItem)], {
      pad: SpaceRank.Within,
      align: "center"
    }, Role.RNone), "bC", {
      pad: SpaceRank.Within,
      align: "center"
    })
  ];
  return app(cells, [edge({
    kind: 1,
    name: "label"
  }, { kind: 0 }, "feat-item", Slot.SText)], stack("site", Dir.DV, SpaceRank.Sections, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  }));
}
function buildEvent(intent) {
  const tagline = intent.params.tagline || "Join us for something special.";
  const kids = [
    child("hero", text("hero", intent.name, {
      step: "5",
      fg: "ink-100",
      weight: "800",
      align: "center"
    }), "a0", {
      step: "5",
      fg: "ink-100",
      weight: "800",
      align: "center"
    }, Role.RHead),
    child("tag", text("tag", tagline, {
      step: "1",
      fg: "ink-60",
      align: "center"
    }), "aG", {
      step: "1",
      fg: "ink-60",
      align: "center"
    }, Role.RBody),
    child("date", text("date", intent.params.date || "Spring 2026", {
      step: "2",
      fg: "ink-80",
      weight: "600",
      align: "center"
    }), "aV", {
      step: "2",
      fg: "ink-80",
      weight: "600",
      align: "center"
    }, Role.RSub),
    child("cta", button("cta", "RSVP", {
      kind: 0,
      cell: "rsvp",
      to: str("clicked")
    }, {
      bg: "ink-100",
      fg: "ink-10",
      pad: SpaceRank.Within,
      radius: "md",
      weight: "600"
    }), "bC", {
      bg: "ink-100",
      fg: "ink-10",
      pad: SpaceRank.Within,
      radius: "md",
      weight: "600"
    })
  ];
  return app([], [], stack("site", Dir.DV, SpaceRank.Sections, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  }));
}
function buildComic(intent) {
  const tagline = intent.params.tagline || "Stories worth reading.";
  const rawItems = parseItems(intent.params.items);
  const books = rawItems.length > 0 ? rawItems : [
    "Vol. 1 \u2014 Origins",
    "Vol. 2 \u2014 Rising",
    "Vol. 3 \u2014 Fall",
    "Vol. 4 \u2014 Return"
  ];
  const recTy = tyRec([
    {
      name: "key",
      ty: tyStr
    },
    {
      name: "title",
      ty: tyStr
    },
    {
      name: "price",
      ty: tyStr
    }
  ]);
  const prices = [
    "12",
    "12",
    "14",
    "14"
  ];
  const cells = [cell("books", tyList(recTy), list(recTy, books.map((b, i) => rec({
    key: str(`c${i}`),
    title: str(b),
    price: str(prices[i] || "12")
  }))))];
  const kids = [
    child("hero", text("hero", intent.name, {
      step: "4",
      fg: "ink-100",
      weight: "800"
    }), "a0", {
      step: "4",
      fg: "ink-100",
      weight: "800"
    }, Role.RHead),
    child("tag", text("tag", tagline, {
      step: "1",
      fg: "ink-60"
    }), "aG", {
      step: "1",
      fg: "ink-60"
    }, Role.RBody),
    child("book-grid", each("book-grid", "books", [child("book-card", stack("book-card", Dir.DV, SpaceRank.Within, [
      child("book-cover", text("book-cover", "\u25AA", {
        step: "5",
        fg: "ink-20",
        align: "center"
      }), "a0", {
        step: "5",
        fg: "ink-20",
        align: "center"
      }),
      child("book-title", text("book-title", "", {
        step: "1",
        fg: "ink-90",
        weight: "600"
      }), "aG", {
        step: "1",
        fg: "ink-90",
        weight: "600"
      }),
      child("book-price", text("book-price", "", {
        step: "0",
        fg: "ink-60"
      }), "aV", {
        step: "0",
        fg: "ink-60"
      })
    ], {
      pad: SpaceRank.Within,
      border: "default",
      radius: "lg"
    }), "a0", {
      pad: SpaceRank.Within,
      border: "default",
      radius: "lg"
    }, Role.RItem)], { pad: SpaceRank.Between }, Role.RNone), "aV", { pad: SpaceRank.Between })
  ];
  return app(cells, [edge({
    kind: 1,
    name: "title"
  }, { kind: 0 }, "book-title", Slot.SText), edge({
    kind: 1,
    name: "price"
  }, { kind: 1 }, "book-price", Slot.SText)], stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  }));
}
function buildFitness(intent) {
  const tagline = intent.params.tagline || "Move with purpose.";
  const rawItems = parseItems(intent.params.items);
  const classes = rawItems.length > 0 ? rawItems : [
    "Yoga",
    "HIIT",
    "Strength",
    "Pilates",
    "Running",
    "Boxing"
  ];
  const recTy = tyRec([
    {
      name: "key",
      ty: tyStr
    },
    {
      name: "name",
      ty: tyStr
    },
    {
      name: "time",
      ty: tyStr
    }
  ]);
  const times = [
    "6:00 AM",
    "7:30 AM",
    "9:00 AM",
    "10:30 AM",
    "12:00 PM",
    "5:30 PM"
  ];
  const cells = [cell("classes", tyList(recTy), list(recTy, classes.map((c, i) => rec({
    key: str(`f${i}`),
    name: str(c),
    time: str(times[i] || "")
  }))))];
  const kids = [
    child("hero", text("hero", intent.name, {
      step: "4",
      fg: "ink-100",
      weight: "800"
    }), "a0", {
      step: "4",
      fg: "ink-100",
      weight: "800"
    }, Role.RHead),
    child("tag", text("tag", tagline, {
      step: "1",
      fg: "ink-60"
    }), "aG", {
      step: "1",
      fg: "ink-60"
    }, Role.RBody),
    child("class-list", each("class-list", "classes", [child("class-row", stack("class-row", Dir.DH, SpaceRank.Between, [child("f-name", text("f-name", "", {
      step: "1",
      fg: "ink-90",
      weight: "600"
    }), "a0", {
      step: "1",
      fg: "ink-90",
      weight: "600"
    }), child("f-time", text("f-time", "", {
      step: "mono0",
      fg: "ink-50"
    }), "aV", {
      step: "mono0",
      fg: "ink-50"
    }, Role.RNote)], {
      pad: SpaceRank.Within,
      border: "default",
      radius: "md"
    }), "a0", {
      pad: SpaceRank.Within,
      border: "default",
      radius: "md"
    }, Role.RItem)], { pad: SpaceRank.Within }, Role.RNone), "aV", { pad: SpaceRank.Within })
  ];
  return app(cells, [edge({
    kind: 1,
    name: "name"
  }, { kind: 0 }, "f-name", Slot.SText), edge({
    kind: 1,
    name: "time"
  }, { kind: 0 }, "f-time", Slot.SText)], stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  }));
}
function parseItems(itemsStr) {
  if (!itemsStr) return [];
  return itemsStr.split(/[,;]|\band\b|\bor\b/).map((s) => s.trim()).filter((s) => s.length > 0 && s.length < 60);
}
function fold(app2) {
  var _a;
  const cells = {};
  for (const c of app2.cells) cells[c.id] = c.init ? cloneVal(c.init) : defaultVal(c.ty);
  const slots = {};
  for (const e of app2.edges) if (e.src.kind === 0) {
    const srcVal = (_a = cells[e.src.id]) != null ? _a : {
      kind: ValKind.VStr,
      s: ""
    };
    const result = applyFn(e.fn, srcVal, cells);
    if (!slots[e.dst]) slots[e.dst] = {};
    slots[e.dst][e.slot === 0 ? "text" : "label"] = valToStr(result);
  }
  instantiateEach(app2.root.k, app2.root.id, app2, cells, slots);
  return {
    cells,
    slots
  };
}
function instantiateEach(k, id, app2, cells, slots) {
  var _a;
  switch (k.kind) {
    case NodeKind.NStack:
    case NodeKind.NGrid:
    case NodeKind.NScreen:
      for (const kid of k.kids) instantiateEach(kid.k, kid.id, app2, cells, slots);
      break;
    case NodeKind.NEach: {
      const listVal = (_a = cells[k.src]) != null ? _a : {
        kind: ValKind.VList,
        of: { kind: TyKind.TStr },
        items: []
      };
      if (listVal.kind !== ValKind.VList) break;
      const fieldEdges = app2.edges.filter((e) => e.src.kind === 1);
      listVal.items.forEach((item, idx) => {
        var _a2;
        const itemRec = item.kind === ValKind.VRec ? item : {
          kind: ValKind.VRec,
          fields: { value: item }
        };
        const instanceId = `${id}__${idx}`;
        for (const e of fieldEdges) {
          const fieldName = e.src.kind === 1 ? e.src.name : "";
          const fieldVal = (_a2 = itemRec.fields[fieldName]) != null ? _a2 : {
            kind: ValKind.VStr,
            s: ""
          };
          const result = applyFn(e.fn, fieldVal, cells);
          if (findTemplateKid(k.kids, e.dst)) {
            const instanceKidId = `${instanceId}__${e.dst}`;
            if (!slots[instanceKidId]) slots[instanceKidId] = {};
            slots[instanceKidId][e.slot === 0 ? "text" : "label"] = valToStr(result);
          }
        }
        for (const kid of k.kids) instantiateEach(kid.k, `${instanceId}__${kid.id}`, app2, cells, slots);
      });
      break;
    }
  }
}
function findTemplateKid(kids, id) {
  for (const k of kids) {
    if (k.id === id) return k;
    const found = findTemplateKid(kidsOf(k.k), id);
    if (found) return found;
  }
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
      return {
        kind: ValKind.VInt,
        i: 0
      };
    case TyKind.TStr:
      return {
        kind: ValKind.VStr,
        s: ""
      };
    case TyKind.TBool:
      return {
        kind: ValKind.VBool,
        b: false
      };
    case TyKind.TList:
      return {
        kind: ValKind.VList,
        of: ty.of,
        items: []
      };
    case TyKind.TRec: {
      const fields = {};
      for (const f of ty.fields) fields[f.name] = defaultVal(f.ty);
      return {
        kind: ValKind.VRec,
        fields
      };
    }
  }
}
function cloneVal(v) {
  switch (v.kind) {
    case ValKind.VInt:
      return {
        kind: ValKind.VInt,
        i: v.i
      };
    case ValKind.VStr:
      return {
        kind: ValKind.VStr,
        s: v.s
      };
    case ValKind.VBool:
      return {
        kind: ValKind.VBool,
        b: v.b
      };
    case ValKind.VList:
      return {
        kind: ValKind.VList,
        of: v.of,
        items: v.items.map(cloneVal)
      };
    case ValKind.VRec: {
      const fields = {};
      for (const k of Object.keys(v.fields)) fields[k] = cloneVal(v.fields[k]);
      return {
        kind: ValKind.VRec,
        fields
      };
    }
  }
}
function applyFn(fn, val, _cells) {
  var _a;
  switch (fn.kind) {
    case 0:
      return val;
    case 1:
      return {
        kind: ValKind.VStr,
        s: valToStr(val).toUpperCase()
      };
    case 2:
      return {
        kind: ValKind.VStr,
        s: String(val.i)
      };
    case 3:
      return {
        kind: ValKind.VStr,
        s: val.b ? "yes" : "no"
      };
    case 4:
      return {
        kind: ValKind.VInt,
        i: parseInt(valToStr(val), 10) || 0
      };
    case 5:
      return {
        kind: ValKind.VInt,
        i: val.items.length
      };
    case 6:
      return (_a = val.fields[fn.field]) != null ? _a : {
        kind: ValKind.VStr,
        s: ""
      };
    case 7: {
      const items = [...val.items];
      items.sort((a, b) => {
        var _a2, _b;
        const av = valToStr((_a2 = a.fields[fn.field]) != null ? _a2 : {
          kind: ValKind.VStr,
          s: ""
        });
        const bv = valToStr((_b = b.fields[fn.field]) != null ? _b : {
          kind: ValKind.VStr,
          s: ""
        });
        return fn.dir === 0 ? av.localeCompare(bv) : bv.localeCompare(av);
      });
      return {
        kind: ValKind.VList,
        of: val.of,
        items
      };
    }
    case 8:
      return {
        kind: ValKind.VList,
        of: val.of,
        items: val.items.filter((item) => {
          const fieldVal = item.fields[fn.pred.field];
          return valToStr(fieldVal != null ? fieldVal : {
            kind: ValKind.VStr,
            s: ""
          }) === valToStr(evalExpr(fn.pred.to, _cells));
        })
      };
    default:
      return val;
  }
}
function evalExpr(expr, cells) {
  var _a, _b, _c;
  switch (expr.kind) {
    case 0:
      return expr.v;
    case 1:
      return (_a = cells[expr.c]) != null ? _a : {
        kind: ValKind.VStr,
        s: ""
      };
    case 2:
      return {
        kind: ValKind.VStr,
        s: ""
      };
    case 3: {
      const l = evalExpr(expr.l, cells);
      const r = evalExpr(expr.r, cells);
      const li = (_b = l.i) != null ? _b : parseInt(valToStr(l), 10) || 0;
      const ri = (_c = r.i) != null ? _c : parseInt(valToStr(r), 10) || 0;
      switch (expr.op) {
        case 0:
          return {
            kind: ValKind.VInt,
            i: li + ri
          };
        case 1:
          return {
            kind: ValKind.VInt,
            i: li - ri
          };
        case 2:
          return {
            kind: ValKind.VInt,
            i: li * ri
          };
        case 3:
          return {
            kind: ValKind.VInt,
            i: ri !== 0 ? Math.floor(li / ri) : 0
          };
        case 4:
          return {
            kind: ValKind.VInt,
            i: ri !== 0 ? li % ri : 0
          };
        default:
          return {
            kind: ValKind.VInt,
            i: 0
          };
      }
    }
    case 4:
      return applyFn(expr.f, evalExpr(expr.of, cells), cells);
  }
  return {
    kind: ValKind.VStr,
    s: ""
  };
}
function valToStr(v) {
  switch (v.kind) {
    case ValKind.VInt:
      return String(v.i);
    case ValKind.VStr:
      return v.s;
    case ValKind.VBool:
      return v.b ? "true" : "false";
    case ValKind.VList:
      return v.items.map(valToStr).join(", ");
    case ValKind.VRec:
      return Object.entries(v.fields).map(([k, val]) => `${k}: ${valToStr(val)}`).join(", ");
  }
}
function resolveSlot(rt, nodeId, slot) {
  var _a, _b;
  return (_b = (_a = rt.slots[nodeId]) == null ? void 0 : _a[slot]) != null ? _b : "";
}
function getCell(rt, id) {
  var _a;
  return (_a = rt.cells[id]) != null ? _a : {
    kind: ValKind.VStr,
    s: ""
  };
}

export { Cols as C, Dir as D, NodeKind as N, Role as R, SpaceRank as S, ValKind as V, tyList as a, Slot as b, cell as c, child as d, edge as e, fold as f, stack as g, text as h, input as i, button as j, each as k, list as l, app as m, metric as n, table as o, parseIntent as p, sheet as q, rec as r, str as s, tyRec as t, tyStr as u, resolveSlot as v, getCell as w, valToStr as x };
//# sourceMappingURL=runtime-DZ67xwhE.mjs.map
