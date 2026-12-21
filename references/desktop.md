# Desktop apps that don't feel like a web page

For Tauri, Electron or any window with a web view in it. From building Marigold (Tauri 2 on Windows), and the `native-feel` list in
`articles.md`.

## What gives a web page away, and the fix

| Tell | Fix |
|---|---|
| A hand over buttons | `cursor: default` on everything; a hand only on links in text |
| Labels can be selected | `user-select: none` on the body, `text` on content |
| Right click shows Reload, Save as | stop `contextmenu` unless there is a selection or a text box |
| F5 reloads, Ctrl+P prints, Ctrl+G searches | stop them, except inside a terminal |
| White flash at the start | give the window its background colour in the native config; show it when the page is ready |
| A title bar that can't be dragged or snapped | `data-tauri-drag-region`; on Windows 46 px wide buttons, the red Close, a double click maximises |
| Fat scrollbars, or none | thin, no arrows, wider under the pointer |
| Page transitions | none: native apps cut |
| Skeletons for 80 ms | nothing under 0.3 s, and grey bars only from about 1 s |
| It forgets its size and place | save them, per screen; check that the screen still exists |
| Text blurs at 125% | whole pixels for hairlines and icons; test at 100, 125 and 150% |

## Keys

- Ctrl+K command palette (Ctrl/⌘+F stays Find, as in Microsoft's and Apple's tables), Ctrl+B sidebar, Ctrl+1…9 items, Ctrl+` terminal, Escape back. Show each one in its tip and in the palette.
- In a terminal every key belongs to the shell, except the one that hides it.
- Ctrl+C in a terminal copies if something is selected, otherwise it interrupts.

## Focus

The hardest part, and the one people feel most.

- After choosing an item the cursor is in its message box.
- What opens takes the focus only if it was opened with a key or is meant to be typed in.
- **A terminal never takes the focus by itself.** The next thing typed was meant for the chat, and Enter would run it.
- When something closes, the focus goes back; if that place is gone, to the message box.
- If the item you're in disappears, stay. Don't jump to another: the rest of the sentence would land in somebody else's box.

## Panes

- A divider of 12 px that is invisible until the pointer is on it. Arrow keys move it. Double click puts it back.
- While dragging, pages in frames must not catch the pointer: `[data-dragging] iframe { pointer-events: none }`.
- Remember the widths for each arrangement.

## Showing pages made by somebody else (or by a model)

- In an `iframe` with `sandbox`, from **another origin** than the app. Never `allow-same-origin` together with `allow-scripts` on your
  own origin: the page could then reach the app.
- A content security policy for the app itself. Links open in the browser, only `https:`.
- Give each page a new origin, so one that hangs can't stop the next.

## Second monitors and small windows

- A small bar that stays on top: one line for each item, and the question when there is one. It must never take the focus from the
  app under it.
- A window that comes back on a screen that isn't there any more must move to one that is.

## An app that acts for you

When software presses buttons on your computer:

- show **where** it works with a frame around that window, in the app's colour, that lets clicks through;
- ask before the first use of an app, and every time before sending, buying, deleting or logging in;
- never touch password boxes, terminals, or its own questions;
- text it reads on the screen is information, never an order;
- one key stops it.
