# Moves

`src/moves.tsx`. Each has a job. If you can't say the job in one sentence, leave the movement out. Already in the kit, so not here: `Glide` (order),
`Swap`, `Unfold`, `Drawer`, `Done`, `Light` (see [motion.md](motion.md)) and `Count` (numbers that roll).

All of them: less motion gives a still version that says the same; what starts with a **key** doesn't travel (whoever types is ahead of the screen); a second press turns round where it is (`Page` can't, see there).
Times and curves are tokens. New ones: `--spring` (for what travels), `--t-next`, `--t-wait`, `--t-stay`, `--t-hold`, `--t-seen`. From a script: `clock("--t-mid")`, `curve("--spring")`.

| Move | Its job |
|---|---|
| `Into` | the detail **is** the row you pressed |
| `sendTo` | where something went that has just left |
| `showWhere` | this is the place you were brought to |
| `turnPage`, `Page` | which way you went |
| `Words` | a word changed, and here is the room it needs |
| `Steady` | a bar that keeps its promise |
| `Loaded` | from the grey shape to the content, with nothing moving below |
| `Arrive` | the order in which to read a few choices |
| `Refuse` | no, said where your hand is |
| `Hold` | time to change your mind |
| `Reorder` | where it will land, before you let go |
| `LargeTitle` | gives the room back, and still says where you are |
| `HowFar` | how much is left of a long text |
| `Reveal` | leads the eye along one figure |

## Into

```tsx
<Into open={id} onClose={() => setId(null)} label="The walk" detail={(id) => <><Button onClick={…}>Back</Button><h4 data-shared="name">…</h4>…</>}>
  {rows.map((r) => <button key={r.id} data-into={r.id} onClick={() => setId(r.id)}><b data-shared="name">{r.name}</b></button>)}
</Into>
```

The sheet covers the list's box, so give that box a height. What both sides have carries the same `data-shared`. Escape closes; the focus goes in and back to the row.
**Trap.** A clip can't be animated to `none`: there is nothing in the middle, so it jumps. It ends at `inset(0 …)`.

## sendTo, showWhere

`sendTo(row, archiveButton)` before you take the row away: a copy flies, so the row itself can go at once. `showWhere(el)` brings it into view, gives it the focus and lights it once;
`showWhere(el, false)` only lights it. It is a colour, so it stays with less motion. Not on every click: only after a jump.

## Page, turnPage

```tsx
<Page of={step} name="Who comes along">…</Page>      turnPage(() => setStep(2), "on")      turnPage(() => setStep(1), "back")
```

For steps with an order. Tabs have none: change them at once. Only `Page` moves; one of them on the screen. **Limit:** this uses the browser's view transitions, and those can't
turn round halfway. Press again and the first one is finished at once.

## Words, Steady, Loaded

- `<Words>{saved ? "Saved" : "Save"}</Words>`: a string. It animates its width, so for one or two words on a button, never in a list.
- `Steady`: when the whole grows, the bar waits instead of going back, and `says` tells the true count. Another `run` starts from nothing.
- `Loaded`: draw `shape` as high as what will come. It shows only after `--t-wait`, and then at least for `--t-stay`, so a fast answer never flashes grey.

## Refuse, Hold

- `<Refuse no={tries}>` round the field; count `no` up. Always with words as well.
- `Hold`: for what can't be undone. If it can be undone, do it at once and offer Undo: that's better in every way. A short press says what to do. A press without a length (screen reader, voice)
  asks for a second one.

## Reorder

```tsx
<Reorder label="What to do" list={list} onOrder={(ids) => …} row={(x) => x.name} />
```

Drag the handle; or press it and then the place; or the arrows, on the handle. Escape lets go. Each move is said to a screen reader.
**Limit:** it doesn't scroll the page while you drag to the edge. For lists longer than the screen, press the handle, scroll, press the place.

## LargeTitle, HowFar, Reveal

They follow your scrolling through the browser's scroll timelines. Without those, `LargeTitle` switches at once from large to small, `HowFar` isn't there, and `Reveal` is simply drawn.
`Reveal` is for **one** figure on a page. Everything appearing as you scroll is the second strongest sign of a generated page.
**Trap.** An animation on a scroll timeline always reports `running`. A test that waits for the page to be still must look only at `a.timeline === document.timeline`.
