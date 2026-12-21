# Composition: how a page is laid out

For websites, landing pages, docs and the first screen of an app. For panes inside an app see the layout ideas in `space.md`; for the order
of a site's sections, `websites.md`. The code was run in Chromium 160.

**What you'd do differently after reading it**: choose the page's shape from what's in it, and name that shape, before you place a single box.

**Contents**: 1 Getting an idea · 2 Twelve shapes · 3 The grid under it · 4 Edges · 5 Rhythm down the page · 6 Depth · 7 Narrow screens ·
8 The first five seconds · 9 First days in an app · 10 When it looks like everybody's

## 1. Getting an idea

A layout that starts as "hero, three cards, logos, prices" has no idea in it. One that has came from one of these:

1. **Lay out the content first, without boxes.** Real headline, real picture, real list, on an empty sheet. Push them until the relation is
   right, then draw the edges around what you have. Frank Chimero: build up from small arrangements, don't cut a page into regions.
2. **Ask what shape the content already has.** Is it a list, a sequence, a comparison, a place, one big number?
3. **Find the one thing only they can show**, and let everything else be small.
4. **Look outside the web.** Collect until there's a pattern: objects, packaging, signs, books of the subject. From other websites you get
   only websites.
5. **Three rough versions that differ in structure**, not in colour. If two have the same skeleton, one is missing.
6. **Go to an extreme or stay very quiet.** Slightly big, slightly off-centre and slightly coloured look like errors.

Write the idea in one sentence into the design file: "a ledger: every feature is a row". If you can't, there isn't one yet.

## 2. Twelve shapes

| | Looks like | Take it when | Not when | On a phone |
|---|---|---|---|---|
| **1 Statement** | one sentence, one button, the product cut off by the bottom edge | one product, one promise | you need three sentences to say what it is | the same, and it's the best one there |
| **2 Uneven halves** | 5 parts to 7, the text column narrow | words and picture matter differently | both halves want to win | picture second |
| **3 Index** | the page is a list of rows: name, one line, number or date | many equal things: works, features, posts | there are four of them | rows stay rows |
| **4 Essay with a margin** | one column, remarks and small pictures beside it | an argument to follow, docs, case studies | people only want to try it | remarks go under their paragraph |
| **5 Front page** | one lead, two seconds, many small, thin lines between columns | news, a lot that changes, different weights | all are equal | lead, then a list |
| **6 Poster** | type fills it. No picture | an event, a manifesto, a bold name | the product must be seen | set again, not shrunk |
| **7 Catalogue** | pictures of three sizes on one grid, captions small | things you choose by eye | the pictures are weak | two columns, one now and then full |
| **8 Spec sheet** | term left, value right, a drawing with measures | for people who compare and measure | the feeling sells it | term over value |
| **9 Fixed stage** | the picture stays, the text beside it moves and changes it | one thing in four or five steps | more than five, or people come back often | each step with its own picture |
| **10 Workshop** | the product runs in the page | it explains itself in ten seconds | it needs an account or a lesson | a cut-down one, or a film |
| **11 Labelled drawing** | one big drawing with lines and names, the text hangs on it | a machine, a place, a process | nothing has parts | drawing, then a numbered list |
| **12 Log** | newest first, dates in the margin | it's alive and people follow it | the last entry is from March | as it is |

Take one as the skeleton and at most one other for one section.

**Tiles of unequal size** (bento) are missing on purpose. They're right for one job: many products, each shown rather than told. Stripe first drew
all of it on one screen, one section after another, and an accordion; that one failed with users, because nobody opens what they don't know.
With four features and an icon in each, it's only cards again.

## 3. The grid under it

One grid that lets text, pictures and full-width bands share the same lines:

```css
.page { display: grid; grid-template-columns:
  [full-start] minmax(20px, 1fr) [wide-start] minmax(0, 140px) [text-start] min(40rem, 100% - 40px) [text-end]
  minmax(0, 140px) [wide-end] minmax(20px, 1fr) [full-end]; }
.page > * { grid-column: text; }
.page > .wide { grid-column: wide; }
.page > .full { grid-column: full; }
```

The text column is in `rem` (640 px at the usual 16) and the essay in `ch`, not in `px`: when the reader turns their text size up, the line
keeps about the same number of words instead of losing them (web.dev Learn Design, Rutter).

Remarks in the margin, written inside their paragraph (`<small class="note">`), that fall back into the text when there's no room:

