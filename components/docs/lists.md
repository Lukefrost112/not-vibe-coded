# Lists and tables

## Row, GroupedList

```tsx
<GroupedList rows={sessions} groups={[["waiting", "Waiting on you"], ["working", "Working"], ["ready", "Ready"]]} selected={id} onSelect={open} />
```

Two lines: the name, and under it **what is going on** and since when. The whole row is one button.

- Grouped by what needs the person. A group with nothing in it isn't shown.
- **Only the row that needs you is filled.** In light with the accent, in dark with a tint of it: a bright yellow block on black glares.
- Selected is the `--lift` surface. No stripe at the side, no border. Waiting *and* selected has a ring, since its surface is taken.
- A long name is cut, and whole in the tip. An Arabic name reads from the right but stands on the same edge.
- No initials in circles, no "Active" on each row, no time with three units.

```html
<button type="button" class="k-row" data-state="waiting" aria-current="true"><span class="k-state">…</span>
  <span class="k-grow"><b class="k-cut" dir="auto">Publish the recipe site</b><small><span class="k-cut">Wants to push a branch</span><time>45s</time></small></span></button>
```

**Trap.** A list that sorts itself while you're aiming: don't move rows while the pointer is over the list.

## Sidebar

Folds to 64 px by its button (and Ctrl+B). Folded, the two letters and the state are left, and the tip has the rest. In a narrow window fold
it by itself; remember what the person chose.

## SettingRow

Name, one line for what it means, the control at the end. A setting people can't understand from its line shouldn't be there. Group with
space and a heading, not with boxes. Works at once; no "Save" at the bottom.

## Table

```tsx
<Table label="Files" rows={files} id={(f) => f.name} columns={[
  { key: "name", name: "File", show: (f) => f.name, by: (f) => f.name },
  { key: "size", name: "Size", num: true, show: (f) => `${f.size} KB`, by: (f) => f.size }]} />
```

- Numbers end on one line (`num`), in digits of one width, with one unit for the column.
- Sorting sorts by the value (`by`), not by the text that is shown: 9 KB comes before 10 KB. Numbers start with the largest.
- The heading that sorts is a real button, and `aria-sort` says which way.
- Hairlines between rows, no stripes, no box round it. On a narrow screen the table scrolls in its own box.

## Facts

Names and values that are read, not compared: a `<dl>` in two columns. For comparing, a table.

## Board

Everything in view, side by side, each at least 240 px wide; then it scrolls sideways. Good for two to five. With more, a list.
