# Behaviour

Small functions that took longer to get right than they look. All in `src/behaviour.ts`, none needs the components.

| Function | What it solves |
|---|---|
| `pressed(event)` | which key was meant with an Arabic or Russian layout, and ٣ for 3 |
| `useKeys({ k: … })` | Ctrl or Cmd + key, anywhere; the map may change at each render without adding listeners again |
| `onEnter(send)` | Enter sends, Shift+Enter doesn't, and not while a word is being composed |
| `plain(text)` | text as people search for it: no accents, no Arabic marks, ى = ي, ة = ه |
| `since(from, now)` | 45s, 12m, 3h, 2d |
| `some(n, "file")` | 1 file, 2 files |
| `useNow(ms)` | one clock for the whole app |
| `focusBack(self)` | the two handlers for a Radix dialog opened without a `Trigger`: it remembers who had the focus and gives it back. `self`: the dialog itself takes it, so no tip opens over the content |
| `settle(to, home)` | after something closed: the focus goes back, or to the place where people write |
| `useDraft(id)` | what is typed for each thing, kept through switching and reloading (in `sessionStorage`) |
| `useWide(ref, px)` | beside or on top, by the width of the place and not of the window |
| `holdFramesWhileDragging()` | a page in a frame doesn't swallow the divider |
| `notABrowser()` | no reload, print or browser menu in an app window |
| `terminalTheme()` | sixteen terminal colours from your palette |

`notABrowser` stops F5, Ctrl+R, P, G, S and U everywhere, also in a terminal inside the page: there those keys belong to the shell, so leave it out or exclude
the terminal.
Don't use it on a website.

**Keys nobody should take:** single letters and digits outside the thing they belong to; Ctrl+C, V, X, Z, A; Tab; anything the screen reader uses.
