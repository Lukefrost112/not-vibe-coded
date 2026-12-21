# Motion

How things move, when they shouldn't, and how to check it. Where each number comes from: `articles.md` and `videos.md` (16 to 22);
where the sources contradict each other: section 9. The parts are built in `components/src/motion.tsx` (gallery, "Motion").

**Contents**: 1 Should it move? · 2 The jobs of motion · 3 How long · 4 Curves · 5 Coming and going · 6 Interrupting it · 7 Less motion ·
8 Recipes · 9 Where good sources disagree · 10 Life without noise · 11 Technique · 12 Traps · 13 Before you show it

## 1. Should it move at all?

| How often it happens | Motion |
|---|---|
| Hundreds of times a day (switching items, typing, shortcuts, the command palette) | none |
| Often (menu, tip, folding, a press) | 80 to 180 ms |
| Sometimes (dialog, panel, something new arrives, an order that changes) | 180 to 300 ms |
| Once (first start, a finished thing) | here is room for a moment |

Why "none" for the top row: a menu opened 200 times a day with a 300 ms animation costs a minute a day, six hours a year, of waiting
for something you've already decided. Jakub Krehel's own menu opens at once and animates only its close (2026).

**What starts with a key doesn't move.** Somebody who uses a shortcut is ahead of the screen already. Things you **drag** follow the
pointer exactly, and only move by themselves after you let go.

A static app isn't cured by moving everything. What makes it feel alive is that it **answers**: every press is noticed, every change of
state shows where it went, and work that goes on is seen to go on. All of that is small.

## 2. The jobs of motion

It must do at least one. If you can't name which, delete it.

1. **Where it came from, where it went.** A menu grows out of its button. A row that moves up glides there, so you don't lose it.
2. **It noticed you.** A button gives way under the press.
3. **Something is going on.** Dots, a clock, a bar with a real number.
4. **What changed.** One number rolls, one icon turns into another, the new line arrives.
5. **Character**, in **one** place, where people have time: the first start, an empty screen, a thing that's finished.

## 3. How long

| What | In | Out |
|---|---|---|
| Colour on hover | 100 | 100 |
| A press | 100 to 160 | |
| Tip | 120, and the next one at once | none, or 80 |
| Menu, popover | 140 to 180 | 100 |
| Switch, tab marker | 120 to 180 | |
| Fold (a few lines) | 180 to 220 | 140 |
| Something arrives in a list | 200 to 240 | 140 |
| Rows change places | 220 to 280 | |
| Dialog | 180 to 240 | 120 |
| Drawer, sheet, large panel | 260 to 320 | 200 |
| Dimming behind it | as long as the thing on top | same |

- **Bigger and farther takes longer**: a small thing at 300 ms drags, a full-height sheet at 100 ms jumps.
- **Leaving is about two thirds of arriving**, and smaller. Nobody needs to watch it go.
- **Over 300 ms you wait for it.** Over 500 it feels broken. (NN/g, Carbon, Windows and Emil Kowalski agree on this range.)
- **The same thing always takes the same time.** Put the times and curves in tokens (`--t-*`, `--ease-*` in `tokens.css`), not in each rule.
- **Faster feels like a faster app.** The same menu at 180 ms seems more willing than at 400 ms, with nothing else changed.

## 4. Curves

| Curve | For |
|---|---|
| `--ease-out` `cubic-bezier(0.22, 1, 0.36, 1)` | small things that answer the hand and hardly move: a press, a tip, a menu of a few lines. It's at 90% after a third of its time, so on anything that travels far it looks like a snap |
| `--ease-move` `cubic-bezier(0.2, 0, 0, 1)` | something already on screen that goes to another place |
| `--ease-sheet` `cubic-bezier(0.32, 0.72, 0, 1)` | drawers and sheets, the curve people know from phones |
| `ease` | a colour on hover |
| a spring's shape, `linear(…)` | whatever travels: panels, drawers, dialogs, rows that make room. Tested values: `ux-that-works/references/feel.md` §3 |
| `linear` | only what never ends: a turning ring, running light |

**One shape for the whole app, a few lengths.** Judge a time by when 90% of the way is done, not by the number in the CSS. "Smooth, but it
feels wrong or snappy" is nearly always this, or parts of one change that run on different clocks: `ux-that-works/references/feel.md`.

- **Never `ease-in` for something that answers.** It starts slowly, exactly when somebody is looking for a reaction.
- The browser's own `ease-out` is weak. Use the ones above.
- **Springs** are for things that were thrown or dragged, because they keep the speed of the hand. Little or no bounce in a tool (0 to 0.15).
  Colour and transparency never bounce: 110% opaque doesn't exist.
- CSS can only play a spring's **shape**: `linear()` with some 40 points. It runs by the clock, so if you turn round halfway it feels stiff. For
  real springs that take over their speed, use Motion.

## 5. Coming and going

