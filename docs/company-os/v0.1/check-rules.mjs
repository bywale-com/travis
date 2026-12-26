// Tests rules.yaml with Tessera's own play engine.
//   node docs/company-os/v0.1/check-rules.mjs <path to a Tessera checkout, after npm ci>
// 1. The rules can be read.  2. The stories in STATE-MODEL.md end as written.
// 3. In every situation that any order of presses can reach, each promise holds.
// 4. Each promise notices when the rule behind it is broken.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.argv[2];
if (!root) { console.error("Give the path to a Tessera checkout."); process.exit(2); }
const load = (f) => import(pathToFileURL(resolve(root, f)).href);
const { readCode } = await load("engine/read.mjs");
const { player } = await load("engine/play.mjs");
const TEXT = readFileSync(new URL("rules.yaml", import.meta.url), "utf8");
let failed = 0;
const check = (ok, says) => { if (!ok) failed++; console.log(`${ok ? "ok  " : "FAIL"} ${says}`); };

const open = (text) => {
  const graph = readCode(text);
  if (graph.problems.length) throw new Error(graph.problems.map((p) => `line ${p.line}: ${p.says}`).join("\n"));
  const p = player(graph, text), key = new Map(graph.things.map((t) => [t.name.toLowerCase(), t.key]));
  const name = new Map([...key].map(([n, k]) => [k, n]));
  const see = (at) => { const v = p.view(at, {}); return (n) => v[key.get(n.toLowerCase())]?.text; };
  const press = (at, n) => { const r = p.press(at, { thing: key.get(n.toLowerCase()), chosen: {} }); if (r.unknown) throw new Error(`no control ${n}`); return r; };
  return { p, see, press, controls: graph.things.filter((t) => t.kind === "control").map((t) => name.get(t.key)) };
};

const game = open(TEXT);
check(true, "rules.yaml can be read");

// ── stories
const story = (says, presses, end) => {
  let at = game.p.start(), bad = null;
  for (const n of presses) { const r = game.press(at, n); if (r.refused) { bad = `${n} is off: ${r.refused.why.map((w) => w.says).join(" ")}`; break; } at = r.at; }
  const s = game.see(at);
  for (const [k, v] of Object.entries(end)) if (!bad && s(k) !== v) bad = `${k} is ${s(k)}, not ${v}`;
  check(!bad, bad ? `${says}: ${bad}` : says);
};
const DEPLOYED = ["Sign in", "Establish", "World accepts company", "Go on", "Deploy", "World accepts agent"];
const BRIEF = [...DEPLOYED, "Send", "World agent saves the brief", "World agent proposes a decision", "World answer arrives", "Confirm"];
story("S1 establish and deploy", DEPLOYED, { App: "Workspace", Company: "established", Agent: "deployed" });
story("S2 a deployment that is not saved can be tried again", ["Sign in", "Establish", "World accepts company", "Go on", "Deploy", "World refuses agent", "Deploy", "World accepts agent"], { Agent: "deployed" });
story("S3 a failed turn, tried again", [...DEPLOYED, "Send", "World answer fails", "Try again", "World answer arrives"], { Turn: "answered" });
story("S4 a stopped turn keeps the brief it had saved", [...DEPLOYED, "Send", "World agent saves the brief", "Stop"], { Turn: "stopped", Brief: "first revision" });
story("S5 an edit that is not saved keeps the last revision", [...BRIEF, "Edit brief", "Save", "World refuses edit"], { Edit: "not saved", Brief: "first revision" });
story("S6 the agent saves while you write, and you keep yours", [...BRIEF, "Edit brief", "Send", "World agent saves the brief", "Keep mine", "World accepts edit"], { Edit: "none", Brief: "later revision" });
story("S7 trace a decision and come back", [...BRIEF, "Show source", "Back to where I was"], { View: "mine", Decision: "confirmed" });
story("S8 end, sign out, return", [...BRIEF, "Edit brief", "Save", "World accepts edit", "End conversation", "Sign out", "Sign in"], { App: "Workspace", Agent: "deployed", Brief: "later revision", Decision: "confirmed", Conversation: "ended" });
story("S9 leaving does not stop the work", [...DEPLOYED, "Send", "Sign out", "World agent saves the brief", "World answer arrives", "Sign in"], { Turn: "answered", Brief: "first revision" });

