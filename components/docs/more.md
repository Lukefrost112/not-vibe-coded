# Parts of an app

`src/more.tsx`. What most apps need by their second month.

## InlineEdit

```tsx
<InlineEdit label="Name" value={name} check={(v) => v.trim() ? null : "It needs a name."} onSave={(v) => api.rename(v)} />
```

Reads as text, changes where it stands, and the text doesn't move by a pixel when it opens. Enter saves (`long`: Ctrl+Enter), Escape goes back. Leaving it with a
changed text **keeps** it open: neither saved behind your back nor lost. When `onSave` rejects, your text is still there and it says so.

- `why`: it can't be changed, and this is the reason.
- **Not for** several fields that belong together. That's a form, with one Save.

## NotificationCentre, Bell

```tsx
<Bell needs={1} fresh={some}><NotificationCentre list={list} onOpen={…} onRead={…} onReadAll={…} /></Bell>
```

The number counts only what needs an answer. Everything else is a dot. A bell that says 47 is a bell nobody looks at. Groups come in the order of the
list, so put "Needs you" first. `gone`: the thing it was about doesn't exist any more; it says so instead of leading to an empty page.
`state`: `loading`, `failed` (with `onRetry`), and empty by itself.

## Banner

`<Banner list={banners} onClose={…} />`, right under the header: for what is true for the **whole** app, such as being offline. One at a time, the worst first, and "and 2 more".
`stays`: it goes when it isn't true any more, not when it is closed. **Not for** something that just happened (a toast) or one part of the page (`Notice`).

## Timeline

```tsx
<Timeline label="What happened" list={[{ id, at: new Date(), who: "You", did: "published", what: "Harbour walk", mine: true }]} />
```

Newest first, by day. The same thing six times is one line (`times`). What others do meanwhile waits behind "Show 2 new ones", which lies over the
list and takes no room, so nothing moves while you read. What you did yourself (`mine`) is there at once. `locale` for the names of the days and the times.

## FirstRun

A few **real** things to do, not a tour of the buttons. The next one is open, any can be done first, and it can be put away at any time. When all are done it says so, and
goes when it is closed. Tick them because the thing was done, not because the button was pressed. More than five: you're explaining the app, not starting it.

## SettingsPage

```tsx
<SettingsPage groups={[{ id: "look", name: "Look", i: PaintBoardIcon, list: [{ name: "Theme", control: <Select … /> }] }]} about="Version 2.1" />
```

One group at a time, one column, no Save: everything works at once. `why`: it can't be changed now, stays where it is and says the reason. `more`: rarely needed, behind one line.
`words`: what somebody else might call it, for the search ("dark" finds Theme). The search box comes by itself with more than twenty.

- It fits its **box**, not the window, so it also works in a dialog.
- The control gets its name from the setting. Don't write it a second time next to the switch.

## Sparkline, BarList, Meter

Plain SVG and CSS. For anything with axes, use a chart library.

- `Sparkline`: a shape next to its number, never alone. `null` is a gap, not a zero. All the same draws a line in the middle. It says its first, last, lowest and highest to a screen reader;
  `says` puts it in your own words.
- `BarList`: which are the largest. The name lies on the bar, the numbers end on one line. `onPick` makes each a button.
- `Meter`: how much of something limited is used, `parts` by what. From 85% on (`near`), words say it, not only a colour. **Not for** how far something is: that's `Steady`.