- **From where?** From the thing that caused it: a menu from its button (`transform-origin: var(--radix-popper-transform-origin)`), a drawer
  from its edge, a message from the box it was written in. The same place on the way back. From the middle only if nothing caused it.
- **From how small?** 96 to 98%. Never from 0: things don't come out of nothing. A press goes to 97%.
- **How far?** 4 to 8 px plus transparency. 40 px is a slide show.
- **Several at once**: 30 to 50 ms apart, five at most, then the rest together. The whole must be over in 300 ms, and only the first time.
- **Not on load.** What was there before you came doesn't arrive. In a chat: a message that comes **now** may arrive; opening an old
  conversation, or switching to another, shows it complete and still. This is the difference between "alive" and "a slide show".
- **An exit needs the thing to stay** until it has gone. Radix keeps it for a keyframe animation on `[data-state="closed"]`; for your own
  parts use `Presence` from the kit; `<dialog>` and `popover` can do it with `@starting-style` and `allow-discrete`. Firefox shows the way in, but on the
  way out they are gone at once: fine, as long as nothing depends on the exit.

## 6. Interrupting it

People press twice, and change their minds. Test every motion by pressing fast.

- **Transitions turn round** where they are; **keyframes start again from the beginning** and jump. For anything that opens and closes:
  transitions, or the Web Animations API starting from where the thing is **now** (`getBoundingClientRect()` includes a running transform).
- **Never wait for the end of an animation** before the click works. The state changes at once, the picture follows.
- A thing on its way out can't be clicked: `pointer-events: none`.

## 7. Less motion

Some people get dizzy or sick from movement, and others have switched it off because their computer is slow. In Windows it's Settings,
Accessibility, Visual effects, Animation effects; the browser tells you with `prefers-reduced-motion`.

- **The still version is the normal one.** Write movement **inside** `@media (prefers-reduced-motion: no-preference)`. Then nobody can forget to
  switch something off, and the still version is one you looked at.
- **Less isn't none.** Things may still fade (100 to 150 ms). What goes: travel, growing, turning, parallax. A sign that work goes on must
  stay, so it blinks slowly or is a clock.
- **JavaScript doesn't obey the media query.** `element.animate()` runs anyway. Ask `matchMedia` each time (`still()` in the kit).
- Anything that moves by itself for **more than 5 seconds** next to other content needs a way to stop it (WCAG 2.2.2, level A).
- **Test it.** An app can look static just because its owner's Windows has animations off. It happened to us: every animation was there,
  and nobody ever saw one. Check this before you add more.

## 8. Recipes

All in the kit, as plain CSS or the browser's own animation calls. No library needed for any of them. Fourteen more (a row that grows into its
page, a word that changes, a bar that never goes back, hold to delete, drag to sort…), each with its job and its trap: `../components/docs/moves.md`.

| Part | What it does | Name in the kit |
|---|---|---|
| Press | gives way to 97% while held | on every `Button` |
| Order changes | each row glides from its old place to the new one | `Glide` |
| Something arrives, something goes | rises 6 px and fades in; fades and shrinks away, and the others close the gap | `Glide` |
| One thing in place of another | icon or word: the old one shrinks and fades while the new one grows, same spot | `Swap` |
| Fold | the height opens, the content fades in behind it | `Fold`, `Questions`, `Unfold` |
| Choice | the marker slides to the new one | `Segmented` |
| Side panel over the content | slides from its edge, the dimming fades | `Drawer` |
| Number | rolls | `Count` |
| Done | the tick draws itself, once | `Done` |
| Text that arrives in lumps | is paid out evenly, and catches up when it falls behind | `usePaced` |
| Work going on, large | light that runs round the edge | `Light` |
| Work going on, small | three dots in steps | `Dots` |

**Text that arrives in pieces.** Don't fade each word: it slows reading, and every chat app does it. Follow the end only while the reader
is at the end. Keep the height from jumping: an open code block has its final frame from the first line.

**Waiting.** Nothing for the first 0.3 s; then a small sign where it was asked for. Grey bars in the shape of the content only from about 1 s. Whatever came stays at least half a second, so that it never flashes.
Past 1 s say what is happening; past 10 s show progress or a way to leave. A clock ("2m 10s") calms more than a spinner.

**A number** may roll where the change is the news: a count, a total. A clock doesn't roll. Always `tabular-nums`.

**A tip**: a wait of 400 ms before the first one; its neighbours then open at once and without motion.

## 9. Where good sources disagree

