# Data

`src/data.tsx`, with `src/data.css` after `kit.css`. Origin of all: new for this kit, after `../references/patterns.md`, sections 1, 4 and 10.

## DataGrid

```tsx
<DataGrid label="Orders" things={["order", "orders"]} height={430} rows={list} id={(o) => o.id} rowName={(o) => o.what}
  columns={[
    { key: "what", name: "Bread", show: (o) => o.what, by: (o) => o.what, width: 220 },
    { key: "price", name: "Price, EGP", num: true, show: (o) => money.format(o.price), by: (o) => o.price }]}
  selected={on} onSelect={setOn} batch={<Button small onClick={pay}>Mark as paid</Button>}
  actions={(o) => [{ name: "Rename", do: … }]} onOpen={open}
  tools={<SearchField … />} filter={find ? { says: `No order with “${find}”`, onClear } : undefined}
  loading={busy} problem={error} onRetry={load} empty={{ title: "No orders yet" }} />
```

For finding, comparing and acting on many records. For a few that are only read, `Table`; for one at a time, a list beside what it opens.

- **The first column says which row it is.** It can't be hidden, stays in view when the rest slides, and takes the room that is left over.
- **Sorting**: numbers start with the largest; the third press gives the first order back. Rows without a value (`by` gives null) stay at the end both ways.
  With `sort` and `onSort` the server sorts.
- **Choosing**: the box, or Shift and a press for a stretch. What can be done with them comes in the place of `tools`, in the same height, so no row moves.
  Meanwhile the rows' own menus are off. What is chosen but filtered away is counted ("2 not in view").
- **Widths**: drag the end of a heading, press it twice to fit, or Shift and an arrow on the heading. **Columns** has a button of its own.
- **States**: bones only when there is nothing yet; while it loads again the rows stay. An error stands above the rows, which stay too. An empty filter says what was
  looked for and has the way back.

| Key | Does |
|---|---|
| Arrows, Home, End, Page Up, Page Down, Ctrl+Home, Ctrl+End | go; in Arabic Left goes on |
| Shift+Space, Shift+Up, Shift+Down, Ctrl+A, Escape | choose one, more, all, none |
| Enter or F2 | go into what the cell holds, or `onOpen`; Escape comes out |
| Shift+Left, Shift+Right on a heading | narrower, wider |

**Traps.** The grid is one stop for Tab: what you put in a cell loses its own. When a row is deleted, the focus goes to the row in its place, not to the top of the page.
All rows are in the page: from about 1,000 on show pages or a "Show more" in `foot`, or take TanStack Table with Virtuoso. Cells aren't edited in place.
Numbers stand at the right also in Arabic: digits run from left to right there too. `aria-sort` is only on the heading that is sorted (`Table` says "none" on the others).
It stands on `--panel`: on another surface the sticky cells need that surface's colour.

## Tree

```tsx
<Tree label="Recipes" nodes={[{ id: "bread", name: "Bread", children: [{ id: "rye", name: "Rye.md" }] }, { id: "old", name: "Old site", children: "later" }]}
  start={["bread"]} selected={id} onSelect={setId} onLoad={(id) => fetchInside(id)} onOpen={open} />
```

Files, an outline, anything in more than two levels. For two levels, a grouped list.

- Right opens, then goes in; Left closes, then goes out. Letters jump (also Arabic ones), the same letter again goes on, `*` opens everything beside it.
- **The ring is where you are, the surface is what is chosen.** Going through it chooses nothing; Enter, Space or a press does.
- `children: "later"` asks `onLoad` when it's opened. Loading, failed ("Try again") and empty are lines in the tree, so the keyboard reaches them, and the focus survives when they turn into names.
- Not in it: choosing several, renaming, dragging. For dragging there must also be a "Move to…".

## useUndo, useUndoKeys, UndoHistory

```tsx
const past = useUndo(recipe);
useUndoKeys(box, past);                       // Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z while the focus is in `box`
past.set({ ...past.value, name }, "Rename it");  // the change, and what it was in words
<UndoHistory {...past} first="As it was opened" />
```

- The buttons say what they would do ("Undo: Rename it"), and are off, not gone, when there is nothing.
- What was undone stays in the list, fainter, until something new is done.
- In a text box Ctrl+Z stays the box's own. With `list={false}` only the buttons are left, for a toolbar.
- It keeps the whole value for each step (`most`, 100). Fine for what React holds; for large documents keep the changes instead and give `steps`, `at` and `go` yourself.
- On a server an undo can fail: say so with `problem` ("It was changed on another device").
- One thing removed from a list needs only `undoable()` (feedback).
