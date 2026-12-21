# The frame

## TitleBar

For a window without the system's frame (Tauri: `decorations: false`). 40 px high, buttons 46 wide and drawn like Windows' own, the red
Close. They aren't reached with Tab, like everywhere in Windows. `data-tauri-drag-region` is on the bar **and** on the title, or the
title can't be dragged. On a Mac use the real buttons (`titleBarStyle: "Overlay"`). For Windows 11's snap menu over the middle button you need
native help.

## Pane, Beside

```tsx
<Beside id="files" room={760} onClose={close} beside={file && <Pane title={file.name} actions={<CloseButton onClose={close} />}>…</Pane>}>
  <Pane title="Fix the plot" about="in ~/projects/recipes">…</Pane>
</Beside>
```

**What you use together stands together.** With room it stands beside, with a divider; without, it covers the page, and the page under it is
`inert`. The widths are kept per `id`. The divider is 12 px, invisible until the pointer or the focus is on it; arrow keys move it.

Its parent needs a height. `holdFramesWhileDragging()` once, or a page in a frame swallows the pointer while you drag.

**Focus.** What opens takes the focus only if it was asked for by key or must be typed in. Escape closes it.

## Tabs

Two to seven equals. Arrow keys move, switching doesn't animate. The names say what's inside ("3 changes" is better than "Changes" if the
number matters). Not for steps.

## Fold, Questions

`Fold`: a line that opens. The line carries the meaning ("Ran 2 commands, edited 1 file", "1 failed"), so most people never open it.
`Questions` for a page: several can be open, since people compare.

For plain HTML, `<details><summary>` is enough.
