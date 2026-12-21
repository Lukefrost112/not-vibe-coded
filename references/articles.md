# The articles and pages

Read on 20 December 2026. Short notes on each, what was taken, and what to doubt.

## On spotting generated design

### Spot the Slop, Kosta Canatselis
<https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c> · 23 July 2026

The best single text on the subject. Slop isn't bad design in the old sense: nothing is crooked. It is "design with no author",
the average of thousands of interfaces, cleanly drawn. Seven signs, each with a fix:

1. **Type with no opinion.** Change the font before anything else: an hour's work, and the strongest single move.
2. **The purple-to-blue gradient.** Name colours by what they do. A variable called `gradient-start` gives it away.
3. **Headlines that could belong to anyone.** Would the founder say this aloud?
4. **Uniform everything.** One radius and one padding everywhere makes a page flat. Break it on purpose: the main thing is
   bigger, closer, heavier.
5. **Missing states.** Invisible in a screenshot, fatal in use.
6. **Motion that is absent or identical.** Motion shows a change of state, directs attention, or carries the character.
7. **Everything visible at once.** Show what is needed at this step.

And the real cause: nobody **paused** between generating and shipping. His three questions: does it feel like it came from
somewhere; does it have a voice; would I notice if it disappeared?

**Used.** The "pause" in `process.md`, number 4 and number 7 in `tells.md`.

### 7 Signs a UI Has Been Vibe Coded, Jeff Humble, The Fountain Institute
<https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui>

Neon colours with no order, glows that mean nothing, emoji as icons, purple gradients, cards for everything, coloured tabs down
the side of every block, status dots nobody can explain.

Two ideas worth keeping. **The colour budget**: colour is shared by the whole page, so four accents don't make four highlights,
they cancel out. And a model gets each part right locally while the whole is wrong, so review the **whole page**, not parts.

### Ask HN: How can you tell a site is vibe coded?
<https://news.ycombinator.com/item?id=49290499>

