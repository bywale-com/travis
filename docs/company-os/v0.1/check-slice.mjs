// Tests slice-1.yaml with Tessera's own play engine.
//   node docs/company-os/v0.1/check-slice.mjs <path to a Tessera checkout, after npm ci>
// 1. It can be read.  2. Every drawing listed in drawn.txt can be reached, and no other.
// 3. Drawings, inventory, interaction.yaml, rules and preview name the same things.
// 4. Promises hold in every situation that any order of presses can reach, and each notices when it is broken.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

if (!process.argv[2]) { console.error("Give the path to a Tessera checkout."); process.exit(2); }
const load = (f) => import(pathToFileURL(resolve(process.argv[2], f)).href);
const { createRequire } = await import("node:module"), { parse } = createRequire(resolve(process.argv[2], "package.json"))("yaml");
const { readCode } = await load("engine/read.mjs"), { player } = await load("engine/play.mjs");
const file = (f) => readFileSync(new URL(f, import.meta.url), "utf8"), TEXT = file("slice-1.yaml");
let failed = 0;
const check = (ok, says) => { if (!ok) failed++; console.log(`${ok ? "ok  " : "FAIL"} ${says}`); };

function walk(text) {
  const g = readCode(text); if (g.problems.length) throw new Error(g.problems.map((p) => `line ${p.line}: ${p.says}`).join("\n"));
  const p = player(g, text), named = g.things.filter((t) => t.kind !== "control"), controls = g.things.filter((t) => t.kind === "control");
  const see = (at) => { const v = p.view(at, {}); return Object.fromEntries(named.map((t) => [t.name, v[t.key]?.text])); };
  const seen = new Map(), steps = [], from = p.start(), key = (at) => JSON.stringify(see(at)), todo = [from]; seen.set(key(from), from);
  while (todo.length) { const at = todo.pop(), b = see(at);
    for (const c of controls) { const r = p.press(at, { thing: c.key, chosen: {} }); if (r.refused) continue; const a = see(r.at); steps.push([b, c.name, a]); if (!seen.has(key(r.at))) { seen.set(key(r.at), r.at); todo.push(r.at); } } }
  return { shown: new Set([...seen.values()].map((at) => see(at).App)), size: seen.size, steps };
}
const PROMISES = {
  "Signed out, only the door for signing in is shown": [([, , a]) => a.Session === "signed in" || /^(Sign in|Narrow)/.test(a.App), ["  - App shows Sign in · empty while Session is signed out\n", ""]],
  "Only the personal link signs you in": [([b, n, a]) => b.Session === a.Session || n === "World opens the link" || n === "Sign out", ["when Send my link is pressed, Link becomes sending", "when Send my link is pressed, Session becomes signed in"]],
  "Nobody signed out changes the company by hand": [([b, n, a]) => b.Session === "signed in" || n.startsWith("World") || b.Company === a.Company, ["  - while Session is signed out, Establish is off\n", ""]],
  "Established is only said once it is kept": [([b, , a]) => !/^Established/.test(a.App) || a.Company === "established", ["when Establish is pressed, Company becomes saving", "when Establish is pressed, New name becomes not saved"]],
  "An established company stays": [([b, , a]) => b.Company !== "established" || a.Company === "established", ["  - while Company is established, Establish is off\n", ""]],
  "No company without a name": [([, , a]) => a.Company === "none" || a.Name === "written", ["  - while Name is empty, Establish is off\n", ""]],
  "The palette changes nothing else": [([b, n, a]) => !/^Choose/.test(n) || Object.keys(a).every((k) => k === "Palette" || a[k] === b[k]), ["when Choose Carbon is pressed, Palette becomes Carbon", "when Choose Carbon is pressed, Window becomes narrow"]],
};
const real = walk(TEXT); check(true, `slice-1.yaml can be read: ${real.size} situations, ${real.steps.length} presses`);
const drawn = file("drawn.txt").split("\n").filter((l) => l.startsWith("screen ")).map((l) => l.slice(7).trim()).filter((n) => !n.startsWith("Carbon ·"));
for (const n of drawn) check(real.shown.has(n), `reached: ${n}`);
for (const n of real.shown) if (!drawn.includes(n)) check(false, `shown but not drawn: ${n}`);

// ── the same names everywhere. The words and the caret belong to the field or button they are in
const layers = file("drawn.txt").split("\n").filter((l) => l && !l.startsWith("screen ") && !/\.(text|caret)$/.test(l));
const prd = file("PRD.md"), part = prd.slice(prd.indexOf("### 5.1"), prd.indexOf("### 5.2a")), rows = new Map([...part.matchAll(/^\| `([^`]+)` \|(.*)\|$/gm)].map((m) => [m[1], m[2].split("|").at(-1)]));
const ix = parse(file("interaction.yaml")), things = new Set(readCode(TEXT).things.map((t) => t.name)), page = file("motion/door.html"), inPage = new Set([...page.matchAll(/data-n="([^"]+)"/g)].map((m) => m[1]));
const both = (a, b, says) => { const x = [...a].filter((n) => !new Set(b).has(n)), y = [...b].filter((n) => !new Set(a).has(n)); check(!x.length && !y.length, `${says}${x.length || y.length ? `: only first ${x.join(", ") || "–"}, only second ${y.join(", ") || "–"}` : ""}`); };
both(layers, [...rows.keys()], "drawings and inventory name the same things"); both(layers, Object.keys(ix.elements), "drawings and interaction.yaml too"); both(layers, [...inPage].filter((n) => !/["$]/.test(n)), "and the preview");
for (const [n, cell] of rows) for (const m of cell.matchAll(/`([^`]+)`/g)) if (!things.has(m[1])) check(false, `${n}: there is no rule or thing called ${m[1]}`);
const QUESTIONS = ["trigger", "acknowledgement", "open_close", "keyboard_focus", "states", "feedback", "motion", "refresh", "recovery", "empty_invalid", "continuity", "theming", "accessibility", "verification"], gaps = [];
for (const [n, e] of [...Object.entries(ix.elements), ...Object.entries(ix.moments)]) {
  if (!ix.kinds[e.kind]) gaps.push(`${n} has no kind`); if (e.moment && !ix.moments[e.moment]) gaps.push(`${n}: no moment ${e.moment}`);
  for (const k of Object.keys(e)) if (![...QUESTIONS, "kind", "moment", "intent", "rules"].includes(k)) gaps.push(`${n}: unknown question ${k}`);
  for (const q of QUESTIONS) if (!(e[q] ?? ix.kinds[e.kind]?.[q] ?? ix.defaults[q])) gaps.push(`${n}: ${q} is not answered`);
}
const told = Object.values(ix.moments).flatMap((m) => m.rules ?? []); for (const n of told) if (!things.has(n)) gaps.push(`no rule called ${n}`);
for (const t of readCode(TEXT).things) if (t.kind === "control" && !told.includes(t.name)) gaps.push(`${t.name} is in no moment`);
check(!gaps.length, `all 14 questions are answered for ${Object.keys(ix.elements).length} elements and ${Object.keys(ix.moments).length} moments${gaps.map((g) => `\n     ${g}`).join("")}`);

for (const [says, [holds, [was, is]]] of Object.entries(PROMISES)) {
  const bad = real.steps.find((s) => !holds(s)); check(!bad, bad ? `${says}: broken by ${bad[1]} → ${bad[2].App}` : says);
  check(TEXT.includes(was) && walk(TEXT.replace(was, is)).steps.some((s) => !holds(s)), `noticed when broken: ${says}`);
}
console.log(failed ? `${failed} failed` : "All of it holds."); process.exit(failed ? 1 : 0);
