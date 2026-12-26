// Tests graph.yaml with Tessera's own play engine.
//   node docs/company-os/v0.1/check-graph.mjs <path to a Tessera checkout, after npm ci>
// Every promise is tried in every situation, and then with the rule behind it broken, which it must notice.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

if (!process.argv[2]) { console.error("Give the path to a Tessera checkout."); process.exit(2); }
const load = (f) => import(pathToFileURL(resolve(process.argv[2], f)).href);
const { readCode } = await load("engine/read.mjs"), { player } = await load("engine/play.mjs");
const TEXT = readFileSync(new URL("graph.yaml", import.meta.url), "utf8");
let failed = 0;
const check = (ok, says) => { if (!ok) failed++; console.log(`${ok ? "ok  " : "FAIL"} ${says}`); };

function steps(text) {
  const g = readCode(text); if (g.problems.length) throw new Error(g.problems.map((p) => `line ${p.line}: ${p.says}`).join("\n"));
  const p = player(g, text), records = g.things.filter((t) => t.kind !== "control"), controls = g.things.filter((t) => t.kind === "control");
  const see = (at) => { const v = p.view(at, {}); return Object.fromEntries(records.map((t) => [t.name, v[t.key]?.text])); };
  const out = [], seen = new Set([JSON.stringify(see(p.start()))]), todo = [p.start()];
  while (todo.length) { const at = todo.pop(), b = see(at);
    for (const c of controls) { const r = p.press(at, { thing: c.key, chosen: {} }); if (r.refused) continue;
      const a = see(r.at), k = JSON.stringify(a); out.push([b, c.name, a]); if (!seen.has(k)) { seen.add(k); todo.push(r.at); } } }
  return { out, size: seen.size };
}
const changed = ([b, , a]) => Object.keys(a).filter((k) => a[k] !== b[k]);
const by = (names, ...may) => (x) => !names.includes(x[1]) || changed(x).every((k) => may.includes(k));
const PROMISES = {
  "Going in and out changes no record": [by(["Omcoda", "Open agent", "Open Ellis"], "Where"), "when Omcoda is pressed, Where becomes Omcoda", "when Omcoda is pressed, Card becomes not placed"],
  "Opening, going back and closing changes only the panel": [by(["Open module", "Open one thing", "Back to the module", "Close the panel"], "Panel"), "when Close the panel is pressed, Panel becomes closed", "when Close the panel is pressed, Card becomes not placed"],
  "Placing a card or taking it off changes nothing but the card": [by(["Place on graph", "Take off graph"], "Card"), "when Take off graph is pressed, Card becomes not placed", "when Take off graph is pressed, Thing becomes removed"],
  "No card is left of a thing that is gone": [([, , a]) => a.Thing !== "removed" || a.Card === "not placed", "  - when Remove thing is pressed, Card becomes not placed\n", ""],
  "The second agent is there only after the database has it": [([b, n, a]) => a.Ellis !== "deployed" || b.Ellis === "deployed" || n === "World accepts Ellis", "when Deploy another is pressed, Ellis becomes saving", "when Deploy another is pressed, Ellis becomes deployed"],
  "A deployed agent stays deployed": [([b, , a]) => b.Ellis !== "deployed" || a.Ellis === "deployed", "when Give Ellis access is pressed, Ellis reads prospects becomes yes", "when Give Ellis access is pressed, Ellis becomes none"],
  "You are never in the workspace of an agent that is not there": [([, , a]) => a.Where !== "Ellis" || a.Ellis === "deployed", "  - while Ellis is none, Open Ellis is off\n", ""],
  "The second agent has no access that you did not give": [([b, n, a]) => a["Ellis reads prospects"] === b["Ellis reads prospects"] || n === "Give Ellis access", "when World accepts Ellis is pressed, Ellis becomes deployed", "when World accepts Ellis is pressed, Ellis reads prospects becomes yes"],
};
const real = steps(TEXT); check(true, `graph.yaml can be read: ${real.size} situations, ${real.out.length} presses`);
for (const [says, [holds]] of Object.entries(PROMISES)) { const bad = real.out.find((x) => !holds(x)); check(!bad, bad ? `${says}. Broken by ${bad[1]}` : says); }
for (const [says, [holds, from, to]] of Object.entries(PROMISES)) {
  if (!TEXT.includes(from)) { check(false, `not in graph.yaml: ${from}`); continue; }
  check(steps(TEXT.replace(from, to)).out.some((x) => !holds(x)), `noticed when broken: ${says}`);
}
const prd = readFileSync(new URL("PRD.md", import.meta.url), "utf8");
for (const n of ["Open agent", "New agent", "Cancel deploying", "Back to the module", "Close the panel", "Place on graph", "Take off graph"]) check(prd.includes(`\`${n}\``), `in the inventory: ${n}`);
console.log(failed ? `${failed} failed` : "All passed");
process.exit(failed ? 1 : 0);