```css
.essay { container-type: inline-size; }
.essay > div { max-width: 65ch; }
.note { display: block; font-size: .875rem; color: #6b6760; margin-block: .5rem; }
@container (width > 900px) {
  .note { float: inline-end; clear: inline-end; width: 220px; margin-block: .25rem 1rem; margin-inline-end: -260px; }
}
```

A front page, where size comes from the weight of the story:

```css
.front { display: grid; grid-template-columns: repeat(12, 1fr); gap: 32px 24px; }
.front > * { grid-column: span 3; }
.front > .lead { grid-column: span 6; grid-row: span 2; }
@media (width < 700px) { .front > *, .front > .lead { grid-column: 1 / -1; } }
```

**Don't change the order** of things with the grid. The keyboard and the screen reader still go through the HTML.

## 4. Edges

- **Two or three strong vertical lines** for the whole page, and everything stands on one of them. Moving a heading from the first line to the
  second is a design decision; 14 px off is an accident. Vary by **changing the line**, not by inventing one.
- **Balance isn't symmetry.** One small dark thing on the right holds a large pale one on the left. Symmetry is calm; asymmetry moves.
- Empty space is for something. All of it on one side says "look there"; the same everywhere says nothing.
- **What weighs.** Size, darkness, warm and saturated colour, texture, detail and faces, being higher or farther from the middle, packed
  density, and **empty space round a thing**: alone, a small thing weighs a lot. Colour weighs more than shape. Use the list both ways: to
  balance a page, and to quieten the frame (lighter, smaller, cooler, crowded together).
- **Three levels, not a slope.** One dominant thing (the way in, answering the first question), a few that are sub-dominant, and the rest
  subordinate. Make them distinct steps: each level more is less difference between neighbours, which is why four sizes are the most a tool
  needs (`type.md`). Rank the content first, then make the picture match. "Make the logo bigger" climbs until nothing stands out: to raise
  one thing, lower the others. Only the one dominant thing gets every kind of loud at once; everything else mixes, bigger but lighter, or
  bold but small.

## 5. Rhythm down the page

- Write one word beside each section: **loud, quiet, quiet, loud**. Equal sections, one after another at the same height, are the
  strongest sign of a template.
- Change **what kind** of thing it is, not only the background: a sentence alone, then a table, then a picture.
- One loud moment on a page, two on a long one.
- **Headings read alone must tell the story.** Read only those, top to bottom. Don't make the bold words the bad news: a skimmer who sees
  "trial and error" remembers that about you.
- Nothing important behind a tab, an arrow or a hover. Scrolling costs nothing; a click has to be worth it.
- Leave their scrolling alone. If a page has to say "scroll to explore", it has taken it away.

## 6. Depth

Three levels are enough: the ground, what lies on it, and one thing in front. Say it with the least that works, in this order: overlap, size,
a darker or lighter ground, an edge, a shadow. A heading that covers a corner of the picture gives more depth than any shadow, and grid does
it in a line: two children on the same cells.

## 7. Narrow screens

**Text gets taller as it gets narrower; pictures get shorter.** Side by side, one of them goes wrong at every width, and that's where the
layout has to change: at the width where yours breaks, not at the width of a phone somebody listed.

- Ask of each part: does it wrap, does it scroll sideways, does it get a new crop, or does it go? Everything stacked in one column is a
  decision to not decide.
- Check 390, 700, 1100 and 1600. The two in the middle are where nobody looked.

## 8. The first five seconds

Show it to somebody for five seconds, take it away, ask what it was. They should be able to say **what it is and whom it's for**.

- **One** headline. Two blocks of the same weight beside each other are two headlines, and people read neither.
- Words the customer uses. If only insiders understand it, test it on insiders, and be sure that's all who come.
- Movement takes the eye, so it must sit on the thing that matters. Moving sentences can't be read.
- One main button. Three choices are a question.
- No loader for a background, and no small grey text on black.

## 9. First days in an app

- The first screen is the **working screen**, nearly empty, with one obvious first move (`imagery.md` 11). Not a tour, not a stage.
- If something has to be asked, ask one thing per screen, large, and show at once what the answer changed.
- It may have more air and one bigger size than the rest of the app.
- Three questions for this screen and every other: **Where am I? What can I do here? Where can I go?**

## 10. When it looks like everybody's

Change one of these, whole. Colour alone won't do it.

1. The shape (section 2): the same content as an index or a spec sheet.
2. The scale: one thing four times larger, everything else one step smaller.
3. The axis: hang the page on a line at a third, not on the middle.
4. The material: photo, drawing, type alone, table.
5. What's left out. Remove the section every rival has, and see whether anybody would miss it.
