# The CSS you can use now

What each thing replaces, the few lines it takes, and what somebody on an older browser gets. Every snippet was run in Chromium 160 and
measured.

**What you'd do differently after reading it**: reach for the platform first, and write the fallback at the same time.

Support is the first version of Chrome / Safari / Firefox, from MDN's browser data of 17 December 2026 (8.1.14). On that day the
current ones were 159, 27.3 and 162. Look at the version before you drop a fallback: phones lag.

**Contents**: 1 At a glance · 2 Menus that sit by their button · 3 Dialogs without script · 4 Folding · 5 Scroll · 6 Page changes ·
7 Springs · 8 The space a part gets · 9 Colour · 10 Tokens · 11 Text boxes and buttons · 12 Small ones · 13 Not yet

## 1. At a glance

| Feature | Instead of | C / S / F | Without it |
|---|---|---|---|
| `popover` | z-index fights, click-outside code | 114 / 17 / 125 | nothing hides it: test |
| Anchor positioning | a positioning library | 125 / 26 / 147 | the menu sits in the middle of the window |
| `@starting-style` | a frame of waiting in script | 117 / 17.5 / 129 | it appears at once |
| `allow-discrete` on `display` | delayed removal | 117 / 17.4 / partly | **Firefox: leaves at once** |
| `command`, `commandfor` | onclick for a dialog | 135 / 26.2 / 144 | the button does nothing |
| `<dialog closedby>` | click-outside code | 134 / 27.3 / 141 | Escape and your button still work |
| `<details name>` | accordion script | 120 / 17.2 / 130 | several stay open |
| `interpolate-size` | measuring heights | 129 / no / no | it opens at once |
| Scroll-driven animation | scroll listeners | 115 / 26 / 159 | the end state |
| View transitions, one page | FLIP code | 111 / 18 / 144 | it changes at once |
| View transitions, between pages | a single-page app | 126 / 18.2 / 162 | a normal page load |
| View transition on one element | | 147 / no / no | use the page one |
| `linear()` curves | a spring library | 113 / 17.2 / 112 | your plain curve |
| Container queries, `cqi` | width of the window | 105 / 16 / 110 | |
| `text-wrap: balance` | hand-made line breaks | 114 / 17.5 / 121 | ragged headline |
| `text-wrap: pretty` | | 117 / 26 / no | ordinary lines |
| `text-box` | odd paddings on buttons | 133 / 18.2 / 154 | a pixel or two low |
| `oklch()`, `color-mix()` | twenty hex values | 111 / 16.2 / 113 | |
| Relative colour | | 125 / 18 / 128 | |
| `light-dark()` | a second block of variables | 123 / 17.5 / 120 | |
| `contrast-color()` | choosing black or white by hand | 147 / 26 / 146 | set the colour yourself |
| `subgrid` | equal heights by script | 117 / 16 / 71 | |
| `appearance: base-select` | a hand-made select | 135 / 27 / no | the system's select |
| `field-sizing` | growing a textarea by script | 123 / 26.2 / 152 | it scrolls |
| `sibling-index()` | `--i` on every item | 138 / 26.2 / 154 | no stagger |
| `corner-shape` | an SVG mask | 139 / 27.3 / no | round corners |
| `@scope` | long class names so a part's styles don't leak | 118 / 17.4 / 146 | the block is ignored: keep what the part needs to work outside it. Safari 26.0 to 26.3 skipped inputs and text areas inside it |
| `text-decoration-inset` | a background-image underline, to pull the line in from the ends | 157 / 27.3 / 146 | the underline runs end to end. Safari only since 27.3, the current one on 17 December |

## 2. Menus that sit by their button

The button that opens a popover is its anchor already, so no names are needed.
The words `block` and `inline` turn it round in Arabic, if `dir="rtl"` is on `<html>` (on a box further in it does nothing).

```html
<button popovertarget="sort">Sort</button>
<div id="sort" popover class="menu"><button>Newest</button><button>Oldest</button></div>
```

```css
.menu {
  inset: auto; margin: 4px 0;
  position-area: block-end span-inline-end;    /* under it, from its starting edge */
  position-try-fallbacks: flip-block;          /* no room under it: over it */
  opacity: 0; transform: translateY(-4px);
  transition: opacity 120ms, transform 120ms, display 120ms allow-discrete, overlay 120ms allow-discrete;
}
.menu:popover-open { opacity: 1; transform: none; }
@starting-style { .menu:popover-open { opacity: 0; transform: translateY(-4px); } }
```

- **Fallback**: put the menu's old position in `@supports not (position-area: block-end)`.
- `popover` gives you Escape, click outside and the top layer. It gives you **no arrow keys and no menu role**. A real menu still wants a
  tested part (`libraries.md`).
