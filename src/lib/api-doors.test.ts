import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

/** Hotfix 100 — a new API door is closed unless it is named here with a reason. */
const API = fileURLToPath(new URL("../app/api", import.meta.url));
const OPEN: Record<string, string> = {
  "operator/link/route.ts": "asks for the personal link, so nobody is signed in yet",
  "agents/options/route.ts": "only redirects to integrations/options, which is closed",
};

test("every API handler asks who is there", () => {
  const files = readdirSync(API, { recursive: true, encoding: "utf8" })
    .map((f) => relative(API, join(API, f)).replaceAll("\\", "/"))
    .filter((f) => f.endsWith("route.ts"));
  assert.ok(files.length > 20, "found the routes");
  for (const open of Object.keys(OPEN)) assert.ok(files.includes(open), `${open} is gone`);
  for (const file of files) {
    if (OPEN[file]) continue;
    const src = readFileSync(join(API, file), "utf8");
    const handlers = src.split(/^export async function (?=GET|POST|PUT|PATCH|DELETE)/m).slice(1);
    assert.ok(handlers.length, `${file}: no handler found`);
    for (const h of handlers) {
      assert.match(h, /await (requireOperator|requireOwnedSession)\(/, `${file} ${h.slice(0, 6)}`);
    }
  }
});

test("an email address never signs anyone in", () => {
  const src = readFileSync(new URL("../server/operator.ts", import.meta.url), "utf8");
  const body = src.slice(src.indexOf("export async function resolveOperator"), src.indexOf("export async function requireOperator"));
  assert.doesNotMatch(body, /operatorByEmail|isOperatorEmail|insert\(/);
});
