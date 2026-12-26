# Travis Company OS v0.1: data model

**Status:** accepted with the [PRD](PRD.md) on 26 December 2026. It follows from the [state model](STATE-MODEL.md). No table exists yet, and none is made without the founder's word (PRD Q3).

## 1. What is kept, and what is not

One question for each state: does it need to survive a refresh, be seen by someone else, or be read later?

| State | So |
|---|---|
| Company, agent, conversations, turns, revisions, decisions | **Database** |
| Where cards sit | **Database**. Your arrangement is there on another computer |
| Saving, not saved, clash | **Memory of the page.** They are about one attempt |
| What you are writing and have not saved or sent | **Storage of the browser**, until it is saved, sent or discarded |
| Zoom and where you look | **Storage of the browser**, for each company |
| The view to go back to | **Memory of the page** |
| Palette | **Storage of the browser**, where the app keeps it today |
| An answer while it is being written | **Never kept in part.** After a refresh the page says Working, then shows the whole answer |
| Which place you see, the lines, what the agent may do, "waiting for you" | **Never kept.** Worked out from the records or from the abilities themselves |

## 2. Where

The Postgres that Travis uses, in a schema of its own: `company_os`. The existing `travis` and `langgraph` schemas are not changed. The one link between them is the person: `travis.operator`.

A schema of its own means the new version can be seen, copied or taken out as one thing.

## 3. Records

Every `id` is made by the page or the server before the first attempt, and is the mark that makes asking twice harmless. Every record has the time it was made.

```text
company ─── agent ─┬─ conversation ─── turn
                   ├─ document ─── document_revision ──┐ came from
                   ├─ decision ─────────────── turn ◄──┘
                   └─ placement
```

### `company`

| Field | Rule |
|---|---|
| `id`, `name` | 1 to 60 characters |
| `owner_id` | → `travis.operator`. One company for each owner in v0.1 |

### `agent`

| Field | Rule |
|---|---|
| `id`, `company_id`, `name` | One agent for each company in v0.1 |
| `role` | `ogent` |

Deploying writes the agent, its mandate document and the mandate's first revision **together, or none of them**.

### `conversation`

| Field | Rule |
|---|---|
| `id`, `agent_id` | |
| `ended_at` | Empty while open. At most one open for each agent |

### `turn`

| Field | Rule |
|---|---|
| `id`, `conversation_id`, `agent_id`, `number` | Numbers do not repeat in a conversation |
| `message` | What you wrote, 1 to 20,000 characters. Never changed |
| `state` | `working`, `answered`, `failed`, `stopped`. At most one `working` for each agent |
| `attempt` | Goes up with each Try again |
| `answer` | Only when `answered` |
| `problem` | Only when `failed`: `provider`, `refused`, `too_long`, `interrupted` |
| `mandate_revision_id` | The mandate it was answered under |
| `alive_at` | Renewed every 10 seconds while working |
| `finished_at` | |

### `document`

| Field | Rule |
|---|---|
| `id`, `agent_id`, `kind` | `mandate` or `brief`. One of each for an agent |
| `title` | |
| `latest` | The number of the latest revision |

### `document_revision`

Written once. No code changes or removes one.

| Field | Rule |
|---|---|
| `id`, `document_id`, `number` | 1, 2, 3 …. No number twice in a document |
| `text` | The whole text, as Markdown. At most 100,000 characters |
| `saved_by` | `person` or `agent`. For a mandate, only `person` |
| `turn_id` | The turn it came from. Always there when the agent saved it |
| `decision_id` | The confirmed decision that led to it, if the agent named one |
| `restored_from` | The number it was brought back from, if it was |

### `decision`

| Field | Rule |
|---|---|
| `id`, `agent_id` | |
| `text` | The words that count, at most 500 characters |
| `proposed_text` | What the agent proposed, if you changed the words |
| `proposed_by` | `person` or `agent` |
| `state` | `proposed`, `confirmed`, `dismissed`, `withdrawn` |
| `source_turn_id` | Always there. A decision without a source cannot be saved |
| `settled_by`, `settled_at`, `withdrawn_at` | Who confirmed or dismissed it, and when |

### `placement`

`agent_id`, the card (`agent`, a document or a decision), `x`, `y`. One for each card. The last move wins, because a place on the canvas means nothing.

## 4. The lines

| Line | Comes from |
|---|---|
| Revision **written in** a conversation | `document_revision.turn_id` |
| Decision **decided in** a conversation | `decision.source_turn_id` |
| Revision **because of** a decision | `document_revision.decision_id` |

Each is a real reference in the database, so a line can never point at something that is not there. A general table of relationships comes when things may be linked freely (PRD D11).

## 5. From one state to the next

- **Saving a revision.** The writer names the number it started from. In one step: if `latest` is still that number, the revision is written and `latest` goes up. If not, nothing is written and the writer is told the newer number. For you that is a clash. For the agent it means read again.
- **Beginning a turn.** The message, and the conversation if none is open, are written before the model is asked. So a failure can never lose what you wrote.
- **While it works.** The work runs on the server and does not need the page. It renews `alive_at`.
- **Everything a turn writes** — an answer, a revision, a proposal — counts only if that turn is still `working` on the same `attempt`. This is what makes a late answer harmless.
- **Interrupted.** A turn that is `working` with an `alive_at` older than 30 seconds is marked `failed: interrupted` by whoever looks next. No timer is needed.
- **Settling a decision** works only from the state it is in, so the second of two windows is refused.

## 6. Doing things twice

| Twice | Result |
|---|---|
| Establish or Deploy, sent again | The same `id`: the first one is given back |
| Establish or Deploy, from two windows | The database allows one. The second window is shown it |
| The same message sent again | The same turn |
| Two different messages at once | The second is refused: one turn at a time. Its text stays in the box |
| The same revision sent again | The same revision |
| Try again pressed twice | One attempt |
| Confirm pressed twice | Confirmed once |

## 7. Who can reach it

- **Signing in.** Only the secret of a personal link, for an address on the allowlist (`TRAVIS_OPERATOR_EMAIL`, `TEST_EMAIL_TO`). An email address as the cookie is refused. There is no way in without signing in, whatever `TRAVIS_OPEN_DESK` says. The allowlist is checked too, because the existing app can make accounts for addresses that are not on it.
- **More than one address of yours** on the allowlist opens the same company, as it opens the same rooms today.
- **Every request** finds its company from who is signed in, then the record within that company. A record of another company is answered as "not found".
- **The agent's abilities** are made for one agent and one turn on the server. The model gives a text and a revision number, never an identity.
- **What leaves.** The mandate, the brief, confirmed decisions and the open conversation go to the model provider with each turn. Nothing goes anywhere else. Logs hold marks, states and times, never messages, briefs or mandates.

## 8. How long

Everything is kept until the founder decides otherwise. Nothing in v0.1 removes a record. Copies for safety are the database's own. Whether they are on has not been checked.

## 9. Bringing it in

A script of its own that only adds the schema and its tables, and can be run twice. It is not part of `npm run db:push`. It runs first on a database that is not the live one, then on the live one when the founder says so. Taking it out is removing the one schema.
