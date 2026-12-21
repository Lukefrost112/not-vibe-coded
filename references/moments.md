# How others got from a subject to a page

Sixteen sites, seen in a browser in December 2026, and what each cost to build. **This is not a menu.** Every one of them is right because of its
subject, and stale on anybody else's page. Read three or four, see the step from subject to page, then go back to your own (`memorable.md`, 2 to 5).

## 1. The step they took

| Subject | What is true about it | So the page |
|---|---|---|
| [ghostty.org](https://ghostty.org), a terminal | it can only draw letters, and it's named after a ghost | shows a ghost made of letters, moving in a terminal window. One sentence, two buttons, nothing else |
| [solar.lowtechmagazine.com](https://solar.lowtechmagazine.com), a site on a solar server | the battery runs down | is the battery gauge: the ground changes colour at the height of the charge |
| [neal.fun/deep-sea](https://neal.fun/deep-sea/) | depth is a distance | makes scrolling the distance, with a counter, and the light goes |
| [climate font](https://kampanjat.hs.fi/climatefont/), sea ice since 1979 | it melts | sets the text in letters that melt by the measured data |
| [farmminerals.com](https://farmminerals.com), fertiliser | it's a tablet you drop in water | lights one tablet like a jewel, then drops it through a waterline |
| [heardislandpebbles.com](https://www.heardislandpebbles.com), satire about tariffs on an empty island | penguins live there, and they have pebbles | is an ordinary shop, run by penguins: press is "Human chatter", staff is "Penguin Resources" |
| [exat.hottype.co](https://exat.hottype.co), a typeface | it is letters | is the name across the whole screen; on a phone it stands upright so it stays huge |
| [bun.com](https://bun.com), a fast JavaScript runtime | 22 ms against 112 ms, and a bun is food | has the bars as its picture, and the bun sits on the shortest one |
| [grids03.obys.agency](https://grids03.obys.agency), a course on grids | a grid is built up | builds its own columns while you scroll |
| [booleansequence](https://booleansequence.niceunderground.xyz/), an installation of 0 and 1 | two values, nothing else | has two colours that swap, and even the title is 0 and 1 first |
| [animejs.com](https://animejs.com), an "animation engine" | it drives things | shows an engine, driven by the library, with the install line beside it |
| [play.date](https://play.date), a handheld | it's yellow and has a crank | is that yellow, and the console says "Hello." |
| [screen.studio](https://screen.studio), a screen recorder | it zooms by itself | shows only recordings made with it |
| [ciechanow.ski](https://ciechanow.ski/mechanical-watch/), how a watch works | parts push parts | gives you one slider per part |
| [daylightcomputer.com](https://daylightcomputer.com), a calm screen | it's paper by day, amber at night | changes its light once, at the sentence about the evening |
| [monkeys.zip](https://monkeys.zip), monkeys and typewriters | there would have to be very many | is an endless office of them, drawn one by one with small differences |

What each has in common with none of the others is its look. What they share: **a fact about the subject, made visible, large, and first.**

## 2. How the same ideas go stale

| Good when | Stale as |
|---|---|
| the product itself runs on the page, already doing something | an empty canvas that waits; a tilted screenshot in a drawn browser |
| the material of the product is the material of the picture | green letters raining; a terminal typing `npm install` |
| one true, changing number has a place in the layout | "12 people are looking at this"; counters that race up |
| it knows the visitor's hour or season | "Good evening!" over a sunset |
| scrolling measures something real | each block fading up; a bar that measures only the page |
| one light goes out, once | a new background for each section |
| sound that the visitor asked for | music at the door, clicks on buttons |
| the pointer does the product's job | a dot that follows the arrow |
| one foreign world, obeyed down to the numerals | pixels, paper, tape and arrows from five worlds |

## 3. What it takes

What each kind costs, for one person without a studio. Kilobytes are the picture only. Everything here can be made with HTML, CSS and a little script.

| | How | Weight | Take care |
|---|---|---|---|
| **One drawing** | flat SVG by hand: few shapes, two or three colours, one line width. Draw it at the size it will have | 2 to 20 KB | look at it alone, large. If it isn't good, make it simpler, not richer |
| **Many of one thing** | one `<symbol>`, many `<use>`, each a little different (turn, step, colour) by its index | 5 KB | a fixed seed, so that it's the same picture every time |
| **Letters as picture** | live text, `font-size` in `cqw` or `vh`; a second setting for phones, not a smaller one | one font | real text, so it can be read out and copied |
| **Letters as pixels** | frames as text in one `<pre aria-hidden="true">`, a timer changes it, off when out of view | 5 to 40 KB | choose the frame it rests on |
| **A field of cells** | one `<canvas>`, drawn only while something changes | 2 KB | draw for `devicePixelRatio`; an `aria-label` that says what it shows |
| **The page changes once** | one registered colour or number moved by a class, or by `animation-timeline` | 1 KB | contrast in every step on the way, not only at both ends |
| **Scroll as a measure** | tall page, places from data, a counter that stays | 2 KB | ways to jump; the numbers as text |
| **It draws itself, or comes apart** | `pathLength="1"` and `stroke-dashoffset`; layers with `translate` | 5 to 30 KB | without motion it stands finished and labelled |
| **One control** | one `<input type="range">` that changes the drawing and the words | 2 KB | start in the middle of something, never at zero |
| **The real thing** | the product's own component with made-up data, already busy | 50 to 300 KB | everything works without it; load it when it's near |
| **A film** | one real task, 6 to 12 s, no sound, `poster`, plays only in view, a pause button | 1 to 3 MB | one. The ninth isn't looked at |
| **A photo** | your own, of the real thing, one, large, cut out if it helps | 60 to 200 KB | bought or generated ones say that there was nothing to show |

A budget to start from: one moment, under 150 KB, or 3 MB with a film; something to see within 2 seconds.

## 4. The code that is easy to get wrong

**A colour that floods, with a rest state for everybody:**

```css
@property --flood { syntax: "<percentage>"; inherits: true; initial-value: 0%; }
.stage { --flood: 0%; background: radial-gradient(circle at var(--x, 80%) var(--y, 50%), var(--loud) var(--flood), transparent calc(var(--flood) + .1%)); transition: --flood .7s cubic-bezier(.2, .7, .1, 1); }
.stage[data-on] { --flood: 150%; }
@media (prefers-reduced-motion: reduce) { .stage { transition: none; } }
```

**The still page first, the script adds the beginning.** Without script and with reduced motion people get the end state, not an empty stage:

```html
<div class="stage" data-on> … </div>
<script>
  const s = document.querySelector(".stage");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    s.removeAttribute("data-on");
    setTimeout(() => s.setAttribute("data-on", ""), 900);
  }
</script>
```

**Only while somebody looks.** Anything with a timer or a canvas:

```js
new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(stage);
document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
```

**Many of one thing, the same every time:** seed the differences from the index (`(i * 73) % 11 - 5` degrees), not from `Math.random()`. Then the picture you checked is the
one they get.

**Scroll without a library:** `@supports (animation-timeline: scroll())`, with `animation-timeline` written **after** the `animation` shorthand, and a duration that isn't
zero for Firefox. Browsers in December 2026: Chrome 115, Safari 26, Firefox 159. `@property` works in all since Firefox 128. Moving between pages with a view
transition is new in Firefox (162): an extra, not the idea. More in `css-now.md`.

## 5. Where this comes from

Seen by several of us on one day, on one slow computer without a graphics card, at 1440 and 390 px. Clicks, sound and real phones were hardly tried, so
nothing here judges those. The makers' reasons are our reading unless they wrote them down. Makers who did: [Noho](https://tympanus.net/codrops/2026/10/15/noho-redesign/)
("the same character as the product itself"), [Kononenko](https://tympanus.net/codrops/2026/09/18/kononenko-architectural-bureau/) (first drafts that "looked good, yet they did not
feel specific enough"), [Vercel Ship](https://vercel.com/blog/designing-and-building-the-vercel-ship-conference-platform) (a finished effect dropped as "too far, too shiny, and too
loud"), [PostHog](https://posthog.com/blog/why-os.md), [E2B](https://basement.studio/post/building-a-brand-with-no-fluff.md).
On why AI pages look alike: [Frank Chimero](https://frankchimero.com/blog/2025/beyond-the-machine/), and
[Evil Martians](https://evilmartians.com/chronicles/we-studied-100-devtool-landing-pages-here-is-what-actually-works-in-2025), who read 100 pages of developer tools and found one skeleton.
