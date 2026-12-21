# Colour

## Contents
1. 60/30/10 · 2. Giving each colour a job · 3. Making a palette · 4. Six palettes that work · 5. Dark mode · 6. Contrast ·
7. Colours with a meaning · 8. Gradients, glows and shadows · 9. Code colours · 10. Traps

## 1. 60/30/10

About **60%** one neutral you stop noticing, **30%** a second surface that holds what belongs together, at most **10%** accent. It's a
check on balance, not a formula: nobody measures pixels. What it protects against is three colours of equal loudness.

Count it the quick way: list everything on the finished screen that has the accent colour. Each must be "do this" or "this needs
you". If two unrelated things are on the list, one loses it.

**Why the accent can be small.** A strong colour (saturated, bright, warm) weighs more per square centimetre than a quiet one, so it needs
less room to balance the page. Itten called it contrast of extension. The rule that follows: the bigger the area, the lower its chroma.
Grounds and panels nearly grey, the accent strong and small. A marigold fill works on a button and shouts as a whole panel.

**The colour budget.** Colour is shared by the whole page. Four accents aren't four highlights: they cancel out. Each component looks
fine alone, so judge this only on the full screen.

## 2. Giving each colour a job

Name variables for what they do. `--gradient-start` or `--blue-500` in a component is a sign nobody decided.

| Token | Job | In this kit |
|---|---|---|
| `--ground` | behind everything | the window |
| `--panel` | what you read on | panes, menus, dialogs |
| `--lift` | belongs together; chosen; under the pointer | chips, selected row, code block |
| `--outline`, `--outline-strong` | hairlines; things that must be seen without being filled | tables, checkbox |
| `--text`, `--dim` | what you read; what you look up | |
| `--accent`, `--on-accent` | "do this"; text on it | the one main button |
| `--tint` | a quiet area of accent | the question card, a waiting row in dark |
| `--focus` | keyboard focus | ring, text selection |
| `--danger`, `--add`, `--del` | went wrong; added; removed | errors, changed lines |

Eleven or so is enough for an app. Make hovers from these (`color-mix(in srgb, currentColor 10%, transparent)`) instead of adding
`--lift-hover-2`.

## 3. Making a palette

1. **Start from the subject**, not from "modern". What is it about, where is it used, what does that place look like? Marigold's
   olive and yellow come from the flower. A lab tool can take the colour of its paper.
2. **Pick the accent first**, one colour with enough strength to be found on a full screen.
3. **Give the greys a little of a hue**, either the accent's or its opposite. Pure grey looks unfinished, strong tint looks muddy. In
   Soft's dark surfaces red, green and blue differ by 2 to 8 out of 255. Columns goes up to 30, and that is as much as works.
