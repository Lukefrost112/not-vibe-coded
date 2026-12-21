# Icons, and the icon of the app

## In the interface

- **An icon earns its place by being faster than the word.** Magnifier, cross, plus, arrow: yes. "Integrations": write it.
- **One set, one line weight** in the whole app. Mixed weights are seen at once, even by people who can't say what's wrong.
- **Filled means selected**, or nothing. Never as variety.
- Size: as tall as the line of text next to it (20 with 16 px text, 16 with 13 px). Line about 1.5 to 1.8 at 20 px; a bit thinner
  than the strokes of the letters.
- Colour: the dim text colour; the text colour under the pointer.
- The button is bigger than the icon: 20 in 40.
- An icon alone has a name and a tip. Emoji and letters from a font aren't icons.
- The same thing has the same icon everywhere; two things never share one.
- State as a **shape**: question mark for "needs you", dots for "working", a tick for "ready". A dot that only changes colour
  can't be read by everyone.

| Set | Character | Good for |
|---|---|---|
| [Hugeicons](https://hugeicons.com) | round, even; free set in one style | soft looks. Used in Marigold |
| [Phosphor](https://phosphoricons.com) | six weights, friendly | almost anything; used in Margin and Quiet |
| [Tabler](https://tabler.io/icons) | very many, 2 px line | dashboards |
| [Heroicons](https://heroicons.com) | few, clean | phone apps, sites |
| Fluent System Icons | Windows itself | Windows apps |
| SF Symbols | Apple itself | Apple platforms **only**, the licence says so |
| [Remix Icon](https://remixicon.com) | two styles, wide choice | apps. Its own licence since January 2026: not in a logo, not in another icon set |
| [Lucide](https://lucide.dev) | fine, but everybody's default | when a project already has it |

Import icons one by one, so the rest isn't in the bundle. With Hugeicons: `<HugeiconsIcon icon={Search01Icon} size={20} strokeWidth={1.8} />`.

**Drawing one yourself**: on the set's grid (24), its line weight, its round ends. Compare it in a row with five of theirs.

## The icon of the app

It is seen at 16 px in a title bar, at 32 in the taskbar, at 512 nearly never. How Marigold's was made:

1. **Write ten ideas in words first**, each with a reason that belongs to this app: "every petal is a session, one needs you",
   "a flower that's also a speech bubble", "the terminal's arrow, waiting in marigold".
2. **Draw all ten as simple shapes in code**, in a 512 square: one shape, two or three colours from the palette, lines of at least 40.
   A small script that writes the SVGs makes the tenth as cheap as the first.
3. **One sheet**: each icon large, with a name and a line, **and at 56 and 28 px on dark and on light**. Most ideas die at 28.
4. **Look as a stranger would.** Our M looked like a burger chain's. A half flower looked like a sunrise over a bun. A row of petals
   can look like a loading circle.
5. Let the owner point. Ours took number 7, *Prompt*: the arrow of a terminal and one flower.
6. **Export**: SVG for the site, PNG 256 or 512, ICO with 16, 24, 32, 48, 64 and 256 (`npx tauri icon icon.svg` does all of it).
   Check 16 px again: draw a simpler version for it if the details close up.

```js
const tile = (fill) => `<rect width="512" height="512" rx="116" fill="${fill}"/>`;
// n round petals on a circle: a flower without a single curve to draw
const ring = (n, d, r, fill, cx, cy) => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n;
  return `<circle cx="${cx + d * Math.sin(a)}" cy="${cy - d * Math.cos(a)}" r="${r}" fill="${fill}"/>`; }).join("");
const prompt = tile("#252722")
  + `<path d="M124 152L228 256L124 360" fill="none" stroke="#ecece5" stroke-width="56" stroke-linecap="round" stroke-linejoin="round"/>`
  + ring(8, 46, 30, "#f0bf45", 338, 318) + `<circle cx="338" cy="318" r="50" fill="#f0bf45"/>`;
```

Don't: gradients with a glow, a sparkle, a letter because nothing else came to mind, a thin line, a brand's shape or colour, the same
purple rounded square as everyone. For a full logo process use the skill `logo-designer`.
