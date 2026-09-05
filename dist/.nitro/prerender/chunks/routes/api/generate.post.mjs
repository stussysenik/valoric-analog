import { defineEventHandler, readBody } from 'file:///data/valoric-analog/node_modules/.pnpm/h3@1.15.11/node_modules/h3/dist/index.mjs';
import { parseIntent } from 'file:///data/valoric-analog/packages/kernel/dist/parser.js';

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
