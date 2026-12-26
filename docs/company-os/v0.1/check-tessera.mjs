// Tests tessera.yaml, the whole of v0.1 as one project, with Tessera's own play engine.
//   node docs/company-os/v0.1/check-tessera.mjs <path to a Tessera checkout, after npm ci>
// 1. It can be read.  2. A path of presses reaches every drawing, and the paths are the example in STATE-MODEL.md and its ways of going wrong.
// 3. Promises hold on every press of those paths and of 60,000 more, chosen by a fixed sequence, and each notices when it is broken.
// The project has too many situations to visit them all. check-slice, check-rules, check-knowledge and check-graph visit all of their parts.
import { readFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";

const TESSERA = isMainThread ? process.argv[2] : workerData.tessera;
if (!TESSERA) { console.error("Give the path to a Tessera checkout."); process.exit(2); }
const load = (f) => import(pathToFileURL(resolve(TESSERA, f)).href);
const { readCode } = await load("engine/read.mjs"), { player } = await load("engine/play.mjs");
const TEXT = readFileSync(new URL("tessera.yaml", import.meta.url), "utf8");
let failed = 0;
const check = (ok, says) => { if (!ok) failed++; console.log(`${ok ? "ok  " : "FAIL"} ${says}`); };

const NOT_DRAWN = [];
const IN = "Send my link > World sends the link > World opens the link", NAMED = `${IN} > Name field > Establish > World keeps the company`;
const DOOR = `${NAMED} > World asks the next question > Drop files > World stores file > World reads file > Go on`, ADA = `${DOOR} > Deploy > World accepts Ada`;
const NOTION = `${ADA} > Open connections > Connect`, FOUND = `${ADA} > World agent finds Nordfrost > Open prospects`, FACT = `${ADA} > World agent learns > Open memory > Memory row`;
const WROTE = `${ADA} > Send > World agent saves the brief > World answer arrives`, DECIDED = `${ADA} > Send > World agent saves the brief > World agent proposes a decision > World answer arrives`;
const TWO = `${ADA} > Omcoda > New agent > Deploy > World accepts Ellis`;
const PATHS = {
  "Sign in · empty": "", "Sign in · sending": "Send my link", "Sign in · not an email": "Send my link > World finds no address", "Sign in · sent": "Send my link > World sends the link", "Sign in · could not send": "Send my link > World cannot send the link",
  "Name the company · empty": IN, "Name the company · ready": `${IN} > Name field`, "Name the company · saving": `${IN} > Name field > Establish`, "Name the company · checking": `${IN} > Name field > Establish > World loses the answer`, "Name the company · not saved": `${IN} > Name field > Establish > World refuses the company`,
  "Established": NAMED, "Established · renaming": `${NAMED} > Omcoda`, "Established · new name not saved": `${NAMED} > Omcoda > World refuses the new name`, "Established · not connected": `${NAMED} > World drops the connection`, "Narrow window": "World narrows the window",
  "Starting context": `${NAMED} > World asks the next question`, "Deploy · with its access": DOOR, "Canvas · just deployed": ADA,
  "Conversation · Ada is working": `${ADA} > Send`, "Conversation · the answer failed": `${ADA} > Send > World answer fails`, "Conversation · stopped": `${ADA} > Send > Stop`, "Conversation · answered": `${ADA} > Send > World answer arrives`, "Conversation · Ada needs something": `${ADA} > Send > World agent asks for Money`,
  "Conversation · what an answer used": `${WROTE} > See what was used`, "Brief · Ada wrote it": WROTE, "Brief · you are editing it": `${WROTE} > Edit brief`, "Brief · you both changed it": `${WROTE} > Edit brief > Send > World agent saves the brief`, "Brief · its revisions": `${WROTE} > Show revisions`,
  "Decision · Ada proposes one": DECIDED, "Decision · confirmed": `${DECIDED} > Confirm`, "Decision · where it came from": `${DECIDED} > Confirm > Show source`, "Decisions": `${ADA} > Open decisions`,
  "Returning · a new conversation": `${DECIDED} > Confirm > End conversation`, "Earlier conversations": `${WROTE} > End conversation > Show earlier`, "Earlier conversations · one opened": `${WROTE} > End conversation > Show earlier > Earlier row`,
  "Files · a folder": `${ADA} > Open files`, "Files · Ada’s work": `${ADA} > Open files > Open Ada’s work`, "Files · one you gave": `${ADA} > Open files > Open a file`, "Setup · what Ada was given": `${ADA} > Open setup`,
  "Memory": `${ADA} > Open memory`, "Memory · why Ada thinks so": FACT, "Memory · correcting one": `${FACT} > Correct`,
  "Prospects": FOUND, "Prospects · panel widened": `${FOUND} > Widen`, "Prospects · one opened": `${FOUND} > Prospect row`, "Ada · dragging a prospect to the graph": `${FOUND} > Drag Nordfrost out`, "Ada · a prospect on the graph": `${FOUND} > Drag Nordfrost out > Drop it on the graph`, "Ada · all prospects on the graph": `${FOUND} > Place on graph > Close the panel`,
  "Connecting Notion · before": `${ADA} > Open connections`, "Connecting Notion · waiting": NOTION, "Connecting Notion · refused": `${NOTION} > World Notion refuses`, "Connecting Notion · who may use it": `${NOTION} > World Notion agrees`, "Connections": `${NOTION} > World Notion agrees > Let Ada read them`, "Connections · one stopped": `${NOTION} > World Notion agrees > Let Ada read them > World Notion stops`, "Connections · what Ada searched for": `${ADA} > Open connections > See what Ada searched for`,
  "Omcoda · one agent": `${ADA} > Omcoda`, "Omcoda · deploying a second agent": `${ADA} > Omcoda > New agent`, "Ellis · just deployed": TWO, "Omcoda · two agents": `${TWO} > Omcoda`,
};
// Where a path should end, beyond the drawing it shows.
const ENDS = {
  "Stop waiting connects nothing": [`${NOTION} > Stop waiting`, { Notion: "not connected", "Who may use Notion": "not asked", App: "Connecting Notion · before" }],
  "Not now gives nobody access, and it is asked again when you come back": [`${NOTION} > World Notion agrees > Not now > Open connections`, { "Who may use Notion": "nobody", App: "Connecting Notion · who may use it" }],
  "Connected while deploying, it is not asked": [`${NAMED} > World asks the next question > Go on > Connect while deploying > World Notion agrees > Deploy > World accepts Ada > Open connections`, { "Who may use Notion": "Ada", App: "Connections" }],
  "Connecting again keeps the access": [`${NOTION} > World Notion agrees > Let Ada read them > World Notion stops > Connect again > World Notion agrees`, { "Who may use Notion": "Ada", App: "Connections" }],
  "Disconnecting takes the access with it": [`${NOTION} > World Notion agrees > Let Ada read them > Disconnect`, { "Who may use Notion": "not asked", App: "Connecting Notion · before" }],
  "Until its first answer, a conversation has your first words": [`${ADA} > Send > World answer fails`, { "Its name": "your first words" }],
  "After its first answer, it has a name": [`${ADA} > Send > World answer fails > Try again > World answer arrives`, { "Its name": "given by Ada" }],
  "A new conversation begins without a name": [`${WROTE} > End conversation > Send`, { "Its name": "your first words" }],
  "What you forget is gone from the list": [`${FACT} > Forget`, { Memory: "forgotten", App: "Memory" }],
  "A card can come off the graph, and the prospect stays": [`${FOUND} > Place on graph > Close the panel > Take off graph`, { "On the graph": "nothing", Prospect: "found", App: "Canvas · just deployed" }],
  "A file that cannot be read can be tried again": [`${ADA} > Open files > Add file > World stores file > World cannot read file > Read again`, { File: "reading" }],
  "A decision in the list takes you to where it was made": [`${DECIDED} > Confirm > Open decisions > Open the decision`, { View: "at the source", App: "Decision · where it came from" }],
  "Signed in again, you are where you were": [`${ADA} > Open files > Sign out > Send my link > World sends the link > World opens the link`, { App: "Files · a folder" }],
};
function open(text) {
  const g = readCode(text); if (g.problems.length) throw new Error(g.problems.map((p) => `line ${p.line}: ${p.says}`).join("\n"));
  const p = player(g, text), named = g.things.filter((t) => t.kind !== "control"), controls = g.things.filter((t) => t.kind === "control"), by = new Map(controls.map((c) => [c.name, c]));
  const see = (at) => { const v = p.view(at, {}); return Object.fromEntries(named.map((t) => [t.name, v[t.key]?.text])); }, press = (at, c) => p.press(at, { thing: c.key, chosen: {} });
  return { g, p, see, press, controls, by };
}
/** Every press of the paths, then `more` presses by a fixed sequence, starting again at the end of a path now and then. `told` hears each one and can stop it. */
function steps(text, more, seed, told) {
  const { p, see, press, controls, by } = open(text), ends = {}, stops = [], used = new Set(); let round = 0, count = 0, over = false;
  const hear = (b, c, r) => { const a = see(r.at); count++; used.add(c.name); if (r.moment.circle) round++; if (told([b, c.name, a])) over = true; return a; };
  const go = (path) => { let at = p.start(), off = null, b = see(at); for (const n of path.split(" > ").filter(Boolean)) { const c = by.get(n); if (!c) throw new Error(`no control called ${n}`); const r = press(at, c); if (r.refused) { off = n; break; } b = hear(b, c, r); at = r.at; if (over) break; } stops.push(at); return { off, now: b }; };
  for (const [n, path] of [...Object.entries(PATHS), ...Object.entries(ENDS).map(([n, [path]]) => [n, path])]) { ends[n] = go(path); if (over) return { ends, used, round, count }; }
  let at = p.start(), b = see(at); const next = (n) => (seed = (seed * 48271) % 2147483647) % n;
  for (let i = 0; i < more && !over;) { if (!next(40)) { at = stops[next(stops.length)]; b = see(at); } const c = controls[next(controls.length)], r = press(at, c); if (r.refused) continue; i++; b = hear(b, c, r); at = r.at; }
  return { ends, used, round, count };
}

const yours = (n) => !n.startsWith("World"), moved = ([b, , a], ...names) => names.some((n) => a[n] !== b[n]), out = (b) => b.Session === "signed out";
const YOURS = ["Company", "Context", "Agent", "Ellis", "Where", "Conversation", "Turn", "Brief", "Edit", "Decision", "Panel", "File", "Money", "Memory", "Prospect", "Notion", "Who may use Notion", "On the graph"];
const PROMISES = {
  "Signed out, only the door for signing in is shown": [([, , a]) => !out(a) || /^(Sign in|Narrow)/.test(a.App), ["  - App shows Sign in · empty while Session is signed out\n", ""]],
  "Signed out, you change nothing of the company": [(x) => !out(x[0]) || !yours(x[1]) || !moved(x, ...YOURS), ["Here is with Ada, only if Session is signed in", "Here is with Ada"]],
  "Only the personal link signs you in": [(x) => !(out(x[0]) && !out(x[2])) || x[1] === "World opens the link", ["when Send my link is pressed, Link becomes sending", "when Send my link is pressed, Session becomes signed in"]],
  "A thing is there only once it is kept": [([b, n, a]) => ["Company", "Agent", "Ellis"].every((k) => a[k] === b[k] || !/^(established|deployed)$/.test(a[k]) || /^World (keeps|accepts)/.test(n)), ["when World refuses Ellis is pressed, Ellis becomes not saved", "when World refuses Ellis is pressed, Ellis becomes deployed"]],
  "One turn at a time. Only sending or trying again begins one": [([b, n, a]) => b.Turn === a.Turn || a.Turn !== "working" || ["Send", "Try again"].includes(n), ["when Edit brief is pressed, Edit becomes writing", "when Edit brief is pressed, Turn becomes working"]],
  "A turn that was stopped is not answered later": [([b, , a]) => !(b.Turn === "stopped" && a.Turn === "answered"), ["  - while Turn is stopped, World answer arrives is off\n", ""]],
  "Your words are never lost without a press of yours": [([b, n, a]) => !["writing", "not saved", "clash"].includes(b.Edit) || a.Edit !== "none" || yours(n), ["Edit becomes clash, only if Edit is writing", "Edit becomes none, only if Edit is writing"]],
  "Only you confirm, dismiss or withdraw a decision": [([b, n, a]) => b.Decision === a.Decision || a.Decision === "proposed" || yours(n), ["when World agent proposes a decision is pressed, Decision becomes proposed", "when World agent proposes a decision is pressed, Decision becomes confirmed"]],
  "Ada gives a conversation its name only by answering": [([b, , a]) => a["Its name"] !== "given by Ada" || b["Its name"] === "given by Ada" || (a.Turn === "answered" && b.Turn !== "answered"), ["when Conversation becomes open, Its name becomes your first words", "when Conversation becomes open, Its name becomes given by Ada"]],
  "Once named, a conversation keeps its name while it is open": [([b, , a]) => !(b.Conversation === "open" && a.Conversation === "open" && b["Its name"] === "given by Ada") || a["Its name"] === "given by Ada", ["when Turn becomes answered, Its name becomes given by Ada", "when Turn becomes answered, Its name becomes given by Ada\n  - when Turn becomes failed, Its name becomes your first words"]],
  "Nobody may use Notion until you say so": [([b, n, a]) => b["Who may use Notion"] === "Ada" || a["Who may use Notion"] !== "Ada" || ["Let Ada read them", "Connect while deploying"].includes(n), ["Who may use Notion becomes nobody, only if Who may use Notion is not asked", "Who may use Notion becomes Ada, only if Who may use Notion is not asked"]],
  "Notion works only after it said so": [([b, n, a]) => b.Notion === "working" || a.Notion !== "working" || n === "World Notion agrees", ["when Connect is pressed, Notion becomes connecting", "when Connect is pressed, Notion becomes working"]],
  "Not connected, nobody has access": [([, , a]) => !["not connected", "refused"].includes(a.Notion) || a["Who may use Notion"] === "not asked", ["  - when Notion becomes not connected, Who may use Notion becomes not asked\n", ""]],
  "Ada reads Money only after you gave it": [([b, n, a]) => b.Money === a.Money || n === "Give it", ["when World agent asks for Money is pressed, Request becomes open", "when World agent asks for Money is pressed, Money becomes given"]],
  "Taking a card off the graph changes nothing else": [(x) => x[1] !== "Take off graph" || !moved(x, ...YOURS.filter((k) => k !== "On the graph")), ["when Take off graph is pressed, On the graph becomes nothing", "when Take off graph is pressed, On the graph becomes nothing\n  - when Take off graph is pressed, Where becomes Omcoda"]],
  "Closing the panel changes nothing else": [(x) => x[1] !== "Close the panel" || !moved(x, ...YOURS.filter((k) => k !== "Panel")), ["when Close the panel is pressed, Panel becomes closed", "when Close the panel is pressed, Panel becomes closed\n  - when Close the panel is pressed, Edit becomes none"]],
  "What is forgotten is not learned again": [([b, , a]) => b.Memory !== "forgotten" || a.Memory === "forgotten", ["  - while Memory is forgotten, World agent learns is off\n", ""]],
  "The palette changes nothing else": [([b, n, a]) => !/^Choose/.test(n) || Object.keys(a).every((k) => k === "Palette" || a[k] === b[k]), ["when Choose Carbon is pressed, Palette becomes Carbon", "when Choose Carbon is pressed, Window becomes narrow"]],
};

// The work is shared out: the walks over the real rules, and one for each promise that is broken on purpose.
if (!isMainThread) {
  parentPort.on("message", (job) => {
    if (job.walk) { const bad = {}, r = steps(TEXT, job.presses, job.walk, (s) => { for (const [says, [holds]] of Object.entries(PROMISES)) if (!bad[says] && !holds(s)) bad[says] = `${s[1]} → ${s[2].App}`; }); parentPort.postMessage({ bad, ends: r.ends, used: [...r.used], round: r.round, count: r.count }); }
    else { const [holds, [was, is]] = PROMISES[job.broken]; let noticed = false; if (TEXT.includes(was)) steps(TEXT.replace(was, is), 20000, 7, (s) => (noticed = !holds(s))); parentPort.postMessage({ broken: job.broken, noticed }); }
  });
} else {
  const jobs = [...[7, 11, 13, 17].map((walk) => ({ walk, presses: 15000 })), ...Object.keys(PROMISES).map((broken) => ({ broken }))], told = [];
  await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, () => new Promise((ok, no) => {
    const w = new Worker(fileURLToPath(import.meta.url), { workerData: { tessera: TESSERA } }), more = () => { const j = jobs.shift(); if (j) w.postMessage(j); else { w.terminate(); ok(); } };
    w.on("message", (m) => { told.push(m); more(); }); w.on("error", no); more();
  })));
  const walks = told.filter((x) => x.ends), ends = walks[0].ends, used = new Set(walks.flatMap((w) => w.used)), { g, p, controls, by } = open(TEXT), states = g.things.find((t) => t.name === "App").rows.map((r) => r.text);
  check(true, `tessera.yaml can be read: ${g.things.length} things, ${g.lines.length} lines`);
  for (const n of states) { const e = ends[n]; check(e && !e.off && e.now.App === n, `reached: ${n}${!e ? ". No path" : e.off ? `. ${e.off} is off` : e.now.App === n ? "" : `. It shows ${e.now.App}`}${NOT_DRAWN.includes(n) ? " (not drawn yet)" : ""}`); }
  for (const [says, [, want]] of Object.entries(ENDS)) { const e = ends[says], bad = Object.entries(want).filter(([k, v]) => e.now[k] !== v); check(!e.off && !bad.length, `${says}${e.off ? `. ${e.off} is off` : ""}${bad.map(([k]) => `. ${k} is ${e.now[k]}`).join("")}`); }
  const key = (n) => g.things.find((t) => t.name === n).key, chosen = { [key("Company found")]: "Kestrel" }; let at = p.start();
  for (const n of `${ADA} > Open prospects`.split(" > ")) at = p.press(at, { thing: by.get(n).key, chosen: {} }).at;
  const row = p.press(at, { thing: by.get("Prospect row").key, chosen }), v = row.refused ? null : p.view(row.at, chosen); check(v?.[key("App")].text === "Prospects · one opened" && v[key("Opened company")].text === "Kestrel", "pressing the row of Kestrel opens Kestrel");
  const never = controls.filter((c) => !used.has(c.name)); check(!never.length, `every control can be pressed${never.length ? `, but not ${never.map((c) => c.name).join(", ")}` : ""}`); check(!walks.some((w) => w.round), "nothing goes round in a circle");
  for (const says of Object.keys(PROMISES)) { const bad = walks.map((w) => w.bad[says]).find(Boolean); check(!bad, bad ? `${says}. Broken by ${bad}` : says); check(told.find((x) => x.broken === says).noticed, `noticed when broken: ${says}`); }
  console.log(failed ? `${failed} failed` : `All of it holds, over ${walks.reduce((n, w) => n + w.count, 0)} presses.`); process.exit(failed ? 1 : 0);
}
