import { t as tyRec, c as cell, l as list, r as rec, s as str, a as tyList, e as edge, b as Slot, d as child, S as SpaceRank, f as stack, g as text, R as Role, h as each, D as Dir, i as input, j as button, k as tyStr } from '../../_/ir.mjs';
import { d as defineEventHandler, r as readBody } from '../../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const LONGCAT_BASE = "https://api.longcat.ai/openai/v1";
const LONGCAT_MODEL = "LongCat-2.0";
const edit_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { app, instruction, selectedId } = body;
  if (!app || !instruction) {
    return { error: "Missing required fields: app, instruction" };
  }
  const apiKey = process.env.LONGCAT_API_KEY || "";
  if (!apiKey) {
    const result = applyRuleEdit(app, instruction);
    return { ...result, mode: "rule-based" };
  }
  try {
    const result = await callLlm(app, instruction, selectedId, apiKey);
    return { ...result, mode: "llm" };
  } catch {
    const result = applyRuleEdit(app, instruction);
    return { ...result, mode: "rule-based-fallback" };
  }
});
async function callLlm(app, instruction, selectedId, apiKey) {
  var _a, _b, _c;
  const systemPrompt = `You are a web page editor AI. You modify a structured IR (intermediate representation) of a web page.

The IR has:
- root: a stack node with kids (child entries)
- cells: data lists (menu items, products, features, etc.)
- edges: wiring from cells to text nodes

Available operations (respond with JSON):
- "addPricingSection" : adds a 3-tier pricing section
- "addTestimonialsSection" : adds testimonials with quotes
- "addFooterSection" : adds a footer with links
- "addContactSection" : adds a contact form
- "addFeaturesSection" : adds a features grid
- "addCTASection" : adds a call-to-action section
- "enhanceHero" : makes the hero text bigger/bolder
- "makeMinimal" : increases whitespace
- "makeSpacious" : adds more breathing room
- "makeBold" : bolder text weights
- "makeCompact" : tighter layout
- "removeSection" : params: { name: "hero" | "pricing" | ... }
- "addGenericSection" : params: { title: string, body: string }
- "changeHeroText" : params: { text: string }
- "changeColorScheme" : params: { scheme: "dark" | "warm" | "cool" }

Respond with ONLY a JSON object like: {"operation": "addPricingSection", "params": {}}
No markdown, no explanation, just JSON.`;
  const userMessage = `Current IR summary: ${summarizeApp(app)}
Selected node: ${selectedId || "none"}
User instruction: "${instruction}"

Return the operation JSON:`;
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
        { role: "user", content: userMessage }
      ],
      max_tokens: 200,
      temperature: 0.3
    })
  });
  if (!response.ok) throw new Error(`LLM error: ${response.status}`);
  const data = await response.json();
  const content = ((_c = (_b = (_a = data.choices) == null ? void 0 : _a[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) || '{"operation": "unknown"}';
  const parsed = parseLlmResponse(content);
  return executeOperation(app, parsed, instruction);
}
function parseLlmResponse(content) {
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return { operation: "unknown" };
  try {
    return JSON.parse(jsonMatch[0]);
  } catch {
    return { operation: "unknown" };
  }
}
function executeOperation(app, op, originalInstruction) {
  var _a, _b, _c, _d, _e;
  switch (op.operation) {
    case "addPricingSection":
      return addPricingSection(app);
    case "addTestimonialsSection":
      return addTestimonialsSection(app);
    case "addFooterSection":
      return addFooterSection(app);
    case "addContactSection":
      return addContactSection(app);
    case "addFeaturesSection":
      return addFeaturesSection(app);
    case "addCTASection":
      return addCTASection(app);
    case "enhanceHero":
      return enhanceHero(app);
    case "makeMinimal":
      return makeMinimal(app);
    case "makeSpacious":
      return makeSpacious(app);
    case "makeBold":
      return makeBold(app);
    case "makeCompact":
      return makeCompact(app);
    case "removeSection":
      return removeSection(app, ((_a = op.params) == null ? void 0 : _a.name) || "hero");
    case "addGenericSection":
      return addGenericSection(
        app,
        ((_b = op.params) == null ? void 0 : _b.title) || originalInstruction.slice(0, 60),
        ((_c = op.params) == null ? void 0 : _c.body) || originalInstruction
      );
    case "changeHeroText":
      return changeHeroText(app, ((_d = op.params) == null ? void 0 : _d.text) || "Welcome");
    case "changeColorScheme":
      return changeColorScheme(app, ((_e = op.params) == null ? void 0 : _e.scheme) || "dark");
    default:
      return addGenericSection(
        app,
        originalInstruction.slice(0, 60),
        originalInstruction
      );
  }
}
function summarizeApp(app) {
  const kidIds = getRootKids(app).map((k) => k.id).join(", ");
  const cells = app.cells.map((c) => c.id).join(", ");
  return `Sections: [${kidIds}]. Data cells: [${cells}]. Nodes: ${countNodes(app.root.k)}.`;
}
function countNodes(k) {
  let count = 1;
  if (k.kids) for (const kid of k.kids) count += countNodes(kid.k);
  return count;
}
function getRootKids(app) {
  const k = app.root.k;
  if (k.kind === 0) return k.kids;
  return [];
}
function rebuildRoot(currentApp, kids, cells, edges) {
  const rootK = currentApp.root.k;
  return {
    ...currentApp,
    root: { ...currentApp.root, k: { ...rootK, kids } },
    cells: cells || currentApp.cells,
    edges: edges || currentApp.edges
  };
}
function addPricingSection(currentApp) {
  const kids = getRootKids(currentApp);
  const priceTy = tyRec([
    { name: "key", ty: tyStr },
    { name: "tier", ty: tyStr },
    { name: "price", ty: tyStr },
    { name: "per", ty: tyStr },
    { name: "feat", ty: tyStr }
  ]);
  const cells = [
    ...currentApp.cells,
    cell(
      "pricing_data",
      tyList(priceTy),
      list(priceTy, [
        rec({
          key: str("p0"),
          tier: str("Starter"),
          price: str("0"),
          per: str("free"),
          feat: str("3 pages, 1 user")
        }),
        rec({
          key: str("p1"),
          tier: str("Pro"),
          price: str("29"),
          per: str("/mo"),
          feat: str("Unlimited, 5 users, API")
        }),
        rec({
          key: str("p2"),
          tier: str("Team"),
          price: str("99"),
          per: str("/mo"),
          feat: str("Everything, SSO, support")
        })
      ])
    )
  ];
  const edges = [
    ...currentApp.edges,
    edge({ kind: 1, name: "tier" }, { kind: 0 }, "price-tier", Slot.SText),
    edge({ kind: 1, name: "price" }, { kind: 0 }, "price-amt", Slot.SText),
    edge({ kind: 1, name: "per" }, { kind: 0 }, "price-per", Slot.SText),
    edge({ kind: 1, name: "feat" }, { kind: 0 }, "price-feat", Slot.SText)
  ];
  kids.push(
    child(
      "pricing-section",
      stack(
        "pricing-section",
        Dir.DV,
        SpaceRank.Between,
        [
          child(
            "price-label",
            text("price-label", "Pricing", {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            }),
            "a0",
            {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            },
            Role.RNote
          ),
          child(
            "price-head",
            text("price-head", "Simple, transparent pricing", {
              step: "3",
              fg: "ink-100",
              weight: "700",
              align: "center"
            }),
            "aG",
            { step: "3", fg: "ink-100", weight: "700", align: "center" },
            Role.RSub
          ),
          child(
            "price-grid",
            each(
              "price-grid",
              "pricing_data",
              [
                child(
                  "price-card",
                  stack(
                    "price-card",
                    Dir.DV,
                    SpaceRank.Within,
                    [
                      child(
                        "price-tier",
                        text("price-tier", "", {
                          step: "1",
                          fg: "ink-100",
                          weight: "700"
                        }),
                        "a0",
                        { step: "1", fg: "ink-100", weight: "700" }
                      ),
                      child(
                        "price-amt",
                        text("price-amt", "", {
                          step: "4",
                          fg: "ink-100",
                          weight: "800"
                        }),
                        "aG",
                        { step: "4", fg: "ink-100", weight: "800" }
                      ),
                      child(
                        "price-per",
                        text("price-per", "", { step: "0", fg: "ink-40" }),
                        "aV",
                        { step: "0", fg: "ink-40" },
                        Role.RNote
                      ),
                      child(
                        "price-feat",
                        text("price-feat", "", { step: "0", fg: "ink-50" }),
                        "bD",
                        { step: "0", fg: "ink-50" },
                        Role.RBody
                      )
                    ],
                    {
                      pad: SpaceRank.GroupPad,
                      border: "default",
                      radius: "xl"
                    }
                  ),
                  "a0",
                  {
                    pad: SpaceRank.GroupPad,
                    border: "default",
                    radius: "xl"
                  },
                  Role.RItem
                )
              ],
              { pad: SpaceRank.Between }
            ),
            "aV",
            { pad: SpaceRank.Between }
          )
        ],
        { pad: SpaceRank.Page }
      ),
      "aV",
      { pad: SpaceRank.Page }
    )
  );
  return {
    app: rebuildRoot(currentApp, kids, cells, edges),
    reply: "Added a pricing section with 3 tiers."
  };
}
function addTestimonialsSection(currentApp) {
  const kids = getRootKids(currentApp);
  const testTy = tyRec([
    { name: "key", ty: tyStr },
    { name: "quote", ty: tyStr },
    { name: "name", ty: tyStr },
    { name: "role", ty: tyStr }
  ]);
  const cells = [
    ...currentApp.cells,
    cell(
      "testimonials_data",
      tyList(testTy),
      list(testTy, [
        rec({
          key: str("t0"),
          quote: str(
            "This tool changed how we build pages. From idea to production in minutes."
          ),
          name: str("Sarah Chen"),
          role: str("CTO, Meridian")
        }),
        rec({
          key: str("t1"),
          quote: str(
            "The typed IR approach means no more broken layouts. Everything just works."
          ),
          name: str("Alex Rivera"),
          role: str("Founder, Northwind")
        }),
        rec({
          key: str("t2"),
          quote: str(
            "We replaced three tools with this. The conversational editing is incredible."
          ),
          name: str("Maya Patel"),
          role: str("Lead, Scale")
        })
      ])
    )
  ];
  const edges = [
    ...currentApp.edges,
    edge({ kind: 1, name: "quote" }, { kind: 0 }, "test-quote", Slot.SText),
    edge({ kind: 1, name: "name" }, { kind: 0 }, "test-name", Slot.SText),
    edge({ kind: 1, name: "role" }, { kind: 0 }, "test-role", Slot.SText)
  ];
  kids.push(
    child(
      "testimonials-section",
      stack(
        "testimonials-section",
        Dir.DV,
        SpaceRank.Between,
        [
          child(
            "test-label",
            text("test-label", "Testimonials", {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            }),
            "a0",
            {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            },
            Role.RNote
          ),
          child(
            "test-head",
            text("test-head", "What people are saying", {
              step: "3",
              fg: "ink-100",
              weight: "700",
              align: "center"
            }),
            "aG",
            { step: "3", fg: "ink-100", weight: "700", align: "center" },
            Role.RSub
          ),
          child(
            "test-grid",
            each(
              "test-grid",
              "testimonials_data",
              [
                child(
                  "test-card",
                  stack(
                    "test-card",
                    Dir.DV,
                    SpaceRank.Within,
                    [
                      child(
                        "test-quote",
                        text("test-quote", "", { step: "1", fg: "ink-70" }),
                        "a0",
                        { step: "1", fg: "ink-70" },
                        Role.RBody
                      ),
                      child(
                        "test-name",
                        text("test-name", "", {
                          step: "0",
                          fg: "ink-100",
                          weight: "600"
                        }),
                        "aG",
                        { step: "0", fg: "ink-100", weight: "600" }
                      ),
                      child(
                        "test-role",
                        text("test-role", "", { step: "mono0", fg: "ink-40" }),
                        "aV",
                        { step: "mono0", fg: "ink-40" },
                        Role.RNote
                      )
                    ],
                    {
                      pad: SpaceRank.Within,
                      border: "default",
                      radius: "xl"
                    }
                  ),
                  "a0",
                  {
                    pad: SpaceRank.Within,
                    border: "default",
                    radius: "xl"
                  },
                  Role.RItem
                )
              ],
              { pad: SpaceRank.Between }
            ),
            "aV",
            { pad: SpaceRank.Between }
          )
        ],
        { pad: SpaceRank.Page }
      ),
      "aV",
      { pad: SpaceRank.Page }
    )
  );
  return {
    app: rebuildRoot(currentApp, kids, cells, edges),
    reply: "Added a testimonials section with 3 quotes."
  };
}
function addFooterSection(currentApp) {
  const kids = getRootKids(currentApp);
  kids.push(
    child(
      "footer-section",
      stack(
        "footer-section",
        Dir.DV,
        SpaceRank.Within,
        [
          child(
            "footer-links",
            stack(
              "footer-links",
              Dir.DH,
              SpaceRank.Between,
              [
                child(
                  "footer-col1",
                  text("footer-col1", "Product", {
                    step: "0",
                    fg: "ink-50",
                    weight: "600"
                  }),
                  "a0",
                  { step: "0", fg: "ink-50", weight: "600" }
                ),
                child(
                  "footer-col2",
                  text("footer-col2", "Company", {
                    step: "0",
                    fg: "ink-50",
                    weight: "600"
                  }),
                  "aG",
                  { step: "0", fg: "ink-50", weight: "600" }
                ),
                child(
                  "footer-col3",
                  text("footer-col3", "Legal", {
                    step: "0",
                    fg: "ink-50",
                    weight: "600"
                  }),
                  "aV",
                  { step: "0", fg: "ink-50", weight: "600" }
                )
              ],
              { pad: SpaceRank.Within }
            ),
            "a0",
            { pad: SpaceRank.Within }
          ),
          child(
            "footer-copy",
            text("footer-copy", "\xA9 2025 \u2014 Built with Valoric", {
              step: "mono0",
              fg: "ink-30",
              align: "center"
            }),
            "aG",
            { step: "mono0", fg: "ink-30", align: "center" },
            Role.RNote
          )
        ],
        { pad: SpaceRank.Page, border: "default" }
      ),
      "nb",
      { pad: SpaceRank.Page, border: "default" }
    )
  );
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Added a footer with links and copyright."
  };
}
function addContactSection(currentApp) {
  const kids = getRootKids(currentApp);
  kids.push(
    child(
      "contact-section",
      stack(
        "contact-section",
        Dir.DV,
        SpaceRank.Within,
        [
          child(
            "contact-label",
            text("contact-label", "Contact", {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            }),
            "a0",
            {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            },
            Role.RNote
          ),
          child(
            "contact-head",
            text("contact-head", "Let's talk", {
              step: "3",
              fg: "ink-100",
              weight: "700",
              align: "center"
            }),
            "aG",
            { step: "3", fg: "ink-100", weight: "700", align: "center" },
            Role.RSub
          ),
          child(
            "contact-sub",
            text(
              "contact-sub",
              "Fill out the form and we'll get back within 24 hours.",
              { step: "0", fg: "ink-50", align: "center" }
            ),
            "aV",
            { step: "0", fg: "ink-50", align: "center" },
            Role.RBody
          ),
          child(
            "contact-name",
            input("contact-name", "name", "Your name", {
              pad: SpaceRank.Within,
              border: "strong",
              radius: "lg"
            }),
            "aG",
            {
              pad: SpaceRank.Within,
              border: "strong",
              radius: "lg"
            }
          ),
          child(
            "contact-email",
            input("contact-email", "email", "you@company.com", {
              pad: SpaceRank.Within,
              border: "strong",
              radius: "lg"
            }),
            "aV",
            {
              pad: SpaceRank.Within,
              border: "strong",
              radius: "lg"
            }
          ),
          child(
            "contact-btn",
            button(
              "contact-btn",
              "Send Message",
              { kind: 0, cell: "sent", to: str("sent") },
              {
                bg: "ink-100",
                fg: "ink-10",
                pad: SpaceRank.Within,
                radius: "lg",
                weight: "600"
              }
            ),
            "bC",
            {
              bg: "ink-100",
              fg: "ink-10",
              pad: SpaceRank.Within,
              radius: "lg",
              weight: "600"
            }
          )
        ],
        { pad: SpaceRank.Page, align: "center" }
      ),
      "bD",
      { pad: SpaceRank.Page, align: "center" }
    )
  );
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Added a contact section with name, email, and message form."
  };
}
function addFeaturesSection(currentApp) {
  const kids = getRootKids(currentApp);
  const featTy = tyRec([
    { name: "key", ty: tyStr },
    { name: "name", ty: tyStr },
    { name: "desc", ty: tyStr }
  ]);
  const cells = [
    ...currentApp.cells,
    cell(
      "features_data",
      tyList(featTy),
      list(featTy, [
        rec({
          key: str("f0"),
          name: str("Fast"),
          desc: str("Sub-second generation. No waiting, no loading states.")
        }),
        rec({
          key: str("f1"),
          name: str("Portable"),
          desc: str("Pure JSON IR. No lock-in, no proprietary format.")
        }),
        rec({
          key: str("f2"),
          name: str("Editable"),
          desc: str("Click anything to edit. Visual + conversational.")
        }),
        rec({
          key: str("f3"),
          name: str("Typed"),
          desc: str("Structural correctness guaranteed before render.")
        }),
        rec({
          key: str("f4"),
          name: str("Offline"),
          desc: str("Runs entirely in the browser. No server needed.")
        }),
        rec({
          key: str("f5"),
          name: str("Composable"),
          desc: str("Sections snap together. Reuse, remix, rebuild.")
        })
      ])
    )
  ];
  const edges = [
    ...currentApp.edges,
    edge({ kind: 1, name: "name" }, { kind: 0 }, "feat-name", Slot.SText),
    edge({ kind: 1, name: "desc" }, { kind: 0 }, "feat-desc", Slot.SText)
  ];
  kids.push(
    child(
      "features-section",
      stack(
        "features-section",
        Dir.DV,
        SpaceRank.Between,
        [
          child(
            "feat-label",
            text("feat-label", "Features", {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            }),
            "a0",
            {
              step: "0",
              fg: "ink-40",
              weight: "600",
              align: "center",
              label: true
            },
            Role.RNote
          ),
          child(
            "feat-head",
            text("feat-head", "Everything you need", {
              step: "3",
              fg: "ink-100",
              weight: "700",
              align: "center"
            }),
            "aG",
            { step: "3", fg: "ink-100", weight: "700", align: "center" },
            Role.RSub
          ),
          child(
            "feat-grid",
            each(
              "feat-grid",
              "features_data",
              [
                child(
                  "feat-card",
                  stack(
                    "feat-card",
                    Dir.DV,
                    SpaceRank.Within,
                    [
                      child(
                        "feat-name",
                        text("feat-name", "", {
                          step: "1",
                          fg: "ink-100",
                          weight: "700"
                        }),
                        "a0",
                        { step: "1", fg: "ink-100", weight: "700" }
                      ),
                      child(
                        "feat-desc",
                        text("feat-desc", "", { step: "0", fg: "ink-50" }),
                        "aG",
                        { step: "0", fg: "ink-50" },
                        Role.RBody
                      )
                    ],
                    {
                      pad: SpaceRank.Within,
                      border: "default",
                      radius: "xl"
                    }
                  ),
                  "a0",
                  {
                    pad: SpaceRank.Within,
                    border: "default",
                    radius: "xl"
                  },
                  Role.RItem
                )
              ],
              { pad: SpaceRank.Between }
            ),
            "aV",
            { pad: SpaceRank.Between }
          )
        ],
        { pad: SpaceRank.Page }
      ),
      "aV",
      { pad: SpaceRank.Page }
    )
  );
  return {
    app: rebuildRoot(currentApp, kids, cells, edges),
    reply: "Added a features section with 6 cards."
  };
}
function addCTASection(currentApp) {
  const kids = getRootKids(currentApp);
  kids.push(
    child(
      "cta-section",
      stack(
        "cta-section",
        Dir.DV,
        SpaceRank.Within,
        [
          child(
            "cta-head",
            text("cta-head", "Ready to build?", {
              step: "3",
              fg: "ink-100",
              weight: "700",
              align: "center"
            }),
            "a0",
            { step: "3", fg: "ink-100", weight: "700", align: "center" },
            Role.RSub
          ),
          child(
            "cta-sub",
            text("cta-sub", "Start creating. No signup, no limits.", {
              step: "0",
              fg: "ink-50",
              align: "center"
            }),
            "aG",
            { step: "0", fg: "ink-50", align: "center" },
            Role.RBody
          ),
          child(
            "cta-btn",
            button(
              "cta-btn",
              "Get Started",
              { kind: 0, cell: "cta", to: str("clicked") },
              {
                bg: "ink-100",
                fg: "ink-10",
                pad: SpaceRank.Within,
                radius: "lg",
                weight: "600"
              }
            ),
            "aV",
            {
              bg: "ink-100",
              fg: "ink-10",
              pad: SpaceRank.Within,
              radius: "lg",
              weight: "600"
            }
          )
        ],
        { pad: SpaceRank.Sections, align: "center" }
      ),
      "bD",
      { pad: SpaceRank.Sections, align: "center" }
    )
  );
  return { app: rebuildRoot(currentApp, kids), reply: "Added a CTA section." };
}
function enhanceHero(currentApp) {
  const kids = getRootKids(currentApp);
  for (let i = 0; i < kids.length; i++) {
    const k = kids[i].k;
    if (k.kind === 1 && kids[i].id.includes("hero")) {
      kids[i] = { ...kids[i], style: { ...k, step: "5", weight: "800" } };
    }
  }
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Enhanced the hero section."
  };
}
function makeMinimal(currentApp) {
  var _a;
  const kids = getRootKids(currentApp);
  for (const kid of kids) {
    if (((_a = kid.style) == null ? void 0 : _a.pad) !== void 0 && kid.style.pad < SpaceRank.Page) {
      kid.style = {
        ...kid.style,
        pad: Math.min(kid.style.pad + 1, SpaceRank.Page)
      };
    }
  }
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Made the design more minimal \u2014 increased whitespace, reduced noise."
  };
}
function makeSpacious(currentApp) {
  var _a;
  const kids = getRootKids(currentApp);
  for (const kid of kids) {
    if (((_a = kid.style) == null ? void 0 : _a.pad) !== void 0) {
      kid.style = {
        ...kid.style,
        pad: Math.min(kid.style.pad + 2, SpaceRank.Page)
      };
    }
  }
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Added more breathing room between sections."
  };
}
function makeBold(currentApp) {
  var _a;
  const kids = getRootKids(currentApp);
  for (const kid of kids) {
    if (((_a = kid.style) == null ? void 0 : _a.weight) && Number(kid.style.weight) < 700) {
      kid.style = { ...kid.style, weight: "700" };
    }
  }
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Made text bolder for more impact."
  };
}
function makeCompact(currentApp) {
  var _a;
  const kids = getRootKids(currentApp);
  for (const kid of kids) {
    if (((_a = kid.style) == null ? void 0 : _a.pad) !== void 0 && kid.style.pad > SpaceRank.Within) {
      kid.style = {
        ...kid.style,
        pad: Math.max(kid.style.pad - 1, SpaceRank.Within)
      };
    }
  }
  return {
    app: rebuildRoot(currentApp, kids),
    reply: "Made the layout more compact."
  };
}
function removeSection(currentApp, name) {
  const kids = getRootKids(currentApp).filter((k) => !k.id.includes(name));
  return {
    app: rebuildRoot(currentApp, kids),
    reply: `Removed the ${name} section.`
  };
}
function addGenericSection(currentApp, title, body) {
  const kids = getRootKids(currentApp);
  const sectionId = `section_${Date.now().toString(36)}`;
  kids.push(
    child(
      sectionId,
      stack(
        sectionId,
        Dir.DV,
        SpaceRank.Within,
        [
          child(
            `${sectionId}-head`,
            text(`${sectionId}-head`, title, {
              step: "3",
              fg: "ink-100",
              weight: "700",
              align: "center"
            }),
            "a0",
            { step: "3", fg: "ink-100", weight: "700", align: "center" },
            Role.RSub
          ),
          child(
            `${sectionId}-body`,
            text(`${sectionId}-body`, body, {
              step: "0",
              fg: "ink-60",
              align: "center"
            }),
            "aG",
            { step: "0", fg: "ink-60", align: "center" },
            Role.RBody
          )
        ],
        { pad: SpaceRank.Page, align: "center" }
      ),
      "aV",
      { pad: SpaceRank.Page, align: "center" }
    )
  );
  return {
    app: rebuildRoot(currentApp, kids),
    reply: `Added a new section: "${title.slice(0, 40)}"`
  };
}
function changeHeroText(currentApp, newText) {
  const kids = getRootKids(currentApp);
  for (let i = 0; i < kids.length; i++) {
    const k = kids[i].k;
    if (k.kind === 1 && kids[i].id.includes("hero")) {
      kids[i] = { ...kids[i], k: { ...k, content: newText } };
    }
  }
  return {
    app: rebuildRoot(currentApp, kids),
    reply: `Changed hero text to "${newText}".`
  };
}
function changeColorScheme(currentApp, scheme) {
  var _a, _b;
  const kids = getRootKids(currentApp);
  const bgMap = {
    dark: "ink-100",
    warm: "status-warning-surface",
    cool: "accent-surface"
  };
  const fgMap = {
    dark: "ink-10",
    warm: "ink-90",
    cool: "ink-90"
  };
  const bg = (_a = bgMap[scheme]) != null ? _a : "paper-10";
  const fg = (_b = fgMap[scheme]) != null ? _b : "ink-100";
  for (const kid of kids) {
    if (kid.style) {
      kid.style = { ...kid.style, fg };
    }
  }
  return {
    app: {
      ...currentApp,
      root: { ...currentApp.root, style: { ...currentApp.root.style, bg } }
    },
    reply: `Applied ${scheme} color scheme.`
  };
}
function applyRuleEdit(currentApp, instruction, _selectedId) {
  const lower = instruction.toLowerCase();
  if (/(add|insert).*(pricing|price)/.test(lower))
    return addPricingSection(currentApp);
  if (/(add|insert).*(testimonial|review)/.test(lower))
    return addTestimonialsSection(currentApp);
  if (/(add|insert).*(footer)/.test(lower)) return addFooterSection(currentApp);
  if (/(add|insert).*(contact|form)/.test(lower))
    return addContactSection(currentApp);
  if (/(add|insert).*(feature)/.test(lower))
    return addFeaturesSection(currentApp);
  if (/(add|insert).*(cta|call.to.action)/.test(lower))
    return addCTASection(currentApp);
  if (/(make|more).*(minimal|clean|simple)/.test(lower))
    return makeMinimal(currentApp);
  if (/(make|more).*(spacious|whitespace|breathing)/.test(lower))
    return makeSpacious(currentApp);
  if (/(make|more).*(bold|strong|impactful)/.test(lower))
    return makeBold(currentApp);
  if (/(make|more).*(compact|dense|tight)/.test(lower))
    return makeCompact(currentApp);
  if (/(improve|enhance|better).*(hero)/.test(lower))
    return enhanceHero(currentApp);
  if (/(remove|delete).*(hero)/.test(lower))
    return removeSection(currentApp, "hero");
  return addGenericSection(currentApp, instruction.slice(0, 60), instruction);
}

export { edit_post as default };
//# sourceMappingURL=edit.post.mjs.map
