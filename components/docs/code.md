# Code and files

## CodeBlock, Source

highlight.js, because it's small and needs nothing loaded. For exact colours take Shiki with a CSS-variables theme. Three inks and a grey, at 4.5 to 1 on the
code surface, and never the accent. Above 200,000 letters there are no colours: they would hold up the window.

Always `dir="ltr"`, ligatures off. The copy button is there on hover, on focus, and always on touch screens. In `Source` the numbers stay
while you scroll sideways and aren't copied.

## Diff, changed, ChangedFile

`changed(before, after)` finds the part in the middle that differs. Enough for one edit; for whole files use a real one (`diff` on npm).
**A sign as well as a colour**, and the sign is in the text colour, so it can be read on red and green.

## Markdown

For text from a model or a stranger:

- no HTML gets in; `javascript:` links are dropped by react-markdown;
- links go to `onLink`: decide there what may open (`https:` in the browser, nothing else);
- pictures are named, not loaded: an address can carry away what the model has read;
- each block finds its own direction, code stays left to right;
- text nested thousands deep would crash the browser's layout, so above 150 it's shown as plain text;
- one heading size bigger than the text, the others only bold. A chat isn't a document with six levels.

## Picture

Transparent parts show a checkerboard, so dark lines are visible in dark. Give real words in `alt`.

## PageFrame

A page made by somebody else, or by a model. `sandbox="allow-scripts allow-forms"`, and **never `allow-same-origin` with `allow-scripts` on your own
origin**: it could then reach your app. With `srcDoc` your content policy applies to it; better, serve it from another origin and give `src`. If the
page may send messages, check `event.source`, and treat what it says as a request, not as an order.
White, because pages expect white.

## A terminal

Use xterm.js with `terminalTheme()` from `behaviour.ts` and `minimumContrastRatio: 4.5`, since programs choose colours without knowing your background.
Make the theme again when dark changes to light.
