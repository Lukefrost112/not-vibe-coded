# Checking: measure, look, use

Three different things. Each finds what the others can't.

## 1. Measure

`scripts/look.mjs` opens every state you list, takes its picture and reports: text that is too faint (on the real surface, with
transparent layers), sizes and weights in use, the steps between surfaces, sideways scrolling, targets under 24 px, buttons without a
name, names cut short, and everything the page complained about.

```bash
PLAYWRIGHT_FROM=<a project that has playwright> node scripts/look.mjs plan.mjs shots/
```

No Playwright yet: `npm i -D playwright && npx playwright install chromium` in any folder, and point `PLAYWRIGHT_FROM` there. If it
doesn't find a browser, set `CHROMIUM` to one. (The script looks for an already downloaded one only on Linux.)

The plan (`scripts/example.plan.mjs`) is a list of `{ name, url, width, height, scale, theme, do }`. In `do`, use the page like a person
and throw when something is wrong. Cover:

- every state in `states.md`, dark and light;
- 1440x900, 1000x680, 800x600, 390x844 if phones matter, 480 px high;
- right-to-left text, a very long name, nothing, far too much.

**What the report means**

| It says | Do |
|---|---|
| faint text 3.9 "12m" | change the colour, not the opacity |
| five text sizes | find the one with few letters; it's usually an accident |
| surface steps 1.04 | people will see one grey. Go to 1.1 or more |
| small target | enlarge the button, not the icon |
| cut short | fine for names, if the full text is in a tip |
| STOPPED | the plan couldn't do what a person would do. Look at the picture it left |

Also `impeccable detect <url>` (skill `impeccable`) for known patterns. On source files alone it skips the rules that need a drawn page.

### Motion: film it

A picture of a page can't show a bad animation, and by eye it's over before you see it. `scripts/film.mjs` stops each motion at its start, a third, two thirds and its
end, and puts the four pictures in one strip.

```bash
PLAYWRIGHT_FROM=<a project that has playwright> node scripts/film.mjs film.plan.mjs film/
```

A plan entry has `do` (get the page ready) and `move` (the one press that starts it), and `clip` to photograph one part; `components/film.plan.mjs` is a full one.
**Motion when the page opens** needs `load: true` and no `move`: the camera is then on before the first frame and holds each animation at zero as it starts.
Without it the script waits for the opening to end and films only what a press starts. It sees CSS animations, transitions and the Web Animations API
(Motion uses it). It doesn't see what a script draws frame by frame (GSAP by default, `requestAnimationFrame`, canvas, WebGL), SVG `<animate>`, motion tied to
scrolling, or what starts more than a second after the rest. For those, record the screen. It
also lists how long each part moves, with which curve, what makes the browser lay the page out again, what never ends, and whether more than three kinds
of thing share one entrance. Then it does everything again with "less motion" on and names what still travels.

What never ends (dots, a spinner) gets three more looks: is its last picture its first, does it slow down at the turns, and does it go on where it was when
the thing is drawn anew? Ours jumped at each new step, because each new set of dots began at zero. `animation.startTime = 0` on all of them ties them to the
page's own clock, and negative delays keep the later ones from standing still at first.

**Also look at the page as large as a maximised window** (say 1700 x 1070 at 1.5). A wrapper added for an animation broke a `.parent > .child` rule, and the text ran
across the whole window. No picture at 1180 px showed it; the person did, within minutes.

Look in the strips for: two texts through each other, something that starts from the wrong side, a corner that changes its shape, a tip that opens over
the content. Ours showed the last one at once, and nobody had noticed it.

### Two projects: do they look related?

The skill has no house style, so two things made with it shouldn't look like one maker's. Check it, and check a new one against the last:

```bash
PLAYWRIGHT_FROM=<a project that has playwright> node scripts/related.mjs <first address> <second address> related/
```

It compares the first screens at 1440: the ground and the accent (in OKLCH, so "the same cream" is caught even when the hex differs), the headline's font,
size, place and any italic part, the text font, and the commonest corner. It prints how many of the eight they share and which parts of this year's five
looks (`tells.md` §0) each one wears, and saves both side by side. Anything inside `data-product` is left out of every count: it's a picture of another page,
like the "as an AI makes it" sheet on our own site, which the first version counted as ours. Our site against a page made in the paper look: 1 of 8
shared; the second wore all three parts of paper and four of the chrome, ours one (hairline rules). Each part alone proves nothing. Four or more shared is where to ask why: our guess, not a measured line. Then cover the words in `side-by-side.png` and ask whether somebody would
guess the same maker: the numbers miss layout, drawing style and voice, which is where two pages most often turn out alike.

## 2. Look

Open **every** picture. Not a sheet of thumbnails: each one at full size. Then:

1. Squint. What stands out? Is it the most important thing?
2. Count accents, sizes, weights, boxes, icons. Cut until each has a reason.
3. Read all words aloud. Remove what the screen already says.
4. Follow the edges with a ruler.
5. Compare with the version before. Is it really better, or only different?

Things that passed every measurement and were wrong when we looked: a card placed at the wrong end of a stack, answers that wrapped
unevenly, greys that looked like a swamp, an icon that looked like somebody's logo.

## 3. Use

- Do the main job with the mouse only, then with the keyboard only. **Click** Send as well as pressing Enter.
- Do it twice, fast. Press the button twice.
- Change the window's size while something is open.
- Change the system theme while it runs.
- On the **real** system and browser of the owner. A site that was right in Chromium came out bare in the owner's Firefox-based browser:
  the stylesheet never arrived there, and we never found out why. We then put the styles inside the page, so there is no second file
  to lose.
- Give it to somebody and say nothing. Where you want to say "no, over there" is the fault.
- **Look under the polish.** Generated pages are tidy on top and broken in the basics, so check these by hand (Chris Coyier found them in
  pages made with Claude Code, May 2026): links to `#section` that break on every other page; a logo that links to `#`; labels not tied to
  their inputs (click the label: does the field get the cursor?); lists built from `div`s; a whole card wrapped in one link round other buttons
  (`patterns.md` §19).
- **Don't trust what the generator says it did.** Its explanation ("the button is disabled while it sends") is a claim. Render it and press it.

## Testing without disturbing anyone

- On a headless browser or a hidden desktop. Never open windows on a screen somebody is working on, and never take their mouse
  without asking.
- Firefox family: `firefox --headless --no-remote --profile <empty folder> --screenshot out.png <url>`.
- Only made-up data in pictures. Read them once more for names, paths and addresses before they leave the computer.

## Before you say it's done

- [ ] every state, dark and light, looked at
- [ ] measured: nothing faint, no extra sizes
- [ ] main job by mouse, and by keyboard
- [ ] smallest window, largest window
- [ ] long name, nothing, too much
- [ ] no console messages
- [ ] the owner's own browser and screen
- [ ] the design file says what is now true
