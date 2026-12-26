# Travis · A company operating system

> Attention determines what is rendered. The graph determines what exists.

Omcoda is the first company. Its first agent has the role of an Ogent, responsible for commercial origination. Open the workspace to talk with that agent, inspect its work and make decisions in context.

[Product vision](VISION.md) · [How to develop it with Tessera](PROCESS.md)

**v0.1, rewritten 26 December 2026 to include files, memory, prospects, access and a connection, then Omcoda's own graph, a second agent and the panel. It waits for acceptance:** [PRD](v0.1/PRD.md) · [State model](v0.1/STATE-MODEL.md) · [Data model](v0.1/DATA-MODEL.md) · [Rules](v0.1/rules.yaml) and [what the agent works from](v0.1/knowledge.yaml) and [the graph](v0.1/graph.yaml) · [Interaction design](v0.1/INTERACTION-DESIGN.md) · [Preview](v0.1/motion/door.html) · [Drawings in Paper](https://app.paper.design/file/01MAQV12EJVZQEK6SNJBMV70AZ)

![Plate 05, the Ogent working on a cold storage opportunity](plates/05-Mission.png)

## The ten plates

[01–04 PDF](plates/Travis.pdf) · [05–10 PDF](plates/Travis-05-10.pdf) · [05–10 original PNG bundle](plates/Travis-05-10.zip)

The first four numbers pair two moments with two palettes. From 05 onward each number has both palettes. All 16 images are concept studies. The operators, correspondence and activity are illustrative.

| Moment | What to look for | Mission | Carbon |
| --- | --- | --- | --- |
| 01–02 · Working together | A question about downtime becomes a discovery brief. | [01](plates/Mission.png) | [02](plates/Carbon.png) |
| 03–04 · Returning | A decision survives the conversation. Its source remains accessible. | [03](plates/Recall-Mission.png) | [04](plates/Recall-Carbon.png) |
| 05 · The Ogent at work | A new depot connects the shortlist, brief and research assignment. | [View](plates/05-Mission.png) | [View](plates/05-Carbon.png) |
| 06 · Delegation | Follow Scout's assignment to its limits, sources and evidence log. | [View](plates/06-Mission.png) | [View](plates/06-Carbon.png) |
| 07 · Conversation in context | Ask why Northbank comes first. Two sources come forward. | [View](plates/07-Mission.png) | [View](plates/07-Carbon.png) |
| 08 · Initiative | Return to a draft that waits for permission to send. | [View](plates/08-Mission.png) | [View](plates/08-Carbon.png) |
| 09 · Omcoda | Zoom out to see agents across the company sharing work. | [View](plates/09-Mission.png) | [View](plates/09-Carbon.png) |
| 10 · The room | Anchor research on the left, conversation ahead and decisions on the right. | [View](plates/10-Mission.png) | [View](plates/10-Carbon.png) |

![Plate 10, the room in Carbon](plates/10-Carbon.png)

## Reproduce the studies

The [source](plates/source) includes both Node renderers, Geist from Tessera and Orbitron from Fontsource 6.0.0 with their licenses. From the repository root after npm ci, use a fresh output directory. Set CHROMIUM_PATH to a local Chromium executable or install Playwright Chromium first.

```sh
src="$PWD/docs/company-os/plates/source"
out=$(mktemp -d)
cd "$out" || exit 1
node "$src/make.cjs" && node "$src/series.cjs"
```

The renderers produce the PNGs and PDFs. The ZIP preserves the original second delivery. These studies precede editable Paper designs, interaction previews and production verification.
