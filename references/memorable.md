# A page people remember

For pages that have to win somebody: a landing page, a product site, a portfolio, an event. Not for tools; a tool that performs is in the way.

**Why this file exists.** We had three sites that broke no rule. No purple, no three cards, good contrast, honest words. Their owner called all three
plain, and he was right. In December 2026 we looked at about 50 sites, prize winners, runners-up and small ones, and compared. Our three had ideas, demos
and true facts. What they didn't have: **the idea, shown large, first, as something that isn't interface.** Taking out what's wrong leaves a clean page.
"A clean page" is what people say when they remember nothing.

**Contents**: 1 The order · 2 Collect · 3 The sentence · 4 How the page does it · 5 The grey-box gate · 6 Pace and ending · 7 Type, colour, voice ·
8 Motion last · 9 The checks · 10 The trap · 11 What nobody knows

## 1. The order

Subject → one sentence → three ways to do it → grey boxes or a rough drawing at every width → **gate** → fewer words → where it comes back → type and colour → voice → motion → checks.

Style is late on purpose. If you catch yourself choosing a font before you can say the sentence, go back. If the gate fails, change the **idea**, not the styling.

Write the steps into the design file as you go. The person who asked can stop you at the sentence for free; after the build it costs a day.

## 2. Collect, before looking at any website

From websites you get websites. Collect from the subject, ten minutes, real material only:

| Ask | A tide table, for example |
|---|---|
| What does it **do**? Ten verbs. Strike each one a competitor could use | rises, uncovers, strands, returns |
| What is it made of, called, shaped like? | mud, posts with marks, a boat lying on its side |
| What can't it do? The limit is often the look | it can't hurry |
| One true number, with its source | the water drops 6.1 m in six hours |
| What annoys people about it, or about its whole field? | tables of tiny figures you misread at 5 in the morning |
| Words its users really say | "have we got water?" |

A true fact from the subject beats an invented one. If you don't have the number, ask for it or leave it out; never make one up.

## 3. The sentence

"**The site where** ___." It needs a noun you can draw and a verb you can watch.

- *The site where penguins export pebbles. The site where scrolling is depth. The site where the terminal draws its own ghost.*
- "The dark one with nice type" isn't a sentence. Neither is "a clean page that explains the features".
- **Swap test**: put a competitor's name in. If it still works, go back to step 2.
- Look at your own headline. It often already promises something ("turns yellow", "people get lost") that the page then only explains. **Do the headline to
  the visitor.** An abstract headline has nothing to do: change it.

The sentence alone is copywriting. Half the forgettable pages we saw had a good one, in words only.

## 4. How the page does it

Two decisions: **what happens**, and **which thing carries it**.

A *thing* is an object, a creature, a place, a drawing, or letters used as a picture. An app window, a card, a chart, an icon, a gradient or a
row of logos is not one. That is the clearest gap between plain pages and remembered ones, and a page about software needs it most.

Write **three versions that differ in what happens**, a short paragraph each. Not three palettes. Then ask of each:

1. Would it be wrong on a competitor's page?
2. Is it clear without a word, and without pressing anything?
3. Can I make it well with what I have? One flat drawing done well beats a 3D scene done badly.
4. Can it do more than one job: opening, a mark between sections, a button, the last screen?

Worked examples, with where each fits and how each goes stale: `moments.md`. They're there to see how somebody got from a subject to a page. Don't pick from
them: picking is how the next sameness starts.

**When there's nothing to draw** (an API, a law office, a text tool): use its rule instead of its body. Something is counted, split, sorted, delayed,
corrected. Let the page be counted, split or corrected.

## 5. The grey-box gate

Draw the first screen **at rest**, in grey boxes and system type, at 1440 x 860 and at 390 x 800, then at 1024 x 768, 768 x 1024 and 1366 x 650: layouts made at two sizes
break between them. No colour, no motion. When the thing is a drawing, a rough drawing of it (two flat colours, the right outline) is the faster test than a grey box. Then look:

- **The thing is at least 30% of the screen's height**, and at least 45% of a phone's width.
- **The noun or verb of the headline is there to see**, in at least 5% of the area. Tiny and correct counts as absent: our yellow row was 1.1%.
- It is **already happening**. An empty box, a blank canvas or "press here to see" is not a first screen.
- It stands with motion off.