// ── promises. Each looks at one step: what was so before, what was pressed, what is so after.
const THINGS = ["Session", "Company", "Context", "Agent", "Conversation", "Turn", "Brief", "Edit", "Decision", "View", "App"];
const YOURS = (n) => !n.startsWith("world");
const RANK = { none: 0, "first revision": 1, "later revision": 2 };
const PROMISES = {
  "Nothing of the company is shown, or can be used, signed out": (b, n, a) => (a.Session !== "signed out" || a.App === "Sign in") && (b.Session !== "signed out" || !YOURS(n) || n === "sign in" || n === "back to where i was"),
  "There is no agent without a company": (b, n, a) => a.Agent === "none" || a.Company === "established",
  "A deployed agent stays deployed, and is never deployed twice": (b, n, a) => b.Agent !== "deployed" || (a.Agent === "deployed" && n !== "deploy"),
  "An established company stays": (b, n, a) => b.Company !== "established" || a.Company === "established",
  "One turn at a time": (b, n) => !(b.Turn === "working" && (n === "send" || n === "try again")),
  "Only a real answer makes a turn answered": (b, n, a) => !(a.Turn === "answered" && b.Turn !== "answered") || n === "world answer arrives",
  "The brief never goes back to an earlier state": (b, n, a) => RANK[a.Brief] >= RANK[b.Brief],
  "The brief changes only when a save is confirmed": (b, n, a) => a.Brief === b.Brief || n === "world agent saves the brief" || n === "world accepts edit",
  "What you are writing goes only by a confirmed save, Discard or Take theirs": (b, n, a) => b.Edit === "none" || a.Edit !== "none" || ["world accepts edit", "discard", "take theirs"].includes(n),
  "Only you confirm a decision": (b, n, a) => !(a.Decision === "confirmed" && b.Decision !== "confirmed") || n === "confirm",
  "Ending a conversation keeps the brief and the decisions": (b, n, a) => n !== "end conversation" || (a.Brief === b.Brief && a.Decision === b.Decision && a.Agent === b.Agent),
  "Following a relationship and coming back changes nothing else": (b, n, a) => !["show source", "back to where i was"].includes(n) || THINGS.every((t) => t === "View" || a[t] === b[t]),
  "Signing in or out changes no record": (b, n, a) => !["sign in", "sign out"].includes(n) || THINGS.every((t) => ["Session", "View", "App"].includes(t) || a[t] === b[t]),
};
/** Walks every situation. Gives how many there are, and the shortest way to break each promise. */
const walk = (g, only) => {
  const look = (at) => { const s = g.see(at); return Object.fromEntries(THINGS.map((t) => [t, s(t)])); };
  const id = (s) => THINGS.map((t) => s[t]).join("|"), first = g.p.start(), s0 = look(first);
  const seen = new Set([id(s0)]), broken = new Map(), names = only ? [only] : Object.keys(PROMISES); let steps = 0;
  for (let edge = [{ at: first, s: s0, way: [] }]; edge.length;) {
    const next = [];
    for (const { at, s, way } of edge) for (const n of g.controls) {
      const r = g.press(at, n); if (r.refused) continue;
      steps++; const a = look(r.at);
      for (const p of names) if (!broken.has(p) && !PROMISES[p](s, n, a)) { broken.set(p, [...way, n]); if (only) return { seen: seen.size, steps, broken }; }
      if (!seen.has(id(a))) { seen.add(id(a)); next.push({ at: r.at, s: a, way: [...way, n] }); }
    }
    edge = next;
  }
  return { seen: seen.size, steps, broken };
};
const all = walk(game);
for (const p of Object.keys(PROMISES)) check(!all.broken.has(p), all.broken.has(p) ? `${p}. Broken by: ${all.broken.get(p).join(", ")}` : p);
console.log(`     ${all.seen} situations, ${all.steps} presses, all of them`);

// ── deliberate breaks: take a rule out or put a wrong one in, and the promise must notice
const swap = (from, to) => { if (!TEXT.includes(from)) throw new Error(`not in rules.yaml: ${from}`); return TEXT.replace(from, to); };
const cut = (line) => swap(`  - ${line}\n`, ""), add = (line) => `${TEXT}  - ${line}\n`;
const BREAKS = {
  "Nothing of the company is shown, or can be used, signed out": cut("while Session is signed out, Send is off"),
  "There is no agent without a company": cut("while Company is none, Deploy is off").replace("  - while Company is none, Go on is off\n", ""),
  "A deployed agent stays deployed, and is never deployed twice": cut("while Agent is deployed, Deploy is off"),
  "An established company stays": cut("while Company is established, Establish is off"),
  "One turn at a time": cut("while Turn is working, Send is off"),
  "Only a real answer makes a turn answered": swap("when Stop is pressed, Turn becomes stopped", "when Stop is pressed, Turn becomes answered"),
  "The brief never goes back to an earlier state": add("when Withdraw is pressed, Brief becomes none"),
  "The brief changes only when a save is confirmed": add("when Save is pressed, Brief becomes later revision"),
  "What you are writing goes only by a confirmed save, Discard or Take theirs": swap("when World refuses edit is pressed, Edit becomes not saved", "when World refuses edit is pressed, Edit becomes none"),
  "Only you confirm a decision": swap("when World agent proposes a decision is pressed, Decision becomes proposed", "when World agent proposes a decision is pressed, Decision becomes confirmed"),
  "Ending a conversation keeps the brief and the decisions": add("when End conversation is pressed, Decision becomes none"),
  "Following a relationship and coming back changes nothing else": add("when Show source is pressed, Edit becomes none"),
  "Signing in or out changes no record": add("when Sign out is pressed, Turn becomes stopped"),
};
for (const p of Object.keys(PROMISES)) check(BREAKS[p] && walk(open(BREAKS[p]), p).broken.has(p), `noticed when broken: ${p}`);
console.log(failed ? `${failed} failed` : "All passed");
process.exit(failed ? 1 : 0);
