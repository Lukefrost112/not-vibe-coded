# Space and layout

## Space

- **Steps of 4**: 4, 8, 12, 16, 20, 24, 32, 48, 64, 96, 144. If you find 11, 17 or 25, someone was guessing.
- **Space shows what belongs together.** Inside a group 1x, between groups 2x. A heading is closer to its text (8) than to what is
  above it (28).
- **Ask "what is their relationship?"** for each gap. Equal gaps everywhere say that nothing is related.
- **Too much is wrong too.** When a price and its button are 80 px apart, they're strangers.
- Inside a box: the same at the top as at the left, optically. Text has air above it already, so `22px 24px 18px` can look more even
  than `24px`.
- Buttons: the sides about twice the top.
- Phones need more vertical space than you expect.

## Separate in this order

1. **Space.** Usually enough.
2. **A small change of surface.**
3. **A hairline**, soft, only where two things would otherwise merge.
4. **A box**: for something you can act on as a whole, such as an output you open. Not for a paragraph.

No card in a card. Our one exception is the command inside the question, because it has to be taken out as a piece.

A quick test: delete a border. If nobody can say what got worse, leave it out.

## Edges

- Choose one left edge per area and put everything on it: heading, text, the *words* in rows and not their boxes.
  A row with 12 px of padding starts 12 px further out, so that its text stands on the edge.
- Icons stand on the line of the **first line of text**, not in the middle of a two-line row.
- Right edges too: times, counts and chevrons end on one line.
- A dash of `outline: 1px solid red` on everything finds most mistakes in a minute.

## Corners

Concentric: inner radius = outer radius − the gap. A 20 px menu with 6 px of padding has 14 px items. If the gap is larger than the
radius, use your normal small one.

One scale: Soft uses 26 (panes), 18 (rows, code), 14 (buttons), 10 (small), and a full circle only for Send and Stop. A dense tool: 4
and 6. Pills only for things that really are tags.

## Variation, on purpose

The same padding, radius and card height everywhere makes a page flat. The main thing is bigger, closer and heavier; the rest steps
back. Where everything is equal (a file list), leave it equal.

## Layout ideas

The layout carries more of the look than the components do. Choose one that comes from the job:

| Idea | When |
|---|---|
| List and one reading pane | many things, one at a time |
| Columns side by side | many things watched at once |
| A document with notes in the margin | long text, and facts about parts of it |
| One pane, everything else on a key | concentration |
| Tree, tabs, code, terminal | experts, all day |
| A stage with a strip of controls | one object: a drawing, a map, a photo |
| Steps, one job per screen | rare tasks, phones |

**Beside, not on top.** What is used together with the page (files, details, a terminal) opens next to it and pushes. In a narrow
window it covers instead. A dialog is for a real interruption: nothing else can go on until it's answered.

**One job per screen.** If a screen has two main buttons, it is two screens.

**Show things when they're needed.** A form, its table and its export panel all at once is what a model builds. A person does them one
after another.

## The frame

Sidebar, title bar, tabs. Quieter than the content: dimmer text, no icons that only decorate, no counters on everything.

- A sidebar of 240 to 300 px; folded 56 to 64. In a window too narrow for both, it folds by itself and opens over the content.
- Group by **what needs you**: waiting, working, ready, ended. Show a heading only for groups that have something in them.
- A list that changes by itself: don't reorder it under the pointer.
- Tabs when there are 2 to 7 equals. More than that is a list.

## Sizes of windows

| Width | What changes |
|---|---|
| under 760 | sidebar folded, side pane covers everything |
| 760 to 1100 | either the sidebar or the side pane, not both |
| over 1100 | list, content, side pane |
| over 1800 | don't stretch: text stays at about `65ch` (in `ch` or `rem`, so it follows the reader's text size), the extra goes to the side pane |

Use **container queries** for parts and media queries only for the frame: a chat in half a window is narrow in a wide window.

Try 1440x900, 1000x680, 800x600, a 4K screen at 150%, and a window 480 px high.

## Touch and pointer

44 px for fingers, 32 to 40 for a mouse, never under 24. An icon may be small; its button isn't. The space between rows belongs to
the rows, so that there are no dead gaps.