A miss needs a reason you can say aloud. "The idea is the scrolling itself" is one. "It's cleaner" isn't. Don't go on to colour until it passes.

Then **cut words** until the thing leads: about 40 on the first screen, without those inside a picture of the product.

## 6. Pace and ending

- **One dominant thing.** What stands round it may be silent or loud, that's taste, but nothing else may be as big.
- Write the page's **one rule** ("everything that needs you is yellow, nothing else is"; "every mark is a pencil line") and where it comes back. The best places
  are the dull ones: the buy button, a table, the 404, small print. Coming back makes a good idea a world. It makes a weak one boring.
- **Change the volume.** One screen nearly empty, one packed, one crop far too big. Sections of equal height, each with a 40 px heading on the left and
  something on the right, are the template, however well they're set.
- Ordinary sections may stay (questions, prices, team). Change **who is speaking** or what shape they have. Break the skeleton in one place, well, not everywhere a little.
- **End on something.** The opening, changed by what happened in between. Not two small paragraphs and a row of links.

## 7. Type, colour, voice

Now, and from the same source as the thing: the label on the bottle, the paint of the machine, the ink of the form. If the maker owns a typeface or a strong
colour, that may come first.

- Colour with a meaning must not be spent before it means it. If yellow is "needs you", the button beside it isn't yellow.
- Letters can be the thing. Then be extreme: the width of the screen, or taller than half of it.
- The voice goes down to buttons, errors and small print, or it's only a headline. A joke needs a hard fact beside it.

## 8. Motion last

- Ask what it **explains**. A thing that dissolves may dissolve. Text that wipes in on every block explains nothing.
- The concept picks the kind of movement: what floods, floods; what is typed, is typed; nothing else slides.
- **Never take the first values.** Put sliders on it, photograph a dozen settings (`scripts/film.mjs`), choose.
- One beginning. After it the page is still, or the visitor moves it.
- With reduced motion the last frame stands there, complete. Without script too.
- The visitor may take part, but the page works for those who don't. No gate, no "Enter".

## 9. The checks

`node scripts/first.mjs <address> <folder>` takes the pictures at both sizes, with motion and without, cuts the page in nine, counts the words and measures
the pace. **1 and 2 are the gate; the rest are warnings**, and good sites fail some.

**Two marks tell it what is what.** Both are plain attributes; leave them in, they do nothing in a browser.

| Mark | Put it on | Not on | Why |
|---|---|---|---|
| `data-thing` | the one idea's drawing, object or big word: the `svg`, `img` or `canvas` itself | the section, the hero or the window round it | its box is what checks 1, 3, 5, 7, 8, 9 and 10 measure. A wrapper is as big as the screen and passes everything |
| `data-product` | a picture of the product: a screenshot, a mock window, a code sample | the thing | the words inside it are the product's, not yours, so check 4 doesn't count them |

Mark one thing only: every `data-thing` counts as the thing, and words inside it aren't counted either. An app window marked `data-thing` passes check 1 and
tells you nothing; mark it `data-product`. If the headline isn't the first `h1`, put `data-headline` on it for check 11.

| | Check | How we know |
|---|---|---|
| **1** | The thing is 30% or more of the first screen's height | your eyes; the script gives the size of `data-thing` |
| **2** | The headline's noun or verb is there to see, 5% of the area or more | your eyes |
| 3 | The first screen's thing is back in the last third of the page, 20% high or more | your eyes, script |
| 4 | At most about 40 words on the first screen | script |
| 5 | A thing, 20% high or more, in a third of the nine pictures | your eyes |
| 6 | Emptiest and fullest of the nine differ by 0.30 or more | script |
| 7 | On a phone the thing is 45% of the width or more | script |
| 8 | Check 1 still holds with reduced motion, 2.5 s after opening | your eyes, script |
| 9 | The very last screen has one thing or word 20% high or more | your eyes |
| 10 | Checks 1 and 7 still hold at 1024 x 768, 768 x 1024, 1366 x 650 and 360 x 640, and nothing scrolls sideways | script, `at-*.png` |
| 11 | The headline, at 390 and 360 wide, breaks no word over two lines and stays on the screen | script; its size and lines are for your eyes |

