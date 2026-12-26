# Travis Company OS v0.1: state model

**Status:** rewritten with the [PRD](PRD.md) on 26 December 2026, and accepted with it. Slice 1 has a finer model of its own, in review (§2a).

The states and rules are in [`rules.yaml`](rules.yaml), written in Tessera's language, so the same text can go into the TRAVIS project. [`check-rules.mjs`](check-rules.mjs) plays them on Tessera's own engine:

```sh
node docs/company-os/v0.1/check-rules.mjs <a Tessera checkout, after npm ci>
```

**What was run on 26 December 2026**, with Tessera at `eea3467`: 9 stories, and 13 promises in all 716 situations that any order of presses can reach. All passed. Each promise was then broken on purpose, and noticed.

This proves that the rules agree with each other. It proves nothing about an app, because there is none yet.

## 1. Four kinds of state

| Kind | Here | Who decides |
|---|---|---|
| **View** | Zoom, the focused card, an open list, how wide the panel is, the palette | You. No rule reads it |
| **Context** | Signed in, which company and agent, the open conversation, whether you are at a source | You. It decides what an action is about |
| **Record** | Company, agent, conversation, turn, revision, decision | The database, once it has confirmed |
| **Outside** | The model answering or failing, a save confirmed or refused, the connection, the clock | Not us. Every one of them can also stay silent |

Only a record can make the page say that something is done.

## 2. What each thing can be, and what moves it

| Thing | From → to | Moved by |
|---|---|---|
| **Session** | signed out → signed in | The personal link |
| | signed in → signed out | Sign out, or the link replaced |
| **Company** | none → saving | Establish |
| | saving → established · not saved | The database answers |
| | not saved → saving | Establish again |
| **Agent** | none → saving | Deploy. Only with an established company |
| | saving → deployed · not saved | The database answers |
| | not saved → saving | Deploy again |
| **Conversation** | none, ended → open | Your next message |
| | open → ended | End conversation. Not while a turn works |
| **A conversation’s name** | your first words → given by the agent | Its first answer. The next conversation begins with your first words again |
| **Turn** | none, answered, failed, stopped → working | Send, which makes a new turn |
| | failed, stopped → working | Try again, on the same turn |
| | working → answered | The whole answer is saved |
| | working → failed | The model fails, time runs out, or the server stops |
| | working → stopped | Stop |
| **Brief** | none → first revision → later revision | A save by the agent or by you, confirmed |
| **Edit** (your writing) | none → writing | Edit brief |
| | writing, not saved → saving | Save |
| | saving → none · not saved | The database answers |
| | writing, not saved → clash | The agent saved meanwhile |
| | clash → saving · none | Keep mine · Take theirs |
| | writing, not saved → none | Discard |
| **Decision** | none → proposed | The agent proposes |
| | proposed → confirmed · dismissed | You |
| | confirmed → withdrawn | You |
| **View** | mine ⇄ at the source | Show source, Back to where I was |

**A person's own decision** (`talk.record`) goes from none to confirmed in one step, because you word it and confirm it yourself.

### 2a. Slice 1, in detail

[`slice-1.yaml`](slice-1.yaml) says when each of the 15 drawings shows. It adds what `rules.yaml` leaves out: asking for the link, a connection that goes in the middle of a save, a new name that is not kept, a narrow window and the palette. [`check-slice.mjs`](check-slice.mjs) plays it and compares the drawings, the inventory and `interaction.yaml`:

```sh
node docs/company-os/v0.1/check-slice.mjs <a Tessera checkout, after npm ci>
```

| Thing | From → to | Moved by |
|---|---|---|
| **Link** | none, not an email, sent, could not send → sending | Send my link |
| | sending → sent · could not send · not an email | The mail service answers, or the address is not one |
| **Company** | saving → **checking** | The connection goes before the answer |
| | checking → established · not saved | The page has asked again, with the same mark |
| **New name** | none → being typed → none · not saved | Pressing the name, and the database |

