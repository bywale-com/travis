# Travis Company OS v0.1: interaction design

**Status:** slice 1, for founder review together with the drawings. Later slices are added when they are drawn.

| | |
|---|---|
| Drawings | [Paper file "Travis"](https://app.paper.design/file/01MAQV12EJVZQEK6SNJBMV70AZ): 15 in Mission, 4 of them again in Carbon |
| Try it | [`motion/door.html`](motion/door.html). Open it in a browser. Under the window you decide what the world answers |
| Every element and moment, in full | [`interaction.yaml`](interaction.yaml) |
| When each drawing shows | [`slice-1.yaml`](slice-1.yaml), the code for the TRAVIS project in Tessera |

## 1. What it has to make clear

1. **What is really there.** "Established" is said only after the database has said so.
2. **That silence is not an answer.** If the connection goes in the middle, the page says it is checking.
3. **That nothing you typed is lost** when something fails.
4. **Where you are.** From the first moment, the top left says whose company this is.

## 2. The moments, in short

| Moment | What you experience |
|---|---|
| Ask for your link | One field, one button. The answer is the same for every address |
| Arrive | The page is there. No entrance |
| Establish | You press, it waits, and the name goes from the field to the top left, where it stays |
| Something is not saved | The words are under the button. The button says Try again. What you typed is still there |
| Rename | Press the name. It is a field in the same place |
| Mission, Carbon | The mark slides, the colours cross over. Nothing moves |
| Connection lost | One quiet sentence at the top |
| Sign out | Everything of the company is gone at once |

## 3. Movement

The values and most recipes are Tessera's ([MOTION.md](https://github.com/bywale-com/tessera/blob/main/docs/MOTION.md)): `press`, `text swap`, `pill`, `not this`.

| Recipe | When | What happens | Without movement |
|---|---|---|---|
| **to its place** *(new)* | A company is established | The name travels from the field to the top left in 420 ms, once. Then its edge appears | It is there at once |
| **settle** | The card has less to say | Its height eases in 250 ms. Its top edge stays | At once |

- **Waiting:** nothing for the first 0.3 seconds. Then the button says "Sending…" or "Establishing…" for at least 0.5 seconds, so it never flickers.
- **`not this`** is used only for an address that is not complete. A failure of ours does not shake at you.
- No bounce, no confetti, no progress bar.

## 4. Keys

| Key | Does |
|---|---|
| Tab | Company, Mission, Carbon, Sign out, then the field and the button. You begin in the field |
| Enter | In a field: what the main button does. In the company's name: keeps it |
| Escape | In the company's name: puts the old one back |

## 5. Decisions made while drawing

| # | Decision | Reason |
|---|---|---|
| E1 | The card has the same place, width and height in every state with a field | You follow the words, not the box |
| E2 | Slice 1 ends at "Omcoda is established. It has no agent yet." and offers no next button | There is nothing behind it yet. Slice 2 puts the agent's name there |
| E3 | No rail in slice 1 | It would lead nowhere |
| E4 | Signing out empties the address | The next person at this computer should not see it |
| E5 | While a new name is being saved, the field stays as you left it and is locked. There is no word for waiting | It usually takes a moment, and an old name shown again would look like a failure |
| E6 | The palette shows both words | One word alone does not say whether it is what you have or what you would get |

**To look at in particular:** E2, E5 and the movement `to its place`.