| Question | One side | Other side | We do |
|---|---|---|---|
| How long may it be? | under 300 ms (Emil Kowalski) | page parts at 900 ms, 200 ms apart (Jakub Krehel, about a website) | tools: under 300. A website may take longer **once**, at the top |
| Do menus move? | 150 to 250 ms from the button (Emil, Material) | context menus and palettes never do (Rauno Freiberg; macOS opens them at once) | a menu from a button: 140 ms. Right click and Ctrl+K: at once |
| Leaving | speeds up (`ease-in`; Material, Windows, Carbon, most videos) | never `ease-in` (Emil) | short enough that nobody can tell: 100 to 140 ms, `ease-out` |
| Blur | on every entrance (Jakub) | the last resort, 2 px, to hide a rough change (Emil) | not in the kit. Costs much, and on everything it's a tell |
| Bounce | gives character (Material's "expressive", Enrico Tartarotti) | not in tools (Emil) | none, except after a drag |
| Do rows come one after another? | 30 to 80 ms apart (Emil) | at once, people want to read (Trevor Calabro) | at once. Only choices that must be read in order, 40 ms apart |

## 10. Life without noise

**First look at what moves without a reason.** Nothing a key does needs an animation, nor does something shown forty times a day. Taking those
away makes the rest worth more.

The order in which to add it, when somebody says "it feels static". Stop when it's enough:

1. **Presses and hovers** on everything that can be pressed. The largest effect for the least noise.
2. **Origin**: menus, dialogs and panels come from what opened them, and go back there.
3. **Order**: what changes place is seen to change place.
4. **Change**: icons that turn into others, numbers that roll, a new line that arrives.
5. **Work**: one honest sign that something is going on, near what is going on.
6. **One moment** that belongs to this app only. Ours: the box you write in turns into the question; and the marigold light that runs round
   a window while the assistant works in it. Plan it in parts ("the box grows upwards; the question fades in; the answers follow 40 ms
   apart"): "animate this" gives you a fade.

**Don't give everything the same entrance.** Four parts that all rise 8 px in 200 ms is the motion version of the default palette. A menu
grows, a drawer slides, a row makes room, an icon turns: the kind of movement tells what kind of thing it is.

## 11. Technique

- **Cheap**: `transform`, `opacity`, mostly `clip-path` and `filter`. **Dear**: colour of large areas, shadows, CSS variables (they repaint each
  time). **Dearest**: `width`, `height`, `top`, `margin`: the page is laid out again at each step. Fine for one short fold, not for a list.
- **A panel with text in it**: don't animate its width. Text that rewraps at each step looks broken. Slide it in at its final width.
- **Rows that change places** (FLIP): measure where each was, let the page change, measure again, and play from the difference to zero.
- **Endless small motion runs in steps** (`steps(9)`): a 240 Hz screen would otherwise redraw three dots 240 times a second, all day.
- **`will-change` only while it moves**, on few things. On everything it costs memory and gains nothing.
- **View transitions** (`document.startViewTransition`) join two states of a page with little code, but the page doesn't answer while they
  prepare and only one can run. For changing pages on a site, not inside a tool. Started on one element (Chrome 147) they no longer hold the page.
- `@starting-style`: Chrome 117, Safari 17.5, Firefox 129. `linear()`: Chrome 113, Firefox 112, Safari 17.2. View transitions in one page:
  Chrome 111, Safari 18, Firefox 144; between pages Firefox 162. Motion tied to scrolling: Firefox 159, so now in all three. Without them nothing
  breaks: the thing just appears. The code, with what an older browser gets: `css-now.md`.

**Do you need a library?** For everything in section 8, no. For real springs, things you throw, and layouts where many parts move and
change size together: Motion. See `libraries.md`, "Motion".

## 12. Traps

- Everything on the page fades up as you scroll: one of the strongest tells, in the purple years and the paper ones alike.
- Cards that lift on hover and do nothing when pressed.
- An animation that must end before you can click.
- `transition: all`: it also animates what you didn't think of, and the first paint of a theme change.
- `forwards` on an entrance: the finished animation keeps winning over your later CSS.
- A list where each row has `content-visibility: auto` or a transform of its own: measuring gives other places than you see. Try it.
- Focus given to something that is still outside, on its way in: the browser scrolls the whole window to it. `focus({ preventScroll: true })`.
- A panel that slides in inside a layer that fades: the panel is see-through on its way. Fade only the layer's background colour.
- A new message that pushes the chat up: move it as far as the page really scrolled. A short chat doesn't scroll, so it stays.
- Moving rows **while** somebody points at one: they press the wrong thing. Wait until the pointer has left, or don't move the one under it.
- Pictures for a check taken while it's moving: wait for `document.getAnimations()` to finish.
- A browser that isn't drawn (minimised, another tab) stops `requestAnimationFrame`. Text must not wait for it: show what is left at once.

## 13. Before you show it

- [ ] For each motion: its job from section 2, in one word
- [ ] Pressed twice, fast: nothing jumps, nothing is lost
- [ ] Opened by key: at once
- [ ] A dialog closed: the next letter lands where you were, before it has faded
- [ ] Old content is there without arriving
- [ ] Less motion switched on: nothing travels, and it still says that work goes on
- [ ] `scripts/film.mjs`: each motion photographed at its start, middle and end, and the list of times read
- [ ] After a day of use: does anything annoy you? Halve it, or take it out
