# Typography in practice

`type.md` has the limits: how many sizes, which line height. This is what comes after. The code was run in Chromium 160.

**What you'd do differently after reading it**: judge a font by paragraphs and by its skeleton, not by its serifs or its prettiest letter.

**Contents**: 1 Looking at a font · 2 Pairing by skeleton · 3 Optical size · 4 Sizes that grow · 5 Figures · 6 Setting Arabic ·
7 Words on a chart · 8 Where to find fonts

## 1. Looking at a font

- **Look at words, then a paragraph, then a page.** Type designers in Latin and in Arabic say the same thing: a font isn't a group of
  beautiful letters. The ampersand sells the font, the texture of eight lines is what people get. Squint: it should be one even grey.
- **"Can it be read" is the low bar. "Do I want to read it" is the real one.**
- **One family that works hard** beats three that charm. A font with widths and many weights gives a page its loud and its quiet voice, and
  one download.
- Ask what the voice is before you look at names: friendly, strict, constructed, literary, loud.
- A font that belongs to somebody (a magazine's headline face) brings their voice along. Look it up on Fonts In Use first.

## 2. Pairing by skeleton

"A serif with a sans" is no rule: it lets through pairs that fight. Oliver Schöndorfer's *Font Matrix*, built on Indra Kupferschmid's work,
looks at the bones first.

| Skeleton | How to see it | Feels | Without contrast | With contrast and serifs |
|---|---|---|---|---|
| Dynamic | open `e a s`, slanted stress | friendly, open | Source Sans | Garamond |
| Rational | closed `e a s`, upright stress | orderly, serious | Helvetica | Bodoni |
| Geometric | round `o`, drawn with a compass | clean, built | Futura | Memphis (a slab) |

- **Same column: safe.** They share bones and differ in flesh.
- **Far apart in both: strong**, if one is clearly the star.
- **Same row: no.** Two sans faces with different bones look like a mistake somebody didn't notice.
- Then check the height of the small letters next to each other, and the weights. The table is a start, not a proof.

## 3. Optical size

A letter for 12 px needs wider spacing, bigger small letters and sturdier joins. A letter for 60 px wants to be tight and fine. Fonts with
an `opsz` axis (Literata, Roboto Flex, Fraunces and others) do both in one file, and browsers choose by themselves.

- So **don't switch it off by accident**: `font-variation-settings` replaces all axes at once. Set weight with `font-weight`, width with
  `font-stretch`, and leave that property alone. Then `font-optical-sizing: auto` is already on.
- Check that the file you load has the axis at all.
- With such a font, take back your own negative letter spacing on headlines: the font did it.
- Doubt: the standard and the browsers don't agree on whether the number means px or pt, so look at the result, not at the number.

## 4. Sizes that grow

```css
.page { container-type: inline-size; }
.page h1 { font-size: clamp(2.5rem, 1.5rem + 4cqi, 5rem); }
```

- **`rem` at both ends and in the middle.** A size in `px` ignores the text size somebody chose in their browser, and one in pure `vw`
  hardly grows when they zoom. Google's web team says over 30 % of phone users change that size.
- **The largest not over 2.5 times the smallest.** Then text still reaches double size when somebody zooms in to 500 % (Maxwell Barvian).
  With a browser that stops at 300 % it can still fail, so try it: zoom to 200 % and see whether the headline grew.
- **`cqi`, not `vw`**: the window keeps growing after your column has stopped. Put `container-type` on the page, not on every card, or
  the same headline gets three sizes.
- Only the display size needs this.

If you'd rather say "this size at 400, that size at 1200" than find the magic numbers:

```css
@property --grown { syntax: "<number>"; inherits: true; initial-value: 0; }
.page { container-type: inline-size; }
.page > * { --grown: clamp(0, progress(100cqi, 400px, 1200px), 1); }
.page h1 { font-size: calc(2.5rem + 2.5rem * var(--grown)); }
```

`progress()` is new (Chrome 138, Safari 26, Firefox 155). Without `@property` it's worked out again in every nested container. Give the
`clamp()` line above as the fallback.

## 5. Figures

| Where | What | CSS |
|---|---|---|
| In a paragraph | old-style: they go up and down like small letters, and a year doesn't shout | `oldstyle-nums` |
| Headings, capitals, interface | lining: as tall as capitals | `lining-nums` |
| Columns, prices, timers | lining, all equally wide | `lining-nums tabular-nums` |
| Codes and keys | a zero that isn't an O | `slashed-zero` |
| ½, x², H₂O | the font's own small ones, not shrunken big ones | `diagonal-fractions`, `font-variant-position: super` |

```css
.prose { font-variant-numeric: oldstyle-nums proportional-nums; }
.prose :is(h1, h2, h3), table, time, .price { font-variant-numeric: lining-nums tabular-nums; }
```

It only does something if the font has them: try `1901` with and without.

## 6. Setting Arabic

Directions, mirroring and keys are in `arabic.md`. This is how it looks.

- **Same size, smaller look.** Letters with long strokes above and below leave little for the body, so Arabic at 16 px looks smaller than
  Latin at 16. Correct it once, in the font, and every size in the app stays right:

```css
@font-face {
  font-family: "Arabic for us"; src: url("naskh.woff2") format("woff2");
  unicode-range: U+0600-06FF, U+0750-077F, U+FB50-FDFF, U+FE70-FEFF; size-adjust: 115%;
}
body { font-family: "Your Latin", "Arabic for us", sans-serif; }
```

  115 % is where to start; the right number belongs to your pair.
- **Naskh for reading, Kufi for a title.** Naskh is the book hand and the default for text. Square Kufi shapes are strong in three words
  and tiring in thirty.
- Dots must stay clear of the letters and of each other at your smallest size.
- **Bold is often worse, not stronger**, when it closes the small holes. Try one step lighter than your Latin bold, or a bigger size.
- **Colour without transparency.** Where the letters join, some fonts overlap, and a see-through colour shows every joint.
- **Underlines** run through dots below the line. `text-underline-offset: .3em`, or mark links another way.
- **Don't justify it.** Good Arabic setting stretches the joins (*kashida*); browsers stretch only the spaces, which leaves rivers.
- **One kind of digits** on a screen, ٠١٢ or 012, not both.

## 7. Words on a chart

- **The title says the finding**, the line under it says exactly what is shown and in which unit. "Sales doubled after March" and then
  "Orders per week, thousands".
- **Name the line at the line**, in its own colour. A key makes people look back and forth.
- **Two kinds of label, no more**: about 12 px grey for the frame, 14 px in the text colour for what matters.
- Never turn a label sideways. Turn the chart instead: bars lie down.
- Text over lines gets an outline in the ground's colour: `paint-order: stroke; stroke: var(--page); stroke-width: 4px`.
- Round numbers and few: 0, 50, 100. `1.2 m`, not `1,204,331`, unless the exact number is why they came.

## 8. Where to find fonts

| Place | What it's for | Cost |
|---|---|---|
| [Fonts In Use](https://fontsinuse.com) | seeing a font at work on real covers, signs and sites, searchable by font | free to look |
| [Typewolf](https://www.typewolf.com) | which fonts a good site uses, one site a day | free to look |
| [Collletttivo](https://www.collletttivo.it), [Open Foundry](https://open-foundry.com) | open fonts with a face of their own, beyond the usual ten | free; read each licence |
| [Recursive](https://www.recursive.design) | one family, from sans to mono, for code and tables | free, OFL |
| [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/) | letters that can't be mixed up, for people with low vision | free |
| [Vazirmatn](https://github.com/rastikerdar/vazirmatn), [Amiri](https://github.com/aliftype/amiri) | Arabic: a plain modern one, and a classical Naskh for books | free, OFL |
| [TPTQ Arabic](https://tptq-arabic.com), [29LT](https://www.29lt.com) | Arabic and Latin drawn to stand together | commercial |

Read the licence of the font you ship, not of the site you found it on.
