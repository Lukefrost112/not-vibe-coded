# Critique: looking at a screen and saying what's wrong

The short round is `tells.md` 8, the measured one is `checking.md`. This is the one in between: how to look, in which order, and how to say
it so that somebody can act on it.

**What you'd do differently after reading it**: say what you see and why it matters **before** you say what to change, and fix the biggest
thing before the easiest.

**Contents**: 1 Before you look · 2 The order · 3 How to say it · 4 From symptom to cause · 5 Judging your own work · 6 With other people

## 1. Before you look

Three lines, or it's only taste: **who** uses it and when, **what** they came for, **what can't change**. Then a picture at real size,
with real content, in the state people meet most. Not the empty beauty shot.

## 2. The order

Go from far to near and don't go back. Most time is lost by starting at step 7.

| | Look | Ask |
|---|---|---|
| 1 | Five seconds, then away | What was it? What did I see first? |
| 2 | Three questions | Where am I, what can I do, where can I go? |
| 3 | Blurred | What's left? Is that the most important thing? How many groups? |
| 4 | Without colour | Is the rank still there? |
| 5 | The parts | Does each earn its place? What if it were gone? |
| 6 | Space and edges | Do things that belong together stand together? How many left edges? |
| 7 | Type | How many sizes and weights? Can I read the longest paragraph gladly? |
| 8 | Colour and pictures | What does each colour mean? Could a rival use this picture? |
| 9 | Under a hand | Press, hover, tab, wait, go wrong |
| 10 | Broken on purpose | Long name, none, one, a thousand, 390 px, 200 %, dark, Arabic |

Steps 3 and 4 as pictures, with any browser you drive by script:

```js
await page.addStyleTag({ content: 'html { filter: blur(10px) }' });        // then 20px; the last thing you still see is the loudest
await page.screenshot({ path: 'blur.png' });
await page.addStyleTag({ content: 'html { filter: grayscale(1) !important }' });
await page.screenshot({ path: 'grey.png' });
```

What usually comes out: the empty search box is the loudest thing on the page, because it's white on dark; the button melts into the photo;
there are nine groups where you thought three.

**Stop after step 5 if it failed.** With a wrong hierarchy, the spacing of the chips doesn't matter yet.

## 3. How to say it

One finding, four parts:

> **What**: the price and the seller's name have the same size and weight.
> **Why it matters**: people compare prices first, and here they must read every line to find one.
> **How bad**: slows everybody, every time.
> **Try**: price 600, name in the quiet colour, same size.

- **See, then judge, then propose.** "Cluttered", "off" and "pop" are none of the three. Keep going until you can point: *which* thing,
  *against* what.
- Tie it to what they came for, or to a rule with a name. If it's taste, say "taste", and offer it once.
- **The proposal is an example.** The finding is what counts; the person who made it may have a better cure.
- Say what works as exactly, so it isn't lost.
- **At most five**, worst first: can't do it, does the wrong thing, slows down, looks careless, taste. Thirty equal remarks are none.

## 4. From symptom to cause

People say the symptom. Don't fix that word; find the cause.

| They say | Look at, in this order |
|---|---|
| "It's cluttered" | too many things equally loud; then too many edges; then boxes in boxes. Space comes last |
| "It's boring" | everything the same size; no picture or word of its own; no answer under the pointer. Not "add colour" |
| "It looks cheap" | bad alignment, mixed icons, shadows from nowhere, a poor font, grey text on colour |
| "It looks like AI" | `tells.md`, and the shape of the page: `composition.md` 2 |
| "Something's off" | nearly equal: 14 beside 16, 7 px beside 8, two greys, a picture almost lined up |
| "The padding's wrong" | the empty space inside the text line (`css-now.md` 11), or a round corner that eats the edge |
| "It's heavy" | lines and fills that do the same job twice |
| "I can't find it" | not size: place, word, or something louder next to it |
| "Make it pop" | something else must become quieter first |

## 5. Judging your own work

You know what you meant, so you see it. A model has the same fault, worse: asked "is this good?", it says yes. A designer at Linear stopped
using AI for critique because it wanted to affirm, not to provoke.

- **Look at the picture, not at the code**, and after a break, or in a fresh session that has only the picture and the three lines of section 1.
- **Ask for the case against it**: "You're the customer who left. Why?" "Name the three things a good designer would change first." Not "any
  feedback?"
- Put it **between two good ones** of the same kind, at the same size. Then say what they have that yours hasn't, in nouns.

**Learning to see**: keep pictures of what stops you, and write under each **why**, in one line with a noun in it. "Nice" doesn't count.
After fifty you have your own rules.

## 6. With other people

- **Say which kind it is.** A critique makes it better and decides nothing. A review says yes or no. Mixing them makes people defend.
- Who shows it opens with the goal and what sort of remark helps now. "The order of the page; not the colours yet."
- Everybody says one thing before anybody says two, and the loudest person last.
- One person writes down **questions and findings**, not orders. The maker decides afterwards, and says what was not taken and why.
- Walk through the real product together now and then: things that were good when they shipped drift apart.
