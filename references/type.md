# Type

The limits. How to look at a font, pair two, set Arabic beside Latin or let sizes grow: `typography-in-practice.md`.

## The limits

- **Four sizes at most, two weights.** Three sizes is often enough: Soft uses 22, 16 and 13. A landing page may add one display
  size.
- Rank in this order: **position, weight, colour, size.** A new size is the last resort.
- Product screens rarely need text over 24 px.

| Role | Soft | Dense tool | Landing page |
|---|---|---|---|
| Display | none | none | `clamp(2.5rem, 1.5rem + 4vw, 5rem)`: in `rem`, so that it follows the reader's own text size |
| The one heading | 22 / 600 | 18 / 600 | 30 to 48 / 600 |
| Everything you read | 16 / 400 | 13 to 14 / 400 for rows you scan; 15 to 16 for paragraphs you read (an answer, a description, docs) | 16 to 18 / 400 |
| Details | 13 / 400 | 12 / 400 | 13 / 400 |
| Emphasis | 600 at the same size | 600 | 600 |

If two sizes of one family are 1 or 2 px apart, one of them is a mistake. Between two families (code beside text, Arabic beside Latin) a
pixel or two is often the correction that makes them look the same size.

## Setting

| | Value | Why |
|---|---|---|
| Line height, headings | 1.1 to 1.3; display at 48 px and up 0.95 to 1.1 | the larger, the tighter |
| Line height, text | 1.4 to 1.6, by the line: 1.5 to 1.6 for 65 characters, about 1.4 for a narrow phone column; 1.65 to 1.7 for code; 1.75 for Arabic | the eye's way back is longer on a long line, and a big x-height needs more air. One number for every width is wrong somewhere |
| Letter spacing, headings | −0.015em at 22 px, to −0.03em at 80 px | big letters look loose. Never below −0.04em |
| Letter spacing, text | 0 | tighter is harder to read |
| Line length | 50 to 75 characters, `max-width: 65ch` | longer lines look like work |
| Headings | `text-wrap: balance` | no lonely last word |
| Between paragraphs | space of half a line to a line (`p + p { margin-block-start: .75em }`), or an indent of 1 to 2 em; never both, never an empty line | one sign is enough to say "new paragraph" |
| Paragraphs | `text-wrap: pretty` | Firefox doesn't have it yet and shows the text as before |
| Numbers that change or stand in columns | `font-variant-numeric: tabular-nums` | they don't jump. In a sentence the font's own figures look better, old-style ones if it has them (`typography-in-practice.md`, 5) |
| Code | `font-variant-ligatures: none` | `->` stays two signs |
| Long names, paths | `overflow-wrap: anywhere`, or one line with an ellipsis **and** the full text on hover | |

**Alignment.** Left. Centre only something short and alone, like an empty screen. Never a centred heading over left-aligned text. Letters that are the picture (a giant date, a word drawn large) aren't a heading: place them like a drawing (`drawing.md`).

## Choosing a font

Change it before anything else: it's the cheapest strong move against a generic look.

- One family for the interface. A second one only with a job: code, or a display face on a landing page.
- Not Inter, Roboto, Geist or Space Grotesk by reflex. They are good; they are also what everybody's model picks. The same goes for
  an italic serif for one word of the headline. It's a fact of the genre, not of the web: Inter is on about 1.5% of pages (Roboto on 10%,
  Poppins on 6%; Web Almanac 2025), but on 8 of the 25 product and award sites we photographed in December 2026, 11 with Geist. Most of
  the sites that looked most their own set a face they licensed or drew (Stripe, Teenage Engineering, Nothing, Vercel). One uncommon face,
  used everywhere including the buttons, is within reach of anybody.
- It must have: 400 and 600 (best: a variable font), tabular numbers, clear I l 1 and O 0, and your alphabets.
- Look at it **in your own screen**, at 13 px, with real words. Letters that charm at 60 px can be mud at 13.

| Font | Character | Used for |
|---|---|---|
| Figtree | round, friendly, plain | Soft |
| Hanken Grotesk | neutral, a bit warmer than Inter | Quiet |
| Onest | open, good at small sizes | Columns |
| Schibsted Grotesk | newspaper, narrow | Margin |
| IBM Plex Sans | technical, distinct letters | Workbench |
| Segoe UI Variable | Windows itself | Windows apps only; can't be shipped |
| JetBrains Mono, Commit Mono, Geist Mono, IBM Plex Mono | | code |
| IBM Plex Sans Arabic | matches a round Latin font | Arabic, picked by one of the two owners from three |

All but Segoe UI are under the SIL Open Font License. Ship the licence text with the files.

**Loading.** Put the files in the app (Fontsource packages, or woff2 cut down to the letters you need). `font-display: swap` on a
site. `unicode-range` so the Arabic file loads only for Arabic. Never a font from someone else's server in a desktop app.

**Pairing.** One sans plus one mono needs no theory: compare the height of the small letters, and make code 13 next to 16, or 12.5
next to 14.5, so that both look equally big.

## Traps

- The `font:` shorthand resets ligatures and numeric settings. Put them after it.
- `font-weight: 500` is hard to tell from 400 in most fonts. Use 600.
- A pixel font is sharp only at whole multiples of its grid, and not at 125% or 150% scaling.
- Check that the weight exists: with a missing 600 the browser smears the 400.
- Capitals as labels: slow to read and the strongest tell of all. If one is really needed, 13 px with 0.05em spacing. Usually delete it.
