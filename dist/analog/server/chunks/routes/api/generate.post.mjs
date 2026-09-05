import { d as defineEventHandler, r as readBody } from '../../nitro/nitro.mjs';
import { t as tyRec, k as tyStr, c as cell, l as list, r as rec, s as str, a as tyList, d as child, R as Role, g as text, S as SpaceRank, h as each, e as edge, b as Slot, f as stack, D as Dir, m as app, j as button } from '../../_/ir.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

function parseIntent(input) {
  const intent = extractIntent(input);
  return buildFromIntent(intent);
}
function extractIntent(input) {
  const raw = input.trim();
  const lower = raw.toLowerCase();
  let archetype = "landing";
  if (/(restaurant|cafe|pizza|burger|food|menu|dining)/.test(lower))
    archetype = "restaurant";
  else if (/(fitness|gym|health|workout|yoga)/.test(lower))
    archetype = "fitness";
  else if (/(shop|store|sell|product|commerce|buy|cart)/.test(lower))
    archetype = "shop";
  else if (/(blog|article|write|journal|post|news)/.test(lower))
    archetype = "blog";
  else if (/(saas|app|software|tool|platform|dashboard)/.test(lower))
    archetype = "saas";
  else if (/(event|wedding|conference|meetup|festival|party)/.test(lower))
    archetype = "event";
  else if (/(comic|book|library|read|story)/.test(lower))
    archetype = "comic";
  else if (/(portfolio|artist|designer|photographer|creative|studio)/.test(lower))
    archetype = "portfolio";
  let name = "Untitled";
  const nameMatch = raw.match(/(?:called|named|for)\s+["']?([A-Z][A-Za-z0-9']+(?:\s+[A-Z0-9][A-Za-z0-9']*){0,2})(?:\s*[,.—]|\s+with\s|$)/);
  if (nameMatch)
    name = nameMatch[1].trim();
  else {
    const forMatch = raw.match(/^([A-Z][A-Za-z0-9']+(?:\s+[A-Z0-9][A-Za-z0-9']*){0,2})\s+(is|has|with|—)/);
    if (forMatch)
      name = forMatch[1].trim();
  }
  const params = {};
  const itemsMatch = raw.match(/(?:with|featuring|including|offering)\s+(.+?)(?:\.|$)/i);
  if (itemsMatch)
    params.items = itemsMatch[1].trim();
  const taglineMatch = raw.match(/(?:tagline|slogan|about|description)[:\s]+["']?(.+?)["']?(?:\.|$)/i);
  if (taglineMatch)
    params.tagline = taglineMatch[1].trim();
  const emailMatch = raw.match(/([\w.+-]+@[\w-]+\.\w+)/);
  if (emailMatch)
    params.email = emailMatch[1];
  const phoneMatch = raw.match(/(\+?\d[\d\s-]{7,15}\d)/);
  if (phoneMatch)
    params.phone = phoneMatch[1].trim();
  return { archetype, name, params, raw };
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
    const recTy = tyRec([
      { name: "key", ty: tyStr },
      { name: "label", ty: tyStr }
    ]);
    cells.push(cell("features", tyList(recTy), list(recTy, items.map((item, i) => rec({ key: str(`f${i}`), label: str(item) })))));
  }
  const kids = [
    child("hero-title", text("hero-title", intent.name, {
      step: "3",
      fg: "ink-100",
      weight: "700"
    }), "a0", { step: "3", fg: "ink-100", weight: "700" }, Role.RHead),
    child("hero-tag", text("hero-tag", tagline, { step: "1", fg: "ink-60" }), "aG", { step: "1", fg: "ink-60" }, Role.RBody)
  ];
  if (items.length > 0) {
    kids.push(child("feat-list", each("feat-list", "features", [
      child("feat-item", text("feat-item", "", { step: "0", fg: "ink-90" }), "a0", { step: "0", fg: "ink-90" }, Role.RItem)
    ], { pad: SpaceRank.Within }, Role.RNone), "aV", { pad: SpaceRank.Within }));
    edges.push(edge({ kind: 1, name: "label" }, { kind: 0 }, "feat-item", Slot.SText));
  }
  if (intent.params.email) {
    kids.push(child("contact", text("contact", intent.params.email, { step: "mono0", fg: "ink-50" }), "nb", { step: "mono0", fg: "ink-50" }, Role.RNote));
  }
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildRestaurant(intent) {
  const tagline = intent.params.tagline || "Good food, made with care.";
  const rawItems = parseItems(intent.params.items);
  const menuItems = rawItems.length > 0 ? rawItems : ["Pasta", "Pizza", "Salad", "Soup", "Steak", "Dessert"];
  const recTy = tyRec([
    { name: "key", ty: tyStr },
    { name: "name", ty: tyStr },
    { name: "price", ty: tyStr },
    { name: "desc", ty: tyStr }
  ]);
  const prices = ["12", "14", "10", "8", "22", "9"];
  const descs = [
    "House specialty",
    "Wood-fired",
    "Fresh daily",
    "Seasonal",
    "Prime cut",
    "Sweet finish"
  ];
  const cells = [
    cell("menu", tyList(recTy), list(recTy, menuItems.map((item, i) => rec({
      key: str(`m${i}`),
      name: str(item),
      price: str(prices[i] || "12"),
      desc: str(descs[i] || "Delicious")
    }))))
  ];
  const kids = [
    child("hero", text("hero", intent.name, { step: "4", fg: "ink-100", weight: "800" }), "a0", { step: "4", fg: "ink-100", weight: "800" }, Role.RHead),
    child("tag", text("tag", tagline, { step: "1", fg: "ink-60" }), "aG", { step: "1", fg: "ink-60" }, Role.RBody),
    child("menu-section", text("menu-section", "Menu", { step: "2", fg: "ink-100", weight: "700" }), "aV", { step: "2", fg: "ink-100", weight: "700" }, Role.RSub),
    child("menu-list", each("menu-list", "menu", [
      child("menu-row", stack("menu-row", Dir.DH, SpaceRank.Inline, [
        child("m-name", text("m-name", "", {
          step: "1",
          fg: "ink-90",
          weight: "600"
        }), "a0", { step: "1", fg: "ink-90", weight: "600" }),
        child("m-dots", text("m-dots", "\xB7".repeat(4), { step: "0", fg: "ink-30" }), "aG", { step: "0", fg: "ink-30" }),
        child("m-price", text("m-price", "", {
          step: "1",
          fg: "ink-70",
          weight: "600"
        }), "aV", { step: "1", fg: "ink-70", weight: "600" })
      ], { pad: SpaceRank.Inline }), "a0", { pad: SpaceRank.Inline }),
      child("m-desc", text("m-desc", "", { step: "0", fg: "ink-50" }), "aG", { step: "0", fg: "ink-50" }, Role.RNote)
    ], { pad: SpaceRank.Within }, Role.RItem), "bC", { pad: SpaceRank.Within })
  ];
  const edges = [
    edge({ kind: 1, name: "name" }, { kind: 0 }, "m-name", Slot.SText),
    edge({ kind: 1, name: "price" }, { kind: 0 }, "m-price", Slot.SText),
    edge({ kind: 1, name: "desc" }, { kind: 0 }, "m-desc", Slot.SText)
  ];
  if (intent.params.email) {
    kids.push(child("contact", text("contact", intent.params.email, { step: "mono0", fg: "ink-50" }), "nb", { step: "mono0", fg: "ink-50" }, Role.RNote));
  }
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildPortfolio(intent) {
  const tagline = intent.params.tagline || "Design and software, made in one place.";
  const rawItems = parseItems(intent.params.items);
  const projects = rawItems.length > 0 ? rawItems : ["Brand Identity", "Web App", "Editorial", "Motion"];
  const recTy = tyRec([
    { name: "key", ty: tyStr },
    { name: "title", ty: tyStr },
    { name: "note", ty: tyStr }
  ]);
  const notes = [
    "2024 \u2014 ongoing",
    "Selected work",
    "Collaborations",
    "Everything else"
  ];
  const cells = [
    cell("proj", tyList(recTy), list(recTy, projects.map((p, i) => rec({ key: str(`p${i}`), title: str(p), note: str(notes[i] || "") }))))
  ];
  const kids = [
    child("who", text("who", intent.name, { step: "3", fg: "ink-100", weight: "700" }), "a0", { step: "3", fg: "ink-100", weight: "700" }, Role.RHead),
    child("say", text("say", tagline, { step: "1", fg: "ink-70" }), "aG", { step: "1", fg: "ink-70" }, Role.RBody),
    child("proj-list", each("proj-list", "proj", [
      child("proj-row", stack("proj-row", Dir.DH, SpaceRank.Between, [
        child("p-title", text("p-title", "", {
          step: "1",
          fg: "ink-100",
          weight: "600"
        }), "a0", { step: "1", fg: "ink-100", weight: "600" }),
        child("p-note", text("p-note", "", { step: "mono0", fg: "ink-50" }), "aV", { step: "mono0", fg: "ink-50" }, Role.RNote)
      ], { pad: SpaceRank.Within }), "a0", { pad: SpaceRank.Within }, Role.RItem)
    ], { pad: SpaceRank.Between }, Role.RNone), "bC", { pad: SpaceRank.Between })
  ];
  const edges = [
    edge({ kind: 1, name: "title" }, { kind: 0 }, "p-title", Slot.SText),
    edge({ kind: 1, name: "note" }, { kind: 0 }, "p-note", Slot.SText)
  ];
  if (intent.params.email) {
    kids.push(child("mail", text("mail", intent.params.email, { step: "mono0", fg: "ink-70" }), "nb", { step: "mono0", fg: "ink-70" }, Role.RNote));
  }
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildShop(intent) {
  const tagline = intent.params.tagline || "Curated goods, shipped to you.";
  const rawItems = parseItems(intent.params.items);
  const products = rawItems.length > 0 ? rawItems : ["T-Shirt", "Hoodie", "Cap", "Sticker Pack", "Poster", "Mug"];
  const recTy = tyRec([
    { name: "key", ty: tyStr },
    { name: "name", ty: tyStr },
    { name: "price", ty: tyStr }
  ]);
  const prices = ["29", "59", "24", "12", "18", "15"];
  const cells = [
    cell("products", tyList(recTy), list(recTy, products.map((p, i) => rec({
      key: str(`p${i}`),
      name: str(p),
      price: str(prices[i] || "29")
    }))))
  ];
  const kids = [
    child("hero", text("hero", intent.name, { step: "4", fg: "ink-100", weight: "800" }), "a0", { step: "4", fg: "ink-100", weight: "800" }, Role.RHead),
    child("tag", text("tag", tagline, { step: "1", fg: "ink-60" }), "aG", { step: "1", fg: "ink-60" }, Role.RBody),
    child("grid", each("grid", "products", [
      child("card", stack("card", Dir.DV, SpaceRank.Within, [
        child("card-img", text("card-img", "\u25AA", {
          step: "4",
          fg: "ink-20",
          align: "center"
        }), "a0", { step: "4", fg: "ink-20", align: "center" }),
        child("card-name", text("card-name", "", {
          step: "1",
          fg: "ink-90",
          weight: "600"
        }), "aG", { step: "1", fg: "ink-90", weight: "600" }),
        child("card-price", text("card-price", "", { step: "0", fg: "ink-60" }), "aV", { step: "0", fg: "ink-60" })
      ], {
        pad: SpaceRank.Within,
        border: "default",
        radius: "lg"
      }), "a0", {
        pad: SpaceRank.Within,
        border: "default",
        radius: "lg"
      }, Role.RItem)
    ], { pad: SpaceRank.Between }, Role.RNone), "aV", { pad: SpaceRank.Between })
  ];
  const edges = [
    edge({ kind: 1, name: "name" }, { kind: 0 }, "card-name", Slot.SText),
    edge({ kind: 1, name: "price" }, { kind: 1 }, "card-price", Slot.SText)
  ];
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildBlog(intent) {
  const tagline = intent.params.tagline || "Writing on design, code, and craft.";
  const rawItems = parseItems(intent.params.items);
  const posts = rawItems.length > 0 ? rawItems : ["Starting Fresh", "The Art of Less", "Why Typed", "On Craft"];
  const recTy = tyRec([
    { name: "key", ty: tyStr },
    { name: "title", ty: tyStr },
    { name: "date", ty: tyStr },
    { name: "excerpt", ty: tyStr }
  ]);
  const dates = ["Jan 15", "Feb 3", "Mar 22", "Apr 8"];
  const excerpts = [
    "A new beginning in design.",
    "Less is more when done right.",
    "Types catch bugs before they ship.",
    "The details make the work."
  ];
  const cells = [
    cell("posts", tyList(recTy), list(recTy, posts.map((p, i) => rec({
      key: str(`b${i}`),
      title: str(p),
      date: str(dates[i] || ""),
      excerpt: str(excerpts[i] || "")
    }))))
  ];
  const kids = [
    child("hero", text("hero", intent.name, { step: "4", fg: "ink-100", weight: "800" }), "a0", { step: "4", fg: "ink-100", weight: "800" }, Role.RHead),
    child("tag", text("tag", tagline, { step: "1", fg: "ink-60" }), "aG", { step: "1", fg: "ink-60" }, Role.RBody),
    child("post-list", each("post-list", "posts", [
      child("post-row", stack("post-row", Dir.DV, SpaceRank.Inline, [
        child("b-title", text("b-title", "", {
          step: "2",
          fg: "ink-100",
          weight: "700"
        }), "a0", { step: "2", fg: "ink-100", weight: "700" }),
        child("b-excerpt", text("b-excerpt", "", { step: "0", fg: "ink-60" }), "aG", { step: "0", fg: "ink-60" }),
        child("b-date", text("b-date", "", { step: "mono0", fg: "ink-40" }), "aV", { step: "mono0", fg: "ink-40" }, Role.RNote)
      ], { pad: SpaceRank.Within }), "a0", { pad: SpaceRank.Within }, Role.RItem)
    ], { pad: SpaceRank.Between }, Role.RNone), "bC", { pad: SpaceRank.Between })
  ];
  const edges = [
    edge({ kind: 1, name: "title" }, { kind: 0 }, "b-title", Slot.SText),
    edge({ kind: 1, name: "excerpt" }, { kind: 0 }, "b-excerpt", Slot.SText),
    edge({ kind: 1, name: "date" }, { kind: 0 }, "b-date", Slot.SText)
  ];
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildSaas(intent) {
  const tagline = intent.params.tagline || "Ship faster with less.";
  const rawItems = parseItems(intent.params.items);
  const features = rawItems.length > 0 ? rawItems : ["Typed IR", "One-page deploy", "BYOK pricing", "Edge runtime"];
  const recTy = tyRec([
    { name: "key", ty: tyStr },
    { name: "label", ty: tyStr }
  ]);
  const cells = [
    cell("features", tyList(recTy), list(recTy, features.map((f, i) => rec({ key: str(`f${i}`), label: str(f) }))))
  ];
  const kids = [
    child("hero", text("hero", intent.name, {
      step: "4",
      fg: "ink-100",
      weight: "800",
      align: "center"
    }), "a0", { step: "4", fg: "ink-100", weight: "800", align: "center" }, Role.RHead),
    child("tag", text("tag", tagline, { step: "1", fg: "ink-60", align: "center" }), "aG", { step: "1", fg: "ink-60", align: "center" }, Role.RBody),
    child("cta", button("cta", "Get Started", { kind: 0, cell: "cta", to: str("clicked") }, {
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
    child("feat-list", each("feat-list", "features", [
      child("feat-item", text("feat-item", "", { step: "1", fg: "ink-80" }), "a0", { step: "1", fg: "ink-80" }, Role.RItem)
    ], { pad: SpaceRank.Within, align: "center" }, Role.RNone), "bC", { pad: SpaceRank.Within, align: "center" })
  ];
  const edges = [
    edge({ kind: 1, name: "label" }, { kind: 0 }, "feat-item", Slot.SText)
  ];
  const root = stack("site", Dir.DV, SpaceRank.Sections, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildEvent(intent) {
  const tagline = intent.params.tagline || "Join us for something special.";
  const kids = [
    child("hero", text("hero", intent.name, {
      step: "5",
      fg: "ink-100",
      weight: "800",
      align: "center"
    }), "a0", { step: "5", fg: "ink-100", weight: "800", align: "center" }, Role.RHead),
    child("tag", text("tag", tagline, { step: "1", fg: "ink-60", align: "center" }), "aG", { step: "1", fg: "ink-60", align: "center" }, Role.RBody),
    child("date", text("date", intent.params.date || "Spring 2026", {
      step: "2",
      fg: "ink-80",
      weight: "600",
      align: "center"
    }), "aV", { step: "2", fg: "ink-80", weight: "600", align: "center" }, Role.RSub),
    child("cta", button("cta", "RSVP", { kind: 0, cell: "rsvp", to: str("clicked") }, {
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
  const root = stack("site", Dir.DV, SpaceRank.Sections, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  });
  return app([], [], root);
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
    { name: "key", ty: tyStr },
    { name: "title", ty: tyStr },
    { name: "price", ty: tyStr }
  ]);
  const prices = ["12", "12", "14", "14"];
  const cells = [
    cell("books", tyList(recTy), list(recTy, books.map((b, i) => rec({
      key: str(`c${i}`),
      title: str(b),
      price: str(prices[i] || "12")
    }))))
  ];
  const kids = [
    child("hero", text("hero", intent.name, { step: "4", fg: "ink-100", weight: "800" }), "a0", { step: "4", fg: "ink-100", weight: "800" }, Role.RHead),
    child("tag", text("tag", tagline, { step: "1", fg: "ink-60" }), "aG", { step: "1", fg: "ink-60" }, Role.RBody),
    child("book-grid", each("book-grid", "books", [
      child("book-card", stack("book-card", Dir.DV, SpaceRank.Within, [
        child("book-cover", text("book-cover", "\u25AA", {
          step: "5",
          fg: "ink-20",
          align: "center"
        }), "a0", { step: "5", fg: "ink-20", align: "center" }),
        child("book-title", text("book-title", "", {
          step: "1",
          fg: "ink-90",
          weight: "600"
        }), "aG", { step: "1", fg: "ink-90", weight: "600" }),
        child("book-price", text("book-price", "", { step: "0", fg: "ink-60" }), "aV", { step: "0", fg: "ink-60" })
      ], {
        pad: SpaceRank.Within,
        border: "default",
        radius: "lg"
      }), "a0", {
        pad: SpaceRank.Within,
        border: "default",
        radius: "lg"
      }, Role.RItem)
    ], { pad: SpaceRank.Between }, Role.RNone), "aV", { pad: SpaceRank.Between })
  ];
  const edges = [
    edge({ kind: 1, name: "title" }, { kind: 0 }, "book-title", Slot.SText),
    edge({ kind: 1, name: "price" }, { kind: 1 }, "book-price", Slot.SText)
  ];
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildFitness(intent) {
  const tagline = intent.params.tagline || "Move with purpose.";
  const rawItems = parseItems(intent.params.items);
  const classes = rawItems.length > 0 ? rawItems : ["Yoga", "HIIT", "Strength", "Pilates", "Running", "Boxing"];
  const recTy = tyRec([
    { name: "key", ty: tyStr },
    { name: "name", ty: tyStr },
    { name: "time", ty: tyStr }
  ]);
  const times = [
    "6:00 AM",
    "7:30 AM",
    "9:00 AM",
    "10:30 AM",
    "12:00 PM",
    "5:30 PM"
  ];
  const cells = [
    cell("classes", tyList(recTy), list(recTy, classes.map((c, i) => rec({ key: str(`f${i}`), name: str(c), time: str(times[i] || "") }))))
  ];
  const kids = [
    child("hero", text("hero", intent.name, { step: "4", fg: "ink-100", weight: "800" }), "a0", { step: "4", fg: "ink-100", weight: "800" }, Role.RHead),
    child("tag", text("tag", tagline, { step: "1", fg: "ink-60" }), "aG", { step: "1", fg: "ink-60" }, Role.RBody),
    child("class-list", each("class-list", "classes", [
      child("class-row", stack("class-row", Dir.DH, SpaceRank.Between, [
        child("f-name", text("f-name", "", {
          step: "1",
          fg: "ink-90",
          weight: "600"
        }), "a0", { step: "1", fg: "ink-90", weight: "600" }),
        child("f-time", text("f-time", "", { step: "mono0", fg: "ink-50" }), "aV", { step: "mono0", fg: "ink-50" }, Role.RNote)
      ], {
        pad: SpaceRank.Within,
        border: "default",
        radius: "md"
      }), "a0", {
        pad: SpaceRank.Within,
        border: "default",
        radius: "md"
      }, Role.RItem)
    ], { pad: SpaceRank.Within }, Role.RNone), "aV", { pad: SpaceRank.Within })
  ];
  const edges = [
    edge({ kind: 1, name: "name" }, { kind: 0 }, "f-name", Slot.SText),
    edge({ kind: 1, name: "time" }, { kind: 0 }, "f-time", Slot.SText)
  ];
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    pad: SpaceRank.Page,
    measure: "text"
  });
  return app(cells, edges, root);
}
function parseItems(itemsStr) {
  if (!itemsStr)
    return [];
  return itemsStr.split(/[,;]|\band\b|\bor\b/).map((s) => s.trim()).filter((s) => s.length > 0 && s.length < 60);
}

const TAVILY_BASE = "https://api.tavily.com";
const LONGCAT_BASE = "https://api.longcat.ai/openai/v1";
const LONGCAT_MODEL = "LongCat-2.0";
const generate_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { intent } = body;
  if (!(intent == null ? void 0 : intent.trim())) {
    return { error: "Missing required field: intent" };
  }
  const apiKey = process.env.LONGCAT_API_KEY || "";
  const tavilyKey = process.env.TAVILY_API_KEY || "";
  if (!apiKey) {
    const app = parseIntent(intent);
    return { app, mode: "rule-based" };
  }
  try {
    const enhanced = await enhanceWithLlm(
      intent,
      apiKey,
      tavilyKey || void 0
    );
    return { app: enhanced, mode: "llm" };
  } catch {
    const app = parseIntent(intent);
    return { app, mode: "rule-based-fallback" };
  }
});
async function enhanceWithLlm(intent, apiKey, tavilyKey) {
  var _a, _b, _c, _d;
  const systemPrompt = `You are an intent parser for a web page generator. Extract structured data from natural language.

Given a user's description, return JSON with:
- "archetype": one of: landing, restaurant, portfolio, shop, blog, saas, event, comic, fitness
- "name": the entity name (e.g. "Marios", "Studio North")
- "tagline": a short tagline if mentioned
- "items": array of items if mentioned (menu items, products, features, etc.)
- "email": email if found
- "phone": phone if found

Respond with ONLY JSON. No markdown, no explanation.

Example: "a restaurant called Marios with pizza pasta salad and steak"
Returns: {"archetype":"restaurant","name":"Marios","items":["pizza","pasta","salad","steak"]}`;
  const response = await fetch(`${LONGCAT_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: LONGCAT_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: intent }
      ],
      max_tokens: 150,
      temperature: 0.2
    })
  });
  if (!response.ok) throw new Error(`LLM error: ${response.status}`);
  const data = await response.json();
  const content = ((_c = (_b = (_a = data.choices) == null ? void 0 : _a[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) || "{}";
  const parsed = JSON.parse(((_d = content.match(/\{[\s\S]*\}/)) == null ? void 0 : _d[0]) || "{}");
  let structuredIntent = `a ${parsed.archetype || "landing"} page`;
  if (parsed.name) structuredIntent += ` called ${parsed.name}`;
  if (parsed.tagline) structuredIntent += ` \u2014 ${parsed.tagline}`;
  if (parsed.items && Array.isArray(parsed.items) && parsed.items.length > 0) {
    structuredIntent += ` with ${parsed.items.join(" ")}`;
  }
  if (parsed.email) structuredIntent += ` email ${parsed.email}`;
  if (tavilyKey && parsed.archetype && parsed.name) {
    const enriched = await enrichItemsWithTavily(
      parsed.archetype,
      parsed.name,
      parsed.items || [],
      tavilyKey
    );
    if (enriched.length > 0) {
      structuredIntent = `a ${parsed.archetype} page`;
      if (parsed.name) structuredIntent += ` called ${parsed.name}`;
      if (parsed.tagline) structuredIntent += ` \u2014 ${parsed.tagline}`;
      structuredIntent += ` with ${enriched.join(" ")}`;
      if (parsed.email) structuredIntent += ` email ${parsed.email}`;
    }
  }
  return parseIntent(structuredIntent);
}
async function enrichItemsWithTavily(archetype, name, items, apiKey) {
  const query = buildTavilyQuery(archetype, name, items);
  try {
    const res = await fetch(`${TAVILY_BASE}/search`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: apiKey,
        query,
        max_results: 3,
        include_answer: true,
        search_depth: "basic"
      })
    });
    if (!res.ok) return items;
    const data = await res.json();
    if (!data.answer) return items;
    const extracted = extractItemsFromText(data.answer, 6);
    const merged = [...items];
    for (const item of extracted) {
      if (!merged.some(
        (existing) => existing.toLowerCase() === item.toLowerCase()
      )) {
        merged.push(item);
      }
    }
    return merged;
  } catch {
    return items;
  }
}
function buildTavilyQuery(archetype, name, items) {
  const itemStr = items.length > 0 ? items.join(", ") : "";
  switch (archetype) {
    case "restaurant":
      return `${name} restaurant menu popular dishes ${itemStr}`;
    case "shop":
      return `${name} store products merchandise ${itemStr}`;
    case "portfolio":
      return `${name} studio portfolio projects ${itemStr}`;
    case "saas":
      return `${name} software features capabilities ${itemStr}`;
    case "event":
      return `${name} conference schedule speakers ${itemStr}`;
    case "fitness":
      return `${name} fitness classes programs ${itemStr}`;
    default:
      return `${name} ${itemStr || "landing page features"}`;
  }
}
function extractItemsFromText(text, max) {
  const numbered = text.match(/(?:^|\n)\s*\d+[.)]\s*(.+)/g);
  if (numbered && numbered.length >= 2) {
    return numbered.map((l) => l.replace(/^\s*\d+[.)]\s*/, "").trim()).filter((l) => l.length > 2 && l.length < 60).slice(0, max);
  }
  const parts = text.split(/[,;]/).map((s) => s.trim());
  if (parts.length >= 3) {
    return parts.filter((p) => p.length > 2 && p.length < 60).slice(0, max);
  }
  return text.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.length > 10 && s.length < 60).slice(0, max);
}

export { generate_post as default };
//# sourceMappingURL=generate.post.mjs.map
