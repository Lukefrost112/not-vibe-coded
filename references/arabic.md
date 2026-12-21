# Arabic and other right-to-left text

Two different jobs. Ask which one is meant before you start:

- **A. People write Arabic in an English app.** Most apps need this. The frame stays left to right.
- **B. The whole interface is in Arabic.** Then everything is mirrored.

The owner meant A. We had planned B, and half of it was thrown away.

Setting Arabic next to Latin (its size, stretching letters, see-through colour): `typography-in-practice.md`, 6.

## A. Arabic inside an English interface

**Each paragraph stands the way its own first letter reads.**

```css
.prose :is(p, li, th, td, h1, h2, h3, h4) { unicode-bidi: plaintext; }  /* each block finds its own direction */
:is(.prose > *, .each):dir(rtl) { line-height: 1.75; }                    /* Arabic reaches higher and lower */
```

```html
<textarea dir="auto"></textarea>            <!-- turns while you type -->
<span class="cut" dir="auto">اسم طويل</span>  <!-- a name in its own direction -->
<pre dir="ltr">cargo test</pre>             <!-- code, paths and commands: always left to right -->
<bdi>src/main.rs</bdi>                      <!-- a foreign piece inside a sentence -->
```

- A **name in a list** reads in its own direction but stands at the same edge as the others: `text-align: match-parent`
  (`-webkit-match-parent` too).
- A **question card** takes the direction of its question, buttons and numbers included, but the command inside stays `ltr`.
- **Letter spacing 0** on Arabic: the letters are joined, and negative spacing breaks the joins. Headings need a line height of 1.5.
- **No italics** in Arabic, and no capitals. For emphasis use weight.
- A **font that fits**: IBM Plex Sans Arabic next to Figtree. Put it second in the family list, so each alphabet finds its own.
  Load 400 and 600.
- **Cut text** ends on the correct side only when the direction is on the element that cuts.
- **Arabic digits** ٠١٢٣: shortcuts must know them. ٣ is 3.

### Keys

With an Arabic layout `event.key` for Ctrl+K is "ن". Use the position of the key:

```ts
export function pressed(e: { key: string; code: string }): string {
  if (e.code === "Backquote") return "`";
  if (e.code === "Period" && /[^\x00-\x7f]/.test(e.key)) return ".";
  if (/^[٠-٩۰-۹]$/.test(e.key)) return String(e.key.charCodeAt(0) & 15);
  return /^Key[A-Z]$/.test(e.code) && !/^[a-z]$/i.test(e.key) ? e.code[3]!.toLowerCase() : e.key;
}
```

### Search

People don't type the small marks, and write ى for ي and ه for ة. Compare a plain form of both:

```ts
const plain = (s: string) => s.normalize("NFKD").replace(/[\p{M}\u200e-\u200f\u2066-\u2069]/gu, "").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase();
```

### A terminal

Terminals draw letter by letter from the left, so Arabic comes apart. In xterm.js a *character joiner* for runs of two or more
Arabic letters gives them to the browser as one piece, which joins and orders them. Never a run of one letter: version 6 then draws
it again and again over the rest of the line.

## B. A whole interface in Arabic

- `<html lang="ar" dir="rtl">`, and **logical properties everywhere**: `padding-inline-start`, `margin-inline-end`, `inset-inline`,
  `text-align: start`, `border-end-end-radius`. Then one stylesheet serves both.
- Mirror what has a direction: back arrows, chevrons, progress, the sidebar's side. Don't mirror: clocks, play buttons, ticks, logos,
  graphs, phone numbers, window buttons on Windows.
- Plurals: Arabic has six forms. `Intl.PluralRules("ar")`.
- The text must be written by a person who speaks it. Ask a native speaker to read each line.

## Check

Pictures of: an Arabic chat with code in it; mixed lines; a list with both kinds of name; a question card with an English command; a
long Arabic name cut off; the terminal. Then press each shortcut with the Arabic layout on.
