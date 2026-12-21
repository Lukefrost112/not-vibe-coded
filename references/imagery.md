# Pictures, illustration, texture

What to put where the picture goes, when stock photos and generated blobs both look like nobody was there. The code was run in Chromium 160.

**What you'd do differently after reading it**: first look for something only this product could show; decorate last, or not at all.

**Contents**: 1 Does it need one? · 2 Where a picture comes from · 3 Showing the product · 4 Making strangers a family · 5 Photos ·
6 Illustration · 7 Generated pictures · 8 Texture and light · 9 Icons, drawn well · 10 Charts · 11 Empty screens · 12 Licences · 13 Check

## 1. Does it need one?

Eye tracking by Nielsen Norman Group is old (2010) and still useful: big pictures that only set a mood were **skipped**, pictures of the
actual people and of products you must choose between were **studied**. What would somebody lose if it were gone?
If nothing, use type, colour and space.

## 2. Where a picture comes from, best first

1. **The thing itself.** A real screen with real content, the actual object, the actual people.
2. **A drawing of how it works.** Labelled, exact, a bit dry. Nobody mistakes it for decoration.
3. **Something from your subject's own world**: tickets, maps, tools, forms, old manuals.
4. **An archive.** Museums and libraries give away free pictures; [Public Work](https://www.cosmos.so/public-work) searches many at once.
5. **A person who draws**, paid and named.
6. **A pattern made from your own rules**: your logo's angle, your data, your grid.
7. Stock and generated pictures. Only with sections 4 and 7.

One question helps more than any gallery: **what could only this company show?** Stripe puts a live share of the world's trade on its first
page. Nobody else has that number.

## 3. Showing the product

- **Enlarge one thing.** A whole window shrunk to a third of the page can't be read. Cut out the part that matters, at 100 % or more, and
  let the rest run off the edge.
- **Fill it with believable content**: names, odd lengths, one late invoice. "Acme" and round numbers say nobody uses it.
- A screen full of text fights the text beside it. Quieten what isn't the point: blur it, or draw it as plain bars.
- A video needs a still that says something **before** anybody presses play.
- **Inside** the app it's the other way round: Atlassian forbids real screenshots there, since a screen in a screen looks clickable. It
  uses plain grey shapes with sharp corners.
- Choose the crop for 390 px yourself.

## 4. Making strangers a family

Pictures from ten places look like ten places. Give them few rules and no exceptions: **one ratio or two, one light, one distance, one
treatment**. Then the rule is the style. Two colours is the strongest treatment, and takes the stock look off almost anything:

```css
.duo { position: relative; isolation: isolate; overflow: hidden; --dark: #1f2a24; --light: #f3e9d2; }
.duo img { display: block; width: 100%; filter: grayscale(1) contrast(1.15); }
.duo::before, .duo::after { content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.duo::before { background: var(--light); mix-blend-mode: multiply; }   /* white becomes the light colour */
.duo::after { background: var(--dark); mix-blend-mode: lighten; }      /* black becomes the dark one */
```

Not for faces of a team people should recognise, food, or anything sold by its colour.

**Text on a picture** needs a quiet place in the picture itself. If there's none, darken one side with a gradient.

## 5. Photos, if you take them

One idea each: **one** thing out of the ordinary, in the angle, the place, the light, or what's going on. Hands doing something beat faces
smiling. Get higher or lower than your own eyes. Light from one side. A phone is enough.

## 6. Illustration

| Kind | Job | How loud |
|---|---|---|
| Icon | to be pressed | not at all; it belongs to the interface |
| Spot | one idea, read at a glance | belongs to the text beside it |
| Scene | a story: first start, something went wrong | may be the star of its screen |
| Editorial | the mood of an article | free; needn't match the rest |

Write the rules on one sheet before the second drawing: line weight and ends, corner, three or four colours, the angle, how much detail, what
is never drawn.

**Made by hand** stood out in 2026: uneven lines, open shapes, paper. NN/g calls it a sign of trust, now that smooth pictures are
free. Three warnings. It is dating already: paper, grain and arrows drawn by hand are now part of the default look (`tells.md` §0), and
`memorable.md` §10 is a page that had all of them and nothing else. A wobbly line made by a machine isn't it: the trust comes from
**somebody**, so name them. And it only works when the hand belongs to the subject, not as a finish on any page.

## 7. Generated pictures

If you use them:

- Never people who are supposed to be your team or customers, never a product that doesn't exist. That's lying, whatever the style.
- Look at each at full size as if you had to pay for it: hands, shadows, reflections, letters, bubbles, straps that go nowhere. Stripe's team
  marked theirs up like proofs.
- Out: glowing brains, blue networks, glass spheres, robots, soft purple 3D shapes, isometric people with laptops.

## 8. Texture and light

Texture is for **one** large quiet surface, and you should notice it only when it's gone. Grain on a warm cream page is the 2026 default
(`tells.md` §0), so take the ground from your own palette and use grain only if the subject has a surface like it (paper, film, stone).
Faked analogue (grain, wobble, scans made on a computer) is a style that says "made by hand" without being so, and people learn to read it
as such (Elizabeth Goodspeed, It's Nice That, January 2026).
About as strong as this:

```css
.grain {
  background: var(--page) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .14 -.04'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

**Dots instead of greys** (dithering) turn any photo into something printed, in two colours and a small file:

```js
const M = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function dither(img, ink, paper, width = 240) {
  const c = document.createElement('canvas');
  c.width = width; c.height = Math.round(width * img.naturalHeight / img.naturalWidth);
  const x = c.getContext('2d'); x.drawImage(img, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
  for (let i = 0, n = 0; i < p.length; i += 4, n++) {
    const light = (p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11) / 255;
    const limit = (M[(n % width) % 4 + (Math.floor(n / width) % 4) * 4] + .5) / 16;
    p.set([...(light > limit ? paper : ink), 255], i);
  }
  x.putImageData(d, 0, 0); return c;   // colours as [r, g, b]; show at whole multiples, image-rendering: pixelated
}
```

- It's a fashion too, and will date. It fits machines, music, archives, terminals; it doesn't fit a clinic.
- **Light has one place.** If the button is lit from above, so is the card, and the shadow falls down for both.
- A gradient earns its place when it's **something**: a sky, a heat, a fold in a sheet. Stripe's team built a tool with sliders for theirs
  and spent weeks on it. If you haven't, use one flat colour.
- Moving backgrounds: stop them off screen, and for people who asked for less motion. [Paper Shaders](https://shaders.paper.design) has good
  ones as parts.

## 9. Icons, drawn well

Choosing a set is in `icons.md`. When you must add one to it:

- **Same grid, line, ends and corners** as the set. Lucide: 24 by 24, 1 free at the edge, line 2, round ends, corners 2, or 1 on shapes under
  8, and 2 free between any two parts.
- **Key shapes**: a circle must be a bit bigger than a square to look the same size, and tall and flat shapes reach further in one direction.
- **Blur it beside its neighbours.** Darker or lighter than they are: wrong weight, usually too much detail.
- Centre by eye, not by box: a play triangle moves toward its point.
- **A word next to it.** Few are understood alone: home, print, search.

## 10. Charts as pictures

- Decide what it should show, then the chart: a change (line), a comparison (bars), parts of one thing (one stacked bar before any pie).
- Bars start at zero. A line may start higher; it needs every day in the data, or it draws one that never happened.
- Four or five faint lines at round values. Often none, if each bar carries its number.
- One colour speaks, the rest are grey. Two more only if each has a name at its line. Shapes as well as colours, so nobody is shut out.
- The whole column answers the pointer, not just the thin bar.

## 11. Empty screens and first days

- **Say which kind of empty it is**: nothing yet, nothing found, everything done, or not loaded. "No records" that turns into forty records
  two seconds later teaches people not to believe you.
- Then one sentence on what will be here, and the button that makes the first one. Example data to play with is better than a picture.
- A picture only when the moment is worth it: the very first day, or "all done". Small, one colour, from section 6.
- In a panel of a busy screen: one grey line of text.
- **Onboarding**: no slides before the app. People skip them and can't find them again. Teach a thing in the place where it's used.

## 12. Licences that surprise people

| Source | What it says |
|---|---|
| [unDraw](https://undraw.co/license) | free to use without credit, but **no** automated downloading or linking, no packs, no training. A script or an agent must not fetch them |
| [Remix Icon](https://remixicon.com) | its own licence since January 2026: free in products, **not** as a logo, not in a rival set |
| [Open Doodles](https://www.opendoodles.com) | calls itself open source and free; loose hand-drawn people. Seen a lot, so change them |
| Lucide, Iconoir | ISC, MIT: do what you like, keep the notice |
| A museum's picture | free picture, sometimes not a free photo of it. Read the line under each |

## 13. Check

Cover the logo: could this picture be on a competitor's page? Then it isn't yours yet. Then look at 390 px, in
dark mode, and with pictures off.
