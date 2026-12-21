# Drawing the thing

On a page that must win somebody, the thing is usually a drawing: a flower, a drill, a building, a creature. Most of the work is there, and it decides
whether the page looks made by a hand or put together from parts. This file is how to draw it in SVG so that it holds at every size. It comes from the
test pages this skill was tried on (a marigold whose petals are sessions, a library's drill), and from what went wrong in them.

## Draw before you lay out

A rough drawing of the real thing, at the size it will have, tells you more than grey boxes. Rough means: the right outline, in two flat colours, no detail.
Put it on the first screen at 1440, 390 and 768 wide and run the gate (`scripts/first.mjs`). If the idea fails, it fails here, before an hour of detail.

## Outline first

- **It has to read as a solid shape.** Fill everything with one colour and shrink it to 48 px. If you can't tell what it is, no detail will save it.
- **Big beats whole.** Let it run off the edge of the screen. A drill cut by the right edge reads as large; a whole drill in a box reads as clip art.
- **One thing per screen.** A second object beside it on the first screen competes with it (the hand plane next to the drill did). Small objects later, never next to the big one.

## Build from few shapes

- **One shape, repeated.** A flower is one petal path, turned: `transform="rotate(30)"`, `rotate(60)` … Change one copy and the rest stay alike.
- **Put the drawing's own centre at 0,0** in the `viewBox` (`viewBox="-700 -640 1400 1280"`). Turning, growing and placing are then simple numbers.
- **Parts that move are their own groups**, so a petal can fall or a drill can come apart without redrawing it.
- **Generated or written out, keep the result readable**: one decimal is enough in path numbers, and the page stays small (the marigold page was about 106 KB
  with its drawings, fonts and script).

## Colour and line

- **Flat fills**, two or three tones of each colour: the base, a darker shape for the shadow, at most one lighter one. No gradients for depth: that's the look of a stock illustration.
- **One line colour** a little darker than the darkest fill, one line width for outlines and a thinner one for detail, on every drawing of the page.
- **The light comes from one side** in every drawing. Mixed light is the quickest way to make drawings look borrowed from different sets.
- **Its colour follows the page's one rule.** If yellow means "needs you", nothing in the drawing is yellow unless it needs you.

## Letters on a shape

- Words that sit on a part (a petal saying "needs me not") are `<text>` inside the part's group, so they turn with it. `text-anchor="middle"` and a size in `viewBox` units.
- Check the longest word fits at the smallest size the drawing is shown at. If it doesn't, the drawing needs a different crop there, not smaller letters.
- Letters that are the picture (a giant date, a word drawn large) are drawing, not a heading: place them like one, centred or cut by the edge if the drawing wants it.

## Every width

A drawing that is 82% of the height at 1440 can become a strip at 768. Don't scale one picture down: **crop it differently**.

- Two or three versions of the frame: a wide crop and a tall crop, chosen with CSS (`aspect-ratio` or a media query), each with `preserveAspectRatio="xMidYMid slice"`.
- Look at 1440 x 860, 1024 x 768, 768 x 1024, 1366 x 650 (a short laptop window), 390 x 800 and 360 x 640. `first.mjs` photographs all of them.

## Before it ships

- Open the SVG on its own at three sizes, still and moving.
- `role="img"` and an `aria-label` that says what it shows and what that means, or `aria-hidden="true"` if the same drawing already appeared.
- Motion moves whole parts (`transform-box: fill-box` and a `transform-origin` on the part), and the page is whole with reduced motion.