4. **Work in lightness steps.** Use OKLCH or LCH ([oklch.com](https://oklch.com)): two colours with the same L look equally light, which
   isn't true of HSL. For one accent and its hover, keep hue and chroma and move L. For a whole scale (50 to 950) that isn't enough:
   chroma peaks in the middle and falls toward both ends, or the lightest steps look dirty and the darkest go muddy (`advice.md` §1).
   Yellows and oranges also turn toward red as they darken, or they go olive: Tailwind 4's yellow runs from hue 102 at 50 to 54 at 950,
   while its blue moves only from 255 to 268. If a dark step looks dead, give it a little more chroma.
5. **Derive, don't invent.** Linear makes a whole theme from three values: base, accent, contrast.
6. **Check the pairs** that occur (section 6) before building.
7. **Try it live** on a real page: switch the tokens in the open app. `components/gallery.html` has a switch for sixteen palettes.

Where the accent may go: marigold, coral, pine, rose, turquoise, plain blue all worked. **Avoid the defaults of the year**: purple and
indigo in 2024; in 2026 cream with rust or terracotta, and near-black with one acid green or vermilion (`tells.md` §0). Not because
they're ugly but because everybody's model picks them, and the next one will be whatever people reach for to get away from these. If the
brand is purple or cream, use it, flat and with a job.

**Near-black: a choice, or chrome?** Anthropic's list of 2026 defaults counts "tinted near-black (`#0B0B0B`, `#111`) standing in for black" as
template chrome, and this kit ships near-blacks: Margin's dark panel is `#111815`, Soft's dark ground `#070806`. We keep them, and this is
the line. The tell is `#111` on every project whatever its colours, next to the eyebrows, the middle dots and the arrows. A near-black that is
the darkest step of this palette, leaning to its hue (Margin's to its pine, Soft's to its olive), is a decision, for the reason in step 3: pure
grey looks unfinished. The same list says every trait on it is right for some brief; what it warns about is the default, not the colour.
A neutral one can be a decision too, when it is somebody's own: the Windows palette's `#1b1b1b` text is Windows' own colour, copied on
purpose. Test: say where your black comes from, its hue or its platform. If the answer is "it's always `#111`", it's chrome.

## 4. Six palettes that work

All from our samples, each with measured contrast. `looks.md` says what layout each belongs to.

**Soft** (olive, white, marigold; the one that was picked)

| | ground | panel | lift | text | dim | accent | on accent |
|---|---|---|---|---|---|---|---|
| light | `#d9ddcb` | `#fdfdfa` | `#eceee2` | `#23271a` | `#5a614a` | `#f2b51d` | `#2b2105` |
| dark | `#070806` | `#252722` | `#3a3d35` | `#ecece5` | `#b8bcae` | `#f0bf45` | `#2b2105` |

**Margin** (white, sage, pine)

| | ground | panel | lift | text | dim | accent | on accent |
|---|---|---|---|---|---|---|---|
| light | `#e3e9e4` | `#ffffff` | `#e3e9e4` | `#16211b` | `#54635a` | `#0b5a3e` | `#ffffff` |
| dark | `#1c2722` | `#111815` | `#1c2722` | `#e6eee9` | `#9aada2` | `#7fd6ab` | `#05281a` |

**Columns** (petrol, coral)

| | ground | panel | lift | text | dim | accent | on accent |
|---|---|---|---|---|---|---|---|
| light | `#dbe5e5` | `#f9fbfb` | `#e9f0f0` | `#122426` | `#4c6466` | `#b8452a` | `#ffffff` |
| dark | `#0b1719` | `#13262a` | `#1c343a` | `#e4efef` | `#93aeb1` | `#ff9473` | `#3a1206` |

**Windows** (mica grey, white, Windows blue)

| | ground | panel | lift | text | dim | accent | on accent |
|---|---|---|---|---|---|---|---|
| light | `#eef1f5` | `#ffffff` | `#f0f2f5` | `#1b1b1b` | `#5c6066` | `#0f6cbd` | `#ffffff` |
| dark | `#1c1f23` | `#282b30` | `#32363c` | `#ffffff` | `#b4b9c0` | `#62abf5` | `#1c1f23` |

**Workbench** (graphite, turquoise)

| | ground | panel | lift | text | dim | accent | on accent |
|---|---|---|---|---|---|---|---|
| light | `#dfe3e8` | `#f8f9fb` | `#e9ecf1` | `#1a1f27` | `#545e6c` | `#007a70` | `#ffffff` |
| dark | `#14181d` | `#1e242b` | `#2a323b` | `#e6eaef` | `#98a4b3` | `#2fd3c3` | `#03241f` |

**Quiet** (plum, rose)

| | ground | panel | lift | text | dim | accent | on accent |
|---|---|---|---|---|---|---|---|
| light | `#f0ebed` | `#fffdfd` | `#f4eef1` | `#261b20` | `#6f5e66` | `#a82a56` | `#ffffff` |
| dark | `#161113` | `#1f191c` | `#2a2226` | `#f1e9ec` | `#ab9ba2` | `#f094b0` | `#33101d` |

Note how the accent moves between themes: dark and strong on white, lighter and softer on black, with **dark text on it** in every
dark theme. And Soft's marigold is only 1.8 to 1 against its light panel: fine as a fill with dark text, useless as text or as a thin
line. That is why it never colours a link.

## 5. Dark mode

Designed, not inverted.

- **Depth comes from lighter surfaces.** Shadows disappear on black. Each step must be big enough to see. Contrast between
  neighbours in our themes: ground to panel 1.08 to 1.33, panel to tile 1.12 to 1.36. Below about 1.1 people said "grey on grey on
  grey". Soft has the biggest steps and reads best.
- **The ground can be nearly black; the reading surface shouldn't be.** Text `#ecece5` on `#252722` is 12.7 to 1: clear without glare.
- **Turn large bright areas down.** A waiting row is solid marigold in light. In dark it's a dark tint (`#4d3f17`) with light
  text, and the full accent stays only in the icon and the one main button.
- **The accent gets lighter and a little softer.** `#a82a56` becomes `#f094b0`.
- **Light letters on dark look heavier**: the light spreads past the strokes. Take the weight back. Where the font has a grade axis
  (`GRAD`: Roboto Flex and Roboto Serif have one, Apple's SF Pro too), lower it in dark: the strokes thin and the width stays, so no line
  breaks somewhere else. `font-variation-settings: "GRAD" <a negative number>`, set by eye beside the light theme. Without one, a variable
  font a little lighter in `wght`: in Google Fonts' lesson, a regular weight on dark looks like the semibold of the same face on light.
(Elliot Jay Stocks, 2026, and his lesson in Google Fonts Knowledge.)
- **Borders get weaker**, red and green behind changed lines get darker.
- **Check every pair again.** Nothing carries over from light.
- **Somebody else's content keeps its colours**: a web page or a photo isn't yours to darken. Give transparent pictures a
  checkerboard so dark lines stay visible.
- Follow the system setting (`prefers-color-scheme`) and set `color-scheme`, so scrollbars and form parts follow too.

## 6. Contrast

| What | At least | Notes |
|---|---|---|
| Text | 4.5 to 1 | also placeholders, line numbers, comments, time stamps, text on tinted rows |
| Large text (24 px, or 18.7 px bold) | 3 to 1 | |
| Icons that carry meaning, borders of inputs, focus rings | 3 to 1 | against what is next to them |
| Switched-off controls | none required | but still readable, or people can't tell what is off |

- Dim text must pass on **every** surface it can land on. Ours passes on ground, panel and lift.
- Quieten with a **colour**, not with `opacity`: opacity also lowers the contrast of everything inside.
- On a coloured surface, tint the second colour from that surface. Grey on yellow looks like dirt.
- `scripts/look.mjs` measures all of this on the real page, including transparent layers.

## 7. Colours with a meaning

Red for what went wrong or will be lost, green for added or right, yellow for careful. Then:

- never the **only** sign: add a word, a sign (+ and −) or a shape. Some people can't tell red from green;
- a status dot needs a reason. If nobody can say what it stands for, use the word or nothing;
- not everything has a status. "Active" on every row is noise; show the exception;
- if the accent is close to red or yellow, move one of them. With a marigold accent, "careful" needs an icon and words;
- **hue says "different", lightness says "more".** Use hue for kinds (this project, that project), and lightness, size or position for
  amounts, order and progress. A row of five hues for five levels can't be read in order; five lightnesses of one hue can. (Bertin, via
  MIT's 6.831 lecture notes.)

## 8. Gradients, glows and shadows

- **Gradient**: none by default. If one is needed, two shades of the same colour. Over a photo, a dark gradient behind the text only.
- **Gradient text, glows, blurred blobs**: no.
- **Shadow**: only for what floats (menu, dialog, dragged item). Big and soft, tinted with the ground's hue
  (`0 12px 32px #2f361c38`), one style in the whole app. In dark it is nearly invisible: add a hairline (`0 0 0 1px var(--outline)`).
- A hairline **and** a wide shadow on the same card looks like a ghost. Choose one, except for floating things in dark.

## 9. Code colours

Three inks and a grey: words of the language, text and numbers, names; comments in the dim colour. All at 4.5 to 1 on the code surface.
Never the accent, because that means "this needs you". Added and removed lines get a background **and** a sign.

A terminal needs all sixteen ANSI colours from your palette, for both themes, and a minimum contrast setting (xterm.js has
`minimumContrastRatio`), because programs choose colours without knowing your background.

## 10. Traps

- A theme switch that changes only the background: look for hard-coded colours with
  `grep -nE "#[0-9a-f]{3,8}|rgb\(" src -r`.
- `color-mix(in srgb, var(--accent) 12%, transparent)` as a background for text: measure it on the real surface.
- Windows' high-contrast mode drops backgrounds. Draw an outline on the chosen item: `@media (forced-colors: active)`.
- Colours look different on the owner's monitor. Show samples there before arguing about a hex value.
