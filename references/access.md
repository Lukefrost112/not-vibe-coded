# For everybody: keyboard, screen readers, contrast

Not an extra. Most of these also make the thing faster for you.

## Keyboard

- Everything can be reached and used without a mouse, in the order you read.
- **The ring is visible**: `:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }`. Inside something that cuts off
  its edges use a negative offset. Never `outline: none` without a replacement: 67% of sites remove the outline, and only about a
  quarter use `:focus-visible` (Web Almanac 2025). Draw the ring with `outline`, not `box-shadow`: Windows' contrast themes drop shadows,
  and the ring with them.
- Give the ring no corners of its own: a `border-radius` in `:focus-visible` also rounds whatever has the focus, so a section you jump to
  suddenly has round corners.
- **A group is one stop.** Tabs, a toolbar, a list of choices: Tab goes in, arrows move inside, Tab goes out. Radix, Base UI and
  React Aria do this for you.
- **Escape** closes the top thing, and only that one.
- **The focus goes back** where it came from when a dialog closes. If that is gone, to the place where people write.
- When something covers the page, what is under it is `inert`.
- A single letter or digit as a shortcut works only while you're in the thing it belongs to. Otherwise a stray 1 approves something.
- Shortcuts by `code` as well as `key`: with an Arabic or Russian layout Ctrl+K gives another letter (`arabic.md`).

## Names

- An icon alone has a name: `aria-label`, and the same words as a tip. That makes it usable, not findable: whatever people should *discover* has a visible word.
- A row is one button with its words in a sensible order. Dots and decorations are `aria-hidden`.
- State in words: `aria-current`, `aria-expanded`, `aria-pressed`, `aria-selected`, not only a class.
- News: `role="status"` for "working" and "saved", `role="alert"` for errors, `role="log"` for a conversation. Don't announce every
  word that streams in, and not a clock that counts.
- Regions that scroll need a name and `tabIndex={0}`.
- One `h1` per view, then headings in order.

## Seeing

- Contrast: `colour.md`, section 6.
- Never colour alone: sign, shape or word too.
- 200% zoom and a larger system font must work. Sizes in `rem` on a site; at least no fixed heights around text.
- `@media (forced-colors: active)`: outlines for what is chosen.
- `prefers-reduced-motion`: `motion.md`.

## Hands

- 24 px at least, 44 for touch. A drag always has another way: arrow keys on a divider, "Move to…" in a menu.
- Nothing appears **only** on hover. The copy button of a reply shows on focus too.
- No time limits on messages that matter.

## A five-minute test

1. Put the mouse away. Do the main job.
2. Zoom to 200%.
3. Turn on Narrator (Ctrl+Win+Enter) or VoiceOver (Cmd+F5), close your eyes, find the main button.
4. Make the screen grey. Is anything lost?
5. Run `scripts/look.mjs`: contrast, names, sizes.
