# Feedback

| What happened | Component |
|---|---|
| Copied, saved | the button itself |
| Done, and it can be taken back | `undoable` |
| Done, somewhere else | `toast` with the way there |
| It failed | `Problem`, next to where it was done |
| Something to know, staying | `Notice` |
| Waiting, unknown how long | `WorkingLine` |
| Waiting, known how far | `Progress` |
| Waiting for content | `Skeleton` |
| Nothing there | `Empty` |
| This part broke | `Boundary` |

## Problem

Red surface, icon **and** words: what happened, what to do. It stays until it's closed, because people look away. `action` for "Try again".
Keep what was typed, and say so if it isn't visible.

## Toasts, undoable

```tsx
<Toasts theme="dark" />                                   // once
undoable("“Weather bot alerts” moved to the bin", restore);
toast("Published", { description: "It’s at recipes.example" });   // from sonner
```

Do it, then offer Undo. A toast that holds Undo **stays until the next action or until it is closed**, and pauses while hovered or focused:
one that leaves by itself fails WCAG 2.2.1 (Roselli; Carbon keeps action toasts until dismissed). Undo must also work from Ctrl+Z, so the
toast is never the only way. Never put an error in a toast: it leaves before it's read. No toast for something the screen shows
already. **Trap:** Sonner sets its colours on its own element by theme; your variables only win with the stronger selector in `kit.css`.
We saw it in the picture, not in the numbers.

## Skeleton

The **shape** of what comes, not a spinner, and only after 350 ms (`late`): short waits show nothing. No shimmer needed.

## Progress, WorkingLine

Progress only with a real number ("37 of 120"). A bar that crawls to 90% and stops is a lie. Otherwise `WorkingLine`: what is being done, and
for how long. One `useNow()` near the top of the app, not a timer in each row.

## Empty

What will be here, and one thing to do. The button is quiet if the normal way is somewhere else. No drawing.
After a search: "Nothing by that name", and the search stays.

## Count

Rolls from one number to the next. For a total that changes while you look; not for a clock, not for numbers that appear once.

## Boundary

`<Boundary of={message} fallback={<plain text>}>`. Round each big part and each thing that comes from outside. When `of` changes it gets a new try.
The fallback still shows the content in a simpler form if it can.
