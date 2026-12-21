# Motion

When to use any of this at all: `references/motion.md`, sections 1 and 10. Everything here stands still by itself when the person has
switched movement off, and none of it needs a motion library.

The times and curves are tokens (`--t-press`, `--t-small`, `--t-mid`, `--t-large`, `--t-gone`, `--ease-out`, `--ease-move`, `--ease-sheet`).
Change them there, not in a component.

## Glide

```tsx
<Glide order={rows.map((r) => r.id).join()}>
  {rows.map((r) => <div key={r.id} data-glide={r.id}>…</div>)}
</Glide>
```

What changes its place glides there, what comes rises, what goes fades where it was. Mark things at **any depth**: rows may move from one
group to another, and the headings between them can be marked too. `order` says when to look; a text that changes moves nothing.

- The same id on **another** element works as well: that is how the marker in `Segmented` slides from one button to the next (`data-mark`).
- `view={folded}`: the same things shown in another way; nothing travels between the two. `put={id}`: the one somebody has just dropped. It is
  already where they put it, so only the others move.
- More than half of the list new: it's another list, so it's simply there.
- **Not for** a list the person is typing in, or one that changes every second. Not for more than about 100 rows on the screen.
- **Traps.** The row must not have a `transform` of its own. What fades away is a copy, so a video or a canvas in it is empty.
  React's `key` must be the id, not the place in the list.

## Swap

`<Swap id={busy ? "stop" : "go"}><Icon … /></Swap>`: one thing in place of another, on the same spot. For an icon or one word. The **name** of the
button has to change as well (`aria-label`): the picture alone tells a screen reader nothing.

## Presence

Keeps something on the page until its way out has ended.

```tsx
<Presence show={open}>{(state, ref) => <div ref={ref} data-state={state} inert={state === "closed"}>…</div>}</Presence>
```
```css
.mine[data-state="closed"] { animation: gone var(--t-gone) var(--ease-out) forwards; }
```

`Dialog`, `Menu`, `Popover`, `Drawer` and `Fold` don't need it: Radix does the same. Without an animation in the CSS it goes at once.

## Unfold

`<Unfold open={more}>…</Unfold>`: a few lines that open. They stay on the page, so what was typed in there isn't lost, and can't be reached with
Tab while closed. The height changes at each step, so not for a long text: use `Fold`, or show it at once.

## Drawer

`<Drawer open={open} onClose={close} label="What the helper did"><Pane …/></Drawer>`: for looking at something next to your work when there
is no room beside it. The focus goes to the drawer itself (not to its first button, whose tip would open over the text) and back to where it was.

**Trap we fell into:** Radix gives the focus back only to its own `Trigger`. A dialog opened by a state loses it. `focusBack()` in `behaviour.ts` mends that.

## Done

`<Done key={run} />`: a tick that draws itself, once. For the end of something people waited for. For "copied" the `CopyButton` is enough.

## Light

`<Light on={working}>…</Light>`: light in the accent colour runs round the edge. **One in the app.** It goes on for longer than five seconds, so there
must be a way to stop the work next to it (WCAG 2.2.2). With movement switched off the edge is lit and stands still. It's painted anew at each step (30 a
second), so for a box, not for the whole window.

## usePaced

`const shown = usePaced(text, coming)`: text that arrives in lumps, paid out by whole words, about a quarter of a second behind. When it falls
back it hurries, and when `coming` ends everything is there. It never fades single words, and old text doesn't arrive again.
For Markdown, cut there too: an unfinished `**` or code block must already look like one (`Markdown` in the kit takes half a text).

## What the others do

| Part | In | Out |
|---|---|---|
| `Button`, `IconButton` | gives way to 97% while pressed | |
| `Menu`, `Popover` | grows from its button | fades, a little smaller |
| `RightClick`, `Palette` | at once | at once |
| `Tip` | the first grows, its neighbours are there at once | at once |
| `Dialog` | grows a little, the page dims | fades |
| `Fold`, `Questions` | opens | closes |
| `Beside` | from its side | when it covers: back to its side |
| `Problem`, `QuestionCard` | rises 8 px | at once: it has been answered |
