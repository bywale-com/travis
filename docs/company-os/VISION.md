# How the canvas became the company

The first sketch put six destinations under one agent. Messages, Files, Browser, Memory, Connections and Subagents became tools on a common canvas. That change lets Wale ask a question while looking at the evidence, watching work progress and deciding what happens next.

## The convergence

Two September Thoughtlog entries, as recalled by the founder, describe the same workspace from the direction of hardware. On September 1, Travis was an infinite spatial surface with parallel work and voice. On September 4 the structure became **Room → Anchor → Canvas → Artifacts**. A project could occupy a corner of the office. A screen could contain many documents, images, videos or live outputs. Travis could reach across rooms.

The web application comes first. A later experiment could place those canvases on XREAL glasses or a large touch surface. Plate 10 is a study of placement. Device support, gesture input and always-on listening remain open research questions.

Starting from the agent led back to that room. Who populates the canvas while you are away? Agents can create artifacts, maintain relationships, and leave decisions for you. A physical anchor can eventually point to an existing workspace.

## What belongs to whom

- **Travis** hosts companies and their agents. The early plates also call the first individual agent Travis. Keep platform and agent identities distinct even when their names match.
- **Omcoda** owns the work. Company boundaries should govern access to records, resources and agent activity.
- **Ogent** is a role. A mandate shapes what an agent seeks, how it judges evidence and when it asks for a decision. Two Ogents could use the same tools under different mandates and permissions.
- **An agent instance** has a persistent identity, workspace, mandate, permissions and resources. Conversations are encounters with that agent. Memory can record a decision and its provenance separately from a transcript.
- **The graph** records meaningful relationships. An agent assigns research, a source supports a finding, a finding informs a document, a draft awaits approval. A spatial position alone cannot establish any of those facts.

## Attention and scale

Compare plates 05, 07 and 09 as three questions about the same operation. What is my agent doing? Why this opportunity? What else is happening at Omcoda? The underlying graph can contain thousands of relationships. We have no obligation to render every one simultaneously.

A person should be able to move from a document to its evidence, initiative, responsible agent and company. Preserve their arrangement when bringing related work forward. Leaving a view should never cancel the underlying work. Test whether “show me what informed this” resolves to the selected object, and whether returning restores the previous view.

Retain Travis’s tracked [wordmark](../../src/components/plates/RoomIndex.tsx) and [Mission and Carbon palettes](../../src/theme/tokens.ts). Mission pairs bone and oxblood. Carbon pairs black and orange. Keep geometry consistent. Tessera contributes the open canvas, quiet floating controls, Geist typography, fine icons and a single contextual details surface.

## Technical starting point

Investigate the existing [Deep Agents harness](../../src/server/travis-deep-agent.ts) before introducing another runtime. The starting implementation uses LangGraph, PostgreSQL checkpoints, a virtual filesystem, custom tools and OpenAI. Confirm the lifetime of each resource and how session identifiers are scoped before changing persistence. A restored transcript alone cannot prove that a file survived.

Evaluate persistent file storage, agent-maintained memory, MCP and API connections, browser isolation, bounded delegation, approvals and event or scheduled execution separately. Subagents and shell execution were deliberately disabled in the original design. Preserve existing restrictions during discovery. Compatibility with Tessera’s earlier computer-use backend and live deployment behaviour remain unverified.

| Milestone | Demonstration |
| --- | --- |
| Persistence | Return to the same agent, decisions and editable work after leaving the application. |
| Agency | Inspect independent browser research, recorded sources and a bounded assignment to another agent. |
| Initiative | Return to work advanced under an existing mandate, with consequential decisions held for approval. |

Develop Omcoda’s commercial strategy with its first Ogent while learning what the role needs. Let that work inform the next version.
