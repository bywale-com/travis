# Test spec — 100 Closed sign-in

**Hotfix:** [`HOTFIX-100-CLOSED-SIGN-IN.md`](./HOTFIX-100-CLOSED-SIGN-IN.md)

Do the founder ops in the hotfix first. Fill **I saw** on each step before the next.

---

### 1. No link, no rooms

**Do:** Open the app in a private window.

**Expect:** The login door. `/api/rooms` answers 401.

**I saw:**

### 2. Your link

**Do:** Open your personal `/enter/…` link in that window.

**Expect:** Your rooms, as before. Files and images in the Log still open.

**I saw:**

### 3. An address is not a key

**Do:** In a private window, set the cookie `travis_op` to your email address and reload.

**Expect:** The login door.

**I saw:**

### 4. The walks

**Do:** Look at `runtime-doors` on this deploy.

**Expect:** Green. If it says the app does not accept `TRAVIS_TEST_OPERATOR_COOKIE`, the two copies of the secret differ.

**I saw:**
