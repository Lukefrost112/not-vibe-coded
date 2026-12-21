# Basics

## Button

`<Button kind="quiet | soft | main | danger" small busy why="…">`

| Kind | For | How many |
|---|---|---|
| `main` | the one thing this screen is for | one |
| `soft` | an action that has to be found | a few |
| `quiet` (default) | everything else; Cancel | any |
| `danger` | something is lost | only where it happens |

- **Off with a reason:** `why="Answer the question first"` keeps the button reachable by keyboard and says the reason in a tip. Plain
  `disabled` is for things where the reason is plain to see.
- **Busy:** it keeps its focus and ignores more presses. Change the word too ("Saving").
- The label says what happens: "Delete 3 files".
- Danger is red **text**, not a red block: a red block is the loudest thing on the page and invites the press.

```html
<button type="button" class="k-btn" data-kind="main">Publish</button>
<button type="button" class="k-btn" aria-disabled="true" title="Answer the question first">Send</button>
```

**Traps.** `type="button"`, or it submits the form round it. Quieten what is off with colour, not with `opacity`.

## IconButton

`<IconButton label="Search (Ctrl+K)" i={Search01Icon} onClick={…} />`

Always with a name; the tip shows it, with its key. For something that stays on, give `aria-pressed`. 40 px, the `small` one 32.

```html
<button type="button" class="k-btn" data-round aria-label="Search" title="Search"><svg …></svg></button>
```

## CopyButton

`<CopyButton text={() => code} label="Copy this code" />`: a function, so a long text is only made when it's needed. It turns into a tick
for a second and a half. No toast for something this small.

## Tip, Tips

`<Tip text="Files (Ctrl+.)"><button …/></Tip>`. `Tips` goes round the app once, so that the second tip opens without a wait.
Never the only place for something people must know: there is no hover on a phone. Its child has to pass on its props and its `ref`.

## Segmented

Two to four equals, one always on: List or Board, Light or Dark. More, or long words: `Select` or `Tabs`.
The chosen word is bold, and the room for the bold word is always kept, so that nothing moves.
On the ground colour instead of a panel, put `k-on-ground` on something round it.

```html
<div class="k-seg" role="group" aria-label="Theme"><button data-state="on" data-label="Light" aria-pressed="true">Light</button><button data-label="Dark" aria-pressed="false">Dark</button></div>
```

## State, Dots

`<State status="waiting | working | ready | ended" />`: question mark, dots, tick, nothing. **Shapes**, because a coloured dot says
nothing to somebody who can't tell the colours apart. What is over has no mark: the absence is the message.

`Dots` is for work going on, next to words that say which. Alone it needs a `label`. It runs in nine steps, so it doesn't make a fast
screen draw all day.

## Kbd, links

`<Kbd>Ctrl+K</Kbd>` is dim text without a box: a row of little boxes is noisier than the actions. A link in a text is `class="k-link"`:
underlined, in the text's own colour. The accent isn't for links.
