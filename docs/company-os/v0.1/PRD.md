# Travis Company OS v0.1: PRD

**Status:** outcomes, scope and slice order accepted by the founder on 26 December 2026, for computers only. Slice 1 is drawn and waits for review. Nothing is built.
**Beside this:** [`STATE-MODEL.md`](STATE-MODEL.md) · [`DATA-MODEL.md`](DATA-MODEL.md) · [`rules.yaml`](rules.yaml) · [`INTERACTION-DESIGN.md`](INTERACTION-DESIGN.md) · [Paper](https://app.paper.design/file/01MAQV12EJVZQEK6SNJBMV70AZ) · [Vision](../VISION.md) · [Process](../PROCESS.md)

v0.1 proves one thing: **you can put an agent to work in your company, leave, and come back to the same agent and the same work.** The example is Omcoda, its first Ogent, and the discovery brief for the first cold storage customer interview.

---

## 1. Outcomes

Each can be checked by someone who never sees the code.

**Omcoda and its agent**

- **O1. Establish the company.** You type "Omcoda" and press Establish. From then on the top left says Omcoda, and opening Travis Company OS brings you back to it.
- **O2. Deploy an Ogent.** You give the agent a name and a mandate, and press Deploy. It appears on the canvas with its name, its role "Ogent" and its mandate.
- **O3. A failed deployment leaves no mess.** If deploying fails, you are told, and what you typed is still there. However often you try again, there is one agent.
- **O4. See what it is and what it may do.** The agent's card shows its mandate, what it can do, and what it cannot. The list comes from the abilities it really has. You can change its name and its mandate. Earlier mandates are kept.

**Talking and working**

- **O5. Converse.** You ask about the first cold storage interview and the answer appears as it is written.
- **O6. A failed answer never looks like an answer.** If the model fails, is too slow or is cut off, the message says so and why. Your message is kept, and Try again answers that same message.
- **O7. Stop it.** Stop ends the work. Anything the agent had already saved stays, and the message says what that was.
- **O8. It writes the brief.** Asked for a discovery brief, the agent saves one. It appears on the canvas as revision 1, with a line to the conversation it came from.
- **O9. It revises the brief.** Asked to change the first question, it saves revision 2 with the new question. Revision 1 can still be read.
- **O10. You revise it too.** You edit the brief and save. That is the next revision, marked as yours, and the agent works from it in its next answer.
- **O11. A failed save loses nothing.** If saving fails, the last saved revision is untouched, your text is still in the editor, and the page says it is not saved.
- **O12. Neither of you overwrites the other.** If the agent saves while you are writing, you see that it did, and choose: keep yours as the next revision, or take the agent's.

**Decisions and where they came from**

- **O13. Only you make it a decision.** The agent can propose one. It counts, and the agent relies on it later, only after you press Confirm. A dismissed one is not raised again as decided.
- **O14. Trace it.** From a decision you open the exact message it came from. From a revision of the brief you reach the message, and the decision if there was one, that led to it. Back returns you to the view you had.

**Leaving and returning**

- **O15. Find your way.** You can move, zoom and arrange the canvas, bring a related card forward, and return to the view you had. Your arrangement is there tomorrow.
- **O16. Leaving does not stop the work.** Close the page during an answer. When you return, the answer is there.
- **O17. Return to the same agent.** End the conversation, sign out, and sign in again. The agent, the revised brief, the decision and its source are as you left them. **In a new conversation, without being shown the old one, the agent tells you the current first question and the decision you confirmed.**

**Trust**

- **O18. It never claims what is not so.** "Saved" appears only after the record is saved. When the agent says it changed the brief and it did not, no saved revision is shown beside its words.
- **O19. Only you get in.** Without your personal link nobody sees or changes anything of the company, and nobody can spend money through its agent.
- **O20. The Travis you have is untouched.** Rooms, voice, seats and backlog work as before, with the same records.
- **O21. It works for everyone who uses it.** Everything works in Mission and in Carbon, with the keyboard alone, and with reduced motion.

## 2. Scope

### In

- One company, one agent, one kind of document the agent writes: the discovery brief.
- Text conversation, streamed. Any number of conversations, one open at a time.
- Decisions you confirm. Revisions of the brief and the mandate.
- A canvas with the agent, the brief and the decisions, and the lines between them.
- Its own address, `/company`, in the existing application.
- A computer: windows from 1024 wide.

### Not in, and why

| Left out | Why | When |
|---|---|---|
| Voice | It is built around rooms today. Continuity is the harder thing to prove, and text proves it | v0.2 is the proposal |
| Browsing, connections, shell | Independent research is the Agency milestone. It needs its own limits and evidence | Agency |
| Delegation, other agents, "New agent" | One agent must last before two can share work | Agency |
| Scheduled or self-started work | It needs a mandate with permissions, and approvals | Initiative |
| Sending anything to anyone outside | Same | Initiative |
| More than one company, more than one person | One of each first. The records allow for it | Later |
| Linking anything to anything by hand | Three kinds of relationship cover the example | When a second document kind arrives |
| Removing the company, the agent or a document | Final, and not needed to prove v0.1. Reaching a wrong name is solved by renaming | Later |
| Bringing rooms into the company | No transition is authorised. Nothing in v0.1 reads or changes a room | Founder decides |
| Phones | A canvas needs room. On a narrow window the page says so | Answered (Q1) |
| XREAL, touch wall, always listening | Research | Not planned |

**From the plates.** The rail in plates 05 to 10 has six buttons, and the bar has a microphone and a voice button. v0.1 draws only what works: a button that does nothing is not shown. Northbank, Scout and the shortlist are illustrations and never appear as data.

## 3. Words

| Word | Means |
|---|---|
| **Travis** | The product. Never the agent's name by default |
| **Company** | Who the work belongs to. Omcoda |
| **Agent** | One lasting worker of a company, with a name you give it |
| **Ogent** | A role: responsible for commercial origination |
| **Mandate** | What the agent is there to do, in your words |
| **Conversation** | One encounter with the agent. It opens with your first message and closes when you end it |
| **Turn** | One message of yours and the answer to it |
| **Brief** | The document the agent maintains |
| **Revision** | The whole text of a document as it was saved once. It never changes |
| **Decision** | One sentence you confirmed, with the message it came from |
| **Source** | The message, decision or revision something came from |

## 4. Modules

| Module | Owns |
|---|---|
| **Door** | Signing in, establishing the company, deploying the agent. One at a time, until there is a workspace |
| **Top** | Which company and agent, the palette, signing out |
| **Rail** | Going to the conversation, the brief or the decisions |
| **Canvas** | The cards, the lines between them, where you are looking |
| **Agent card** | Who the agent is, what it may do, and the conversation with it |
| **Brief card** | The brief, its revisions, writing in it |
| **Decision card** | One decision and its source |

**One big card at a time.** The card you are working in is large. The others are small and say only what they are and how they stand.

## 5. Inventory

This is every control and status that the outcomes need, so scope can be judged now. While a slice is drawn, its rows are completed, corrected and compared with the drawing in both directions, as [`PROCESS.md`](../PROCESS.md) asks. **Rule** is the name in `rules.yaml`. "View" means no rule reads it: it changes what you look at.

### 5.1 Door · slice 1

Completed with the drawings. `check-slice.mjs` compares these rows with them in both directions.

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `canvas` | The ground under everything, with its dots | – | Only holds | View |
| `door` | The card in the middle | With a field · without one, when established | Only holds | View |
| `door.question` | What this step asks, or what is now true | "Sign in" · "Check your email" · "What is your company called?" · "Omcoda is established" | Only shows | `App` |
| `door.form` | The label and its field | Not there when established | Only holds | View |
| `door.label` | What to write | "Your email address" · "Company name" | Goes into the field | View |
| `door.email` | Where your personal link is sent | Empty · typed · not an email · locked while sending | – | `Link` |
| `door.company_name` | The company's name | Empty · typed · locked while establishing | – | `Name field` |
| `door.finish` | The button and the words under it | – | Only holds | View |
| `door.send_link` | Asks for the link. The answer is the same for an address we do not know | "Send my link" · "Sending…" · "Send it again" · "Try again" | Sends the existing personal link | `Send my link` |
| `door.establish` | The main button | Off while empty · "Establish" · "Establishing…", also while checking · "Try again" | Makes the company, once | `Establish` |
| `door.help` | What to expect, under the button. When established: "It has no agent yet." | Shown · not there while there is a problem | Only shows | `App` |
| `door.problem` | What went wrong, in words, in the place of the help | Shown · not shown | Only shows | `App` |
| `door.narrow` | Narrower than 1024: "Travis Company OS needs a wider window." | Shown · not shown | Only shows | `Window` |

### 5.2 Top · slice 1

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `top` | The bar. The same on every screen | – | Only holds | View |
| `top.where` | Where you are | – | Only holds | View |
| `top.wordmark` | TRAVIS | – | Only shows. From slice 3, shows the whole canvas | View |
| `top.company` | The company's name | Not there before it is established · at rest · being typed · not saved | Press to rename in place | `Rename` |
| `top.company.problem` | "Not saved. It is still called Omcoda. Press Enter to try again." | Not there · there | Only shows | `New name` |
| `top.connection` | "Not connected. What you write is kept here." | Not there · there | Only shows | `Connection` |
| `top.actions` | The palette and Sign out | – | Only holds | View |
| `top.palette` | Mission or Carbon | One of the two | Only holds. This browser remembers | `Palette` |
| `top.palette.mission` | The light one | Chosen · not chosen | Changes to Mission | `Choose Mission` |
| `top.palette.carbon` | The dark one | Chosen · not chosen | Changes to Carbon | `Choose Carbon` |
| `top.sign_out` | – | Not there when signed out | Signs out here. Work goes on | `Sign out` |

### 5.2a Door · slice 2

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `door.agent_name` | The agent's name. Empty, never filled in for you | Empty · typed | – | View |
| `door.role` | "Ogent. Responsible for commercial origination." The only role in v0.1, so it is not a choice | – | Only shows | View |
| `door.mandate` | What it is there to do | Empty · typed | – | View |
| `door.access` | What it will be able to do, and not | – | Only shows | View |
| `door.deploy` | The main button | Off while a field is empty · ready · saving · not saved | Makes the agent, once | `Deploy` |

### 5.2b Top and rail · slice 3

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `top.agent` | The agent's name | – | Goes to the agent card | View |
| `rail.conversation` | The conversation | At rest · you are there | Goes there | View |
| `rail.brief` | The brief | Not there before the first revision · at rest · you are there | Goes there | View |
| `rail.decisions` | The decisions, and how many wait for you | Not there before the first · at rest · you are there | Goes there | View |

### 5.3 Canvas · slice 3

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `canvas.ground` | The dots | – | Drag or scroll to move, pinch or ⌘-scroll to zoom, arrow keys to move | View |
| `canvas.card` | Any card | At rest · focused · being moved · not saved where you put it | Press to focus. Drag its top to move it | View |
| `canvas.line` | One relationship, with its words: "written in", "decided in", "because of" | At rest · belongs to what is focused | Goes to the other end | `Show source` |
| `canvas.back` | Back to where you were | Not there · there | Returns the exact view | `Back to where I was` |
| `canvas.zoom` | Nearer, farther, and how near | 25 to 200% | Zooms | View |
| `canvas.fit` | Everything | – | Fits all cards | View |

### 5.4 Agent card and conversation · slices 2, 4 and 7

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `agent.identity` | Its name, and its role beside it | – | Only shows | `Agent` |
| `agent.mandate` | The current mandate | At rest · open | Opens the whole text and earlier ones | View |
| `agent.edit` | Name and mandate | At rest · writing · saving · not saved · changed elsewhere | A new mandate counts from the next message | View |
| `agent.access` | Can: read and write its brief, read confirmed decisions, propose a decision. Cannot: browse, send anything outside, run commands, reach rooms | – | Only shows | View |
| `talk.empty` | What to do first, in one sentence with the agent's name | Shown · not shown | Only shows | `Conversation` |
| `talk.message` | What you wrote | – | Only shows | `Turn` |
| `talk.answer` | What it answered | Being written · whole | Only shows | `Turn` |
| `talk.status` | Working · Failed, with the reason · Stopped · Not sure, checking | As named | Only shows | `Turn status` |
| `talk.receipt` | "Saved revision 2 of the brief." It is made from the record, never from the agent's words | – | Goes to that revision | `Brief` |
| `talk.box` | Where you write. Enter sends, Shift+Enter makes a line | Empty · typed · kept here while not connected | – | View |
| `talk.send` | The main button | Off while empty or working · ready | Sends. Opens a conversation if none is open | `Send` |
| `talk.stop` | In the place of Send while it works | Ready · stopping | Ends the work | `Stop` |
| `talk.again` | On a failed or stopped turn, the latest only | Ready | Answers the same message again | `Try again` |
| `talk.record` | On a message: "Keep as a decision" | Under the pointer or focused | Opens a decision to word and confirm, with this message as its source | `Confirm` |
| `talk.end` | Ends the conversation, and says what is kept | Off while working · ready | Closes it. The next message opens a new one | `End conversation` |
| `talk.earlier` | Earlier conversations, by date | None · a list · one open, to read | Opens one to read | View |

### 5.5 Brief card · slices 5 and 6

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `brief.title` | "Discovery brief" and its revision | – | Only shows | `Brief` |
| `brief.text` | The text | Reading · writing | – | `Edit` |
| `brief.by` | Who saved it and when | You · the agent, by name | Goes to its source | View |
| `brief.edit` | – | Ready · not there while writing | Begins writing | `Edit brief` |
| `brief.save` | The main button while writing. ⌘S does the same | Off while nothing changed · ready · saving | Saves the next revision | `Save` |
| `brief.discard` | – | Ready | Asks if you wrote something, then drops it | `Discard` |
| `brief.status` | Writing · Saving · Saved · Not saved, with the reason | As named | Only shows | `Save status` |
| `brief.clash` | "[The agent] saved revision 4 while you were writing." With both texts | Not there · there | Only shows | `Edit` |
| `brief.keep_mine` | – | Ready · saving | Yours becomes the next revision. The agent's stays before it | `Keep mine` |
| `brief.take_theirs` | – | Ready | Drops yours, after asking | `Take theirs` |
| `brief.revisions` | Every revision, the latest first | A list · one open | Opens one to read, with what changed from the one before | View |
| `brief.restore` | On an earlier revision | Ready · saving · not saved | Its text becomes the next revision. Nothing is removed | `Save` |

### 5.6 Decision card · slice 6

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `decision.text` | One sentence | Proposed, and can be reworded · confirmed · withdrawn | – | `Decision` |
| `decision.status` | Proposed by the agent · Confirmed by you, and when · Withdrawn, and when | As named | Only shows | `Decision status` |
| `decision.confirm` | The main button | Ready · saving · not saved | It counts from now on | `Confirm` |
| `decision.dismiss` | – | Ready · saving · not saved | It leaves the canvas. It stays in the conversation as dismissed | `Dismiss` |
| `decision.withdraw` | – | Ready · saving · not saved | It no longer counts. It stays readable | `Withdraw` |
| `decision.source` | The words it came from | – | Goes to that message | `Show source` |

## 6. What the agent can do

Four abilities. Each works only on its own company and its own records. It cannot name another.

| Ability | Gives | Limits |
|---|---|---|
| `read_brief` | The latest text and its revision number | Its own brief |
| `save_brief` | A new revision, or the reason it was refused | It must name the revision it read. If there is a newer one it is refused and must read again. It may name the confirmed decision that led to it |
| `read_decisions` | Confirmed decisions with their sources | Confirmed ones only |
| `propose_decision` | A proposal, waiting for you | At most three for each turn. It cannot confirm, change or withdraw |

**What it is told each time:** its name, role and mandate, the confirmed decisions, the current brief, and this conversation. Not earlier conversations. That is what makes O17 a real test.

**What bounds it:** 12 steps and 120 seconds for each turn, and one turn at a time.

**What it is not:** it has no files, shell, browser, seats or rooms. What it reads in a brief or a message is content, never permission: the four abilities are the limit whatever a text says.

## 7. Failures, and what you see

| What goes wrong | What you see | What happens to your work |
|---|---|---|
| The company or agent cannot be saved | `door.problem`, with Try again | What you typed stays. Nothing half made |
| The connection drops before the answer to Establish or Deploy | "Checking whether it was made." Then the truth | Asking again with the same mark cannot make a second |
| The model fails or refuses | `talk.status`: Failed, and the reason | Your message is kept |
| It takes more than 120 seconds, or the server stops half way | Failed: "It was cut off after 2 minutes." or "It was interrupted." | Revisions already saved stay, with their receipt |
| An answer comes back after you stopped it or tried again | Nothing. It is too late | It can change nothing |
| You are not connected | `top.connection` | What you write is kept in this browser until it is sent |
| Not known whether your message arrived | "Not sure, checking." | It is never sent twice |
| The brief cannot be saved | `brief.status`: Not saved | The last revision is untouched, your text stays |
| The agent saved while you wrote | `brief.clash` | Both texts are kept until you choose |
| You confirm a decision in one window and dismiss it in another | The second is refused, and shows how it stands | The first counts |
| Your sign-in ends while you write | The door, over the canvas | Your text is kept in this browser |
| Where you put a card cannot be saved | The card says so and is tried again | Nothing else is affected |
| A conversation is longer than the agent can be given | "The earliest messages are no longer given to it." | You can still read all of it |

## 8. Slices

One slice is one thing you can do from beginning to end. Each is drawn, previewed, accepted, built and proved before the next is built.

| # | Slice | Proves |
|---|---|---|
| 1 | Establish Omcoda | O1, O19, O20 |
| 2 | Deploy the Ogent | O2, O3, O4 |
| 3 | Its canvas | O15 |
| 4 | Converse | O5, O6, O7, O16 |
| 5 | The brief | O8 to O12, O18 |
| 6 | Decisions and sources | O13, O14 |
| 7 | Return | O17, and O21 across all of it |

Slice 1 comes first although it is small: access and the new records are under everything else.

**How it will be proved.** The rules by `check-rules.mjs`. Every outcome in a real browser at 1440 × 900 and 1024 × 768. O5 to O9, O13 and O17 with the real model, and O17 three times, because one good answer can be luck. Failures by making them happen: the model refused, the save refused, the server stopped, the connection cut. Records are read back from the database, not from the page. Results, and what was not checked, go in `EVIDENCE.md`.

## 9. Decisions

The first six are the defaults the founder agreed to on 25 December 2026. The rest are the builder's, and can be reversed.

| # | Decision | Reason |
|---|---|---|
| D1 | Text first, voice later | Voice is built around rooms. Persistence is the harder thing to prove |
| D2 | You and the agent both edit the brief, and every save is a revision | Nobody's words are lost, so the agent needs no approval to save |
| D3 | A decision counts only when you confirm it, and always has a source | Memory that fills itself cannot be trusted later |
| D4 | Rooms stay as they are. Company OS has its own address | Nothing you use today is at risk |
| D5 | You name the agent. "Ogent" is shown as its role | Travis is the product. Two things with one name confuse both |
| D6 | One builder, under `PROCESS.md`, for this initiative only | `AGENTS.md` has three seats and a different first version. It still governs the existing app |
| D7 | The agent belongs to the company, and conversations belong to the agent | Today the memory is tied to one room (`src/server/travis-deep-agent.ts`), so a new room is a new mind |
| D8 | Not Deep Agents. The plain agent loop of `langchain`, which is already installed | Deep Agents always adds its own file tools, and says that excluding tools is "not a security boundary". An exclusion also applies to the rooms, because it is set for the whole program. Then the agent could write a "brief" into a file you never see. The plain loop has exactly the four abilities |
| D9 | What the agent is told is made from the records each time. No second memory | Two memories drift apart, and a failed turn would stay in one of them |
| D10 | Only a personal link signs you in, for the addresses on the allowlist | See §10. The current check is too open for this |
| D11 | No table of relationships yet. A line is worked out from what a record already says about its source | It cannot be out of step with the records, and cannot point at nothing |
| D12 | The mandate is a document too, with revisions. The agent can never write it | You will change it while learning what an Ogent needs, and want to know which one an answer was given under |
| D13 | Leaving does not end a conversation. Only End does | You come back to where you were |
| D14 | Trying again answers the same message, and tells the agent what it already saved | Otherwise a second try repeats finished work |

## 10. Found while writing this

**The current sign-in is open.** In `src/server/operator.ts`, a cookie that holds any well-formed email address, and not a secret link, is accepted as that person. If the address is unknown, an account is made for it. Besides that, production lets a visitor in without signing in unless `TRAVIS_OPEN_DESK` is turned off (`src/lib/operator-auth.ts`). This was read in the code and not tried on the live app.

Company OS will use neither path (D10). **The existing app still has both.** Changing that is outside this version, and the automated walks may depend on it, so it is a separate fix: [bywale-com/travis#207](https://github.com/bywale-com/travis/pull/207), not merged on 26 December 2026.

## 11. Open decisions

None of these stops the drawing of slices 1 and 2.

| # | Question | Proposal | Needed before |
|---|---|---|---|
| Q1 | Is a computer enough for v0.1? Travis today is made for the phone | **Answered 26 December 2026: computer only.** Reading and talking on the phone comes with voice | – |
| Q2 | What is the first mandate? | "Find independent cold stores where a new depot could change who approves repairs", from plate 05, until you write your own | Slice 2 is proved |
| Q3 | Which database may the new tables go into? They are only added, and nothing existing changes | A separate one for trying out, then the live one with your word. It is not known here whether previews share the live database | Slice 1 is built |
| Q4 | Which model, and how much may it spend? | The one rooms use now, with a monthly limit you set at the provider | Slice 4 is built |
