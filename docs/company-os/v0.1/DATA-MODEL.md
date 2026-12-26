# Travis Company OS v0.1: data model

**Status:** rewritten with the [PRD](PRD.md) on 26 December 2026, and accepted with it. It follows from the [state model](STATE-MODEL.md). No table exists yet, and none is made without the founder's word (PRD Q3).

## 1. What is kept, and what is not

One question for each state: does it need to survive a refresh, be seen by someone else, or be read later?

| State | So |
|---|---|
| Company, agent, conversations, turns, files, versions, prospects, decisions, access, requests | **Database** |
| The originals of uploaded files | **File storage**, not reachable from outside. The database holds their address and their text |
| Memories | **The memory service** (PRD D20). Your corrections, and what is forgotten: **database**, and they win |
| Keys of connections | **Secret storage of the server**. Never in a record, a log, a page or the model |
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
company ─┬─ folder ─── file ─── file_version ──── came from ──► turn
         ├─ prospect ─┬─ person
         │            └─ prospect_change ──────── came from ──► turn, file_version or page
         ├─ decision ──────────────────────────── came from ──► turn
         ├─ connection
         ├─ placement
         └─ agent ─┬─ grant ──► folder, connection or list
                   ├─ mandate_revision
                   ├─ conversation ─── turn ─┬─ turn_used ──► anything it read
                   │                         └─ request
                   └─ memory ─── memory_evidence ──► turn, file_version or prospect_change