**Don't mark an app window as the thing to get a pass.** The number then lies to you and to nobody else.

**What check 6 measures, and how far to trust it.** Each picture is cut in squares about 36 px wide; a square is *full* if it has detail in it or a colour
other than the picture's commonest one. The script photographs the whole page, every half screen, waits at each stop until two pictures in a row are
the same, and compares the fullest stop with the emptiest. So a large flat shape counts as full, and a grain over the whole ground makes every
square full and the spread small. It used to look at the nine pictures only, which left most of a long page out: on our own site, making the page
200 px longer moved that number between 0.27 and 0.48. Now the same page gives the same number run after run, but growing it by 300 px still moved
it from 0.45 to 0.54, because the fullest screen is one picture. Read a result near 0.30 as "about there", and look at the stops it names. A page
of about one screen has no pace to measure and gets "look". Something that loops never stands still; the script says how many stops that hit.

**Check 11 only catches what is certain**: a word broken over two lines (by `overflow-wrap: anywhere`, hyphens or a span per letter), a word off the screen,
a headline cut off, or a page the phone lays out wider than itself. Whether 31 px in three lines is still a headline is for your eyes. A headline that is
a picture or an `svg` is only reported.

Then the real one. Show the first screen to somebody for **three seconds**, take it away, ask what was on it. An agent that hasn't seen your work will do; give
it the picture and nothing else. "A clean page about software" is a fail, however few faults it has. So is a true answer about the wrong thing: if they
remember the ugly example and not you, give the good one the bigger place.

## 10. The trap

You can dodge every sign in `tells.md` and still make a page nobody remembers. We saw one: cream ground, terracotta, grid paper, pixel logo, arrows by hand,
three tilted cards. Nothing purple. Each decoration came from somewhere else and none from the product, and it failed every check above. **A new set of
decorations is not an idea.** Signs of it:

- you can name the style ("editorial", "brutalist", "warm paper") but not what the page does;
- the grain, the serif in italics, the grid lines or the little arrows would suit any page;
- there are five clever things and none is big.

And fashions, not to be copied from winners: loaders that count to 100, words that wipe in on every block, a dark page with a glowing app window, giant words
in the footer, 3D because one can. Prizes measure the first minute on a designer's fast computer. In the 16 score sheets we read, animation was nearly always
the highest mark and accessibility the lowest. Take the courage from winners, not the loading time, the phone page or the 12 px text.

The winners wear this year's generated looks too (`tells.md` §0). Among the sites of the day of 10 to 21 December 2026: Ethiack is near-black with one acid
green, mono labels and a fake console; Dwell opens with a loader that counts to 100 in a serif on cream; Superlogical has a purple-to-pink card. So "it won
a prize" doesn't mean "nobody would take it for generated".

**The same look can be earned.** The Fold (thefold.news, a site of the day on CSS Design Awards, 14 December 2026) is a full broadsheet: warm paper, hairline
rules, an edition number, a weather box, a headline at poster size. Its content is the history of print and the web, and its name is a newspaper word, so the
broadsheet is the idea, not a default; even its controls speak it ("PRINT a copy", "DAY edition"). On an API's site the same set would be look 3. It is a
studio's showcase, not a product, which makes it easier. The test is the one from section 3: put a competitor's name in it. A newspaper look fails that
test for nearly everybody, and passes it for a page about newspapers.

## 11. What nobody knows

- No visitor was asked. "Remembered" means that we thought so, and several of us had seen the same pictures.
- **Failing 1 and 2 predicts plain. Passing them doesn't prove anything**: two average sites passed.
- 30%, 40 words and 0.30 fit the pages we looked at. They're where to start, not laws. 0.30 was fitted on nine pictures; on the whole page the spread can
  only be as large or larger, so it is a little easier to pass than it was.
- Nothing here says that such a page sells more. It must still say what the thing is, for whom, what it costs and what to press (`websites.md`).
- Mostly western sites in English. Nothing was learned about Arabic pages.
