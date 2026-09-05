import { ɵ as __defineComponent, W as __template, X as __templateRefExtractor, Y as __reference, A as __property, M as input$1, N as output, u as computed, k as __nextContext, Z as __elementContainerStart, $ as __elementContainerEnd, f as __advance, a0 as __elementContainer, b as __elementStart, c as __text, d as __elementEnd, V as __pureFunction1, r as __textInterpolate, m as __element, a1 as __pureFunction2, n as __getCurrentView, o as __listener, p as __restoreView, q as __resetView, F as __classProp, a2 as __attribute, a3 as __pureFunction4, Q as __styleProp, t as __textInterpolate1, a4 as __sanitizeUrl } from '../virtual/_virtual_ANALOG_SSR_RENDERER.mjs';
import { C as CommonModule, N as NgClass, a as NgForOf, b as NgIf, c as NgTemplateOutlet, d as NgSwitch, e as NgSwitchCase, f as NgSwitchDefault } from './_common_module-chunk-BegKfmlS.mjs';
import { t as tyRec, c as cell, l as list, r as rec, s as str, a as tyList, e as edge, b as Slot, d as child, S as SpaceRank, g as stack, h as text, R as Role, D as Dir, i as input, j as button, k as each, m as app, n as metric, o as table, q as sheet, u as tyStr, N as NodeKind, v as resolveSlot, w as getCell, V as ValKind, x as valToStr } from './runtime-DZ67xwhE.mjs';

