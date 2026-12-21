# The rest of a website

`memorable.md` is about the idea. This is about everything a good site also has to do, so that the idea isn't all there is. Read that one first; a page that
follows only this one comes out correct and plain. We know, we made three.

## What it has to say

Somebody who stays ten seconds must be able to answer four questions. How you answer is free; that you answer isn't.

1. **What is it, and for whom?** In words the visitor uses. The headline may play, the line under it may not.
2. **What do I get?** The real product, seen or tried. A tool that runs in the page beats a picture; a picture at its real size, cut off by the edge, beats a whole window
   shrunk until nothing can be read.
3. **Why should I believe it?** True things only: a number with its source, a before and after, the code, a name that said yes. If there are none yet, say what's true
   ("one person made this, it's new, here's what it can't do yet"). That's rarer than a testimonial, and nobody can copy it.
4. **What do I do now?** One action, in the same words each time. Price, system and size stand near it, not in the questions at the end.

## The skeleton everybody has

Centred headline with two buttons · grey logos · three cards with an icon each · a big number row · picture left, picture right · quotes in cards ·
three prices with the middle one raised · questions that fold · a last banner.

Nothing in it is wrong. In this order it's the page that everybody has, and readers skip through it. Keep the **information** visitors look for and break the skeleton in
one place, properly. Ways to do that, each from something that's there already:

- **Leave one out** that every rival has, and see if anybody misses it.
- **Join two.** The price list is the feature list. The questions are in the margin of what they're about.
- **Give one the shape of its content**: what comes in and out as a receipt, twelve features as an index, one long process as one drawing (`composition.md` has twelve shapes).
- **Let the idea speak it.** The same questions, asked by the thing on the first screen.

## Down the page

- Write one word beside each section before you build: **empty, packed, loud, quiet, picture**. Two the same in a row are one section too many.
- Space **between** sections isn't one number. A lot before something large, little between things that belong together.
- Not every section needs a heading, and not every heading stands on the left at 40 px.
- Read only the headings, top to bottom: do they tell the story?
- The last screen is the second most seen. Give it a picture, a sentence and the action.

## Pictures

- From the subject: photographed, drawn by hand in few shapes, or the product itself. Take colours **from** them.
- Not generated where a photo belongs, not strangers pointing at laptops. `imagery.md` has where to get which.
- Text on a photo: a dark gradient behind the text only.
- Objects round a centred heading can say what a playful site is about before a word is read: clear of the text, large ones low, small ones high, one fewer than you'd like,
  and each moves the way it would.

## Details

- Type: one very large size with `clamp()` or `cqw`, text 16 to 18, lines to 65 characters, `text-wrap: balance` on headings. A second typeface if the subject has one.
- On a phone the thing is set again, not shrunk: turned, cropped, or alone on its screen. Text in a shrunken window under 10 px is a mistake.
- Both themes if the product has both.
- Prices: small name, large price, what the next one adds, three at most.
- Shops: design with the worst photo; price and rating near the name; the total **in** the button.
- The 404, the confirmation and the empty basket speak in the same voice.
- Leave their scrolling alone. No gate, no "Enter", no counter to 100.

## Technical

- **Something to see within 2 seconds.** The first picture in the right size (`width`, `height`, `srcset`), the rest `loading="lazy"`; two font files at most, cut down.
- One small page: put CSS and script **inside** it. No flash, and no second file that can fail to load. A strict policy still works
  with hashes: `script-src 'sha256-…'`. If something else writes your policy and it only allows `'self'`, keep them as files beside the page.
- Without JavaScript the text and the still picture must be there. With reduced motion too.
- `<title>`, a description, an icon, and a picture for sharing: **the thing, large, with the name.** For many people that is the first screen.
- Tables on a phone: turn rows into blocks, or let the table alone scroll.
- Test in Chromium, Firefox and Safari's engine.

## Parts in the kit

`components/docs/site.md`: skip link, comparison switch, 60/30/10 bar, type table, habit table, figure grid, footer.
