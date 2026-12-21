# Pages

| Component | For |
|---|---|
| `SkipLink` | the first stop of Tab: past the header to the content. Its target needs an `id` |
| `ColourShare` | 60/30/10 drawn with your own tokens, for a page about the design |
| `SurfaceSteps` | ground, panel and lift inside each other: in dark you see at once whether the steps are big enough |
| `TypeTable` | each size shown in itself, with its job |
| `Shot` | the real product with a caption that says something the picture doesn't |
| `Questions` (layout) | questions and answers |
| `Table` (lists) | comparing: usually better than cards |
| `Prices` | plans |
| `Footer` | licences, who made it |

**Prices.** Small name, large price, then only what this plan adds. The recommended one has the main button and nothing else: no raised card,
no "Most popular" ribbon. Say when and how much is charged next to the button.

**Comparison** ("by the rules / without them"), the best part of our site: the same live window with a `Segmented` over it that changes one
class. Real content in both, and the bad one must be fair.

**Headings.** One size larger than in an app: set `--big: clamp(28px, 4vw, 44px)` on the page. See `../../references/websites.md`.

**Phones.** `Table` scrolls in its own box. For few columns it's nicer to turn rows into blocks:

```css
@media (max-width: 640px) { .k-table :is(tr, td) { display: block; } .k-table thead { display: none; } .k-table td { border: 0; padding: 2px 0; } .k-table tr { padding: 12px 0; border-bottom: 1px solid var(--outline); } }
```