**Saving is not only a wait.** If no answer comes, the page does not know. It asks what happened with the same mark, and shows that. It never turns silence into success or failure.

### 2b. What it works from

These rules are in a file of their own, [`knowledge.yaml`](knowledge.yaml), and [`check-knowledge.mjs`](check-knowledge.mjs) plays them.

| Thing | From → to | Moved by |
|---|---|---|
| **Starting context** | open → done | Go on, with files or without |
| **File** | none → uploading | Add file |
| | uploading → reading · none | The storage answers |
| | reading → ready · cannot be read | The reader answers |
| | cannot be read → reading | Read again |
| | ready, cannot be read → removed | Remove file |
| **Access** | none ⇄ read | You, in Setup |
| **Memory** | none → held | The agent learns, with evidence |
| | held → corrected | You reword it |
| | held, corrected → forgotten | You |
| **Prospect** | none → found | The agent or you |
| | found → worth approaching · not a fit | The agent or you |
| | any → any | You |
| **Connection to Notion** | not connected, stopped → connecting | Connect |
| | connecting → working · not connected | Notion answers |
| | working → stopped | Notion no longer takes the key |
| | connecting, working, stopped → not connected | Disconnect |
| **Request** | none, answered, dismissed → open | The agent asks |
| | open → answered · dismissed | You |

### 2c. The graph, the panel and a second agent

These rules are in [`graph.yaml`](graph.yaml), and [`check-graph.mjs`](check-graph.mjs) plays them. The example uses Ada, an Ogent, and Ellis, an Analyst.

| Thing | From → to | Moved by |
|---|---|---|
| **Where you are** | Omcoda ⇄ an agent's workspace | Omcoda in the top bar, or pressing an agent |
| **Deploying another** | closed → open | New agent, on Omcoda's graph |
| | open → closed | Cancel, or the database has the agent |
| **Second agent** | none, not saved → saving | Deploy |
| | saving → deployed · not saved | The database answers |
| **Panel** | closed → a module → one thing | You open them |
| | one thing → a module | Back |
| | a module, one thing → closed | Close |
| **Card** | not placed → placed | Place on graph, or dragging it there |
| | placed → not placed | Take off graph, or the thing itself is removed |

Run on 26 December 2026: 8 promises in all 88 situations, 391 presses. All passed, and each was noticed when broken. A drag, the panel's width and where a card sits are not rules.

### 2d. All of v0.1 in Tessera

[`tessera.yaml`](tessera.yaml) is the code of the TRAVIS project: when each of the 59 drawings shows, what every press does, and what is off. It holds the parts above together, and adds what they leave out: which part of the panel is open, the names of conversations, and the steps of connecting Notion. Prospects, memories and earlier conversations are lists in it, with one row for each.

**Connecting gives nobody access.** Once Notion works and nobody may use it, opening Connections asks. *Let Ada read them* answers it. *Not now* closes the panel, and it is asked the next time. It is not asked if you connected while deploying Ada. *Stop waiting* connects nothing. Disconnecting takes the access away, and a connection that stopped and works again keeps it.

There are too many situations to visit them all, so [`check-tessera.mjs`](check-tessera.mjs) follows a path to every drawing and then presses 60,000 more times in a fixed sequence. Each of its 18 promises is also broken on purpose, to see that the check notices. The checks of the parts still visit every situation of their part.

```sh
node docs/company-os/v0.1/check-tessera.mjs <a Tessera checkout, after npm ci>
```

It needs a Tessera with rows, from 26 December 2026 or later.

## 3. Which place you see

The first that is true:

1. Signed out: **Sign in**
2. An agent is deployed: **where you were last**, Omcoda's graph or a workspace. The first time, the new agent's workspace
3. The starting context is done: **Deploy the agent**
4. The company is established: **Starting context**
5. Otherwise: **Name the company**

It is worked out from the records each time, so a refresh or another computer lands in the right place.

## 4. The example, step by step