```

Above `agent`: what stays if the agent goes. Below it: what is its own.

### `company`

| Field | Rule |
|---|---|
| `id`, `name` | 1 to 60 characters |
| `owner_id` | → `travis.operator`. One company for each owner in v0.1 |

### `agent`

| Field | Rule |
|---|---|
| `id`, `company_id`, `name` | Any number for each company. No name twice |
| `role` | `ogent` or `analyst`. Never changed. Which modules a role brings is in the code, not here |

Deploying writes the agent, its first mandate, its own folder and its grants **together, or none of them**.

### `conversation`

| Field | Rule |
|---|---|
| `id`, `agent_id` | |
| `name` | Up to 60 characters. The agent names it after its first answer. Until then, your first words. A file it saved shows this name as where it came from |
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

### `mandate_revision`

`id`, `agent_id`, `number`, `text`. Written once, by you only.

### `folder`

| Field | Rule |
|---|---|
| `id`, `company_id`, `name` | No name twice in one parent |
| `parent_id` | Empty at the top |
| `made_for_agent_id` | Only for an agent's own folder. That one agent may write there, and no other |

### `file`

| Field | Rule |
|---|---|
| `id`, `folder_id`, `name` | |
| `kind` | `given`, which you put in, or `written`, a document made here |
| `latest` | The number of the latest version |
| `removed_at` | Hides it and stops the agent reading it. The record stays, so evidence can say what is gone |

The discovery brief is a `written` file in the agent's own folder.

### `file_version`

Written once. No code changes or removes one, except that removing a file for good empties `text` and `stored_at`.

| Field | Rule |
|---|---|
| `id`, `file_id`, `number` | 1, 2, 3 …. No number twice in a file |
| `stored_at` | Where the original is. Only for `given` |
| `text` | What the agent reads. For `written` the whole text, as Markdown, at most 100,000 characters |
| `reading` | `waiting`, `reading`, `ready`, `failed`. Always `ready` for `written` |
| `problem` | Only when `failed`: `locked`, `damaged`, `too_large`, `only_pictures`, `kind` |
| `saved_by` | `person` or `agent`. For `given`, only `person` |
| `turn_id` | The turn it came from. Always there when the agent saved it |
| `decision_id` | The confirmed decision that led to it, if the agent named one |
| `restored_from` | The number it was brought back from, if it was |

Passages for searching are made from `text` and can be made again, so they are not a record.

### `prospect`

| Field | Rule |
|---|---|
| `id`, `company_id`, `name`, `place` | |
| `website` | Two prospects never have the same one. That is how a double is noticed |
| `stage` | `found`, `worth_approaching`, `contacted`, `talking`, `not_a_fit`. Only a person sets `contacted` or `talking` |
| `why` | One or two sentences |

`person`: `prospect_id`, `name`, `role`, `reach`. `prospect_change`: which field, from what, to what, by whom, and the source. Required when the agent made it.

### `connection`

| Field | Rule |
|---|---|
| `id`, `company_id`, `service` | `notion` in v0.1 |
| `account` | Whose it is, as the service names it |
| `state` | `connecting`, `working`, `stopped`, `disconnected` |
| `key_name` | The name of the secret. Never the key |
| `checked_at` | When it last answered |

### `grant`

`agent_id`, one folder, one connection **or** one list of the company (`prospects`), `may`: `read`, or `write` for its own folder only. No row means no access. A folder's grant counts for the folders in it. An Ogent is deployed with `write` on `prospects`. Any other agent can only be given `read`.

### `memory`

What we keep beside the memory service.

| Field | Rule |
|---|---|
| `id`, `agent_id`, `service_id` | Which one it is there |
| `kind` | `fact` or `conclusion` |
| `text` | As learned |
| `your_text` | Your wording. When there is one, it is the only one the agent is told |
| `state` | `held`, `corrected`, `forgotten` |

`memory_evidence`: what it rests on, and the exact words. A memory without evidence cannot be saved. A forgotten memory keeps its evidence, so the same evidence does not bring it back.

### `turn_used`

`turn_id`, what was read (file version, prospect, memory, decision, page or search), and the words. The server writes it while reading, never the model.

### `request`

`id`, `turn_id`, `needs` (`file`, `folder`, `connection` or `answer`), `text`, `state` (`open`, `answered`, `dismissed`). At most one open for each agent.

### `decision`

| Field | Rule |
|---|---|
| `id`, `company_id`, `agent_id` | The company's. The agent is the one it came up with |
| `text` | The words that count, at most 500 characters |
| `proposed_text` | What the agent proposed, if you changed the words |
| `proposed_by` | `person` or `agent` |
| `state` | `proposed`, `confirmed`, `dismissed`, `withdrawn` |
| `source_turn_id` | Always there. A decision without a source cannot be saved |
| `settled_by`, `settled_at`, `withdrawn_at` | Who confirmed or dismissed it, and when |

### `placement`

`company_id`, `workspace_agent_id` (empty on Omcoda's own graph), what is there, `x`, `y`.

What is there is one agent, file, prospect, memory, decision or connection, **or** one whole module. It is a reference and never a copy. One for each thing in each workspace, and the same thing may be in several. Taking a card off removes this row only. Removing a file removes its placements. The last move wins, because a place on the graph means nothing.

An agent's memory can only be placed in its own workspace.

## 4. The lines

| Line | Comes from |
|---|---|
| Revision **written in** a conversation | `file_version.turn_id` |
| Decision **decided in** a conversation | `decision.source_turn_id` |
| Revision **because of** a decision | `file_version.decision_id` |
| Memory **learned from** something | `memory_evidence` |
| Answer **used** something | `turn_used` |
| Agent **reads** a folder, connection or list | `grant` |

A line shows only when both its ends are on the graph.

Each is a real reference in the database, so a line can never point at something that is not there. A general table of relationships comes when things may be linked freely (PRD D11).

## 5. From one state to the next

- **Saving a revision.** The writer names the number it started from. In one step: if `latest` is still that number, the revision is written and `latest` goes up. If not, nothing is written and the writer is told the newer number. For you that is a clash. For the agent it means read again.
- **Beginning a turn.** The message, and the conversation if none is open, are written before the model is asked. So a failure can never lose what you wrote.
- **While it works.** The work runs on the server and does not need the page. It renews `alive_at`.
- **Everything a turn writes** — an answer, a revision, a proposal — counts only if that turn is still `working` on the same `attempt`. This is what makes a late answer harmless.
- **Interrupted.** A turn that is `working` with an `alive_at` older than 30 seconds is marked `failed: interrupted` by whoever looks next. No timer is needed.
- **Reading a file.** The upload is confirmed before reading begins. Reading runs on the server. One that stops half way is begun again, at most three times.
- **Taking an access away** counts at the next use, because the grant is looked up each time. What was read already stays in `turn_used`.
- **Settling a decision** works only from the state it is in, so the second of two windows is refused.

## 6. Doing things twice

| Twice | Result |
|---|---|
| Establish or Deploy, sent again | The same `id`: the first one is given back |
| Establish, from two windows | The database allows one. The second window is shown it |
| Deploy, from two windows | Two different marks make two agents, if the names differ. The same name is refused, and the one that has it is shown |
| The same thing placed twice in one workspace | One card, where it was put last |
| The same message sent again | The same turn |
| Two different messages at once | The second is refused: one turn at a time. Its text stays in the box |
| The same revision sent again | The same revision |
| Try again pressed twice | One attempt |
| Confirm pressed twice | Confirmed once |
| The same file added again to the same folder | You are asked: a new version, or both |
| The same company found again | The prospect that is there, with a new source |

## 7. Who can reach it

- **Signing in.** Only the secret of a personal link, for an address on the allowlist (`TRAVIS_OPERATOR_EMAIL`, `TEST_EMAIL_TO`). An email address as the cookie is refused. There is no way in without signing in, whatever `TRAVIS_OPEN_DESK` says. The allowlist is checked too, because the existing app can make accounts for addresses that are not on it.
- **More than one address of yours** on the allowlist opens the same company, as it opens the same rooms today.
- **Every request** finds its company from who is signed in, then the record within that company. A record of another company is answered as "not found".
- **The agent's abilities** are made for one agent and one turn on the server, and look up the grant at every use.
- **Originals** are given only through the server, after the same check.
- **Identity.** The model gives a text and a revision number, never an identity.
- **One agent never reaches another's** conversation, memory or own folder, unless you give it that folder to read.
- **What leaves.** To the model provider, with each turn: the mandate, confirmed decisions, the open conversation, the memories that bear on it, and the parts of files and prospects it read. For learning, the memory service sends the turn to a model too. To the web search: the words it searches for. To Notion: which page to read. Nothing goes anywhere else. Logs hold marks, states and times, never messages, briefs or mandates.

## 8. How long

Everything is kept until the founder decides otherwise. Nothing in v0.1 removes a record, except a file you remove for good. Copies for safety are the database's own. Whether they are on has not been checked.

## 9. Bringing it in

A script of its own that only adds the schema and its tables, and can be run twice. It is not part of `npm run db:push`. It runs first on a database that is not the live one, then on the live one when the founder says so. Taking it out is removing the one schema.
