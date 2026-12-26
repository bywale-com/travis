// Tests knowledge.yaml with Tessera's own play engine.
//   node docs/company-os/v0.1/check-knowledge.mjs <path to a Tessera checkout, after npm ci>
// Every promise is tried in every situation, and then with the rule behind it broken, which it must notice.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

if (!process.argv[2]) { console.error("Give the path to a Tessera checkout."); process.exit(2); }
const load = (f) => import(pathToFileURL(resolve(process.argv[2], f)).href);
const { readCode } = await load("engine/read.mjs"), { player } = await load("engine/play.mjs");
const TEXT = readFileSync(new URL("knowledge.yaml", import.meta.url), "utf8");
let failed = 0;
const check = (ok, says) => { if (!ok) failed++; console.log(`${ok ? "ok  " : "FAIL"} ${says}`); };

// The six things never touch each other in the rules, so each is walked with the others in two settings:
// untouched, and all in use. Walking every mixture would be 13,824 situations and say no more.
const BUSY = ["Add file", "World stores file", "World reads file", "Give access", "World agent learns", "World agent finds one", "Connect", "World Notion agrees", "World agent asks"];
function steps(text) {
  const g = readCode(text); if (g.problems.length) throw new Error(g.problems.map((p) => `line ${p.line}: ${p.says}`).join("\n"));
  const p = player(g, text), records = g.things.filter((t) => t.kind !== "control"), controls = g.things.filter((t) => t.kind === "control");
  const see = (at) => { const v = p.view(at, {}); return Object.fromEntries(records.map((t) => [t.name, v[t.key]?.text])); };
  const press = (at, c) => p.press(at, { thing: c.key, chosen: {} });
  let busy = p.start(); for (const n of BUSY) { const r = press(busy, controls.find((c) => c.name === n)); if (!r.refused) busy = r.at; }
  const out = []; let size = 0;
  for (const from of [p.start(), busy]) for (const own of records) {
    const s0 = see(from), seen = new Set([JSON.stringify(s0)]), todo = [from];
    while (todo.length) { const at = todo.pop(), b = see(at); size++;
      for (const c of controls) { const r = press(at, c); if (r.refused) continue; const a = see(r.at); out.push([b, c.name, a]);
        const others = records.every((t) => t === own || a[t.name] === s0[t.name]), k = JSON.stringify(a);
        if (others && !seen.has(k)) { seen.add(k); todo.push(r.at); } } }
  }
  return { out, size };
}
const yours = (n) => !n.startsWith("World"), became = (t, s) => ([b, , a]) => a[t] === s && b[t] !== s;
const only = (when, ...names) => (x) => !when(x) || names.includes(x[1]);
const PROMISES = {
  "Only you put in or remove a file": [(x) => !(became("File", "uploading")(x) || became("File", "removed")(x)) || yours(x[1]), "when World refuses file is pressed, File becomes none", "when World refuses file is pressed, File becomes removed"],
  "A file is ready only after it was read": [only(became("File", "ready"), "World reads file"), "when World stores file is pressed, File becomes reading", "when World stores file is pressed, File becomes ready"],
  "The agent has no access that you did not give": [only(became("Access", "read"), "Give access"), "when World agent asks is pressed, Request becomes open", "when World agent asks is pressed, Access becomes read"],
  "Only you correct or forget a memory": [([b, n, a]) => a.Memory === b.Memory || a.Memory === "held" || yours(n), "when World agent learns is pressed, Memory becomes held", "when World agent learns is pressed, Memory becomes corrected"],
  "What is corrected or forgotten never goes back by itself": [([b, , a]) => !["corrected", "forgotten"].includes(b.Memory) || a.Memory !== "held", "  - while Memory is forgotten, World agent learns is off\n", ""],
  "Only you move a prospect to Contacted or Talking": [(x) => !(became("Prospect", "contacted")(x) || became("Prospect", "talking")(x)) || yours(x[1]), "when World agent judges it worth it is pressed, Prospect becomes worth approaching", "when World agent judges it worth it is pressed, Prospect becomes contacted"],
  "A connection works only after the other side says so": [only(became("Connection to Notion", "working"), "World Notion agrees"), "when Connect is pressed, Connection to Notion becomes connecting", "when Connect is pressed, Connection to Notion becomes working"],
  "Only you answer or dismiss a request": [([b, n, a]) => b.Request !== "open" || a.Request === "open" || yours(n), "when World agent learns is pressed, Memory becomes held", "when World agent learns is pressed, Request becomes answered"],
  "Each press changes one thing, so removing a file or disconnecting changes no memory and no prospect": [([b, , a]) => Object.keys(a).filter((k) => a[k] !== b[k]).length <= 1, "lines:\n", "lines:\n  - when Disconnect is pressed, Prospect becomes none\n"],
};
const real = steps(TEXT); check(true, `knowledge.yaml can be read: ${real.size} situations, ${real.out.length} presses`);
for (const [says, [holds]] of Object.entries(PROMISES)) { const bad = real.out.find((x) => !holds(x)); check(!bad, bad ? `${says}. Broken by ${bad[1]}` : says); }
for (const [says, [holds, from, to]] of Object.entries(PROMISES)) {
  if (!TEXT.includes(from)) { check(false, `not in knowledge.yaml: ${from}`); continue; }
  check(steps(TEXT.replace(from, to)).out.some((x) => !holds(x)), `noticed when broken: ${says}`);
}
// The inventory names a rule for every control, and every rule on screen is in the inventory.
const prd = readFileSync(new URL("PRD.md", import.meta.url), "utf8");
for (const c of readCode(TEXT).things.filter((t) => t.kind === "control" && yours(t.name) && !/^(Move to|Take access)/.test(t.name))) check(prd.includes(`\`${c.name}\``), `in the inventory: ${c.name}`);
console.log(failed ? `${failed} failed` : "All passed");
process.exit(failed ? 1 : 0);