- The place can't be animated by changing `position-area`. For something that slides from tab to tab, use `anchor()` in `left` and `width`.

## 3. Dialogs without script

```html
<button commandfor="rename" command="show-modal">Rename</button>
<dialog id="rename" closedby="any">
  <form method="dialog"><input aria-label="Name"><button>Save</button></form>
</dialog>
```

`closedby="any"` closes on a click outside. Don't use it when there's typed text to lose. It comes in like the menu above, with
`dialog[open]` instead of `:popover-open`. Fallback: a script that calls `showModal()` if `commandForElement` isn't in `HTMLButtonElement.prototype`.

## 4. Folding to the real height

```css
:root { interpolate-size: allow-keywords; }
details::details-content {
  block-size: 0; overflow: clip;
  transition: block-size 200ms cubic-bezier(.2, 0, 0, 1), content-visibility 200ms allow-discrete;
}
details[open]::details-content { block-size: auto; }
```

Only Chromium glides; the others open at once, which is right as it is.

## 5. Scroll

Two honest uses: show **where you are**, and let a bar change when the page moves under it. It runs off the main thread, so it doesn't
stutter while the page is busy, which a scroll listener does.

```css
.topbar { position: sticky; top: 0; }
@supports (animation-timeline: scroll()) {
  .topbar { animation: lift linear both; animation-timeline: scroll(); animation-range: 0 48px; }
}
@keyframes lift { from { box-shadow: 0 1px 0 transparent; } to { box-shadow: 0 1px 0 rgb(0 0 0 / .14); } }
```

- `animation-timeline` goes **after** the short `animation`, which resets it.
- `view()` follows one element through the window. Bring a picture in with `animation-range: entry 0% entry 60%`, never `cover`: with `cover`
  it's still half faded while people read it.
- Put travelling effects inside `prefers-reduced-motion: no-preference`.

## 6. Changes of page and order

```css
.card { view-transition-name: match-element; view-transition-class: card; }
::view-transition-group(.card) { animation-duration: 220ms; animation-timing-function: cubic-bezier(.2, 0, 0, 1); }
```

```js
function go(change, el = document) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return change();
  const host = el.startViewTransition ? el : document;
  return host.startViewTransition ? host.startViewTransition(change) : change();
}
```

`go(() => list.append(list.firstElementChild), list)` and the cards glide to their new places. On the whole page, nothing answers a click
while it runs, and a second one skips the first. On one element (Chrome 147) only that element is frozen, and two can run side by side. So
keep it under 250 ms and don't use it for things done all day.

Between two real pages, no script at all:

```css
@view-transition { navigation: auto; }
.cover { view-transition-name: cover; }
```

Both pages need both lines, and must be of one origin.

## 7. Springs

A spring has a speed when you let go of it; a curve doesn't. `linear()` draws the shape of one, so it's good for things that **start by
themselves**: a dialog, a check, a switch.

```css
:root {
  --spring: linear(0, .04, .136, .259, .389, .514, .626, .723, .802, .866, .914, .95, .976, .994,
    1.005, 1.011, 1.014, 1.015, 1.015, 1.013, 1.011, 1.009, 1.007, 1.006, 1.004, 1.003, 1);
  --spring-time: 510ms;
}
.knob { transition: transform var(--spring-time) var(--spring); }
```

- This one is Apple's kind of number: felt length 400 ms, bounce 0.2. It overshoots by 1.5 %. The curve and its time belong together: change
  one and it's another spring. Make others with [Easing Wizard](https://easingwizard.com).
- Apple's own advice is that **no bounce** is the usual choice, bounce for things thrown with a finger. Don't make anybody wait for the last
  2 %: the next step may start while it settles.
- Something people drag or turn round halfway wants a real spring (Motion, react-spring): it keeps the speed. A CSS curve starts again from
  zero and feels stiff.

## 8. The space a part gets

```css
.slot { container: card / inline-size; }
.card { display: grid; gap: 12px; }
@container card (width > 480px) { .card { grid-template-columns: 160px 1fr; } }
```

The same card is right in a sidebar and in the main column. A box can't ask about itself, so the container is always one element further out.

## 9. Colour

```css
:root {
  color-scheme: light dark;
  --page: light-dark(#fbfaf8, #161513);
  --text: light-dark(#1d1b18, #edeae4);
  --accent: oklch(52% .14 250);
  --accent-hover: oklch(from var(--accent) calc(l - .06) calc(c * .9) h);
  --accent-wash: color-mix(in oklab, var(--accent) 12%, var(--page));
}
@media (color-gamut: p3) { :root { --accent: oklch(52% .18 250); } }
.primary { background: var(--accent); color: white; }
@supports (color: contrast-color(red)) { .primary { color: contrast-color(var(--accent)); } }
```