| # | What happens | What is true after |
|---|---|---|
| 1 | You establish Omcoda and deploy the agent | Workspace. No conversation, no brief |
| 2 | "Draft a discovery brief for the first interview" | Conversation open. Turn working |
| 3 | The agent saves | Brief: revision 1, from this turn. Turn still working |
| 4 | The agent proposes "Start with who pays for downtime" | Decision: proposed. It does not count yet |
| 5 | The answer is whole | Turn answered |
| 6 | You press Confirm | Decision: confirmed, with that message as its source |
| 7 | You rewrite the first question and save | Revision 2, by you. Revision 1 unchanged |
| 8 | You end the conversation and sign out | Conversation ended. Everything else as it was |
| 9 | You sign in | Workspace. The same agent, brief and decision |
| 10 | "What is our first question, and why?" | A new conversation. The agent was given the brief and the decision, not the old messages. This is O17 |

## 5. The same moment, going wrong

| When | And then | What is true |
|---|---|---|
| Step 2 | The model fails | Turn failed. No brief. Try again works on the same message |
| After step 3 | You press Stop | Turn stopped. Revision 1 stays, and the turn says so |
| After step 3 | The server stops | Within 30 seconds the turn is failed. Revision 1 stays |
| Step 5 | You had closed the page | The same as if you had stayed |
| Step 7 | The save is refused | Edit not saved. The latest is still revision 1 |
| Step 7 | The agent saved revision 2 meanwhile | Clash. Keep mine makes yours revision 3 |

## 6. Promises

Checked in every situation:

- Nothing of the company is shown, or can be used, signed out.
- There is no agent without a company.
- A deployed agent stays deployed, and is never deployed twice.
- An established company stays.
- One turn at a time.
- Only a real answer makes a turn answered.
- The brief never goes back to an earlier state.
- The brief changes only when a save is confirmed.
- What you are writing goes only by a confirmed save, Discard or Take theirs.
- Only you confirm a decision.
- Ending a conversation keeps the brief and the decisions.
- Following a relationship and coming back changes nothing else.
- Signing in or out changes no record.

And in what it works from:

- Only you put in or remove a file you gave.
- A file is ready only after it was read.
- The agent has no access that you did not give.
- Only you correct or forget a memory, and it never comes back by itself.
- Only you move a prospect to Contacted or Talking.
- A connection works only after the other side says so.
- Only you answer or dismiss a request.
- Removing a file or disconnecting changes no memory and no prospect.

And on the graph:

- Going in and out, and opening or closing the panel, changes no record.
- Placing a card or taking it off changes nothing but the card.
- No card is left of a thing that is gone.
- The second agent is there only after the database has it.
- It has no access that you did not give.

Not in the rules, so the app's own tests must prove them:

- The agent never writes its mandate.
- A saved revision never changes.
- A late answer from a turn that was stopped or tried again changes nothing.
- No request ever reaches another company's records.
- Asking twice with the same mark makes one.
- What `talk.used` shows is what was read.
- With a memory and a decision that differ, the decision is followed. This is about the model's behaviour, so it is tried, not proved.

## 7. Where the rules and the app differ

- **What the agent works from** is checked apart from the rest: each thing alone, once with the others untouched and once with them in use.
- **An agent that asks for Notion** and gets it connected is not asked about again. `tessera.yaml` has only the other two ways, from Connections and while deploying.
- **How many.** The rules have one turn, one decision and three states of the brief. The app has many turns and decisions, and numbered revisions.
- **Two saves at the same instant.** The rules do not let the agent save while your save is on its way. In the app it can happen. The database lets one in, and the other becomes a clash.
- **Not known yet** is part of "saving" and "working" here. On the page it is said in words after a few seconds.
- **Your own decision, restoring a revision, renaming and changing the mandate** are not in the rules. They use the same saving as the brief.
- **What the answer says** is not a state. Nothing here can prove that an answer is good.
- Controls that begin with **World** stand for the outside. They are never drawn.