function buildAxiom() {
  const featureTy = tyRec([
    {
      name: "key",
      ty: tyStr
    },
    {
      name: "name",
      ty: tyStr
    },
    {
      name: "desc",
      ty: tyStr
    }
  ]);
  const pricingTy = tyRec([
    {
      name: "key",
      ty: tyStr
    },
    {
      name: "tier",
      ty: tyStr
    },
    {
      name: "price",
      ty: tyStr
    },
    {
      name: "per",
      ty: tyStr
    },
    {
      name: "feat",
      ty: tyStr
    }
  ]);
  const cells = [cell("features", tyList(featureTy), list(featureTy, [
    rec({
      key: str("f0"),
      name: str("Typed IR"),
      desc: str("Every page is a typed document. Structural errors caught before render.")
    }),
    rec({
      key: str("f1"),
      name: str("Compile-time fold"),
      desc: str("Intent \u2192 IR \u2192 Rt \u2192 HTML. Pure functions, zero runtime surprises.")
    }),
    rec({
      key: str("f2"),
      name: str("Edge wiring"),
      desc: str("Data flows through typed edges. Cells bind to nodes. No prop drilling.")
    }),
    rec({
      key: str("f3"),
      name: str("Role semantics"),
      desc: str("Head, Sub, Body, Note \u2014 each role maps to a type scale + HTML tag.")
    }),
    rec({
      key: str("f4"),
      name: str("Alignment substrate"),
      desc: str("Horizontal + vertical alignment is a first-class IR property, not a CSS guess.")
    }),
    rec({
      key: str("f5"),
      name: str("SSG export"),
      desc: str("The IR you see IS the code that ships. No framework runtime in the output.")
    })
  ])), cell("pricing", tyList(pricingTy), list(pricingTy, [
    rec({
      key: str("p0"),
      tier: str("Starter"),
      price: str("0"),
      per: str("free"),
      feat: str("5 pages \xB7 1 user \xB7 community")
    }),
    rec({
      key: str("p1"),
      tier: str("Pro"),
      price: str("49"),
      per: str("/mo"),
      feat: str("Unlimited \xB7 5 users \xB7 API access")
    }),
    rec({
      key: str("p2"),
      tier: str("Studio"),
      price: str("199"),
      per: str("/mo"),
      feat: str("Everything \xB7 SSO \xB7 SLA \xB7 support")
    })
  ]))];
  const edges = [
    edge({
      kind: 1,
      name: "name"
    }, { kind: 0 }, "feat-name", Slot.SText),
    edge({
      kind: 1,
      name: "desc"
    }, { kind: 0 }, "feat-desc", Slot.SText),
    edge({
      kind: 1,
      name: "tier"
    }, { kind: 0 }, "price-tier", Slot.SText),
    edge({
      kind: 1,
      name: "price"
    }, { kind: 0 }, "price-amt", Slot.SText),
    edge({
      kind: 1,
      name: "per"
    }, { kind: 0 }, "price-per", Slot.SText),
    edge({
      kind: 1,
      name: "feat"
    }, { kind: 0 }, "price-feat", Slot.SText)
  ];
  const kids = [
    child("hero", stack("hero", Dir.DV, SpaceRank.Within, [
      child("hero-title", text("hero-title", "Axiom", {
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
      child("hero-tag", text("hero-tag", "Type a sentence. Get a page. Every pixel intentional.", {
        step: "2",
        fg: "ink-60",
        align: "center"
      }), "aG", {
        step: "2",
        fg: "ink-60",
        align: "center"
      }, Role.RBody),
      child("hero-cta-row", stack("hero-cta-row", Dir.DH, SpaceRank.Within, [child("hero-input", input("hero-input", "email", "you@studio.com", {
        pad: SpaceRank.Within,
        border: "strong",
        radius: "lg"
      }), "a0", {
        pad: SpaceRank.Within,
        border: "strong",
        radius: "lg"
      }), child("hero-cta", button("hero-cta", "Start Building", {
        kind: 0,
        cell: "cta",
        to: str("clicked")
      }, {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      }), "aG", {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      })], {
        pad: SpaceRank.Inline,
        align: "center"
      }), "aV", {
        pad: SpaceRank.Inline,
        align: "center"
      }),
      child("hero-proof", text("hero-proof", "50ms generation \xB7 10,000 pages \xB7 99.9% uptime \xB7 zero runtime", {
        step: "mono0",
        fg: "ink-40",
        align: "center"
      }), "bC", {
        step: "mono0",
        fg: "ink-40",
        align: "center"
      }, Role.RNote)
    ], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "a0", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    child("features-section", stack("features-section", Dir.DV, SpaceRank.Between, [
      child("feat-label", text("feat-label", "Features", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }), "a0", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }, Role.RNote),
      child("feat-head", text("feat-head", "Everything you need to ship with intent", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }), "aG", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }, Role.RSub),
      child("feat-grid", each("feat-grid", "features", [child("feat-card", stack("feat-card", Dir.DV, SpaceRank.Within, [child("feat-name", text("feat-name", "", {
        step: "1",
        fg: "ink-100",
        weight: "700"
      }), "a0", {
        step: "1",
        fg: "ink-100",
        weight: "700"
      }), child("feat-desc", text("feat-desc", "", {
        step: "0",
        fg: "ink-50"
      }), "aG", {
        step: "0",
        fg: "ink-50"
      }, Role.RBody)], {
        pad: SpaceRank.Within,
        border: "default",
        radius: "xl"
      }), "a0", {
        pad: SpaceRank.Within,
        border: "default",
        radius: "xl"
      }, Role.RItem)], { pad: SpaceRank.Between }), "aV", { pad: SpaceRank.Between })
    ], { pad: SpaceRank.Page }), "aV", { pad: SpaceRank.Page }),
    child("pricing-section", stack("pricing-section", Dir.DV, SpaceRank.Between, [
      child("price-label", text("price-label", "Pricing", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }), "a0", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }, Role.RNote),
      child("price-head", text("price-head", "Simple, transparent pricing", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }), "aG", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }, Role.RSub),
      child("price-grid", each("price-grid", "pricing", [child("price-card", stack("price-card", Dir.DV, SpaceRank.Within, [
        child("price-tier", text("price-tier", "", {
          step: "1",
          fg: "ink-100",
          weight: "700"
        }), "a0", {
          step: "1",
          fg: "ink-100",
          weight: "700"
        }),
        child("price-row", stack("price-row", Dir.DH, SpaceRank.Inline, [child("price-amt", text("price-amt", "", {
          step: "4",
          fg: "ink-100",
          weight: "800"
        }), "a0", {
          step: "4",
          fg: "ink-100",
          weight: "800"
        }), child("price-per", text("price-per", "", {
          step: "0",
          fg: "ink-40"
        }), "aG", {
          step: "0",
          fg: "ink-40"
        }, Role.RNote)], {}), "aG", {}),
        child("price-feat", text("price-feat", "", {
          step: "0",
          fg: "ink-50"
        }), "aV", {
          step: "0",
          fg: "ink-50"
        }, Role.RBody)
      ], {
        pad: SpaceRank.GroupPad,
        border: "default",
        radius: "xl"
      }), "a0", {
        pad: SpaceRank.GroupPad,
        border: "default",
        radius: "xl"
      }, Role.RItem)], { pad: SpaceRank.Between }), "aV", { pad: SpaceRank.Between })
    ], { pad: SpaceRank.Page }), "bD", { pad: SpaceRank.Page }),
    child("cta-section", stack("cta-section", Dir.DV, SpaceRank.Within, [
      child("cta-head", text("cta-head", "Ready to build with intent?", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }), "a0", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }, Role.RSub),
      child("cta-sub", text("cta-sub", "No templates. No drag-and-drop. No runtime surprises.", {
        step: "0",
        fg: "ink-50",
        align: "center"
      }), "aG", {
        step: "0",
        fg: "ink-50",
        align: "center"
      }, Role.RBody),
      child("cta-btn", button("cta-btn", "Get Started", {
        kind: 0,
        cell: "signup",
        to: str("clicked")
      }, {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      }), "aV", {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      })
    ], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "bD", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    child("footer", text("footer", "\xA9 2025 Axiom \xB7 Built with Valoric \xB7 Intent \u2192 IR \u2192 page", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }), "nb", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }, Role.RNote)
  ];
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    measure: "text"
  });
  return app(cells, edges, root);
}
function section(id, gap, kids, pad = SpaceRank.Page) {
  return child(id, stack(id, Dir.DV, gap, kids, { pad }), "a0", { pad });
}
function buildPulse() {
  const featTy = tyRec([
    {
      name: "key",
      ty: tyStr
    },
    {
      name: "name",
      ty: tyStr
    },
    {
      name: "desc",
      ty: tyStr
    }
  ]);
  const priceTy = tyRec([
    {
      name: "key",
      ty: tyStr
    },
    {
      name: "tier",
      ty: tyStr
    },
    {
      name: "price",
      ty: tyStr
    },
    {
      name: "per",
      ty: tyStr
    },
    {
      name: "feat",
      ty: tyStr
    }
  ]);
  const cells = [cell("features", tyList(featTy), list(featTy, [
    rec({
      key: str("f0"),
      name: str("Typed IR"),
      desc: str("Every page is a typed document. Structural errors caught before render.")
    }),
    rec({
      key: str("f1"),
      name: str("One-page deploy"),
      desc: str("Push to edge in one command. No config, no build step.")
    }),
    rec({
      key: str("f2"),
      name: str("BYOK Keys"),
      desc: str("Bring your own keys. Your data stays in your infra.")
    }),
    rec({
      key: str("f3"),
      name: str("Edge Runtime"),
      desc: str("Sub-50ms generation at the edge. No origin roundtrip.")
    }),
    rec({
      key: str("f4"),
      name: str("Version History"),
      desc: str("Every generation is versioned. Diff, revert, branch.")
    }),
    rec({
      key: str("f5"),
      name: str("Team Collab"),
      desc: str("Multiplayer editing. See changes live, resolve conflicts.")
    })
  ])), cell("pricing", tyList(priceTy), list(priceTy, [
    rec({
      key: str("p0"),
      tier: str("Starter"),
      price: str("0"),
      per: str("free"),
      feat: str("5 pages, 1 user, community")
    }),
    rec({
      key: str("p1"),
      tier: str("Pro"),
      price: str("49"),
      per: str("/mo"),
      feat: str("Unlimited pages, 5 users, API")
    }),
    rec({
      key: str("p2"),
      tier: str("Enterprise"),
      price: str("199"),
      per: str("/mo"),
      feat: str("Unlimited everything, SSO, SLA")
    })
  ]))];
  const edges = [
    edge({
      kind: 1,
      name: "name"
    }, { kind: 0 }, "feat-name", Slot.SText),
    edge({
      kind: 1,
      name: "desc"
    }, { kind: 0 }, "feat-desc", Slot.SText),
    edge({
      kind: 1,
      name: "tier"
    }, { kind: 0 }, "price-tier", Slot.SText),
    edge({
      kind: 1,
      name: "price"
    }, { kind: 0 }, "price-amt", Slot.SText),
    edge({
      kind: 1,
      name: "per"
    }, { kind: 0 }, "price-per", Slot.SText),
    edge({
      kind: 1,
      name: "feat"
    }, { kind: 0 }, "price-feat", Slot.SText)
  ];
  const kids = [
    child("hero", stack("hero", Dir.DV, SpaceRank.Within, [
      child("hero-title", text("hero-title", "Pulse", {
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
      child("hero-tag", text("hero-tag", "Type a sentence. Get a page.", {
        step: "2",
        fg: "ink-60",
        align: "center"
      }), "aG", {
        step: "2",
        fg: "ink-60",
        align: "center"
      }, Role.RBody),
      child("hero-cta", button("hero-cta", "Start Building", {
        kind: 0,
        cell: "cta",
        to: str("clicked")
      }, {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      }), "aV", {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      }),
      child("hero-stats", text("hero-stats", "50ms generation . 10,000 pages . 99.9% uptime", {
        step: "mono0",
        fg: "ink-40",
        align: "center"
      }), "bC", {
        step: "mono0",
        fg: "ink-40",
        align: "center"
      }, Role.RNote)
    ], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "a0", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    section("features-section", SpaceRank.Between, [
      child("feat-label", text("feat-label", "Features", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }), "a0", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }, Role.RNote),
      child("feat-head", text("feat-head", "Everything you need to ship fast", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }), "aG", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }, Role.RSub),
      child("feat-grid", each("feat-grid", "features", [child("feat-card", stack("feat-card", Dir.DV, SpaceRank.Within, [child("feat-name", text("feat-name", "", {
        step: "1",
        fg: "ink-100",
        weight: "700"
      }), "a0", {
        step: "1",
        fg: "ink-100",
        weight: "700"
      }), child("feat-desc", text("feat-desc", "", {
        step: "0",
        fg: "ink-50"
      }), "aG", {
        step: "0",
        fg: "ink-50"
      }, Role.RBody)], {
        pad: SpaceRank.Within,
        border: "default",
        radius: "xl"
      }), "a0", {
        pad: SpaceRank.Within,
        border: "default",
        radius: "xl"
      }, Role.RItem)], { pad: SpaceRank.Between }), "aV", { pad: SpaceRank.Between })
    ]),
    section("pricing-section", SpaceRank.Between, [
      child("price-label", text("price-label", "Pricing", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }), "a0", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }, Role.RNote),
      child("price-head", text("price-head", "Simple, transparent pricing", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }), "aG", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }, Role.RSub),
      child("price-grid", each("price-grid", "pricing", [child("price-card", stack("price-card", Dir.DV, SpaceRank.Within, [
        child("price-tier", text("price-tier", "", {
          step: "1",
          fg: "ink-100",
          weight: "700"
        }), "a0", {
          step: "1",
          fg: "ink-100",
          weight: "700"
        }),
        child("price-amt", text("price-amt", "", {
          step: "4",
          fg: "ink-100",
          weight: "800"
        }), "aG", {
          step: "4",
          fg: "ink-100",
          weight: "800"
        }),
        child("price-per", text("price-per", "", {
          step: "0",
          fg: "ink-40"
        }), "aV", {
          step: "0",
          fg: "ink-40"
        }, Role.RNote),
        child("price-feat", text("price-feat", "", {
          step: "0",
          fg: "ink-50"
        }), "bD", {
          step: "0",
          fg: "ink-50"
        }, Role.RBody)
      ], {
        pad: SpaceRank.GroupPad,
        border: "default",
        radius: "xl"
      }), "a0", {
        pad: SpaceRank.GroupPad,
        border: "default",
        radius: "xl"
      }, Role.RItem)], { pad: SpaceRank.Between }), "aV", { pad: SpaceRank.Between })
    ]),
    child("cta-section", stack("cta-section", Dir.DV, SpaceRank.Within, [
      child("cta-head", text("cta-head", "Ready to build?", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }), "a0", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }, Role.RSub),
      child("cta-sub", text("cta-sub", "Enter your email to get started. No credit card.", {
        step: "0",
        fg: "ink-50",
        align: "center"
      }), "aG", {
        step: "0",
        fg: "ink-50",
        align: "center"
      }, Role.RBody),
      child("cta-input", input("cta-input", "email", "you@company.com", {
        pad: SpaceRank.Within,
        border: "strong",
        radius: "lg"
      }), "aV", {
        pad: SpaceRank.Within,
        border: "strong",
        radius: "lg"
      }),
      child("cta-btn", button("cta-btn", "Get Early Access", {
        kind: 0,
        cell: "signup",
        to: str("clicked")
      }, {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      }), "bC", {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      })
    ], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "bD", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    child("footer", text("footer", "(c) 2025 Pulse - Built with Valoric", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }), "nb", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }, Role.RNote)
  ];
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildMarios() {
  const menuTy = tyRec([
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
  const cells = [cell("menu", tyList(menuTy), list(menuTy, [
    rec({
      key: str("m0"),
      name: str("Burrata"),
      price: str("14"),
      desc: str("Creamy burrata, heirloom tomatoes, basil oil")
    }),
    rec({
      key: str("m1"),
      name: str("Bruschetta"),
      price: str("11"),
      desc: str("Grilled bread, garlic, tomato, basil")
    }),
    rec({
      key: str("m2"),
      name: str("Calamari"),
      price: str("12"),
      desc: str("Crispy fried, lemon aioli, marinara")
    }),
    rec({
      key: str("m3"),
      name: str("Margherita"),
      price: str("16"),
      desc: str("San Marzano, fresh mozzarella, basil")
    }),
    rec({
      key: str("m4"),
      name: str("Diavola"),
      price: str("18"),
      desc: str("Spicy salame, chili oil, honey drizzle")
    }),
    rec({
      key: str("m5"),
      name: str("Quattro Formaggi"),
      price: str("19"),
      desc: str("Mozzarella, gorgonzola, parm, fontina")
    }),
    rec({
      key: str("m6"),
      name: str("Carbonara"),
      price: str("22"),
      desc: str("Guanciale, egg, pecorino, black pepper")
    }),
    rec({
      key: str("m7"),
      name: str("Cacio e Pepe"),
      price: str("19"),
      desc: str("Pecorino romano, tellicherry pepper")
    }),
    rec({
      key: str("m8"),
      name: str("Bistecca"),
      price: str("38"),
      desc: str("12oz ribeye, rosemary butter, seasonal veg")
    }),
    rec({
      key: str("m9"),
      name: str("Branzino"),
      price: str("34"),
      desc: str("Whole roasted, lemon caper, olive oil")
    }),
    rec({
      key: str("m10"),
      name: str("Tiramisu"),
      price: str("11"),
      desc: str("Espresso-soaked, mascarpone, cocoa")
    }),
    rec({
      key: str("m11"),
      name: str("Panna Cotta"),
      price: str("10"),
      desc: str("Vanilla bean, berry compote")
    })
  ]))];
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
  const kids = [
    child("hero", stack("hero", Dir.DV, SpaceRank.Within, [
      child("hero-title", text("hero-title", "Marios", {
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
      child("hero-tag", text("hero-tag", "Wood-fired Italian - Est. 1987", {
        step: "1",
        fg: "ink-50",
        align: "center"
      }), "aG", {
        step: "1",
        fg: "ink-50",
        align: "center"
      }, Role.RBody),
      child("hero-hours", text("hero-hours", "Open Daily - 11am to 11pm - 123 Pasta Lane", {
        step: "mono0",
        fg: "ink-40",
        align: "center"
      }), "aV", {
        step: "mono0",
        fg: "ink-40",
        align: "center"
      }, Role.RNote)
    ], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "a0", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    section("menu-section", SpaceRank.Between, [
      child("menu-label", text("menu-label", "Menu", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }), "a0", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }, Role.RNote),
      child("menu-head", text("menu-head", "From our kitchen to your table", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }), "aG", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }, Role.RSub),
      child("menu-list", each("menu-list", "menu", [child("menu-row", stack("menu-row", Dir.DV, SpaceRank.Micro, [child("menu-top", stack("menu-top", Dir.DH, SpaceRank.Between, [
        child("m-name", text("m-name", "", {
          step: "1",
          fg: "ink-100",
          weight: "700"
        }), "a0", {
          step: "1",
          fg: "ink-100",
          weight: "700"
        }),
        child("m-dots", text("m-dots", " . . . . . .", {
          step: "0",
          fg: "ink-20"
        }), "aG", {
          step: "0",
          fg: "ink-20"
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
      ]), "a0"), child("m-desc", text("m-desc", "", {
        step: "0",
        fg: "ink-50"
      }), "aG", {
        step: "0",
        fg: "ink-50"
      }, Role.RNote)], {
        pad: SpaceRank.Within,
        border: "default",
        radius: "lg"
      }), "a0", {
        pad: SpaceRank.Within,
        border: "default",
        radius: "lg"
      }, Role.RItem)], { pad: SpaceRank.Between }), "aV", { pad: SpaceRank.Between })
    ]),
    child("res-section", stack("res-section", Dir.DV, SpaceRank.Within, [child("res-head", text("res-head", "Reserve a table", {
      step: "2",
      fg: "ink-100",
      weight: "700",
      align: "center"
    }), "a0", {
      step: "2",
      fg: "ink-100",
      weight: "700",
      align: "center"
    }, Role.RSub), child("res-btn", button("res-btn", "Book Now", {
      kind: 0,
      cell: "res",
      to: str("clicked")
    }, {
      bg: "ink-100",
      fg: "ink-10",
      pad: SpaceRank.Within,
      radius: "lg",
      weight: "600"
    }), "aG", {
      bg: "ink-100",
      fg: "ink-10",
      pad: SpaceRank.Within,
      radius: "lg",
      weight: "600"
    })], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "bD", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    child("footer", text("footer", "marios@kitchen.com - (555) 234-5678 - 123 Pasta Lane", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }), "nb", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }, Role.RNote)
  ];
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildGoods() {
  const prodTy = tyRec([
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
      name: "tag",
      ty: tyStr
    }
  ]);
  const cells = [cell("products", tyList(prodTy), list(prodTy, [
    rec({
      key: str("p0"),
      name: str("Classic Tee"),
      price: str("29"),
      tag: str("Bestseller")
    }),
    rec({
      key: str("p1"),
      name: str("Heavy Hoodie"),
      price: str("59"),
      tag: str("New")
    }),
    rec({
      key: str("p2"),
      name: str("Dad Cap"),
      price: str("24"),
      tag: str("")
    }),
    rec({
      key: str("p3"),
      name: str("Sticker Pack"),
      price: str("12"),
      tag: str("Popular")
    }),
    rec({
      key: str("p4"),
      name: str("Art Print"),
      price: str("35"),
      tag: str("Limited")
    }),
    rec({
      key: str("p5"),
      name: str("Ceramic Mug"),
      price: str("16"),
      tag: str("")
    }),
    rec({
      key: str("p6"),
      name: str("Tote Bag"),
      price: str("22"),
      tag: str("")
    }),
    rec({
      key: str("p7"),
      name: str("Enamel Pin"),
      price: str("8"),
      tag: str("New")
    }),
    rec({
      key: str("p8"),
      name: str("Journal"),
      price: str("18"),
      tag: str("")
    })
  ]))];
  const edges = [
    edge({
      kind: 1,
      name: "name"
    }, { kind: 0 }, "card-name", Slot.SText),
    edge({
      kind: 1,
      name: "price"
    }, { kind: 0 }, "card-price", Slot.SText),
    edge({
      kind: 1,
      name: "tag"
    }, { kind: 0 }, "card-tag", Slot.SText)
  ];
  const kids = [
    child("hero", stack("hero", Dir.DV, SpaceRank.Within, [
      child("hero-title", text("hero-title", "Goods", {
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
      child("hero-tag", text("hero-tag", "Curated essentials for everyday life", {
        step: "1",
        fg: "ink-50",
        align: "center"
      }), "aG", {
        step: "1",
        fg: "ink-50",
        align: "center"
      }, Role.RBody),
      child("hero-ship", text("hero-ship", "Free shipping on orders over $50", {
        step: "mono0",
        fg: "ink-40",
        align: "center"
      }), "aV", {
        step: "mono0",
        fg: "ink-40",
        align: "center"
      }, Role.RNote)
    ], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "a0", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    section("shop-section", SpaceRank.Between, [
      child("shop-label", text("shop-label", "Shop", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }), "a0", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }, Role.RNote),
      child("shop-head", text("shop-head", "This season's collection", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }), "aG", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }, Role.RSub),
      child("shop-grid", each("shop-grid", "products", [child("prod-card", stack("prod-card", Dir.DV, SpaceRank.Within, [
        child("card-img", text("card-img", "", {
          step: "5",
          align: "center",
          media: true
        }), "a0", {
          step: "5",
          align: "center",
          media: true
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
        radius: "xl"
      }), "a0", {
        pad: SpaceRank.Within,
        border: "default",
        radius: "xl"
      }, Role.RItem)], { pad: SpaceRank.Between }), "aV", { pad: SpaceRank.Between })
    ]),
    child("nl-section", stack("nl-section", Dir.DV, SpaceRank.Within, [
      child("nl-head", text("nl-head", "Stay in the loop", {
        step: "2",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }), "a0", {
        step: "2",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }, Role.RSub),
      child("nl-sub", text("nl-sub", "New drops, restocks, and exclusive offers.", {
        step: "0",
        fg: "ink-50",
        align: "center"
      }), "aG", {
        step: "0",
        fg: "ink-50",
        align: "center"
      }, Role.RBody),
      child("nl-input", input("nl-input", "email", "you@email.com", {
        pad: SpaceRank.Within,
        border: "strong",
        radius: "lg"
      }), "aV", {
        pad: SpaceRank.Within,
        border: "strong",
        radius: "lg"
      }),
      child("nl-btn", button("nl-btn", "Subscribe", {
        kind: 0,
        cell: "nl",
        to: str("clicked")
      }, {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      }), "bC", {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      })
    ], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "bD", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    child("footer", text("footer", "(c) 2025 Goods - hello@goods.co", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }), "nb", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }, Role.RNote)
  ];
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildStudioNorth() {
  const projTy = tyRec([
    {
      name: "key",
      ty: tyStr
    },
    {
      name: "title",
      ty: tyStr
    },
    {
      name: "year",
      ty: tyStr
    },
    {
      name: "area",
      ty: tyStr
    }
  ]);
  const cells = [cell("projects", tyList(projTy), list(projTy, [
    rec({
      key: str("p0"),
      title: str("Northwind Brand"),
      year: str("2025"),
      area: str("Brand Identity")
    }),
    rec({
      key: str("p1"),
      title: str("Atlas Dashboard"),
      year: str("2024"),
      area: str("Web Application")
    }),
    rec({
      key: str("p2"),
      title: str("Field Notes 12"),
      year: str("2024"),
      area: str("Editorial Design")
    }),
    rec({
      key: str("p3"),
      title: str("Kinetic Type"),
      year: str("2024"),
      area: str("Motion Design")
    }),
    rec({
      key: str("p4"),
      title: str("Meridian App"),
      year: str("2023"),
      area: str("Product Design")
    }),
    rec({
      key: str("p5"),
      title: str("Volume Magazine"),
      year: str("2023"),
      area: str("Art Direction")
    })
  ]))];
  const edges = [
    edge({
      kind: 1,
      name: "title"
    }, { kind: 0 }, "proj-title", Slot.SText),
    edge({
      kind: 1,
      name: "year"
    }, { kind: 0 }, "proj-year", Slot.SText),
    edge({
      kind: 1,
      name: "area"
    }, { kind: 0 }, "proj-area", Slot.SText)
  ];
  const kids = [
    child("hero", stack("hero", Dir.DV, SpaceRank.Within, [
      child("hero-title", text("hero-title", "Studio North", {
        step: "5",
        fg: "ink-100",
        weight: "800"
      }), "a0", {
        step: "5",
        fg: "ink-100",
        weight: "800"
      }, Role.RHead),
      child("hero-tag", text("hero-tag", "Design and software, made in one place.", {
        step: "1",
        fg: "ink-60"
      }), "aG", {
        step: "1",
        fg: "ink-60"
      }, Role.RBody),
      child("hero-status", text("hero-status", "Available for projects Q2 2026", {
        step: "mono0",
        fg: "ink-40"
      }), "aV", {
        step: "mono0",
        fg: "ink-40"
      }, Role.RNote)
    ], { pad: SpaceRank.Sections }), "a0", { pad: SpaceRank.Sections }),
    section("proj-section", SpaceRank.Between, [child("proj-label", text("proj-label", "Selected Work", {
      step: "0",
      fg: "ink-40",
      weight: "600",
      label: true
    }), "a0", {
      step: "0",
      fg: "ink-40",
      weight: "600",
      label: true
    }, Role.RNote), child("proj-list", each("proj-list", "projects", [child("proj-row", stack("proj-row", Dir.DH, SpaceRank.Between, [child("proj-left", stack("proj-left", Dir.DV, SpaceRank.Micro, [child("proj-title", text("proj-title", "", {
      step: "2",
      fg: "ink-100",
      weight: "700"
    }), "a0", {
      step: "2",
      fg: "ink-100",
      weight: "700"
    }), child("proj-area", text("proj-area", "", {
      step: "mono0",
      fg: "ink-50"
    }), "aG", {
      step: "mono0",
      fg: "ink-50"
    }, Role.RNote)]), "a0"), child("proj-year", text("proj-year", "", {
      step: "mono0",
      fg: "ink-40"
    }), "aV", {
      step: "mono0",
      fg: "ink-40"
    }, Role.RNote)], {
      pad: SpaceRank.Within,
      border: "default",
      radius: "lg"
    }), "a0", {
      pad: SpaceRank.Within,
      border: "default",
      radius: "lg"
    }, Role.RItem)], { pad: SpaceRank.Within }), "aV", { pad: SpaceRank.Within })]),
    child("svc-section", stack("svc-section", Dir.DV, SpaceRank.Within, [child("svc-head", text("svc-head", "What we do", {
      step: "2",
      fg: "ink-100",
      weight: "700"
    }), "a0", {
      step: "2",
      fg: "ink-100",
      weight: "700"
    }, Role.RSub), child("svc-list", stack("svc-list", Dir.DH, SpaceRank.Between, [
      child("svc-1", text("svc-1", "Brand Identity", {
        step: "1",
        fg: "ink-70",
        weight: "600"
      }), "a0", {
        step: "1",
        fg: "ink-70",
        weight: "600"
      }),
      child("svc-2", text("svc-2", "Web Applications", {
        step: "1",
        fg: "ink-70",
        weight: "600"
      }), "aG", {
        step: "1",
        fg: "ink-70",
        weight: "600"
      }),
      child("svc-3", text("svc-3", "Editorial Design", {
        step: "1",
        fg: "ink-70",
        weight: "600"
      }), "aV", {
        step: "1",
        fg: "ink-70",
        weight: "600"
      }),
      child("svc-4", text("svc-4", "Motion and 3D", {
        step: "1",
        fg: "ink-70",
        weight: "600"
      }), "bD", {
        step: "1",
        fg: "ink-70",
        weight: "600"
      })
    ], { pad: SpaceRank.Within }), "aG", { pad: SpaceRank.Within })], { pad: SpaceRank.Sections }), "bC", { pad: SpaceRank.Sections }),
    child("contact-section", stack("contact-section", Dir.DV, SpaceRank.Within, [
      child("ct-head", text("ct-head", "Let's work together", {
        step: "2",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }), "a0", {
        step: "2",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }, Role.RSub),
      child("ct-btn", button("ct-btn", "Start a Project", {
        kind: 0,
        cell: "contact",
        to: str("clicked")
      }, {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      }), "aG", {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      }),
      child("ct-email", text("ct-email", "hello@studionorth.co", {
        step: "mono0",
        fg: "ink-40",
        align: "center"
      }), "aV", {
        step: "mono0",
        fg: "ink-40",
        align: "center"
      }, Role.RNote)
    ], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "bD", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    child("footer", text("footer", "(c) 2025 Studio North", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }), "nb", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }, Role.RNote)
  ];
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildMerge() {
  const spkTy = tyRec([
    {
      name: "key",
      ty: tyStr
    },
    {
      name: "name",
      ty: tyStr
    },
    {
      name: "role",
      ty: tyStr
    },
    {
      name: "talk",
      ty: tyStr
    }
  ]);
  const cells = [cell("speakers", tyList(spkTy), list(spkTy, [
    rec({
      key: str("s0"),
      name: str("Dr. Sarah Chen"),
      role: str("CTO, Meridian Labs"),
      talk: str("The Future of Typed Systems")
    }),
    rec({
      key: str("s1"),
      name: str("Alex Rivera"),
      role: str("Founder, Northwind"),
      talk: str("Building for the Long Term")
    }),
    rec({
      key: str("s2"),
      name: str("Maya Patel"),
      role: str("Principal Eng, Scale"),
      talk: str("Edge Computing at Scale")
    }),
    rec({
      key: str("s3"),
      name: str("James Okonkwo"),
      role: str("Design Lead, Studio"),
      talk: str("Designing with Constraints")
    }),
    rec({
      key: str("s4"),
      name: str("Lin Zhang"),
      role: str("VP Eng, Platform"),
      talk: str("Zero to Million Users")
    }),
    rec({
      key: str("s5"),
      name: str("Eva Muller"),
      role: str("Research Director"),
      talk: str("AI-Assisted Development")
    })
  ]))];
  const edges = [
    edge({
      kind: 1,
      name: "name"
    }, { kind: 0 }, "spk-name", Slot.SText),
    edge({
      kind: 1,
      name: "role"
    }, { kind: 0 }, "spk-role", Slot.SText),
    edge({
      kind: 1,
      name: "talk"
    }, { kind: 0 }, "spk-talk", Slot.SText)
  ];
  const kids = [
    child("hero", stack("hero", Dir.DV, SpaceRank.Within, [
      child("hero-title", text("hero-title", "Merge 2025", {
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
      child("hero-tag", text("hero-tag", "The conference for builders who ship", {
        step: "1",
        fg: "ink-50",
        align: "center"
      }), "aG", {
        step: "1",
        fg: "ink-50",
        align: "center"
      }, Role.RBody),
      child("hero-meta", text("hero-meta", "Mar 15-17 - San Francisco - 500 attendees", {
        step: "mono0",
        fg: "ink-40",
        align: "center"
      }), "aV", {
        step: "mono0",
        fg: "ink-40",
        align: "center"
      }, Role.RNote),
      child("hero-cta", button("hero-cta", "Register Now - $299", {
        kind: 0,
        cell: "reg",
        to: str("clicked")
      }, {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      }), "bC", {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      })
    ], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "a0", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    section("spk-section", SpaceRank.Between, [
      child("spk-label", text("spk-label", "Speakers", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }), "a0", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        align: "center",
        label: true
      }, Role.RNote),
      child("spk-head", text("spk-head", "Learn from the best", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }), "aG", {
        step: "3",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }, Role.RSub),
      child("spk-grid", each("spk-grid", "speakers", [child("spk-card", stack("spk-card", Dir.DV, SpaceRank.Within, [
        child("spk-name", text("spk-name", "", {
          step: "1",
          fg: "ink-100",
          weight: "700"
        }), "a0", {
          step: "1",
          fg: "ink-100",
          weight: "700"
        }),
        child("spk-role", text("spk-role", "", {
          step: "mono0",
          fg: "ink-50"
        }), "aG", {
          step: "mono0",
          fg: "ink-50"
        }, Role.RNote),
        child("spk-talk", text("spk-talk", "", {
          step: "0",
          fg: "ink-60"
        }), "aV", {
          step: "0",
          fg: "ink-60"
        }, Role.RBody)
      ], {
        pad: SpaceRank.Within,
        border: "default",
        radius: "xl"
      }), "a0", {
        pad: SpaceRank.Within,
        border: "default",
        radius: "xl"
      }, Role.RItem)], { pad: SpaceRank.Between }), "aV", { pad: SpaceRank.Between })
    ]),
    child("sched-section", stack("sched-section", Dir.DV, SpaceRank.Within, [child("sched-head", text("sched-head", "Three days of talks, workshops, networking", {
      step: "2",
      fg: "ink-100",
      weight: "700",
      align: "center"
    }), "a0", {
      step: "2",
      fg: "ink-100",
      weight: "700",
      align: "center"
    }, Role.RSub), child("sched-sub", text("sched-sub", "Full schedule announced February 1", {
      step: "0",
      fg: "ink-50",
      align: "center"
    }), "aG", {
      step: "0",
      fg: "ink-50",
      align: "center"
    }, Role.RBody)], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "bC", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    child("footer", text("footer", "mergeconf.io - @mergeconf - #merge2025", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }), "nb", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }, Role.RNote)
  ];
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildMove() {
  const clsTy = tyRec([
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
    },
    {
      name: "inst",
      ty: tyStr
    }
  ]);
  const cells = [cell("classes", tyList(clsTy), list(clsTy, [
    rec({
      key: str("c0"),
      name: str("Vinyasa Flow"),
      time: str("Mon 6:00 AM"),
      inst: str("Sarah K.")
    }),
    rec({
      key: str("c1"),
      name: str("HIIT Express"),
      time: str("Mon 7:30 AM"),
      inst: str("Mike R.")
    }),
    rec({
      key: str("c2"),
      name: str("Power Yoga"),
      time: str("Tue 9:00 AM"),
      inst: str("Lena P.")
    }),
    rec({
      key: str("c3"),
      name: str("Strength"),
      time: str("Wed 6:00 AM"),
      inst: str("James T.")
    }),
    rec({
      key: str("c4"),
      name: str("Pilates Mat"),
      time: str("Wed 10:30 AM"),
      inst: str("Ana M.")
    }),
    rec({
      key: str("c5"),
      name: str("Boxing"),
      time: str("Thu 7:00 AM"),
      inst: str("Devon L.")
    }),
    rec({
      key: str("c6"),
      name: str("Spin Cycle"),
      time: str("Fri 6:30 AM"),
      inst: str("Chris B.")
    }),
    rec({
      key: str("c7"),
      name: str("Restorative"),
      time: str("Sat 10:00 AM"),
      inst: str("Lena P.")
    })
  ]))];
  const edges = [
    edge({
      kind: 1,
      name: "name"
    }, { kind: 0 }, "cls-name", Slot.SText),
    edge({
      kind: 1,
      name: "time"
    }, { kind: 0 }, "cls-time", Slot.SText),
    edge({
      kind: 1,
      name: "inst"
    }, { kind: 0 }, "cls-inst", Slot.SText)
  ];
  const kids = [
    child("hero", stack("hero", Dir.DV, SpaceRank.Within, [
      child("hero-title", text("hero-title", "Move", {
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
      child("hero-tag", text("hero-tag", "Move with purpose. Train with intention.", {
        step: "1",
        fg: "ink-50",
        align: "center"
      }), "aG", {
        step: "1",
        fg: "ink-50",
        align: "center"
      }, Role.RBody),
      child("hero-cta", button("hero-cta", "First Class Free", {
        kind: 0,
        cell: "trial",
        to: str("clicked")
      }, {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      }), "aV", {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      })
    ], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "a0", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    section("sched-section", SpaceRank.Between, [
      child("sched-label", text("sched-label", "Schedule", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        label: true
      }), "a0", {
        step: "0",
        fg: "ink-40",
        weight: "600",
        label: true
      }, Role.RNote),
      child("sched-head", text("sched-head", "This week's classes", {
        step: "3",
        fg: "ink-100",
        weight: "700"
      }), "aG", {
        step: "3",
        fg: "ink-100",
        weight: "700"
      }, Role.RSub),
      child("sched-list", each("sched-list", "classes", [child("cls-row", stack("cls-row", Dir.DH, SpaceRank.Between, [child("cls-left", stack("cls-left", Dir.DV, SpaceRank.Micro, [child("cls-name", text("cls-name", "", {
        step: "1",
        fg: "ink-100",
        weight: "700"
      }), "a0", {
        step: "1",
        fg: "ink-100",
        weight: "700"
      }), child("cls-inst", text("cls-inst", "", {
        step: "mono0",
        fg: "ink-50"
      }), "aG", {
        step: "mono0",
        fg: "ink-50"
      }, Role.RNote)]), "a0"), child("cls-time", text("cls-time", "", {
        step: "mono0",
        fg: "ink-60",
        align: "right"
      }), "aV", {
        step: "mono0",
        fg: "ink-60",
        align: "right"
      })], {
        pad: SpaceRank.Within,
        border: "default",
        radius: "lg"
      }), "a0", {
        pad: SpaceRank.Within,
        border: "default",
        radius: "lg"
      }, Role.RItem)], { pad: SpaceRank.Within }), "aV", { pad: SpaceRank.Within })
    ]),
    child("mem-section", stack("mem-section", Dir.DV, SpaceRank.Within, [
      child("mem-head", text("mem-head", "Membership", {
        step: "2",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }), "a0", {
        step: "2",
        fg: "ink-100",
        weight: "700",
        align: "center"
      }, Role.RSub),
      child("mem-row", stack("mem-row", Dir.DH, SpaceRank.Between, [
        child("mem-1", text("mem-1", "Drop-in / $25", {
          step: "1",
          fg: "ink-70",
          weight: "600"
        }), "a0", {
          step: "1",
          fg: "ink-70",
          weight: "600"
        }),
        child("mem-2", text("mem-2", "Monthly / $149", {
          step: "1",
          fg: "ink-70",
          weight: "600"
        }), "aG", {
          step: "1",
          fg: "ink-70",
          weight: "600"
        }),
        child("mem-3", text("mem-3", "Annual / $1299", {
          step: "1",
          fg: "ink-70",
          weight: "600"
        }), "aV", {
          step: "1",
          fg: "ink-70",
          weight: "600"
        })
      ], { pad: SpaceRank.Within }), "aG", { pad: SpaceRank.Within }),
      child("mem-btn", button("mem-btn", "Join Now", {
        kind: 0,
        cell: "join",
        to: str("clicked")
      }, {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      }), "aV", {
        bg: "ink-100",
        fg: "ink-10",
        pad: SpaceRank.Within,
        radius: "lg",
        weight: "600"
      })
    ], {
      pad: SpaceRank.Sections,
      align: "center"
    }), "bC", {
      pad: SpaceRank.Sections,
      align: "center"
    }),
    child("footer", text("footer", "move.studio - hello@move.studio - 456 Fitness Ave", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }), "nb", {
      step: "mono0",
      fg: "ink-30",
      align: "center"
    }, Role.RNote)
  ];
  const root = stack("site", Dir.DV, SpaceRank.Between, kids, {
    bg: "paper-10",
    measure: "text"
  });
  return app(cells, edges, root);
}
function buildNorthwind() {
  const metricTy = tyRec([
    {
      name: "label",
      ty: tyStr
    },
    {
      name: "value",
      ty: tyStr
    },
    {
      name: "delta",
      ty: tyStr
    },
    {
      name: "trend",
      ty: tyStr
    }
  ]);
  const customerTy = tyRec([
    {
      name: "id",
      ty: tyStr
    },
    {
      name: "company",
      ty: tyStr
    },
    {
      name: "contact",
      ty: tyStr
    },
    {
      name: "mrr",
      ty: tyStr
    },
    {
      name: "status",
      ty: tyStr
    },
    {
      name: "since",
      ty: tyStr
    }
  ]);
  const cells = [
    cell("metrics", tyList(metricTy), list(metricTy, [
      rec({
        label: str("MRR"),
        value: str("$284K"),
        delta: str("+12.4%"),
        trend: str("up")
      }),
      rec({
        label: str("Customers"),
        value: str("1,284"),
        delta: str("+38"),
        trend: str("up")
      }),
      rec({
        label: str("Churn"),
        value: str("2.1%"),
        delta: str("-0.4%"),
        trend: str("up")
      }),
      rec({
        label: str("NPS"),
        value: str("62"),
        delta: str("flat"),
        trend: str("flat")
      })
    ])),
    cell("customers", tyList(customerTy), list(customerTy, [
      rec({
        id: str("c0"),
        company: str("Acme Corp"),
        contact: str("W. Coyote"),
        mrr: str("$4,200"),
        status: str("Active"),
        since: str("2023-01")
      }),
      rec({
        id: str("c1"),
        company: str("Globex"),
        contact: str("D. Smith"),
        mrr: str("$3,800"),
        status: str("Active"),
        since: str("2023-03")
      }),
      rec({
        id: str("c2"),
        company: str("Initech"),
        contact: str("P. Gibbons"),
        mrr: str("$2,100"),
        status: str("At risk"),
        since: str("2022-11")
      }),
      rec({
        id: str("c3"),
        company: str("Umbrella"),
        contact: str("A. Wesker"),
        mrr: str("$5,600"),
        status: str("Active"),
        since: str("2021-06")
      }),
      rec({
        id: str("c4"),
        company: str("Stark Ind"),
        contact: str("P. Stark"),
        mrr: str("$8,400"),
        status: str("Active"),
        since: str("2020-09")
      }),
      rec({
        id: str("c5"),
        company: str("Wayne Ent"),
        contact: str("B. Wayne"),
        mrr: str("$6,100"),
        status: str("Active"),
        since: str("2021-02")
      }),
      rec({
        id: str("c6"),
        company: str("Cyberdyne"),
        contact: str("M. Connor"),
        mrr: str("$1,400"),
        status: str("Churned"),
        since: str("2022-04")
      }),
      rec({
        id: str("c7"),
        company: str("Soylent"),
        contact: str("D. Johnson"),
        mrr: str("$2,900"),
        status: str("Active"),
        since: str("2023-07")
      })
    ])),
    cell("selected", tyRec([
      {
        name: "company",
        ty: tyStr
      },
      {
        name: "contact",
        ty: tyStr
      },
      {
        name: "mrr",
        ty: tyStr
      },
      {
        name: "status",
        ty: tyStr
      },
      {
        name: "since",
        ty: tyStr
      }
    ]), rec({
      company: str("Stark Ind"),
      contact: str("P. Stark"),
      mrr: str("$8,400"),
      status: str("Active"),
      since: str("2020-09")
    }))
  ];
  const edges = [
    edge({
      kind: 1,
      name: "label"
    }, { kind: 0 }, "m-label", Slot.SText),
    edge({
      kind: 1,
      name: "value"
    }, { kind: 0 }, "m-value", Slot.SText),
    edge({
      kind: 1,
      name: "delta"
    }, { kind: 0 }, "m-delta", Slot.SText)
  ];
  const kids = [
    child("topbar", stack("topbar", Dir.DH, SpaceRank.Between, [child("top-title", text("top-title", "Northwind", {
      step: "2",
      fg: "ink-100",
      weight: "700"
    }), "a0", {
      step: "2",
      fg: "ink-100",
      weight: "700"
    }, Role.RHead), child("top-actions", stack("top-actions", Dir.DH, SpaceRank.Within, [child("top-sub", text("top-sub", "Customer dashboard", {
      step: "0",
      fg: "ink-50"
    }), "a0", {
      step: "0",
      fg: "ink-50"
    }, Role.RNote), child("top-btn", button("top-btn", "New customer", {
      kind: 0,
      cell: "add",
      to: str("clicked")
    }, {
      bg: "ink-100",
      fg: "ink-10",
      pad: SpaceRank.Within,
      radius: "md",
      weight: "600"
    }), "aG", {
      bg: "ink-100",
      fg: "ink-10",
      pad: SpaceRank.Within,
      radius: "md",
      weight: "600"
    })]), "aG")]), "a0", { pad: SpaceRank.Between }),
    child("kpi-row", stack("kpi-row", Dir.DH, SpaceRank.Within, [
      child("k-mrr", metric("k-mrr", "MRR", "$284K", {
        pad: SpaceRank.GroupPad,
        border: "default",
        radius: "lg"
      }, "+12.4%", "up"), "a0", {
        pad: SpaceRank.GroupPad,
        border: "default",
        radius: "lg"
      }, Role.RItem),
      child("k-customers", metric("k-customers", "Customers", "1,284", {
        pad: SpaceRank.GroupPad,
        border: "default",
        radius: "lg"
      }, "+38", "up"), "aG", {
        pad: SpaceRank.GroupPad,
        border: "default",
        radius: "lg"
      }, Role.RItem),
      child("k-churn", metric("k-churn", "Churn", "2.1%", {
        pad: SpaceRank.GroupPad,
        border: "default",
        radius: "lg"
      }, "-0.4%", "up"), "aV", {
        pad: SpaceRank.GroupPad,
        border: "default",
        radius: "lg"
      }, Role.RItem),
      child("k-nps", metric("k-nps", "NPS", "62", {
        pad: SpaceRank.GroupPad,
        border: "default",
        radius: "lg"
      }, "\u2014", "flat"), "bD", {
        pad: SpaceRank.GroupPad,
        border: "default",
        radius: "lg"
      }, Role.RItem)
    ], {}), "a0", {}),
    child("main", stack("main", Dir.DH, SpaceRank.Within, [child("table-wrap", stack("table-wrap", Dir.DV, SpaceRank.Within, [child("table-label", text("table-label", "Customers", {
      step: "1",
      fg: "ink-100",
      weight: "700"
    }), "a0", {
      step: "1",
      fg: "ink-100",
      weight: "700"
    }, Role.RSub), child("cust-table", table("cust-table", "customers", [
      {
        field: "company",
        label: "Company"
      },
      {
        field: "contact",
        label: "Contact"
      },
      {
        field: "mrr",
        label: "MRR",
        align: "right"
      },
      {
        field: "status",
        label: "Status"
      },
      {
        field: "since",
        label: "Since"
      }
    ], {
      radius: "lg",
      border: "default"
    }), "aG", {
      radius: "lg",
      border: "default"
    })], {}), "a0", {}), child("detail-wrap", stack("detail-wrap", Dir.DV, SpaceRank.Within, [child("detail-label", text("detail-label", "Details", {
      step: "1",
      fg: "ink-100",
      weight: "700"
    }), "a0", {
      step: "1",
      fg: "ink-100",
      weight: "700"
    }, Role.RSub), child("cust-sheet", sheet("cust-sheet", "selected", [
      {
        field: "company",
        label: "Company"
      },
      {
        field: "contact",
        label: "Contact"
      },
      {
        field: "mrr",
        label: "MRR"
      },
      {
        field: "status",
        label: "Status"
      },
      {
        field: "since",
        label: "Customer since"
      }
    ], {
      radius: "lg",
      border: "default"
    }), "aG", {
      radius: "lg",
      border: "default"
    })], {}), "aG", {})], {}), "aV", {})
  ];
  const root = stack("site", Dir.DV, SpaceRank.Within, kids, { bg: "paper-20" });
  return app(cells, edges, root);
}
var demos = [
  {
    id: "axiom",
    name: "Axiom",
    archetype: "Reference",
    description: "Every pixel intentional. The full substrate.",
    intent: "a product studio called Axiom with typed IR compile-time fold edge wiring",
    build: buildAxiom
  },
  {
    id: "pulse",
    name: "Pulse",
    archetype: "SaaS",
    description: "Type a sentence. Get a page.",
    intent: "a saas called Pulse with typed IR one-page deploy BYOK",
    build: buildPulse
  },
  {
    id: "marios",
    name: "Marios",
    archetype: "Restaurant",
    description: "Wood-fired Italian - Est. 1987",
    intent: "a restaurant called Marios with pizza pasta salad and steak",
    build: buildMarios
  },
  {
    id: "goods",
    name: "Goods",
    archetype: "E-commerce",
    description: "Curated essentials for everyday life",
    intent: "a shop called Goods with t-shirt hoodie cap mug poster",
    build: buildGoods
  },
  {
    id: "studio-north",
    name: "Studio North",
    archetype: "Portfolio",
    description: "Design and software, made in one place",
    intent: "a portfolio for Studio North with branding web app editorial",
    build: buildStudioNorth
  },
  {
    id: "merge",
    name: "Merge 2025",
    archetype: "Event",
    description: "The conference for builders who ship",
    intent: "a event called Merge 2025 with workshops talks networking",
    build: buildMerge
  },
  {
    id: "move",
    name: "Move",
    archetype: "Fitness",
    description: "Move with purpose. Train with intention.",
    intent: "a fitness studio called Move with yoga HIIT strength pilates",
    build: buildMove
  },
  {
    id: "northwind",
    name: "Northwind",
    archetype: "B2B Dashboard",
    description: "Customer dashboard \u2014 KPIs, table, detail panel",
    intent: "a b2b customer dashboard with metrics a sortable table and a detail panel",
    build: buildNorthwind
  }
];
function getDemo(id) {
  return demos.find((d) => d.id === id);
}
demos.find((d) => d.id === "axiom");
demos.filter((d) => d.id !== "axiom");
var EACH_GRID_COLS = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6";
var STEP_CLASSES = {
  "-2": "text-xs leading-tight",
  "-1": "text-xs sm:text-sm leading-snug",
  "0": "text-sm sm:text-base leading-normal",
  "1": "text-base sm:text-lg leading-relaxed",
  "2": "text-lg sm:text-xl md:text-2xl leading-relaxed",
  "3": "text-xl sm:text-2xl md:text-3xl leading-tight",
  "4": "text-2xl sm:text-3xl md:text-4xl leading-tight",
  "5": "text-3xl sm:text-4xl md:text-5xl leading-none",
  mono0: "text-xs sm:text-sm font-mono leading-snug",
  mono1: "text-sm sm:text-base font-mono leading-normal"
};
var FG_CLASSES = {
  "ink-10": "text-ink-10",
  "ink-20": "text-ink-20",
  "ink-30": "text-ink-30",
  "ink-40": "text-ink-40",
  "ink-50": "text-ink-50",
  "ink-60": "text-ink-60",
  "ink-70": "text-ink-70",
  "ink-80": "text-ink-80",
  "ink-90": "text-ink-90",
  "ink-100": "text-ink-100",
  accent: "text-accent"
};
var BG_CLASSES = {
  "paper-10": "bg-paper-10",
  "paper-20": "bg-paper-20",
  "paper-30": "bg-paper-30",
  "ink-100": "bg-ink-100",
  "ink-90": "bg-ink-90",
  accent: "bg-accent",
  "accent-surface": "bg-accent-surface",
  "status-success": "bg-status-success",
  "status-success-surface": "bg-status-success-surface",
  "status-warning": "bg-status-warning",
  "status-warning-surface": "bg-status-warning-surface",
  "status-danger": "bg-status-danger",
  "status-danger-surface": "bg-status-danger-surface",
  "status-info": "bg-status-info",
  "status-info-surface": "bg-status-info-surface"
};
var PAD_CLASSES = {
  [SpaceRank.Micro]: "p-1",
  [SpaceRank.Inline]: "px-3 py-2",
  [SpaceRank.Within]: "p-3 sm:p-4",
  [SpaceRank.GroupPad]: "p-4 sm:p-6",
  [SpaceRank.Between]: "p-4 sm:p-6 lg:p-8",
  [SpaceRank.Sections]: "py-8 px-4 sm:py-12 sm:px-6 md:py-16",
  [SpaceRank.Page]: "p-4 sm:p-8 md:p-12 lg:p-16"
};
var WEIGHT_CLASSES = {
  "400": "font-normal",
  "500": "font-medium",
  "600": "font-semibold",
  "700": "font-bold",
  "800": "font-extrabold"
};
var ALIGN_CLASSES = {
  left: "text-left",
  center: "text-center",
  right: "text-right"
};
var RADIUS_CLASSES = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full"
};
var SHADOW_CLASSES = {
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg"
};
var BORDER_CLASSES = {
  default: "border border-default",
  strong: "border border-strong",
  none: "border-0"
};
function styleToClasses(style) {
  if (!style) return [];
  const classes = [];
  if (style.step && STEP_CLASSES[style.step]) classes.push(STEP_CLASSES[style.step]);
  if (style.fg) classes.push(FG_CLASSES[style.fg]);
  if (style.bg) classes.push(BG_CLASSES[style.bg]);
  if (style.pad !== void 0 && PAD_CLASSES[style.pad]) classes.push(PAD_CLASSES[style.pad]);
  if (style.weight && WEIGHT_CLASSES[style.weight]) classes.push(WEIGHT_CLASSES[style.weight]);
  if (style.align && ALIGN_CLASSES[style.align]) classes.push(ALIGN_CLASSES[style.align]);
  if (style.radius) classes.push(RADIUS_CLASSES[style.radius]);
  if (style.family === "mono") classes.push("font-mono");
  if (style.shadow) classes.push(SHADOW_CLASSES[style.shadow]);
  if (style.border) classes.push(BORDER_CLASSES[style.border]);
  if (style.label) classes.push("v-label");
  if (style.media) classes.push("v-media");
  if (style.measure === "text") classes.push("max-w-prose w-full mx-auto");
  if (style.track) classes.push(`tracking-${style.track}`);
  return classes;
}
function roleToTag(role) {
  switch (role) {
    case Role.RHead:
      return "h1";
    case Role.RSub:
      return "h2";
    case Role.RBody:
      return "p";
    case Role.RNote:
      return "span";
    case Role.RNav:
      return "nav";
    case Role.RItem:
      return "div";
    case Role.RMedia:
      return "figure";
    case Role.RVal:
      return "data";
    default:
      return "div";
  }
}
function nodeKindToClasses(k) {
  switch (k.kind) {
    case NodeKind.NStack: {
      const gap = gapToClass(k.gap);
      if (k.dir === Dir.DH) return ["flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center", gap];
      return ["flex flex-col", gap];
    }
    case NodeKind.NGrid:
      return ["grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3", gapToClass(k.gap)];
    case NodeKind.NEach:
      return [EACH_GRID_COLS];
    case NodeKind.NScreen:
      return ["min-h-[60vh]"];
    case NodeKind.NTable:
      return ["w-full overflow-x-auto"];
    case NodeKind.NMetric:
      return ["flex flex-col gap-1"];
    case NodeKind.NSheet:
      return ["flex flex-col"];
    default:
      return [];
  }
}
function gapToClass(gap) {
  if (gap === void 0) return "gap-4";
  switch (gap) {
    case SpaceRank.Micro:
      return "gap-1";
    case SpaceRank.Inline:
      return "gap-2";
    case SpaceRank.Within:
      return "gap-3";
    case SpaceRank.GroupPad:
      return "gap-4";
    case SpaceRank.Between:
      return "gap-6";
    case SpaceRank.Sections:
      return "gap-12";
    case SpaceRank.Page:
      return "gap-16";
  }
}
var _ValoricNodeComponent;
var _c0 = (a0) => ["v-button", ...a0];
var _c1 = (a0, a1) => [
  "v-node",
  "v-stack",
  ...a0,
  ...a1
];
var _c2 = (a0, a1, a2, a3) => ({
  id: a0,
  k: a1,
  style: a2,
  role: a3
});
var _c3 = (a0, a1) => [
  "v-node",
  "v-grid",
  ...a0,
  ...a1
];
var _c4 = (a0, a1) => [
  "v-node",
  "v-each",
  ...a0,
  ...a1
];
var _c5 = (a0, a1) => [
  "v-node",
  "v-screen",
  ...a0,
  ...a1
];
var _c6 = (a0) => ["v-node", ...a0];
var _c7 = (a0) => [
  "v-node",
  "v-table",
  ...a0
];
var _c8 = (a0) => [
  "v-node",
  "v-metric",
  ...a0
];
var _c9 = (a0) => [
  "v-node",
  "v-sheet",
  ...a0
];
function ValoricNodeComponent_ng_container_0_span_2_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 6);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __advance();
    __textInterpolate(ctx_r1.kindLabel());
  }
}
function ValoricNodeComponent_ng_container_0_ng_container_3_Template(rf, ctx) {
  if (rf & 1) __elementContainer(0);
}
function ValoricNodeComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = __getCurrentView();
    __elementContainerStart(0);
    __elementStart(1, "div", 3);
    __listener("click", function ValoricNodeComponent_ng_container_0_Template_div_click_1_listener($event) {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.onSelect($event));
    })("mouseenter", function ValoricNodeComponent_ng_container_0_Template_div_mouseenter_1_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.onHover());
    })("mouseleave", function ValoricNodeComponent_ng_container_0_Template_div_mouseleave_1_listener() {
      __restoreView(_r1);
      const ctx_r1 = __nextContext();
      return __resetView(ctx_r1.onUnhover());
    });
    __template(2, ValoricNodeComponent_ng_container_0_span_2_Template, 2, 1, "span", 4)(3, ValoricNodeComponent_ng_container_0_ng_container_3_Template, 1, 0, "ng-container", 5);
    __elementEnd();
    __elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    const nodeTpl_r3 = __reference(4);
    __advance();
    __classProp("v-selected", ctx_r1.isSelected())("v-hovered", ctx_r1.isHovered() && !ctx_r1.isSelected());
    __advance();
    __property("ngIf", ctx_r1.isSelected());
    __advance();
    __property("ngTemplateOutlet", nodeTpl_r3);
  }
}
function ValoricNodeComponent_ng_template_1_ng_container_0_Template(rf, ctx) {
  if (rf & 1) __elementContainer(0);
}
function ValoricNodeComponent_ng_template_1_Template(rf, ctx) {
  if (rf & 1) __template(0, ValoricNodeComponent_ng_template_1_ng_container_0_Template, 1, 0, "ng-container", 5);
  if (rf & 2) {
    __nextContext();
    const nodeTpl_r3 = __reference(4);
    __property("ngTemplateOutlet", nodeTpl_r3);
  }
}
function ValoricNodeComponent_ng_template_3_ng_container_1_h1_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = __getCurrentView();
    __elementStart(0, "h1", 16);
    __listener("blur", function ValoricNodeComponent_ng_template_3_ng_container_1_h1_2_Template_h1_blur_0_listener($event) {
      __restoreView(_r4);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.onTextEdit($event));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __property("ngClass", ctx_r1.textClasses())("contentEditable", ctx_r1.editMode() && ctx_r1.isSelected());
    __attribute("data-role", ctx_r1.dataRole());
    __advance();
    __textInterpolate(ctx_r1.textContent());
  }
}
function ValoricNodeComponent_ng_template_3_ng_container_1_h2_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = __getCurrentView();
    __elementStart(0, "h2", 16);
    __listener("blur", function ValoricNodeComponent_ng_template_3_ng_container_1_h2_3_Template_h2_blur_0_listener($event) {
      __restoreView(_r5);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.onTextEdit($event));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __property("ngClass", ctx_r1.textClasses())("contentEditable", ctx_r1.editMode() && ctx_r1.isSelected());
    __attribute("data-role", ctx_r1.dataRole());
    __advance();
    __textInterpolate(ctx_r1.textContent());
  }
}
function ValoricNodeComponent_ng_template_3_ng_container_1_p_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = __getCurrentView();
    __elementStart(0, "p", 16);
    __listener("blur", function ValoricNodeComponent_ng_template_3_ng_container_1_p_4_Template_p_blur_0_listener($event) {
      __restoreView(_r6);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.onTextEdit($event));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __property("ngClass", ctx_r1.textClasses())("contentEditable", ctx_r1.editMode() && ctx_r1.isSelected());
    __attribute("data-role", ctx_r1.dataRole());
    __advance();
    __textInterpolate(ctx_r1.textContent());
  }
}
function ValoricNodeComponent_ng_template_3_ng_container_1_span_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = __getCurrentView();
    __elementStart(0, "span", 16);
    __listener("blur", function ValoricNodeComponent_ng_template_3_ng_container_1_span_5_Template_span_blur_0_listener($event) {
      __restoreView(_r7);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.onTextEdit($event));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __property("ngClass", ctx_r1.textClasses())("contentEditable", ctx_r1.editMode() && ctx_r1.isSelected());
    __attribute("data-role", ctx_r1.dataRole());
    __advance();
    __textInterpolate(ctx_r1.textContent());
  }
}
function ValoricNodeComponent_ng_template_3_ng_container_1_nav_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = __getCurrentView();
    __elementStart(0, "nav", 16);
    __listener("blur", function ValoricNodeComponent_ng_template_3_ng_container_1_nav_6_Template_nav_blur_0_listener($event) {
      __restoreView(_r8);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.onTextEdit($event));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __property("ngClass", ctx_r1.textClasses())("contentEditable", ctx_r1.editMode() && ctx_r1.isSelected());
    __attribute("data-role", ctx_r1.dataRole());
    __advance();
    __textInterpolate(ctx_r1.textContent());
  }
}
function ValoricNodeComponent_ng_template_3_ng_container_1_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = __getCurrentView();
    __elementStart(0, "div", 16);
    __listener("blur", function ValoricNodeComponent_ng_template_3_ng_container_1_div_7_Template_div_blur_0_listener($event) {
      __restoreView(_r9);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.onTextEdit($event));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __property("ngClass", ctx_r1.textClasses())("contentEditable", ctx_r1.editMode() && ctx_r1.isSelected());
    __attribute("data-role", ctx_r1.dataRole());
    __advance();
    __textInterpolate(ctx_r1.textContent());
  }
}
function ValoricNodeComponent_ng_template_3_ng_container_1_figure_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = __getCurrentView();
    __elementStart(0, "figure", 16);
    __listener("blur", function ValoricNodeComponent_ng_template_3_ng_container_1_figure_8_Template_figure_blur_0_listener($event) {
      __restoreView(_r10);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.onTextEdit($event));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __property("ngClass", ctx_r1.textClasses())("contentEditable", ctx_r1.editMode() && ctx_r1.isSelected());
    __attribute("data-role", ctx_r1.dataRole());
    __advance();
    __textInterpolate(ctx_r1.textContent());
  }
}
function ValoricNodeComponent_ng_template_3_ng_container_1_data_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = __getCurrentView();
    __elementStart(0, "data", 16);
    __listener("blur", function ValoricNodeComponent_ng_template_3_ng_container_1_data_9_Template_data_blur_0_listener($event) {
      __restoreView(_r11);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.onTextEdit($event));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __property("ngClass", ctx_r1.textClasses())("contentEditable", ctx_r1.editMode() && ctx_r1.isSelected());
    __attribute("data-role", ctx_r1.dataRole());
    __advance();
    __textInterpolate(ctx_r1.textContent());
  }
}
function ValoricNodeComponent_ng_template_3_ng_container_1_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = __getCurrentView();
    __elementStart(0, "div", 16);
    __listener("blur", function ValoricNodeComponent_ng_template_3_ng_container_1_div_10_Template_div_blur_0_listener($event) {
      __restoreView(_r12);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.onTextEdit($event));
    });
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __property("ngClass", ctx_r1.textClasses())("contentEditable", ctx_r1.editMode() && ctx_r1.isSelected());
    __attribute("data-role", ctx_r1.dataRole());
    __advance();
    __textInterpolate(ctx_r1.textContent());
  }
}
function ValoricNodeComponent_ng_template_3_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    __elementContainerStart(0)(1, 7);
    __template(2, ValoricNodeComponent_ng_template_3_ng_container_1_h1_2_Template, 2, 4, "h1", 14)(3, ValoricNodeComponent_ng_template_3_ng_container_1_h2_3_Template, 2, 4, "h2", 14)(4, ValoricNodeComponent_ng_template_3_ng_container_1_p_4_Template, 2, 4, "p", 14)(5, ValoricNodeComponent_ng_template_3_ng_container_1_span_5_Template, 2, 4, "span", 14)(6, ValoricNodeComponent_ng_template_3_ng_container_1_nav_6_Template, 2, 4, "nav", 14)(7, ValoricNodeComponent_ng_template_3_ng_container_1_div_7_Template, 2, 4, "div", 14)(8, ValoricNodeComponent_ng_template_3_ng_container_1_figure_8_Template, 2, 4, "figure", 14)(9, ValoricNodeComponent_ng_template_3_ng_container_1_data_9_Template, 2, 4, "data", 14)(10, ValoricNodeComponent_ng_template_3_ng_container_1_div_10_Template, 2, 4, "div", 15);
    __elementContainerEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __advance();
    __property("ngSwitch", ctx_r1.node().role);
    __advance();
    __property("ngSwitchCase", ctx_r1.Role.RHead);
    __advance();
    __property("ngSwitchCase", ctx_r1.Role.RSub);
    __advance();
    __property("ngSwitchCase", ctx_r1.Role.RBody);
    __advance();
    __property("ngSwitchCase", ctx_r1.Role.RNote);
    __advance();
    __property("ngSwitchCase", ctx_r1.Role.RNav);
    __advance();
    __property("ngSwitchCase", ctx_r1.Role.RItem);
    __advance();
    __property("ngSwitchCase", ctx_r1.Role.RMedia);
    __advance();
    __property("ngSwitchCase", ctx_r1.Role.RVal);
  }
}
function ValoricNodeComponent_ng_template_3_button_2_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "button", 17);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __property("ngClass", __pureFunction1(2, _c0, ctx_r1.styleClasses()));
    __advance();
    __textInterpolate(ctx_r1.labelContent());
  }
}
function ValoricNodeComponent_ng_template_3_input_3_Template(rf, ctx) {
  if (rf & 1) __element(0, "input", 18);
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __property("placeholder", ctx_r1.placeholder())("ngClass", ctx_r1.styleClasses());
  }
}
function ValoricNodeComponent_ng_template_3_img_4_Template(rf, ctx) {
  if (rf & 1) __element(0, "img", 19);
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __property("src", ctx_r1.imgSrc(), __sanitizeUrl)("alt", ctx_r1.imgAlt() || "Image")("ngClass", ctx_r1.styleClasses());
  }
}
function ValoricNodeComponent_ng_template_3_div_5_app_valoric_node_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = __getCurrentView();
    __elementStart(0, "app-valoric-node", 22);
    __listener("select", function ValoricNodeComponent_ng_template_3_div_5_app_valoric_node_1_Template_app_valoric_node_select_0_listener($event) {
      __restoreView(_r13);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.select.emit($event));
    })("hover", function ValoricNodeComponent_ng_template_3_div_5_app_valoric_node_1_Template_app_valoric_node_hover_0_listener($event) {
      __restoreView(_r13);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.hover.emit($event));
    })("textEdit", function ValoricNodeComponent_ng_template_3_div_5_app_valoric_node_1_Template_app_valoric_node_textEdit_0_listener($event) {
      __restoreView(_r13);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.textEdit.emit($event));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const c_r14 = ctx.$implicit;
    const ctx_r1 = __nextContext(3);
    __property("node", __pureFunction4(7, _c2, c_r14.id, c_r14.k, c_r14.style, c_r14.role))("rt", ctx_r1.rt())("editMode", ctx_r1.editMode())("selectedId", ctx_r1.selectedId())("hoveredId", ctx_r1.hoveredId())("nodeId", c_r14.id)("instancePrefix", ctx_r1.instancePrefix());
  }
}
function ValoricNodeComponent_ng_template_3_div_5_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 20);
    __template(1, ValoricNodeComponent_ng_template_3_div_5_app_valoric_node_1_Template, 1, 12, "app-valoric-node", 21);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __property("ngClass", __pureFunction2(3, _c1, ctx_r1.containerClasses(), ctx_r1.styleClasses()));
    __advance();
    __property("ngForOf", ctx_r1.children())("ngForTrackBy", ctx_r1.trackById);
  }
}
function ValoricNodeComponent_ng_template_3_div_6_app_valoric_node_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = __getCurrentView();
    __elementStart(0, "app-valoric-node", 22);
    __listener("select", function ValoricNodeComponent_ng_template_3_div_6_app_valoric_node_1_Template_app_valoric_node_select_0_listener($event) {
      __restoreView(_r15);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.select.emit($event));
    })("hover", function ValoricNodeComponent_ng_template_3_div_6_app_valoric_node_1_Template_app_valoric_node_hover_0_listener($event) {
      __restoreView(_r15);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.hover.emit($event));
    })("textEdit", function ValoricNodeComponent_ng_template_3_div_6_app_valoric_node_1_Template_app_valoric_node_textEdit_0_listener($event) {
      __restoreView(_r15);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.textEdit.emit($event));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const c_r16 = ctx.$implicit;
    const ctx_r1 = __nextContext(3);
    __property("node", __pureFunction4(7, _c2, c_r16.id, c_r16.k, c_r16.style, c_r16.role))("rt", ctx_r1.rt())("editMode", ctx_r1.editMode())("selectedId", ctx_r1.selectedId())("hoveredId", ctx_r1.hoveredId())("nodeId", c_r16.id)("instancePrefix", ctx_r1.instancePrefix());
  }
}
function ValoricNodeComponent_ng_template_3_div_6_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 20);
    __template(1, ValoricNodeComponent_ng_template_3_div_6_app_valoric_node_1_Template, 1, 12, "app-valoric-node", 21);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __property("ngClass", __pureFunction2(3, _c3, ctx_r1.containerClasses(), ctx_r1.styleClasses()));
    __advance();
    __property("ngForOf", ctx_r1.children())("ngForTrackBy", ctx_r1.trackById);
  }
}
function ValoricNodeComponent_ng_template_3_div_7_app_valoric_node_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = __getCurrentView();
    __elementStart(0, "app-valoric-node", 22);
    __listener("select", function ValoricNodeComponent_ng_template_3_div_7_app_valoric_node_1_Template_app_valoric_node_select_0_listener($event) {
      __restoreView(_r17);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.select.emit($event));
    })("hover", function ValoricNodeComponent_ng_template_3_div_7_app_valoric_node_1_Template_app_valoric_node_hover_0_listener($event) {
      __restoreView(_r17);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.hover.emit($event));
    })("textEdit", function ValoricNodeComponent_ng_template_3_div_7_app_valoric_node_1_Template_app_valoric_node_textEdit_0_listener($event) {
      __restoreView(_r17);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.textEdit.emit($event));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const i_r18 = ctx.index;
    const ctx_r1 = __nextContext(3);
    __property("node", ctx_r1.eachNode(i_r18))("rt", ctx_r1.rt())("editMode", ctx_r1.editMode())("selectedId", ctx_r1.selectedId())("hoveredId", ctx_r1.hoveredId())("nodeId", ctx_r1.eachNodeId(i_r18))("instancePrefix", ctx_r1.eachPrefix(i_r18));
  }
}
function ValoricNodeComponent_ng_template_3_div_7_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 20);
    __template(1, ValoricNodeComponent_ng_template_3_div_7_app_valoric_node_1_Template, 1, 7, "app-valoric-node", 21);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __property("ngClass", __pureFunction2(3, _c4, ctx_r1.containerClasses(), ctx_r1.styleClasses()));
    __advance();
    __property("ngForOf", ctx_r1.eachItems())("ngForTrackBy", ctx_r1.trackByIndex);
  }
}
function ValoricNodeComponent_ng_template_3_div_8_app_valoric_node_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = __getCurrentView();
    __elementStart(0, "app-valoric-node", 22);
    __listener("select", function ValoricNodeComponent_ng_template_3_div_8_app_valoric_node_1_Template_app_valoric_node_select_0_listener($event) {
      __restoreView(_r19);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.select.emit($event));
    })("hover", function ValoricNodeComponent_ng_template_3_div_8_app_valoric_node_1_Template_app_valoric_node_hover_0_listener($event) {
      __restoreView(_r19);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.hover.emit($event));
    })("textEdit", function ValoricNodeComponent_ng_template_3_div_8_app_valoric_node_1_Template_app_valoric_node_textEdit_0_listener($event) {
      __restoreView(_r19);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.textEdit.emit($event));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const c_r20 = ctx.$implicit;
    const ctx_r1 = __nextContext(3);
    __property("node", __pureFunction4(7, _c2, c_r20.id, c_r20.k, c_r20.style, c_r20.role))("rt", ctx_r1.rt())("editMode", ctx_r1.editMode())("selectedId", ctx_r1.selectedId())("hoveredId", ctx_r1.hoveredId())("nodeId", c_r20.id)("instancePrefix", ctx_r1.instancePrefix());
  }
}
function ValoricNodeComponent_ng_template_3_div_8_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 20);
    __template(1, ValoricNodeComponent_ng_template_3_div_8_app_valoric_node_1_Template, 1, 12, "app-valoric-node", 21);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __property("ngClass", __pureFunction2(3, _c5, ctx_r1.containerClasses(), ctx_r1.styleClasses()));
    __advance();
    __property("ngForOf", ctx_r1.children())("ngForTrackBy", ctx_r1.trackById);
  }
}
function ValoricNodeComponent_ng_template_3_div_9_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 20)(1, "span");
    __text(2);
    __elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __property("ngClass", __pureFunction1(2, _c6, ctx_r1.styleClasses()));
    __advance(2);
    __textInterpolate(ctx_r1.checkoutLabel());
  }
}
function ValoricNodeComponent_ng_template_3_div_10_th_4_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    __elementStart(0, "th");
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const col_r21 = ctx.$implicit;
    __styleProp("text-align", (_a = col_r21.align) != null ? _a : "left");
    __advance();
    __textInterpolate(col_r21.label);
  }
}
function ValoricNodeComponent_ng_template_3_div_10_tr_6_td_1_Template(rf, ctx) {
  var _a;
  if (rf & 1) {
    __elementStart(0, "td");
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const col_r22 = ctx.$implicit;
    const row_r23 = __nextContext().$implicit;
    const ctx_r1 = __nextContext(3);
    __styleProp("text-align", (_a = col_r22.align) != null ? _a : "left");
    __advance();
    __textInterpolate1(" ", row_r23.fields[col_r22.field] !== void 0 ? ctx_r1.valToStr(row_r23.fields[col_r22.field]) : "", " ");
  }
}
function ValoricNodeComponent_ng_template_3_div_10_tr_6_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "tr");
    __template(1, ValoricNodeComponent_ng_template_3_div_10_tr_6_td_1_Template, 2, 3, "td", 25);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __advance();
    __property("ngForOf", ctx_r1.columns())("ngForTrackBy", ctx_r1.trackByIndex);
  }
}
function ValoricNodeComponent_ng_template_3_div_10_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 20)(1, "table")(2, "thead")(3, "tr");
    __template(4, ValoricNodeComponent_ng_template_3_div_10_th_4_Template, 2, 3, "th", 23);
    __elementEnd()();
    __elementStart(5, "tbody");
    __template(6, ValoricNodeComponent_ng_template_3_div_10_tr_6_Template, 2, 2, "tr", 24);
    __elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __property("ngClass", __pureFunction1(4, _c7, ctx_r1.styleClasses()));
    __advance(4);
    __property("ngForOf", ctx_r1.columns());
    __advance(2);
    __property("ngForOf", ctx_r1.tableRows())("ngForTrackBy", ctx_r1.trackByIndex);
  }
}
function ValoricNodeComponent_ng_template_3_div_11_span_5_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "span", 29);
    __text(1);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(3);
    __property("ngClass", ctx_r1.metricTrend() === "up" ? "metric-up" : ctx_r1.metricTrend() === "down" ? "metric-down" : "");
    __advance();
    __textInterpolate(ctx_r1.metricDelta());
  }
}
function ValoricNodeComponent_ng_template_3_div_11_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 20)(1, "span", 26);
    __text(2);
    __elementEnd();
    __elementStart(3, "span", 27);
    __text(4);
    __elementEnd();
    __template(5, ValoricNodeComponent_ng_template_3_div_11_span_5_Template, 2, 2, "span", 28);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __property("ngClass", __pureFunction1(4, _c8, ctx_r1.styleClasses()));
    __advance(2);
    __textInterpolate(ctx_r1.metricLabel());
    __advance(2);
    __textInterpolate(ctx_r1.metricValue());
    __advance();
    __property("ngIf", ctx_r1.metricDelta() !== void 0);
  }
}
function ValoricNodeComponent_ng_template_3_div_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 31)(1, "span", 32);
    __text(2);
    __elementEnd();
    __elementStart(3, "span", 33);
    __text(4);
    __elementEnd()();
  }
  if (rf & 2) {
    const f_r24 = ctx.$implicit;
    const ctx_r1 = __nextContext(3);
    __advance(2);
    __textInterpolate(f_r24.label);
    __advance(2);
    __textInterpolate(ctx_r1.sheetFields()[f_r24.field] !== void 0 ? ctx_r1.valToStr(ctx_r1.sheetFields()[f_r24.field]) : "");
  }
}
function ValoricNodeComponent_ng_template_3_div_12_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 20);
    __template(1, ValoricNodeComponent_ng_template_3_div_12_div_1_Template, 5, 2, "div", 30);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __property("ngClass", __pureFunction1(3, _c9, ctx_r1.styleClasses()));
    __advance();
    __property("ngForOf", ctx_r1.sheetFieldList())("ngForTrackBy", ctx_r1.trackByIndex);
  }
}
function ValoricNodeComponent_ng_template_3_div_13_app_valoric_node_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = __getCurrentView();
    __elementStart(0, "app-valoric-node", 22);
    __listener("select", function ValoricNodeComponent_ng_template_3_div_13_app_valoric_node_1_Template_app_valoric_node_select_0_listener($event) {
      __restoreView(_r25);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.select.emit($event));
    })("hover", function ValoricNodeComponent_ng_template_3_div_13_app_valoric_node_1_Template_app_valoric_node_hover_0_listener($event) {
      __restoreView(_r25);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.hover.emit($event));
    })("textEdit", function ValoricNodeComponent_ng_template_3_div_13_app_valoric_node_1_Template_app_valoric_node_textEdit_0_listener($event) {
      __restoreView(_r25);
      const ctx_r1 = __nextContext(3);
      return __resetView(ctx_r1.textEdit.emit($event));
    });
    __elementEnd();
  }
  if (rf & 2) {
    const c_r26 = ctx.$implicit;
    const ctx_r1 = __nextContext(3);
    __property("node", __pureFunction4(7, _c2, c_r26.id, c_r26.k, c_r26.style, c_r26.role))("rt", ctx_r1.rt())("editMode", ctx_r1.editMode())("selectedId", ctx_r1.selectedId())("hoveredId", ctx_r1.hoveredId())("nodeId", c_r26.id)("instancePrefix", ctx_r1.instancePrefix());
  }
}
function ValoricNodeComponent_ng_template_3_div_13_Template(rf, ctx) {
  if (rf & 1) {
    __elementStart(0, "div", 20);
    __template(1, ValoricNodeComponent_ng_template_3_div_13_app_valoric_node_1_Template, 1, 12, "app-valoric-node", 21);
    __elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext(2);
    __property("ngClass", __pureFunction1(3, _c6, ctx_r1.styleClasses()));
    __advance();
    __property("ngForOf", ctx_r1.children())("ngForTrackBy", ctx_r1.trackById);
  }
}
function ValoricNodeComponent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    __elementContainerStart(0, 7);
    __template(1, ValoricNodeComponent_ng_template_3_ng_container_1_Template, 11, 9, "ng-container", 8)(2, ValoricNodeComponent_ng_template_3_button_2_Template, 2, 4, "button", 9)(3, ValoricNodeComponent_ng_template_3_input_3_Template, 1, 2, "input", 10)(4, ValoricNodeComponent_ng_template_3_img_4_Template, 1, 3, "img", 11)(5, ValoricNodeComponent_ng_template_3_div_5_Template, 2, 6, "div", 12)(6, ValoricNodeComponent_ng_template_3_div_6_Template, 2, 6, "div", 12)(7, ValoricNodeComponent_ng_template_3_div_7_Template, 2, 6, "div", 12)(8, ValoricNodeComponent_ng_template_3_div_8_Template, 2, 6, "div", 12)(9, ValoricNodeComponent_ng_template_3_div_9_Template, 3, 4, "div", 12)(10, ValoricNodeComponent_ng_template_3_div_10_Template, 7, 6, "div", 12)(11, ValoricNodeComponent_ng_template_3_div_11_Template, 6, 6, "div", 12)(12, ValoricNodeComponent_ng_template_3_div_12_Template, 2, 5, "div", 12)(13, ValoricNodeComponent_ng_template_3_div_13_Template, 2, 5, "div", 13);
    __elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = __nextContext();
    __property("ngSwitch", ctx_r1.k().kind);
    __advance();
    __property("ngSwitchCase", ctx_r1.NodeKind.NText);
    __advance();
    __property("ngSwitchCase", ctx_r1.NodeKind.NButton);
    __advance();
    __property("ngSwitchCase", ctx_r1.NodeKind.NInput);
    __advance();
    __property("ngSwitchCase", ctx_r1.NodeKind.NImg);
    __advance();
    __property("ngSwitchCase", ctx_r1.NodeKind.NStack);
    __advance();
    __property("ngSwitchCase", ctx_r1.NodeKind.NGrid);
    __advance();
    __property("ngSwitchCase", ctx_r1.NodeKind.NEach);
    __advance();
    __property("ngSwitchCase", ctx_r1.NodeKind.NScreen);
    __advance();
    __property("ngSwitchCase", ctx_r1.NodeKind.NCheckout);
    __advance();
    __property("ngSwitchCase", ctx_r1.NodeKind.NTable);
    __advance();
    __property("ngSwitchCase", ctx_r1.NodeKind.NMetric);
    __advance();
    __property("ngSwitchCase", ctx_r1.NodeKind.NSheet);
  }
}
var ValoricNodeComponent = class {
  constructor() {
    this.node = input$1.required(...[]);
    this.rt = input$1.required(...[]);
    this.editMode = input$1.required(...[]);
    this.selectedId = input$1(null, ...[]);
    this.hoveredId = input$1(null, ...[]);
    this.nodeId = input$1(...[]);
    this.instancePrefix = input$1(...[]);
    this.select = output();
    this.hover = output();
    this.textEdit = output();
    this.NodeKind = NodeKind;
    this.Role = Role;
    this.k = computed(() => this.node().k, ...[]);
    this.nid = computed(() => {
      var _a, _b;
      const prefix = this.instancePrefix();
      return prefix ? `${prefix}__${(_a = this.nodeId()) != null ? _a : "root"}` : (_b = this.nodeId()) != null ? _b : "root";
    }, ...[]);
    this.isSelected = computed(() => this.selectedId() === this.nodeId(), ...[]);
    this.isHovered = computed(() => this.hoveredId() === this.nodeId(), ...[]);
    this.styleClasses = computed(() => styleToClasses(this.node().style), ...[]);
    this.containerClasses = computed(() => nodeKindToClasses(this.k()), ...[]);
    this.textClasses = computed(() => ["v-text", ...styleToClasses(this.node().style)], ...[]);
    this.dataRole = computed(() => {
      const r = this.node().role;
      return r !== void 0 ? Role[r].toLowerCase() : void 0;
    }, ...[]);
    this.textContent = computed(() => {
      const fromSlot = resolveSlot(this.rt(), this.nid(), "text");
      if (fromSlot) return fromSlot;
      const k = this.k();
      if (k.kind === NodeKind.NText) return k.content;
      return "";
    }, ...[]);
    this.labelContent = computed(() => {
      const fromSlot = resolveSlot(this.rt(), this.nid(), "label");
      if (fromSlot) return fromSlot;
      const k = this.k();
      if (k.kind === NodeKind.NButton) return k.label;
      return "";
    }, ...[]);
    this.children = computed(() => {
      const k = this.k();
      switch (k.kind) {
        case NodeKind.NStack:
        case NodeKind.NEach:
        case NodeKind.NGrid:
        case NodeKind.NScreen:
          return k.kids;
        default:
          return [];
      }
    }, ...[]);
    this.eachItems = computed(() => {
      const k = this.k();
      if (k.kind !== NodeKind.NEach) return [];
      const cell2 = getCell(this.rt(), k.src);
      if (cell2.kind === ValKind.VList) return cell2.items;
      return [];
    }, ...[]);
    this.eachNode = (_i) => {
      var _a, _b;
      const c = this.children()[0];
      return {
        id: (_a = c == null ? void 0 : c.id) != null ? _a : "item",
        k: (_b = c == null ? void 0 : c.k) != null ? _b : {
          kind: NodeKind.NText,
          content: ""
        },
        style: c == null ? void 0 : c.style,
        role: c == null ? void 0 : c.role
      };
    };
    this.eachNodeId = (i) => {
      var _a, _b;
      const base = (_b = (_a = this.children()[0]) == null ? void 0 : _a.id) != null ? _b : "item";
      return this.editMode() ? `${base}__${i}` : base;
    };
    this.eachPrefix = (i) => `${this.nid()}__${i}`;
    this.tableRows = computed(() => {
      const k = this.k();
      if (k.kind !== NodeKind.NTable) return [];
      const cell2 = getCell(this.rt(), k.src);
      if (cell2.kind !== ValKind.VList) return [];
      return cell2.items.map((item) => item.kind === ValKind.VRec ? item : {
        kind: ValKind.VRec,
        fields: { value: item }
      });
    }, ...[]);
    this.metricValue = computed(() => {
      const k = this.k();
      if (k.kind !== NodeKind.NMetric) return "";
      return resolveSlot(this.rt(), this.nid(), "text") || k.value;
    }, ...[]);
    this.sheetFields = computed(() => {
      const k = this.k();
      if (k.kind !== NodeKind.NSheet) return {};
      const cell2 = getCell(this.rt(), k.src);
      if (cell2.kind !== ValKind.VRec) return {};
      return cell2.fields;
    }, ...[]);
    this.placeholder = computed(() => {
      const k = this.k();
      return k.kind === NodeKind.NInput ? k.placeholder : "";
    }, ...[]);
    this.imgSrc = computed(() => {
      const k = this.k();
      return k.kind === NodeKind.NImg ? k.src : "";
    }, ...[]);
    this.imgAlt = computed(() => {
      const k = this.k();
      return k.kind === NodeKind.NImg ? k.alt : "";
    }, ...[]);
    this.checkoutLabel = computed(() => {
      const k = this.k();
      return k.kind === NodeKind.NCheckout ? k.label : "";
    }, ...[]);
    this.columns = computed(() => {
      const k = this.k();
      return k.kind === NodeKind.NTable ? k.columns : [];
    }, ...[]);
    this.metricLabel = computed(() => {
      const k = this.k();
      return k.kind === NodeKind.NMetric ? k.label : "";
    }, ...[]);
    this.metricDelta = computed(() => {
      const k = this.k();
      return k.kind === NodeKind.NMetric ? k.delta : void 0;
    }, ...[]);
    this.metricTrend = computed(() => {
      const k = this.k();
      return k.kind === NodeKind.NMetric ? k.trend : void 0;
    }, ...[]);
    this.sheetFieldList = computed(() => {
      const k = this.k();
      return k.kind === NodeKind.NSheet ? k.fields : [];
    }, ...[]);
    this.kindLabel = computed(() => {
      const k = this.k();
      switch (k.kind) {
        case NodeKind.NText:
          return "Text";
        case NodeKind.NButton:
          return "Button";
        case NodeKind.NInput:
          return "Input";
        case NodeKind.NStack:
          return k.dir === 0 ? "Row" : "Column";
        case NodeKind.NGrid:
          return "Grid";
        case NodeKind.NEach:
          return "Repeat";
        case NodeKind.NImg:
          return "Image";
        case NodeKind.NScreen:
          return "Screen";
        case NodeKind.NCheckout:
          return "Checkout";
        default:
          return "Node";
      }
    }, ...[]);
  }
  onSelect(e) {
    var _a;
    if (!this.editMode()) return;
    e.stopPropagation();
    this.select.emit((_a = this.nodeId()) != null ? _a : "root");
  }
  onHover() {
    var _a;
    if (!this.editMode()) return;
    this.hover.emit((_a = this.nodeId()) != null ? _a : "root");
  }
  onUnhover() {
    if (!this.editMode()) return;
    this.hover.emit(null);
  }
  onTextEdit(event) {
    var _a;
    const text2 = (_a = event.target.textContent) != null ? _a : "";
    this.textEdit.emit({
      nodeId: this.nid(),
      text: text2
    });
  }
  roleTag(role) {
    return roleToTag(role != null ? role : Role.RNone);
  }
  trackById(_i, c) {
    return c.id;
  }
  trackByIndex(i) {
    return i;
  }
  valToStr(v) {
    return valToStr(v);
  }
};
_ValoricNodeComponent = ValoricNodeComponent;
_ValoricNodeComponent.\u0275fac = function ValoricNodeComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _ValoricNodeComponent)();
};
_ValoricNodeComponent.\u0275cmp = /* @__PURE__ */ __defineComponent({
  type: _ValoricNodeComponent,
  selectors: [["app-valoric-node"]],
  inputs: {
    node: [1, "node"],
    rt: [1, "rt"],
    editMode: [1, "editMode"],
    selectedId: [1, "selectedId"],
    hoveredId: [1, "hoveredId"],
    nodeId: [1, "nodeId"],
    instancePrefix: [1, "instancePrefix"]
  },
  outputs: {
    select: "select",
    hover: "hover",
    textEdit: "textEdit"
  },
  decls: 5,
  vars: 2,
  consts: [
    ["preview", ""],
    ["nodeTpl", ""],
    [
      4,
      "ngIf",
      "ngIfElse"
    ],
    [
      1,
      "v-selectable",
      3,
      "click",
      "mouseenter",
      "mouseleave"
    ],
    [
      "class",
      "v-select-tag",
      4,
      "ngIf"
    ],
    [4, "ngTemplateOutlet"],
    [1, "v-select-tag"],
    [3, "ngSwitch"],
    [4, "ngSwitchCase"],
    [
      "type",
      "button",
      3,
      "ngClass",
      4,
      "ngSwitchCase"
    ],
    [
      "class",
      "v-input",
      3,
      "placeholder",
      "ngClass",
      4,
      "ngSwitchCase"
    ],
    [
      3,
      "src",
      "alt",
      "ngClass",
      4,
      "ngSwitchCase"
    ],
    [
      3,
      "ngClass",
      4,
      "ngSwitchCase"
    ],
    [
      3,
      "ngClass",
      4,
      "ngSwitchDefault"
    ],
    [
      3,
      "ngClass",
      "contentEditable",
      "blur",
      4,
      "ngSwitchCase"
    ],
    [
      3,
      "ngClass",
      "contentEditable",
      "blur",
      4,
      "ngSwitchDefault"
    ],
    [
      3,
      "blur",
      "ngClass",
      "contentEditable"
    ],
    [
      "type",
      "button",
      3,
      "ngClass"
    ],
    [
      1,
      "v-input",
      3,
      "placeholder",
      "ngClass"
    ],
    [
      3,
      "src",
      "alt",
      "ngClass"
    ],
    [3, "ngClass"],
    [
      3,
      "node",
      "rt",
      "editMode",
      "selectedId",
      "hoveredId",
      "nodeId",
      "instancePrefix",
      "select",
      "hover",
      "textEdit",
      4,
      "ngFor",
      "ngForOf",
      "ngForTrackBy"
    ],
    [
      3,
      "select",
      "hover",
      "textEdit",
      "node",
      "rt",
      "editMode",
      "selectedId",
      "hoveredId",
      "nodeId",
      "instancePrefix"
    ],
    [
      3,
      "textAlign",
      4,
      "ngFor",
      "ngForOf"
    ],
    [
      4,
      "ngFor",
      "ngForOf",
      "ngForTrackBy"
    ],
    [
      3,
      "textAlign",
      4,
      "ngFor",
      "ngForOf",
      "ngForTrackBy"
    ],
    [1, "metric-label"],
    [1, "metric-value"],
    [
      "class",
      "metric-delta",
      3,
      "ngClass",
      4,
      "ngIf"
    ],
    [
      1,
      "metric-delta",
      3,
      "ngClass"
    ],
    [
      "class",
      "sheet-row",
      4,
      "ngFor",
      "ngForOf",
      "ngForTrackBy"
    ],
    [1, "sheet-row"],
    [1, "sheet-key"],
    [1, "sheet-val"]
  ],
  template: function ValoricNodeComponent_Template(rf, ctx) {
    if (rf & 1) __template(0, ValoricNodeComponent_ng_container_0_Template, 4, 6, "ng-container", 2)(1, ValoricNodeComponent_ng_template_1_Template, 1, 1, "ng-template", null, 0, __templateRefExtractor)(3, ValoricNodeComponent_ng_template_3_Template, 14, 13, "ng-template", null, 1, __templateRefExtractor);
    if (rf & 2) {
      const preview_r27 = __reference(2);
      __property("ngIf", ctx.editMode())("ngIfElse", preview_r27);
    }
  },
  dependencies: [
    _ValoricNodeComponent,
    CommonModule,
    NgClass,
    NgForOf,
    NgIf,
    NgTemplateOutlet,
    NgSwitch,
    NgSwitchCase,
    NgSwitchDefault
  ],
  encapsulation: 2
});

export { ValoricNodeComponent as V, demos as d, getDemo as g };
//# sourceMappingURL=valoric-node.component-NG3eMSFw.mjs.map