- **OKLCH**: lightness, amount, hue. Two colours with the same lightness look equally light, which hex and HSL can't promise. So a row of
  labels or chart colours is one lightness and one amount, with only the hue moving.
- **Amount has a ceiling, and it's different for each hue and lightness.** At lightness 70 % an ordinary
  screen ends near 0.16 for this blue, 0.22 for green and 0.14 for yellow (worked out, not quoted). Past it the colour is squeezed into one
  you didn't choose. Stay below, and ask for more only inside `color-gamut: p3`. Measure contrast on the ordinary value.
- **P3 is for one thing**: the accent, or the chart line that matters. A whole interface in it is just loud.
- Gradients between two hues go grey in the middle in sRGB. `linear-gradient(in oklch, …)` keeps the colour; `in oklab` is quieter and rarely
  wrong. Measured: halfway from yellow to blue is `rgb(127 127 127)` in sRGB and `rgb(0 206 188)` in OKLCH.
- `contrast-color()` gives only black or white, the better of the two. In the middle greys the better one may still not be good: measure.

## 10. Tokens

Three layers, each knowing only the one below. A second theme is then one short file.

```css
:root {
  --blue-600: oklch(52% .14 250);        /* 1. what exists */
  --action: var(--blue-600);             /* 2. what it's for */
  --button-bg: var(--action);            /* 3. one part, only if it must differ */
}
[data-theme="contrast"] { --action: oklch(40% .16 250); }
.button { background: var(--button-bg); }
```

- Name layer 2 after the **job** (action, text-quiet, edge), never the look (blue, light-grey), or dark mode makes liars of them.
- **The trap**: layer 3 above is worked out on `:root`, so a theme set on a `div` further in doesn't reach it. Put `data-theme` on the root
  element, or repeat the third layer in the theme.
- Skip layer 3 until a part really needs its own value. Most products never do.
- `@property` gives a variable a type, so it can glide and a bad value can't break it.

## 11. Text boxes and buttons

A line of text carries empty space above the capitals and below the baseline, and not equally. That's why a button with 10 px all round
looks heavier at the top or bottom. Cut it, and equal paddings are equal:

```css
.button, .badge { text-box: trim-both cap alphabetic; padding: 12px 16px; }
```

Not for running text, and check a label with a "g" in it. In Arabic, whose letters go further down, leave it off.

```css
textarea { field-sizing: content; min-block-size: 3lh; max-block-size: 12lh; }
select, ::picker(select) { appearance: base-select; }
```

The second lets you style a real `<select>`, with its keys and its name for screen readers intact. Elsewhere people get
the system's own, which is good.

## 12. Small ones worth having

```css
h1, h2, h3 { text-wrap: balance; }
p, li { text-wrap: pretty; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
.cards > * { display: grid; grid-row: span 3; grid-template-rows: subgrid; gap: 8px; }
.steps > li { transition-delay: calc((sibling-index() - 1) * 30ms); }
@supports (corner-shape: squircle) { .tile { border-radius: 28px; corner-shape: squircle; } }
```

- **Balance** makes the lines equal and so the block narrower. A headline that must fill its column wants `pretty`. The two makers don't
  promise the same thing: Safari's looks at the whole paragraph, Chrome's cares about the end of it.
- **Subgrid**: titles, texts and prices of neighbouring cards start on the same line, however long the title is.
- **Squircle** needs a bigger radius than you're used to; the same number looks smaller.

## 13. Not yet

| What | State |
|---|---|
| `scroll-state()` for a stuck header, `Element.startViewTransition`, `calc-size()`, lines in gaps, `reading-flow`, `border-shape`, `animation-trigger` (start an animation when a part scrolls in), carousels with `scroll-marker` | Chrome only |
| `@function` (your own functions), `if()` | Chrome and Safari 27.3, not Firefox |
| `dynamic-range-limit`, so an HDR photo doesn't glare brighter than the page | Chrome 136 and Safari 26, not Firefox |
| Bricks without script (`display: grid-lanes`) | Safari 26.4 only; Firefox has it in preview. Use columns, or a grid with rows of one height |
| `initial-letter`, hanging punctuation | patchy. Lovely where it works, and nobody misses it |
| Phone text size through `<meta name="text-scale">` | Chrome 146 only. Use `rem`, and it'll cost nothing to turn on |

All of these are fine as an **extra**. None may carry meaning. Sources: `more-sources.md`.
