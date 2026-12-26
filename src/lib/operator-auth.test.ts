import assert from "node:assert/strict";
import { test } from "node:test";
import {
  OPERATOR_COOKIE,
  TEST_OPERATOR_EMAIL,
  TEST_SECRET_MIN_LENGTH,
  isOpenDesk,
  isTestOperatorSecret,
  isOperatorEmail,
  normalizeOperatorEmail,
  operatorLinkPath,
  operatorLinkText,
  operatorRoomScope,
  preferredOperator,
  seedOperatorEmails,
  tokenFromCookieHeader,
} from "./operator-auth";

test("email trims and lowercases", () => {
  assert.equal(normalizeOperatorEmail("  Wale@ApexIntro.com "), "wale@apexintro.com");
});

test("a real email passes; junk does not", () => {
  assert.equal(isOperatorEmail("truthist00@gmail.com"), true);
  assert.equal(isOperatorEmail("not-an-email"), false);
  assert.equal(isOperatorEmail(""), false);
  assert.equal(isOperatorEmail("a@b"), false);
});

test("seed reads a comma list and TEST_EMAIL_TO, no dupes", () => {
  assert.deepEqual(
    seedOperatorEmails({
      TRAVIS_OPERATOR_EMAIL: "Wale@Apex.com, other@apex.com",
      TEST_EMAIL_TO: "wale@apex.com\r",
    }),
    ["wale@apex.com", "other@apex.com"],
  );
});

test("backfill prefers the env-seeded inbox over the oldest row", () => {
  const oldest = { id: "a", email: "wale@apexintro.com" };
  const gmail = { id: "b", email: "truthist00@gmail.com" };
  assert.equal(
    preferredOperator([oldest, gmail], ["truthist00@gmail.com"])?.id,
    "b",
  );
  assert.equal(preferredOperator([oldest, gmail], [])?.id, "a");
});

test("seeded inboxes share the preferred operator's rooms", () => {
  const apex = { id: "a", email: "wale@apexintro.com" };
  const gmail = { id: "b", email: "truthist00@gmail.com" };
  const seeds = ["truthist00@gmail.com", "wale@apexintro.com"];
  assert.deepEqual(operatorRoomScope(apex, [apex, gmail], seeds), {
    ownerId: "b",
    viewerIds: ["a", "b"],
  });
  assert.deepEqual(operatorRoomScope(gmail, [apex, gmail], seeds), {
    ownerId: "b",
    viewerIds: ["a", "b"],
  });
});

test("the personal path is the enter URL", () => {
  assert.equal(operatorLinkPath("abc+def"), "/enter/abc%2Bdef");
});

test("mail copy names the same link, not a code", () => {
  const body = operatorLinkText("https://travis.example/enter/tok");
  assert.match(body, /personal Travis link/);
  assert.match(body, /https:\/\/travis\.example\/enter\/tok/);
  assert.doesNotMatch(body, /password|one-time code/i);
});

test("open desk is a flag for local and preview, and never opens production", () => {
  assert.equal(isOpenDesk({}), false);
  for (const v of ["", "0", "no"]) assert.equal(isOpenDesk({ TRAVIS_OPEN_DESK: v }), false);
  for (const v of ["1", "true", "YES"]) {
    assert.equal(isOpenDesk({ TRAVIS_OPEN_DESK: v }), true);
    assert.equal(isOpenDesk({ TRAVIS_OPEN_DESK: v, VERCEL_ENV: "preview" }), true);
    assert.equal(isOpenDesk({ TRAVIS_OPEN_DESK: v, VERCEL_ENV: "production" }), false);
  }
  assert.equal(isOpenDesk({ VERCEL_ENV: "production" }), false);
  assert.equal(isOpenDesk({ VERCEL_ENV: "preview" }), false);
});

test("the walks sign in with a real secret only", () => {
  const secret = "k".repeat(TEST_SECRET_MIN_LENGTH);
  const on = { TRAVIS_TEST_OPERATOR_COOKIE: secret };
  assert.equal(isTestOperatorSecret(secret, on), true);
  assert.equal(isTestOperatorSecret(`${secret}x`, on), false);
  assert.equal(isTestOperatorSecret("", on), false);
  assert.equal(isTestOperatorSecret("", {}), false);
  assert.equal(isTestOperatorSecret(secret, {}), false);
  const guessable = [TEST_OPERATOR_EMAIL, "short", `someone-with-a-long-name@example-company.com`];
  for (const v of guessable) {
    assert.equal(isTestOperatorSecret(v, { TRAVIS_TEST_OPERATOR_COOKIE: v }), false, v);
  }
});

test("cookie header yields the token and ignores neighbors", () => {
  const header = `other=1; ${OPERATOR_COOKIE}=tok%2B1; theme=mission`;
  assert.equal(tokenFromCookieHeader(header), "tok+1");
  assert.equal(tokenFromCookieHeader(null), "");
});
