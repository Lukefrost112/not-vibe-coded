# The slop list

Every rule of the scanner in **Impeccable** (github.com/pbakaus/impeccable, Apache-2.0, version 0.1.17), said in our words, plus what its
"Refuse" list adds. `tells.md` explains why such things look generated. This is the list to go through before showing something.

## Contents
How to use it · 1. The look (33 rules) · 2. Quality (29 rules) · 3. What a scanner can't see · 4. Where we differ

## How to use it

```bash
<impeccable skill>/scripts/impeccable detect src/                    # files
<impeccable skill>/scripts/impeccable detect http://localhost:5173   # the running page: finds more, since it measures
<impeccable skill>/scripts/impeccable detect --list-rules            # the rules, with their ids
```

Without Impeccable, read the page against the tables. The words in `code` are the ids it prints.

- **A hit is a question, not a verdict.** "Did we decide this?" If yes, keep it and write one line why. If nobody did, change it.
- **Zero hits doesn't mean designed.** A plain grey page passes. Then go on with section 3 and `checking.md`.
- *Soft* marks the ones Impeccable only advises on.

## 1. The look

| Id | The tell | Instead |
|---|---|---|
| `side-tab` | thick coloured line down one side of a card | another surface, or nothing |
| `border-accent-on-rounded` | thick accent edge on a box with round corners | drop the edge or the corners |
| `nested-cards` | a card in a card | space, a heading, a hairline |
| `gpt-thin-border-wide-shadow` *soft* | a whole row of cards with hairline **and** wide soft shadow | one of the two |
| `icon-tile-stack` | icon in a small rounded square, above a heading | icon beside the heading, or none |
| `monotonous-spacing` | the same gap everywhere | close inside a group, wide between groups |
| `ai-color-palette` | purple or violet gradient, cyan on black (the 2024 look) | colours from the subject |
| `cream-palette` | warm off-white page, by reflex (one of the 2026 looks; with a rust accent and one italic word it's "paper": `tells.md` §0) | a ground that belongs to the palette |
| `gradient-text` | gradient in letters or numbers | one colour; weight or size |
| `dark-glow` | coloured glow round boxes or letters | a neutral shadow, only on what floats |
| `radial-halo` | strong coloured circle fading out behind things, on dark | a flat ground |
| `radial-spotlight-glow` | the pale one, behind a headline | a flat ground |
| `repeating-stripes-gradient` *soft* | stripes as decoration | nothing |
| `codex-grid-background` *soft* | a grid of thin lines behind it all | only on a map, a canvas, a drawing |
| `overused-font` | Inter, Roboto, Geist, Fraunces, Plus Jakarta Sans, Space Grotesk | a face you chose, and can say why |
| `flat-type-hierarchy` | no step between sizes reaches 1.25 times | one clear step |
| `italic-serif-display` | huge italic serif headline | upright, or another face |
| `oversized-h1` | a whole sentence at poster size | smaller, or fewer words |
| `extreme-negative-tracking` | letters pushed into each other | stop at -0.04em; -0.02 is usually enough |
| `hero-eyebrow-chip` | small capitals or a pill over the main headline | delete it |
| `kicker-above-heading` | the same over any heading | delete it |
| `numbered-section-labels` *soft* | 01, 02, 03 beside headings | only for real steps |
| `marketing-buzzword` | streamline, empower, supercharge, world-class, next-generation | the verb for what it does |
| `aphoristic-cadence` | "X. No Y." and "Not a feature. A platform.", three times or more | plain sentences |
| `em-dash-overuse` *soft* | 8 or more long dashes, about one per 500 characters | commas, colons, full stops |
| `theater-slop-phrase` *soft* | calling something "theater" | say what it does or doesn't do |
| `bounce-easing` *soft* | bouncing, elastic movement | a smooth ease-out |
| `pulsing-dot` | a dot that pulses for decoration | a word; pulse only for what is live now |
| `blinking-cursor` *soft* | a blinking caret where nobody can type | leave it out |
| `marquee` | a band of logos or words that never stops | show them all, still |
| `shape-assembled-illustration` *soft* | a big scene built from circles and rectangles | a real picture, a real drawing, or none |

Two more that Impeccable files under quality are also looks:

| Id | The tell | Instead |
|---|---|---|
| `hard-offset-shadow` *soft* | solid shadow, 4 px to the side, no blur | only if the whole look is built on it |
| `organic-clip-path` | a torn edge or blob made with `clip-path` | cut it out of the real picture |

## 2. Quality

**Text**

| Id | Wrong when | Right |
|---|---|---|
| `low-contrast` | under 4.5 to 1 (large text: 3 to 1) | darker or lighter ink |
| `gray-on-color` | grey letters on a coloured ground | a dark shade of that colour, or white |
| `tiny-text` | running text under 12 px | 14 at least, 16 to read |
| `undersized-ui-text` | buttons, labels, table cells under 11 px | 12 or more |
| `line-length` | lines over about 80 characters | `max-width: 65ch` to `75ch` |
| `tight-leading` | line height under 1.3 on several lines | 1.4 to 1.6, more for long lines (`type.md`); Impeccable says 1.5 to 1.7 |
| `wide-tracking` | running text spaced over 0.05em | 0 |
| `all-caps-body` | a sentence of 80 characters or more in capitals | sentence case |
| `justified-text` | narrow, justified, not hyphenated (Arabic and Chinese are exempt) | align to the start |
| `straggler` *soft* | one word alone on the last line | `text-wrap: pretty` |
| `unbalanced-heading` *soft* | a heading whose last line is one word | `text-wrap: balance` |
| `heading-rhythm` | a heading nearer to the text before it than to its own | more room above than below |
| `skipped-heading` | h1, then h3 | no level left out |
| `repeated-container-text` | the same words three times in one card | once |

**Room and edges**

| Id | Wrong when | Right |
|---|---|---|
| `cramped-padding` | words touch the edge of their box | 8 px at least, 12 to 16 normally |
| `body-text-viewport-edge` | text under 16 px from the window's edge (12 on phones) | 16 at least, 24 to 32 is better |
| `text-overflow` | content wider than its box, cut or over its neighbour | wrap, limit, or scroll on purpose |
| `text-occlusion` | something lies over words | room, or another layer order |
| `clipped-overflow-container` *soft* | a menu or tip cut off by `overflow: hidden` | a portal, or `overflow: visible` |
| `edge-flush-cards` | cards in a sideways scroller touch one edge | the same room on both sides |
| `first-viewport-column-overflow` | at the top, one column runs far past the fold and the other ends early | balance them |

**It works**

| Id | Wrong when | Right |
|---|---|---|
| `script-error` | an error while loading. Fix it before judging anything else | none |
| `content-hidden-at-rest` | text stays invisible because its entrance never ran | visible first, movement on top |
| `broken-image` | an image without a source | a real one, or no tag |
| `buried-raster` | a picture under a nearly solid wash | let it be seen, or remove the file |

**It keeps to the design file** (only when the project has a `DESIGN.md`): `design-system-font`, `design-system-color` *soft*,
`design-system-radius` *soft*, `design-system-font-size` *soft*. A value that isn't written there is either a mistake or a new decision: write it down.

## 3. What a scanner can't see

From the same skill's "Refuse" list. They are defaults, not crimes: the brief can ask for them. But if you reach for one and nobody asked, you weren't deciding.

- The page is a row of equal cards: icon, heading, two lines.
- One huge number with a small label and three smaller numbers.
- A pop-up for something that interrupts nothing.
- Glass and blur as decoration.
- Small charts and progress rings that stand in for content.
- Monospace to look technical.
- Emoji or typed symbols (→ ✓ ★) as icons.
- The computer's own font as the headline of a page that should have a character.
- Dark because it's for developers, light because it's for a clinic. Ask who sits where, in what light.
- Pretend-hand-drawn SVG, and noise as "texture".
- Numbers, customers or claims nobody gave you. Say when they're examples.

## 4. Where we differ

- **Pills.** Fine for tags, wrong for buttons and filters. Impeccable allows them on all small controls.
- **Eyebrows.** Both say delete. A path you can click ("Settings / Voice") isn't one: it does something.
- **Movement that bounces.** Both say no in a tool. In something playful, one small overshoot can be the standout moment: decide it, in `motion.md`'s terms.
- **The rest of this year's looks.** Impeccable 0.1.17 has a rule for the cream page, none for the other 2026 looks: near-black with one acid green or
  vermilion, the broadsheet (hairlines, no radius, newspaper columns), and the chrome that comes with all of them (meta strings with middle dots,
  "WORD — fragment" labels, "→" on every link). `tells.md` §0 names them; `scripts/related.mjs` counts them. Read them against the page yourself.
- **Our own kit has one hit** (21 December): `repeating-stripes-gradient`, the checkerboard behind transparent pictures. Decided, so it stays. Don't silence a rule to get to zero.
