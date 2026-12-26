# Travis Company OS v0.1: PRD

**Status:** rewritten on 26 December 2026 at the founder's request, and accepted by the founder the same day. The open decisions in §11 stay open. The first version, accepted the same day, had an agent with a conversation, a brief and decisions, but nothing to work from. This one adds files, memory, prospects, access and one connection. O1 to O21 are unchanged except O4. O22 to O31 are new. Later the same day the founder added Omcoda's own graph, a second agent, modules that come from the role, the panel, and placing anything on the graph: O32 to O36. It is still v0.1. Slice 1 is drawn and unaffected. The canvas and the new parts are drawn too, on their own Paper pages. Nothing is built.
**Beside this:** [`STATE-MODEL.md`](STATE-MODEL.md) · [`DATA-MODEL.md`](DATA-MODEL.md) · [`rules.yaml`](rules.yaml) · [`INTERACTION-DESIGN.md`](INTERACTION-DESIGN.md) · [Paper](https://app.paper.design/file/01MAQV12EJVZQEK6SNJBMV70AZ) · [Vision](../VISION.md) · [Process](../PROCESS.md)

v0.1 proves one thing: **you can bring an agent into your company, give it what it needs, and come back to an agent that knows more than when you left.** The example is Omcoda, its first Ogent, and the search for its first cold storage customers.

---

## 0. What an agent is made of

Deploying an agent is like hiring someone. A name and a job are not enough: it needs what the company knows, somewhere to put its work, and access.

| Part | What it is | Who writes it | How it comes back to the agent | Belongs to |
|---|---|---|---|---|
| **Role and mandate** | What it is there to do | You | Always told | The agent |
| **Files** | Whole things with a name: what you gave, and the documents it made | You and the agent | It looks in a folder, searches, and opens one | The company |
| **Records** | Things you list, count and move along: prospects | You and the agent | It asks for the ones it needs: "not contacted yet" | The company |
| **Decisions** | One sentence you confirmed | Only you | Always told | The company |
| **Memory** | What it learned by working, in short sentences with their evidence | The agent. You correct it | What bears on this message comes to mind by itself | The agent |
| **Connections** | A door to something that lives elsewhere, such as Notion | You connect it | It reads there when it needs to. It keeps no copy unless it saves a file | The company |
| **Conversation** | What is being said now | Both | Always told, while it is open | The agent |

**The environment is not one more part.** It is the sum of what this agent was given: its folders, its connections, and what it may do with each. On screen it is called **Setup**.

**Where something goes.** You would open it: a file. You would filter it: a record. You ruled on it: a decision. It was picked up along the way: a memory. Someone else's system keeps it: a connection.

**When they disagree:** your mandate and decisions first, then records and files, then memory. A memory never overrules something you wrote.

**The role brings modules.** Every agent has the same five: conversation, memory, files, decisions and connections. A role can add its own. An Ogent adds prospects. The list still belongs to the company, so it stays when the Ogent goes, and you can let another agent read it.

**The company owns the work.** Files, records, decisions and connections stay when an agent goes, and a second agent can be given them. Memory and conversations are the agent's own.

---

## 1. Outcomes

Each can be checked by someone who never sees the code.

**Omcoda and its agent**

- **O1. Establish the company.** You type "Omcoda" and press Establish. From then on the top left says Omcoda, and opening Travis Company OS brings you back to it.
- **O2. Deploy an Ogent.** You give the agent a name and a mandate, and press Deploy. It appears on the graph with its name, its role "Ogent" and its mandate.
- **O3. A failed deployment leaves no mess.** If deploying fails, you are told, and what you typed is still there. However often you try again, there is one agent.
- **O4. See what it is and what it may do.** The agent's Setup shows its mandate, the folders and connections it was given, what it can do, and what it cannot. The list comes from the access it really has. You can change its name, its mandate and its access. Earlier mandates are kept.

**Talking and working**

- **O5. Converse.** You ask about the first cold storage interview and the answer appears as it is written.
- **O6. A failed answer never looks like an answer.** If the model fails, is too slow or is cut off, the message says so and why. Your message is kept, and Try again answers that same message.
- **O7. Stop it.** Stop ends the work. Anything the agent had already saved stays, and the message says what that was.
- **O8. It writes the brief.** Asked for a discovery brief, the agent saves one. It appears on the graph as revision 1, with a line to the conversation it came from.
- **O9. It revises the brief.** Asked to change the first question, it saves revision 2 with the new question. Revision 1 can still be read.
- **O10. You revise it too.** You edit the brief and save. That is the next revision, marked as yours, and the agent works from it in its next answer.
- **O11. A failed save loses nothing.** If saving fails, the last saved revision is untouched, your text is still in the editor, and the page says it is not saved.
- **O12. Neither of you overwrites the other.** If the agent saves while you are writing, you see that it did, and choose: keep yours as the next revision, or take the agent's.

**Decisions and where they came from**

- **O13. Only you make it a decision.** The agent can propose one. It counts, and the agent relies on it later, only after you press Confirm. A dismissed one is not raised again as decided.
- **O14. Trace it.** From a decision you open the exact message it came from. From a revision of the brief you reach the message, and the decision if there was one, that led to it. Back returns you to the view you had.

**Leaving and returning**

- **O15. Find your way.** You can move, zoom and arrange the graph, bring a related card forward, and return to the view you had. Your arrangement is there tomorrow.
- **O16. Leaving does not stop the work.** Close the page during an answer. When you return, the answer is there.
- **O17. Return to the same agent.** End the conversation, sign out, and sign in again. The agent, the revised brief, the decision and its source are as you left them. **In a new conversation, without being shown the old one, the agent tells you the current first question and the decision you confirmed.**

**Giving it something to work from**

- **O22. Start with what you have.** Before or after deploying, you add files and folders. Each says whether the agent can read it. One that cannot be read says why, and the rest go on.
- **O23. It works from your files.** Asked something only a file answers, it answers from that file, and you can open the file from the answer.
- **O24. Its work is somewhere.** Everything it makes is a file in its own folder, with its revisions and the message it came from. It cannot change a file you gave it.
- **O25. You decide what it reaches.** You give or take a folder or a connection. It counts from the next message. Asked about a folder it does not have, it says that it cannot see it, and does not guess.

**Learning**

- **O26. It learns, and you can see what.** After working it may keep what it learned. Each memory is one sentence with its evidence: the message, file or record it came from.
- **O27. You correct it.** You reword a memory or make it forget one. **In a new conversation it uses your wording, and does not bring back what you had it forget.**
- **O28. A memory never beats a decision.** With a memory that says one thing and a decision that says another, it follows the decision and tells you they differ.

**Finding customers**

- **O29. A list that is kept.** Prospects are records with a stage, a reason and a source. Asked "who have we not contacted?", it gives the same answer as the list.
- **O30. See what an answer used.** From an answer you open what it was based on: files, prospects, memories, decisions and pages. It comes from what was read, not from what the agent says it read.
- **O31. It asks for what it lacks.** Missing a file, an access or an answer, it asks once, in words you can act on, and goes on with what it can do.

**Omcoda as a whole**

- **O32. See all of Omcoda.** Pressing "Omcoda" shows every agent, what each is doing, and what waits for you. Pressing an agent takes you into its workspace, and back again to the view you had.
- **O33. Deploy another agent.** It has its own name, role, mandate, access, conversation and memory. Both can work at the same time. Asked about what you only told the first one, the second says that it does not know.
- **O34. The role brings the modules.** An Ogent has prospects in its rail. An Analyst does not, and still answers from the list if you let it read it.
- **O35. Look inside without losing your place.** What you open from the rail opens in the panel, beside the graph. What you press in the panel opens there too, and Back returns you. The conversation stays where it is.
- **O36. Put anything on the graph.** A file, a prospect, a memory, a decision or a whole module can be dragged from the panel onto the graph. It is the thing itself: change it in one place and it is changed in the other. Taking it off the graph removes nothing else.

**Trust**

- **O18. It never claims what is not so.** "Saved" appears only after the record is saved. When the agent says it changed the brief and it did not, no saved revision is shown beside its words.
- **O19. Only you get in.** Without your personal link nobody sees or changes anything of the company, and nobody can spend money through its agent.
- **O20. The Travis you have is untouched.** Rooms, voice, seats and backlog work as before, with the same records.
- **O21. It works for everyone who uses it.** Everything works in Mission and in Carbon, with the keyboard alone, and with reduced motion.

## 2. Scope

### In

- One company, and as many agents as you deploy, of two roles: **Ogent** and **Analyst**. They work apart: what they share is what the company owns. An agent writes text documents, of which the discovery brief is the first.
- **Omcoda's graph**, with every agent's workspace inside it, and the **panel**.
- **Files** in folders: PDF, Word, plain text, Markdown and CSV, up to 25 MB each. Yours, and its own.
- **Memory** the agent fills and you correct.
- **Prospects**: one kind of record, with its people and one of five stages.
- **Access**, for each folder and connection: none, read, or for its own folder also write.
- **One connection, which only reads:** Notion (Q5). **The web**, which only reads public pages (Q6).
- Text conversation, streamed. Any number of conversations, one open at a time.
- Decisions you confirm. Revisions of the brief and the mandate.
- A graph with the agent, the brief, the decisions and whatever you place there, and the lines between them.
- Its own address, `/company`, in the existing application.
- A computer: windows from 1024 wide.

### Not in, and why

| Left out | Why | When |
|---|---|---|
| Voice | It is built around rooms today. Continuity is the harder thing to prove, and text proves it | v0.2 is the proposal |
| Shell, signing in to websites, filling in forms | Not needed to find and read. Each needs its own limits | Agency |
| Email, calendar and other connections. Writing into any connection | One that only reads proves the pattern. Writing outside needs approvals | Initiative |
| Your own kinds of record | One kind that fits the work teaches what the next needs | Later |
| Agents that share a memory | What the company must know belongs in files and decisions | Agency |
| Agents that give each other work, and sub-agents | Two that last, side by side, come before one that directs another. **Kept open:** a sub-agent gets a workspace of its own inside its parent's, on the same graph | Agency |
| An agent's computer | It needs its own limits. **Kept open:** every agent's computer, a sub-agent's too, is a card on the graph | Agency |
| Making your own roles and modules | Two roles show what a role must hold | Later |
| Scheduled or self-started work | It needs a mandate with permissions, and approvals | Initiative |
| Sending anything to anyone outside | Same | Initiative |
| More than one company, more than one person | One of each first. The records allow for it | Later |
| Editing the files you gave | You put in a new version. The original stays as it was | Later |
| Linking anything to anything by hand | Placing two things side by side makes no claim. A line does, so it still comes from a record | Later |
| Removing the company, the agent or a document | Final, and not needed to prove v0.1. Reaching a wrong name is solved by renaming | Later |
| Bringing rooms into the company | No transition is authorised. Nothing in v0.1 reads or changes a room | Founder decides |
| Phones | A graph needs room. On a narrow window the page says so | Answered (Q1) |
| XREAL, touch wall, always listening | Research | Not planned |

**From the plates.** The rail in plates 05 to 10 has six buttons, and the bar has a microphone and a voice button. v0.1 draws only what works: a button that does nothing is not shown. Northbank, Scout and the shortlist are illustrations and never appear as data.

## 3. Words

| Word | Means |
|---|---|
| **Travis** | The product. Never the agent's name by default |
| **Company** | Who the work belongs to. Omcoda |
| **Agent** | One lasting worker of a company, with a name you give it |
| **Role** | What an agent is responsible for, and the modules that come with it |
| **Ogent** | A role: responsible for commercial origination. Brings prospects |
| **Analyst** | A role: responsible for understanding the market and the numbers. Brings nothing extra in v0.1 |
| **Graph** | Everything Omcoda is made of, as cards with lines. There is one. In element names it is `canvas` |
| **Workspace** | The part of the graph that is one agent's |
| **Module** | One kind of thing with its own way of showing it: files, memory, prospects |
| **Panel** | The place beside the rail where a module opens. It stays when the graph moves |
| **Card** | One thing on the graph. The thing itself, not a copy |
| **Mandate** | What the agent is there to do, in your words |
| **Conversation** | One encounter with the agent. It opens with your first message and closes when you end it |
| **Turn** | One message of yours and the answer to it |
| **Brief** | The first document the agent maintains. It is a file like any other |
| **File** | Something whole, with a name and versions, in a folder of the company |
| **Memory** | One sentence the agent learned, with its evidence |
| **Record** | One row of something you keep a list of. In v0.1, a prospect |
| **Prospect** | A company that may become a customer |
| **Connection** | A door the company opened to a system that belongs elsewhere |
| **Access** | What one agent may do with one folder or connection |
| **Setup** | All of an agent's access together, with its mandate |
| **Request** | Something the agent needs from you |
| **Revision** | The whole text of a document as it was saved once. It never changes |
| **Decision** | One sentence you confirmed, with the message it came from |
| **Source** | The message, decision or revision something came from |

## 4. Parts of the page

| Part | Owns |
|---|---|
| **Door** | Signing in, establishing the company, deploying the agent. One at a time, until there is a workspace |
| **Top** | Which company and agent, the palette, signing out |
| **Rail** | Opening a module. In a workspace: above the line what is the agent's own, conversation and memory. Below it what is the company's: files, decisions, connections, and last what the role brings. On Omcoda's graph only the company's |
| **Graph** | The cards, the lines between them, the workspaces, where you are looking |
| **Panel** | One module, or one thing opened from it. Placing it on the graph |
| **Agent on Omcoda's graph** | Who it is, what it is doing, what waits for you |
| **Agent card** | Who the agent is, what it may do, and the conversation with it |
| **Brief card** | The brief, its revisions, writing in it |
| **Decision card** | One decision and its source |
| **Files** | The folders, what is in them, putting something in, and one file opened |
| **Memory** | What the agent holds, why, and correcting it |
| **Prospects** | The list, and one opened |
| **Setup** | The mandate, the access, and what it cannot do |
| **Connections** | What the company is connected to, and how each stands |
| **Requests** | What the agent needs from you, in the conversation where it came up |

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
| `top.wordmark` | TRAVIS | – | Only shows. From slice 4, shows the whole graph | View |
| `top.company` | The company's name | Not there before it is established · at rest · being typed · not saved | Press to rename in place. Once there is an agent: goes to Omcoda's graph, and pressed there it renames | `Rename` |
| `top.company.problem` | "Not saved. It is still called Omcoda. Press Enter to try again." | Not there · there | Only shows | `New name` |
| `top.connection` | "Not connected. What you write is kept here." | Not there · there | Only shows | `Connection` |
| `top.actions` | The palette and Sign out | – | Only holds | View |
| `top.palette` | Mission or Carbon | One of the two | Only holds. This browser remembers | `Palette` |
| `top.palette.mission` | The light one | Chosen · not chosen | Changes to Mission | `Choose Mission` |
| `top.palette.carbon` | The dark one | Chosen · not chosen | Changes to Carbon | `Choose Carbon` |
| `top.sign_out` | – | Not there when signed out | Signs out here. Work goes on | `Sign out` |

### 5.2a Door, starting context · slice 2

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `start.question` | "What should Omcoda's agents know?" | – | Only shows | `App` |
| `start.drop` | Where files and folders are dropped, or chosen | At rest · something held over it | Puts them in | `Add file` |
| `start.file` | One file: its name, folder and state | Uploading · reading · ready · cannot be read | Only shows | `File` |
| `start.next` | "Go on". Without files: "Go on without files" | Ready | Goes to deploying. Files go on being read | `Go on` |

### 5.2a2 Door, deploying · slice 3

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `door.agent_name` | The agent's name. Empty, never filled in for you | Empty · typed | – | View |
| `door.role` | Ogent or Analyst, with what each is responsible for and which module it brings | One of the two | Chooses. It cannot be changed after deploying | View |
| `door.mandate` | What it is there to do | Empty · typed | – | View |
| `door.access` | What it is given: each folder and connection, and what it cannot do | – | Only holds | View |
| `door.grant` | One folder or connection | Given · not given | Gives it, or not | `Give access` |
| `door.deploy` | The main button | Off while a field is empty · ready · saving · not saved | Makes the agent, once | `Deploy` |

### 5.2b Top and rail · slice 4

The rail has the same five for every agent, in the same order. What the role brings comes after them, so nothing moves between one agent and another, or when the first memory or prospect arrives.

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `top.agent` | The agent's name | Not there on Omcoda's graph · there | Goes to its Setup | View |
| `rail.conversation` | The conversation, and whether the agent needs something | At rest · you are there · waiting for you | Goes there | View |
| `rail.memory` | What it learned | At rest · you are there | Goes there | View |
| `rail.files` | The company's files | At rest · you are there | Goes there | View |
| `rail.prospects` | The list. Last, because the role brings it | Not there for an Analyst · at rest · you are there | Opens it in the panel | View |
| `rail.decisions` | The decisions, and how many wait for you | At rest · you are there · waiting for you | Goes there | View |
| `rail.connections` | The connections | At rest · you are there · one stopped | Goes there | View |

### 5.2c The panel · slice 4

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `panel` | A module, or one thing opened from it. It does not move or zoom with the graph | Closed · open · wide | Only holds | `Panel` |
| `panel.back` | The name of the module you came from | Not there in the module itself · there | Goes back to it, as you left it | `Back to the module` |
| `panel.place` | "Place on graph". Dragging anything out of the panel does the same | Ready · already there: "Show on graph" | What is open becomes a card. The panel stays | `Place on graph` |
| `panel.wide` | – | Narrow · wide | Takes the whole width, for long lists. Pressed again, narrow | View |
| `panel.close` | – | Ready | Closes the panel. Nothing else changes | `Close the panel` |
| `panel.drag` | What you are dragging, under the pointer | Over the panel · over the graph | Dropped on the graph it is placed there. Dropped on the panel, or Escape: nothing happens | `Place on graph` |

**With the keyboard** `panel.place` puts the card beside what is focused, and the arrow keys move it.

### 5.3 Graph · slice 4

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `canvas.ground` | The dots | – | Drag or scroll to move, pinch or ⌘-scroll to zoom, arrow keys to move | View |
| `canvas.card` | Any card | At rest · focused · being moved · not saved where you put it | Press to focus. Drag its top to move it | View |
| `canvas.line` | One relationship, with its words: "written in", "decided in", "because of" | At rest · belongs to what is focused | Goes to the other end | `Show source` |
| `canvas.card.open` | On a card that is smaller than what it holds | Ready | Opens it in the panel. The card stays | View |
| `canvas.card.off` | On a card you placed. Not on the agent | Ready · saving · not saved | Takes it off the graph. The thing itself stays where it belongs | `Take off graph` |
| `canvas.back` | Back to where you were | Not there · there | Returns the exact view | `Back to where I was` |
| `canvas.zoom` | Nearer, farther, and how near | 25 to 200% | Zooms | View |
| `canvas.fit` | Everything | – | Fits all cards | View |

### 5.3a Omcoda's graph · slice 11

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `company.card` | Omcoda, how many agents it has and how many things wait for you | – | Only shows | View |
| `company.agent` | One agent: name, role, mandate | At rest · focused · being moved | Goes into its workspace | `Open agent` |
| `company.agent.status` | What it is doing: "Reading 3 of 14 pages" · "Has not been asked anything yet" · "Answered yesterday" | Working · at rest · failed | Only shows. Made from the turn | `Turn status` |
| `company.agent.waiting` | "Asks to read Money" · "Proposes a decision" | None · one · several | Goes to it, in that workspace | View |
| `company.new_agent` | "Deploy another" | Ready | Opens deploying, over the graph | `New agent` |
| `company.deploy.cancel` | While deploying another | Ready. Off while saving | Goes back to the graph. No agent is made | `Cancel deploying` |

Deploying another uses the same elements as the first (§5.2a2). Its access also offers the lists the company keeps, such as prospects, to read.

### 5.4 Agent card and conversation · slices 3, 5 and 12

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `agent.identity` | Its name, and its role beside it | – | Only shows | `Agent` |
| `agent.mandate` | The current mandate | At rest · open | Opens the whole text and earlier ones | View |
| `agent.edit` | Name and mandate | At rest · writing · saving · not saved · changed elsewhere | A new mandate counts from the next message | View |
| `agent.access` | Can and cannot, in one sentence each, made from its access | – | Goes to Setup | View |
| `talk.empty` | What to do first, in one sentence with the agent's name | Shown · not shown | Only shows | `Conversation` |
| `talk.message` | What you wrote | – | Only shows | `Turn` |
| `talk.answer` | What it answered | Being written · whole | Only shows | `Turn` |
| `talk.status` | Working · Failed, with the reason · Stopped: what was written before stays, and nothing was saved · Not sure, checking | As named | Only shows | `Turn status` |
| `talk.receipt` | "Saved revision 2 of the brief." It is made from the record, never from the agent's words | – | Goes to that revision | `Brief` |
| `talk.used` | "Used 2 files, 1 decision and 1 memory". Made from what was read | Not there when nothing was · there | Opens the list | View |
| `talk.box` | Where you write. Enter sends, Shift+Enter makes a line | Empty · typed · kept here while not connected | – | View |
| `talk.send` | The main button | Off while empty or working · ready | Sends. Opens a conversation if none is open | `Send` |
| `talk.stop` | In the place of Send while it works | Ready · stopping | Ends the work | `Stop` |
| `talk.again` | On a failed or stopped turn, the latest only | Ready | Answers the same message again | `Try again` |
| `talk.record` | On a message: "Keep as a decision" | Under the pointer or focused | Opens a decision to word and confirm, with this message as its source | `Confirm` |
| `talk.end` | Ends the conversation, and says what is kept | Off while working · ready | Closes it. The next message opens a new one | `End conversation` |
| `talk.earlier` | "Earlier conversations" | Not there when there are none · there | Opens the list in the panel | View |
| `earlier.search` | Finds by what either of you said | Empty · typed · nothing found | Narrows the list | View |
| `earlier.row` | One that has ended: its name, the day, your first words, and what it left | At rest | Opens it to read | View |
| `earlier.open` | All of it, in the panel. It has ended, so there is nowhere to write | Whole | Only shows | View |
| `earlier.left` | What it left: files, decisions, prospects, memories. Made from the record | Nothing · a list | Goes there | `Show source` |

### 5.5 Brief card, and every document the agent writes · slices 6 and 7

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
| `brief.revisions` | Every revision, the latest first | A list · one open | Opens in the panel. Pressing one shows it, with what changed from the one before | View |
| `brief.change` | On an earlier revision, a line that changed, with what it said before | – | Only shows | View |
| `brief.restore` | On an earlier revision | Ready · saving · not saved | Its text becomes the next revision. Nothing is removed | `Save` |

### 5.6 Decision card · slice 7

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `decision.text` | One sentence | Proposed, and can be reworded · confirmed · withdrawn | – | `Decision` |
| `decision.status` | Proposed by the agent · Confirmed by you, and when · Withdrawn, and when | As named | Only shows | `Decision status` |
| `decision.confirm` | The main button | Ready · saving · not saved | It counts from now on | `Confirm` |
| `decision.dismiss` | – | Ready · saving · not saved | It leaves the graph. It stays in the conversation as dismissed | `Dismiss` |
| `decision.withdraw` | – | Ready · saving · not saved | It no longer counts. It stays readable | `Withdraw` |
| `decision.source` | The words it came from | – | Goes to that message | `Show source` |
| `decisions.row` | In the list: the sentence, and whether it waits for you, was confirmed, was written by you, or was withdrawn. Those that wait come first, withdrawn ones last | Waiting · confirmed · withdrawn | Goes to where it was made | `Open the decision` |

### 5.7 Files · slices 2 and 6

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `files.folder` | One folder. The agent's own is named after it | At rest · open | Opens it | View |
| `files.add` | The main button | Ready | Chooses files or a folder. Dropping does the same | `Add file` |
| `files.new_folder` | – | Ready · being typed · not saved | Makes one | View |
| `files.search` | Finds by name and by what is inside | Empty · typed · nothing found | Narrows the list | View |
| `files.row` | One file: name, who put it there, when, state | Uploading · reading · ready · cannot be read | Opens it | `File` |
| `files.row.again` | On one that cannot be read | Ready | Reads it again, or takes a new version | `Read again` |
| `files.access` | Whether the agent can read the open folder | Can · cannot | Goes to Setup | `Access` |
| `file.title`, `file.text` | The file, as the agent reads it | – | Only shows | `File` |
| `file.versions` | Every version, the latest first | One · several | Opens one | View |
| `file.replace` | "New version" | Ready · uploading · not saved | The new one counts from the next message | `Add file` |
| `file.access` | Which agents can read it | – | Goes to Setup | `Access` |
| `file.used` | Answers and memories that used it | None · a list | Goes there | View |
| `file.download` | The original, as you gave it | Ready | Downloads it | View |
| `file.move`, `file.remove` | Another folder. Out of the company, after asking what will lose its evidence | Ready · saving · not saved | – | `Remove file` |

### 5.8 Memory · slice 8

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `memory.search` | – | Empty · typed · nothing found | Narrows the list | View |
| `memory.row` | One sentence: a fact, or a conclusion from several, and how many it rests on | At rest · open | Opens it | `Memory` |
| `memory.empty` | "Ada has not learned anything yet." | Shown · not shown | Only shows | `Memory` |
| `memory.text` | The sentence | Reading · writing | – | `Memory` |
| `memory.by` | Learned by the agent · corrected by you, and when | As named | Only shows | `Memory` |
| `memory.evidence` | Under a conclusion, the facts. Under a fact, the message, file or record, with the words it rests on | One · several | Goes there | `Show source` |
| `memory.correct` | Your wording takes its place | Ready · writing · saving · not saved | – | `Correct` |
| `memory.cancel` | While writing | Ready | Drops your wording | View |
| `memory.forget` | – | Ready · saving · not saved | It is not used again, nor learned again from the same evidence | `Forget` |
| `memory.decide` | "Make it a decision" | Ready | Opens a decision, with the same source | `Confirm` |
| `memory.conflict` | "Your decision says otherwise. Ada follows the decision." | Not there · there | Goes to the decision | View |

### 5.9 Prospects · slice 9

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `prospects.stage` | Found · Worth approaching · Contacted · Talking · Not a fit, each with its number | At rest · chosen | Shows only those | View |
| `prospects.row` | Name, place, why, stage, who changed it last | At rest · open | Opens it | `Prospect` |
| `prospects.add` | – | Ready · writing · not saved · already there | You add one yourself | `Add prospect` |
| `prospect.stage` | Where it stands | One of five | You change any. The agent can only move Found to Worth approaching or Not a fit | `Prospect` |
| `prospect.why` | Why it is worth it, or is not | – | You can edit it | `Prospect` |
| `prospect.people` | Name, role, and how to reach them | None · some | You can edit them | View |
| `prospect.source` | The page or file each fact came from, and when it was read | – | Opens it | `Show source` |
| `prospect.history` | Who changed what | – | Only shows | View |

### 5.10 Setup · slice 3

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `setup.mandate` | The mandate, and earlier ones | Reading · writing · not saved | – | View |
| `setup.grant` | One folder, connection or list of the company, with what it may do there | None · Read · Read and write, for its own folder only | Changes it, from the next message | `Give access` |
| `setup.cannot` | What it can never do in this version | – | Only shows | View |

### 5.11 Connections · slice 10

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `connection.row` | What it is, whose account, what it reaches, who may use it | Not connected · connecting · working · stopped | – | `Connection to` |
| `connection.connect` | Opens the other service in a window of its own, where you agree. Beside it: what it would reach, what it could do, and that nobody may use it yet | Ready · off while waiting · after a refusal: "Try again" | – | `Connect` |
| `connection.waiting` | "Notion is open in another window." | Not there · there | Only shows. It notices when the other service has answered | `Connection to` |
| `connection.open` | "Show Notion again" | While waiting | Brings that window back. It does not begin again | View |
| `connection.cancel` | "Stop waiting" | While waiting | Nothing is connected. An answer that comes later counts for nothing | `Stop waiting` |
| `connection.ask` | Once it works and nobody may use it: "May Ada read these 3 pages?" | Not there · there | `connection.give` lets the agent you are with read it. `connection.later` closes the panel. It is asked again when you next open Connections | `Give access` |
| `connection.limit` | Which pages or folders of theirs it reaches | – | Chosen at the other service | View |
| `connection.problem` | "Notion said no." or "Notion stopped answering to our key on Tuesday.", each with what you can do | Not there · there | Only shows | `Connection to` |
| `connection.again` | – | Ready | Connects again. Access stays as it was | `Connect` |
| `connection.disconnect` | – | Ready, after asking | Takes the key away at once. Files saved from it stay | `Disconnect` |
| `connection.searches` | On the web, which is shown here too although it needs no account: what the agent searched for and which pages it opened | None · a list | Opens the list in the panel | View |
| `searches.for` | The message of yours that a search was for, and the day | – | Goes to that answer | `Show source` |
| `searches.row` | The exact words that were sent out, and under them the pages opened. A page you named has no words | – | Opens the page | View |

Connecting gives nobody access. You say who may use it. If you connected because the agent asked, or while deploying it, that was the answer and it is not asked again.

### 5.12 What an answer used, and requests · slices 5 and 10

What an answer used opens in the panel, and closes with `panel.close`.

| Element | What it is | States | What it does | Rule |
|---|---|---|---|---|
| `used.row` | One file, prospect, memory, decision or page, with the words that were read | – | Goes there | `Show source` |
| `used.missing` | "The Notion page has changed since." · "This memory was forgotten." | Not there · there | Only shows | View |
| `request.about` | Beside the request: what you would be giving. You see the files, the agent does not | – | Only shows | View |
| `request.text` | What it needs and what for | Open · answered · dismissed | Only shows | `Request` |
| `request.give` | The one thing that answers it: add a file, give a folder, connect, or write back | Ready · saving · not saved | Does it, and the agent goes on | `Give it` |
| `request.dismiss` | "Go on without it" | Ready | The agent goes on and says what is missing | `Go on without it` |

## 6. What the agent can do

Each ability works only on its own company, and only where Setup gives access. That is checked on the server at every use, not told to the model.

| Ability | Gives | Limits |
|---|---|---|
| `find_files` | Names, and the passages that match | Folders it was given |
| `read_file` | The text and its version | Same. Long ones in parts |
| `save_document` | A new document or revision, or the reason it was refused | Its own folder only. For an existing one it must name the revision it read. If there is a newer one it is refused and must read again. It may name the confirmed decision that led to it |
| `read_decisions` | Confirmed decisions with their sources | Confirmed ones only |
| `propose_decision` | A proposal, waiting for you | At most three for each turn. It cannot confirm, change or withdraw |
| `recall` | Memories that bear on something | Its own. Never a forgotten one |
| `keep_memory` | One sentence with its evidence | Refused without evidence, or for something you had it forget. At most five for each turn. It cannot change your wording |
| `find_prospects`, `save_prospect` | Rows, or one saved. Saving comes with the role Ogent. Finding also for an agent you let read the list | It cannot remove one, nor move it to Contacted or Talking. It must name a source |
| `read_web` | Search results, and the text of a page | Public pages found by the search, or named by you. No forms, no signing in. At most 20 pages for each turn |
| `read_connection` | Pages of a connected service | Only what you chose there. It cannot write |
| `ask_for` | A request, waiting for you | One open at a time |

**What it is told each time:** its name, role and mandate, the confirmed decisions, the list of what it was given, the names of the folders it was not given (never what is in them), the memories that bear on your message, and this conversation. Files and prospects it looks up. Not earlier conversations. That is what makes O17 a real test.

**What bounds it:** 12 steps and 120 seconds for each turn, and one turn at a time for each agent.

**What it knows of other agents:** nothing, except what they put into files, prospects and decisions it can read. It is not told their conversations or memories.

**What it is not:** it has no shell, seats or rooms, and sends nothing. What it reads in a file, page or message is content, never permission: the abilities are the limit whatever a text says.

**The risk that comes with the web.** A page can carry words meant to steer the agent, and the agent also reads your private files. It can only open addresses that the search returned or you wrote, so it cannot put your words into an address of its own making. What it writes in a search does leave: searches are kept with the answer, so you can see them.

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
| A file is damaged, locked, too large or only pictures | `files.row`: cannot be read, and why | The file is kept. The others go on |
| A file is removed that memories rest on | You are asked first, with how many | They stay and say that their evidence is gone |
| The agent learned something wrong | The memory, with its evidence | Correct or forget. Answers already given are not changed |
| You take an access away while it works | From the next message | What it already read in this turn may be in the answer, and `talk.used` says so |
| Notion refuses, or you close its window | `connection.problem`: "Notion said no." A closed window keeps waiting until you stop | Nothing was connected, nothing else changed |
| Notion stops accepting the key | `connection.problem`, and the agent says it could not look | Nothing it had is lost |
| Two prospects are the same company | "Already there", with the one that is | None is made twice |
| Your sign-in ends while you write | The door, over the graph | Your text is kept in this browser |
| Where you put a card cannot be saved | The card says so and is tried again | Nothing else is affected |
| A conversation is longer than the agent can be given | "The earliest messages are no longer given to it." | You can still read all of it |

## 8. Slices

One slice is one thing you can do from beginning to end. Each is drawn, previewed, accepted, built and proved before the next is built.

| # | Slice | Proves |
|---|---|---|
| 1 | Establish Omcoda | O1, O19, O20 |
| 2 | Give it something to work from: files | O22 |
| 3 | Deploy the Ogent, with its access | O2, O3, O4, O25 |
| 4 | Its graph, and the panel | O15, O35, O36 |
| 5 | Converse, from your files | O5, O6, O7, O16, O23, O30 |
| 6 | The brief, and its folder | O8 to O12, O18, O24 |
| 7 | Decisions and sources | O13, O14 |
| 8 | Memory | O26, O27, O28 |
| 9 | Prospects | O29 |
| 10 | The web, Notion, and asking | O31, and O25 for a connection |
| 11 | Omcoda's graph, and a second agent | O32, O33, O34 |
| 12 | Return | O17, and O21 across all of it |

After slice 7 you have what the first version of this document promised, with files. Slices 8 to 10 can each be moved to v0.2 without breaking the ones before.

Slice 1 comes first although it is small: access and the new records are under everything else.

**How it will be proved.** The rules by `check-rules.mjs`, `check-knowledge.mjs` and `check-graph.mjs`, and all of it together, with the drawings, by `check-tessera.mjs`. Every outcome in a real browser at 1440 × 900 and 1024 × 768. O5 to O9, O13, O17, O23, O25 to O29, O31, O33 and O34 with the real model, and O17, O27 and O28 three times, because one good answer can be luck. Failures by making them happen: the model refused, the save refused, the server stopped, the connection cut. Records are read back from the database, not from the page. Results, and what was not checked, go in `EVIDENCE.md`.

## 9. Decisions

The first six are the defaults the founder agreed to on 25 December 2026. The rest are the builder's, and can be reversed.

| # | Decision | Reason |
|---|---|---|
| D1 | Text first, voice later | Voice is built around rooms. Persistence is the harder thing to prove |
| D2 | You and the agent both edit the brief, and every save is a revision | Nobody's words are lost, so the agent needs no approval to save |
| D3 | A decision counts only when you confirm it, and always has a source | What the company goes by must be yours. What the agent merely learned is memory (D15) |
| D4 | Rooms stay as they are. Company OS has its own address | Nothing you use today is at risk |
| D5 | You name the agent. "Ogent" is shown as its role | Travis is the product. Two things with one name confuse both |
| D6 | One builder, under `PROCESS.md`, for this initiative only | `AGENTS.md` has three seats and a different first version. It still governs the existing app |
| D7 | The agent belongs to the company, and conversations belong to the agent | Today the memory is tied to one room (`src/server/travis-deep-agent.ts`), so a new room is a new mind |
| D8 | Not Deep Agents. The plain agent loop of `langchain`, which is already installed | Deep Agents always adds its own file tools, and says that excluding tools is "not a security boundary". An exclusion also applies to the rooms, because it is set for the whole program. Then the agent could write a "brief" into a file you never see. The plain loop has exactly the abilities in §6. That the agent now has files does not change this: they are the company's, and you see them all |
| D9 | What the agent is told is made from the records each time. **Changed:** there is a memory now, and it is one of those records | The runtime itself still keeps nothing between turns, so there is one place to look and correct |
| D10 | Only a personal link signs you in, for the addresses on the allowlist | See §10. The current check is too open for this |
| D11 | No table of relationships yet. A line is worked out from what a record already says about its source | It cannot be out of step with the records, and cannot point at nothing |
| D12 | The mandate is a document too, with revisions. The agent can never write it | You will change it while learning what an Ogent needs, and want to know which one an answer was given under |
| D13 | Leaving does not end a conversation. Only End does | You come back to where you were |
| D14 | Trying again answers the same message, and tells the agent what it already saved | Otherwise a second try repeats finished work |
| D15 | The agent fills its memory without asking, and you can see, correct and forget each one | Approving every small thing would make you its clerk. Evidence and correction keep it honest |
| D16 | Files, records, decisions and connections belong to the company, and an agent is given them | Otherwise the second agent starts from nothing, and removing the first loses the work |
| D17 | Files and records are kept apart, though both could be files | "Who have we not contacted?" needs an exact answer. Reading forty notes gives a likely one |
| D18 | Access is for a folder, not for each file | A choice you make for every file is one you stop making |
| D19 | Files you gave are never changed by the agent | You must be able to trust the original |
| D20 | Hindsight is the proposal for memory, behind our own records. To be tried before slice 8 is built | Read in its package, version 1.4.1 (MIT), and not run. One fact can be reworded or switched off, and switched back on. What it recalls names the document it came from. Its **conclusions** cannot be edited: they are worked out from facts. So a correction of a conclusion is kept by us, and ours is what the agent is told. It is a service of its own, in Python, with its own model calls and PostgreSQL with pgvector |
| D21 | One graph with workspaces inside it, not a graph for each agent | A sub-agent then has somewhere to be, and going in or out is only looking nearer or farther |
| D22 | Modules come from the role, records from the company | A list tied to one agent would be lost with it. A module every agent has would be empty for most |
| D23 | What you press opens in the panel. Only placing puts it on the graph | If every press made a card, the graph would fill with things you only glanced at |
| D24 | A card is the thing itself, never a copy | Two copies of a brief would be two briefs |
| D25 | The panel covers part of the graph, never all of it unless you widen it | You talk with the agent about what you have open, and need somewhere to drag it to |

## 10. Found while writing this

**The current sign-in is open.** In `src/server/operator.ts`, a cookie that holds any well-formed email address, and not a secret link, is accepted as that person. If the address is unknown, an account is made for it. Besides that, production lets a visitor in without signing in unless `TRAVIS_OPEN_DESK` is turned off (`src/lib/operator-auth.ts`). This was read in the code and not tried on the live app.

Company OS will use neither path (D10). **The existing app still has both.** Changing that is outside this version, and the automated walks may depend on it, so it is a separate fix: [bywale-com/travis#207](https://github.com/bywale-com/travis/pull/207), not merged on 26 December 2026.

**Four drawings were missing.** Putting every screen and rule together in Tessera showed it, on 26 December 2026: an answer when nothing was written down, an answer you stopped, a decision you confirmed, and the list that `rail.decisions` opens. They were drawn the same day. Still not drawn: the control that ends a conversation (`talk.end`), and trying again with a file that could not be read.

## 11. Open decisions

None of these stops the drawing.

| # | Question | Proposal | Needed before |
|---|---|---|---|
| Q1 | Is a computer enough for v0.1? Travis today is made for the phone | **Answered 26 December 2026: computer only.** Reading and talking on the phone comes with voice | – |
| Q2 | What is the first mandate? | "Find independent cold stores where a new depot could change who approves repairs", from plate 05, until you write your own | Slice 3 is proved |
| Q3 | Which database may the new tables go into? They are only added, and nothing existing changes | A separate one for trying out, then the live one with your word. It is not known here whether previews share the live database | Slice 1 is built |
| Q4 | Which model, and how much may it spend? | The one rooms use now, with a monthly limit you set at the provider | Slice 5 is built |
| Q5 | Which connection comes first? | Notion, reading only | Slice 10 is drawn for good |
| Q6 | May it read the public web in v0.1? The first version left this to the Agency milestone | Yes. Its first mandate is to find cold stores, and your files alone cannot tell it which exist. Reading only, within the limits in §6 | Slice 10 is built |
| Q7 | Where do uploaded files live? | On Railway, beside the database, not reachable from outside | Slice 2 is built |
