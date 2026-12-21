# On top

Ask first whether it has to be on top. **Beside** (files, details), **in place** (a question about one row) and **undo** (nearly every
"Are you sure?") are better. All of these come with focus handling, Escape and the way back from Radix or cmdk.

## Dialog

Only when nothing else can go on until it's answered. Title = the question, text = what is lost, buttons = the answers ("Save and close",
"Lose them", "Keep working"), not Yes / No / Cancel. The main one is last, at the end of the line. A press outside closes it, like "Keep working".

## ConfirmInPlace

```tsx
<ConfirmInPlace ask="Delete 14 pages?" yes="Delete" onYes={remove}>Delete the notes</ConfirmInPlace>
```

The question stands where the button was, the focus is on the safe answer, and Escape takes it back. For one thing in a list that can't be undone.

## Menu

```tsx
<Menu trigger={<IconButton …/>} list={[{ name: "Rename", i: PencilEdit02Icon, keys: "F2", do: rename }, "line", { name: "Delete", danger: true, do: remove }]} />
```

Up to about seven. Dangerous things last, after a line. What can't be done now is `off`, if people would look for it. With `on` it's also the
way to choose one of many, like the title of a pane that opens its list.

**Traps.** (For coming and going see [motion.md](motion.md).) A menu item that opens a dialog: let the menu close first. When the thing the menu belonged to has gone, send the focus somewhere
(`settle`). The trigger must pass on props and `ref`; a component of yours that doesn't will open nothing.

## RightClick

Only repeats what is reachable in another way. Nobody finds a right click by looking.

## Popover

Something small that belongs to its button: a link to copy, three settings. With a title, a form and two buttons it wants to be a side pane.

## Palette

Ctrl+K. Everything that has a name, and **every action with its shortcut**: that's how people learn them.

```tsx
useKeys({ k: () => setOpen(!open) });
<Palette open={open} onOpen={setOpen} placeholder="Find a session, or do something" groups={[{ name: "Sessions", list }, { name: "Do", list: actions }]} />
```

- Each entry needs its own `id`; two with one name are fine.
- It finds every typed word in any order, without accents and Arabic marks. Give `words` for what people would call it ("bin", "trash").
- What needs you stands on top before anything is typed.
- Own filter, because cmdk's normal one finds letters spread over a word, and in Arabic that finds everything.