Short. Inter, round corners, gradients; **descriptions of things that are obvious** (the model writing notes to its operator);
dashes everywhere. One remark explains a lot: the model gives good reasons for each safe choice, and every model reasons its
way to the same ones. Also names two tools: [Impeccable](https://github.com/pbakaus/impeccable), which scans for patterns,
and [Taste Skill](https://github.com/Leonxlnx/taste-skill), which tries to prevent them.

## On changing a real product

### How we redesigned the Linear UI (part II), Linear
<https://linear.app/now/how-we-redesigned-the-linear-ui> · 28 March 2024

- Work on the **frame** first: the upside-down L of sidebar and top bar that holds everything else.
- One person explores alone, a full set of screens a day, then a few directions are shown.
- **Three stress tests before building**: the environment (Mac, Windows, browser), the appearance (light, dark, custom themes) and
  the hierarchy (list, board, timeline, split).
- Hours went into aligning icons, labels and buttons in the sidebar: you don't see it, you feel it after a few minutes.
- Colours in **LCH** instead of HSL, because equal lightness then looks equally light. A theme is made from three values: base,
  accent, contrast. High contrast for those who need it comes free.
- The new look lived behind a switch, so old and new could be compared.

### A calmer interface for a product in motion, Linear
<https://linear.app/now/behind-the-latest-design-refresh> · 12 March 2026

Their two principles are the best short statement of what a tool should be:

> Don't compete for attention you haven't earned.

> Structure should be felt not seen.

In practice: a dimmer sidebar, compact tabs, fewer and smaller icons, no coloured backgrounds behind icons, fewer and softer
dividers. The grey went from cool blue towards warm and less saturated; too warm looks muddy. They built a **colour tool inside the
app** to try values live. If people don't notice what changed, that's a good sign.

**Used.** Rule 1 of this skill, the grey in dark mode, and the live theme picker in `components/gallery.html`.

## On feeling native

### native-feel-skill, yetone
<https://github.com/yetone/native-feel-skill>

A check-list for apps built on a web view: no hand cursor on rows, no selectable labels, no browser menu, real window buttons,
fast keyboard, no page transitions, nothing shown for waits under about 200 ms. "The error is not too much hover or too little, it
is *uniform* hover."

**Used.** `desktop.md`, minus some Mac-only rules. We don't follow "never toast, use the system's notifications": inside a window,
a small message near the action is better.

## On libraries

### 12 shadcn alternatives, Velox Themes
<https://veloxthemes.com/blog/shadcn-alternatives> · December 2026

The same brief built five times with Claude Code, once per library. Four came out as almost the same site: same hero, same list,
same grid. **The agent designs the page; the library only swaps the parts.** The fifth had a design file and whole sections.

**Doubt.** They sell the fifth one, and it was one run each. But it matches what we saw: our six looks differ because their
**layout ideas** differ, not because their libraries do.

### shadcn/ui changelog, July 2026
<https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default>

New projects use Base UI by default instead of Radix.

### pick-ui-library, Emil Kowalski
<https://aiforui.dev/skills>

A short list: one library per task.

## On motion

### Emil Kowalski: practical tips, good and great animations, review standards
<https://emilkowal.ski/ui/7-practical-animation-tips> · <https://emilkowal.ski/ui/good-vs-great-animations> · <https://emilkowal.ski/ui/great-animations> · <https://github.com/emilkowalski/skills>

He made Sonner and Vaul. **Buttons go to 97% while pressed. Nothing grows from 0; start above 90%. Things grow from what opened them. Under 300 ms. Nothing for keys
or for what's done hundreds of times a day.** Curves of your own, never `ease-in`. Transitions instead of keyframes for what can be interrupted.
One after another at 30 to 80 ms. A blur of 2 px only when nothing else hides a rough change.

**Used.** Nearly all of it. The most useful single source on this subject.

### Details that make interfaces feel better, Jakub Krehel
<https://jakub.kr/writing/details-that-make-interfaces-feel-better>

Icons change places with transparency, size and blur; what leaves does less than what comes; numbers of equal width. For pages: parts that come in one after
another, 900 ms long and 200 ms apart.

**Used.** `Swap` and the quieter exits. **Not** the 900 ms and the blur: right for his kind of page, wrong for a tool.

### Invisible details of interaction design, Rauno Freiberg
<https://rauno.me/craft/interaction-design> · only the first part was read word for word

Things keep to the place they came from. **Command menus, context menus and the app switcher don't move**: they are used too often. Light things may act during a
gesture, dangerous ones when it ends.

**Used.** Right click and Ctrl+K open at once.

### Most UI animations shouldn't exist, Trevor Calabro
<https://trevorcalabro.substack.com/p/most-ui-animations-shouldnt-exist>

Motion nobody caused is almost always wrong. "If it moves and it's not helping, take it out."

**Used.** Section 2 of `motion.md`. **Doubt.** The study figures in it are second-hand; we don't repeat them.

### What the large systems say

| | Times | Curves | Take from it |
|---|---|---|---|
| [Windows](https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing) | 83, 167, 250, 333 ms; a page in 300, out 150 | in `0,0,0,1`, out `1,0,1,1` | the same door in and out |
| Material 3 (values from its Android library, January 2023) | springs; fade in 150, out 75 | standard `0.2,0,0,1` | place and size may spring, **colour never** |
| [Carbon, IBM](https://carbondesignsystem.com/elements/motion/overview/) | 70 press, 110 fade, 150 small, 240 toast, 400 large, 700 dimming | "productive" and "expressive" | expressive only at rare moments |
| [Nielsen Norman Group](https://www.nngroup.com/articles/animation-duration/) | 100 to 500 ms; about 100 for a small answer, 200 to 300 for a dialog | mostly `ease-out` | the more often, the shorter |

## Places to look

| For | Where |
|---|---|
| Real screens of real apps, by part | [Mobbin](https://mobbin.com), [Refero](https://refero.design) |
| Design files of known sites, to study | [Refero Styles](https://styles.refero.design) |
| Keeping what you like | [Eagle](https://en.eagle.cool), or a folder |
| Colours by equal lightness | [oklch.com](https://oklch.com) |
| Colours and type on a real page | [Realtime Colors](https://www.realtimecolors.com) |
| Fonts, free | [Google Fonts](https://fonts.google.com), [Fontshare](https://www.fontshare.com) |
| Icons | [Phosphor](https://phosphoricons.com), [Hugeicons](https://hugeicons.com), [Tabler](https://tabler.io/icons), [Heroicons](https://heroicons.com) |
| Landing pages | [Lapa Ninja](https://www.lapa.ninja) |
