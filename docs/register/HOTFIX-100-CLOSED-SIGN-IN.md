# Hotfix 100 — Closed sign-in

**Number:** `100` — next engineer hotfix is `101`. Never reuse. Index: [`HOTFIXES.md`](./HOTFIXES.md).  
**Seat:** Engineer. Founder, 26 December 2026: fix the open sign-in as its own pull request, and check the tests that rely on it.  
**When:** 2026-12-26  
**PR title shape:** `Hotfix 100 — closed sign-in`  
**Test:** [`HOTFIX-100-CLOSED-SIGN-IN-TEST.md`](./HOTFIX-100-CLOSED-SIGN-IN-TEST.md)

---

## Why

Three ways in without a personal link, each seen on a local run of `main`:

1. **An email address was a password.** `resolveOperator` took a `travis_op` cookie holding any well-formed address as that person. The founder's address opened the founder's rooms. An unknown address got a new account. This came with packet 020, for the runtime walks.
2. **Production asked nobody.** `isOpenDesk` (077) was on by default there: no cookie was the founder.
3. **Six doors never asked at all.** Making a Cursor agent (`POST /api/agents`), files by id, repositories and models, integration status, seats, and done-phrases.

## Cut

1. Only a secret signs in: the token of a personal link, or the walks' secret.
2. The open desk is a flag for local and preview. On production it is always off, whatever the flag says. This retires that part of 077.
3. The six doors ask who is there. A file is also checked against its room: another person's file is "Not found".
4. The walks sign in with `TRAVIS_TEST_OPERATOR_COOKIE` as a real secret, 32 characters or more and not an address. It opens `test-runner@travis.internal` and its own rooms, as before.
5. `src/lib/api-doors.test.ts`: a new API route without a sign-in check fails the unit tests.

## Founder ops — before this is previewed or merged

1. **Try your personal link** (`/enter/…`) on the live app. After this merges it is the only way in. If you have lost it, the login door mails it again, and only if Resend is set up.
2. Make one secret:

   ```bash
   openssl rand -hex 32
   ```

3. Set it as `TRAVIS_TEST_OPERATOR_COOKIE` in **both** places: GitHub → Actions secrets, and Vercel → environment variables, for Preview and Production. Until both match, `runtime-doors` is red with a sentence that says so. The app itself stays closed and safe.

## Must-not

- Do not accept an address as a cookie again, for tests either.
- Do not turn the desk open on production to take plates. Use a preview with `TRAVIS_OPEN_DESK=1`.

## Not in this cut

- **Accounts already made through the hole are still there**, and such an address can ask for a link to its own, empty, rooms. To see them:

  ```sql
  select email, created_at from travis.operator order by created_at;
  ```

- The live database and live site were not touched or tested.
