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

## Sites worth studying

Looked at on 22 December 2026, first screen at 1440 only, so what they do further down isn't known here. Product companies more than galleries: the
galleries are mostly designers showing designers (16 of the 18 Codrops case studies of late 2026 were portfolios, agencies or art pieces; our count).

| Site | What it shows large | What to take |
|---|---|---|
| teenage.engineering | navigation drawn in the line style of its own products; in December an advent calendar of embossed objects. Its own typeface | no hero, no headline, no button, and nobody takes it for anyone else: the maker's objects are the interface |
| stripe.com | one small line over the headline, "Global GDP running on Stripe", with a percentage that keeps counting up | one true number, small and moving, beats four number cards. A licensed face (Söhne), not Inter |
| diabrowser.com | the name in a white display serif a third of the screen tall, over a blurred light, the app window over its feet | a serif without cream, italics or orange: the tell is the set, not the serif |
| thefold.news | a front page: edition, weather, hairlines, a poster-size headline | the broadsheet earned by the subject (`memorable.md` §10); the voice reaches the controls |
| family.co | drawn creatures and objects (coins, a heart, a cat, a lock) on both sides of a centred headline | "objects round a centred heading", above, done well: large ones low, small ones high, all clear of the text |
| mymind.com | a two-line serif headline with the things you'd save as small coloured tags inside the sentence | words used as the picture. The glow behind it is the weak part |
| resend.com | one black, textured cube lit from one side, a serif headline on near-black | near-black and serif, and still not the default: one lit object, one light |
| vercel.com | the logo, alone, as the only picture | the mark is the thing; the company draws its own type family |

Not models: ethiack.com (near-black, one acid green, mono, a fake console: 2026 look 2 almost exactly) and dwell.au (a loader to 100% in a serif on cream),
both sites of the day in December. tinsly.co shows the cost of courage: hundreds of falling shapes half hide the headline. linear.app now leads with its
dark app window, against `memorable.md` §4: one site, so a question, not a new rule. For apps rather than sites, the Apple Design Awards give one reason
for each winner (developer.apple.com/design/awards).

## Parts in the kit

`components/docs/site.md`: skip link, comparison switch, 60/30/10 bar, type table, habit table, figure grid, footer.
