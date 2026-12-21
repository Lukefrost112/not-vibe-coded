# The tells, by name

Knowing the name is half the fix: "remove the eyebrow" works, "make it nicer" doesn't. One of these alone proves nothing. Five
together say that nobody decided anything. The full list with numbers, and a scanner that finds them: `slop-list.md`.

## Contents
0. The default look moves · 1. Colour · 2. Type and words · 3. Boxes and lines · 4. Layout · 5. Icons and people · 6. Behaviour ·
7. Motion · 8. A quick review · 9. What a fix looks like

## 0. The default look moves

Models copy what was everywhere when they learned, and people who avoid one default make the next one. So "the AI look" changes
every year or so, and a page can dodge last year's and wear this year's. Check against the current ones, not the famous one.

- **2024–2025: purple.** A purple-to-blue gradient on white or black, gradient letters, Inter, an emoji per heading, three cards.
  Famous, and smaller than its fame: across the web, purple and Tailwind's indigo-500 rose from almost nothing to about 0.5% of
  pages by the end of 2025, and the people who measured it put that down mostly to Tailwind spreading, not to AI (Web Almanac 2025).
  It was a framework's default that models copied.
- **2026: several looks at once.** Not one. In September the makers of Claude listed where generated pages cluster "right now". The
  first and the chrome are what writers described during the year (Kyle Chayka in June, Nick Heer, Chris Coyier); the second and third
  rest on that list, and a newsletter called them the "second wave":
  1. **Paper.** A warm cream page (about `#F4F1EA`), a high-contrast serif headline with **one word in italic orange or
     terracotta**, a rust or clay accent (about `#D97757`), sometimes a ticker of words running across. In tests a model picks it
     unasked and keeps parts of it after "make it less generic".
  2. **Dark signal.** Near-black with **one bright acid green or vermilion**. The winner that wears it (below) adds mono labels and a fake console.
  3. **Broadsheet.** Hairline rules, no rounded corners, dense columns like a newspaper's.
  4. **The card kit.** The page cut into identical rounded cards, one radius on everything, the same soft grey shadow under each,
     a gradient wash behind.
  5. **Template chrome**, on top of any of them: small tracked capitals over every heading; meta strings joined with middle dots
     ("Guide · 4 min · Design"); labels built as "SPEED — for teams" with a spaced dash; a near-black like `#111` standing in for
     black whatever the palette; mono for small labels; "→" stuck on the end of every link and button.

  The second and the third are where people go when told to avoid cream, so dodging one lands in another. And the studios wear them
  too: three of the award winners of December 2026 are close to looks 1, 2 and the purple one (`memorable.md` §10). Copying winners
  doesn't get you out.

**Each part alone proves nothing.** Every one is right for some brief: a paper about print can be a broadsheet, a terminal tool can
be dark with one green (`memorable.md` §10 has a page that earned its look). What says "nobody chose this" is a set that has nothing
to do with the subject. Three or more parts of one look, or the chrome on a page that never asked for it, is that look. Sources and
how they were read: `sources.md`, fifth round.

Each part is in the tables below on its own.

## 1. Colour

| Tell | Instead |
|---|---|
| **Purple or indigo**, purple-to-blue gradient (the 2024 look) | a palette from the subject, with a job for each colour |
| **Cream paper with a rust or terracotta accent**, by reflex (2026, look 1) | a ground and an accent from the subject |
| **Near-black with one acid green or vermilion**, by reflex (2026, look 2) | the same: a dark ground is fine when the subject is |
| **Gradient text** | weight or size |
| **Random lights**: glows, blurred blobs, aurora | flat colour; depth from surfaces |
| **Neon on black**, five accents at full strength | one accent; the rest neutral |
| **Navy with a gradient** for "technical" | the colour of the actual thing |
| Library grey, untouched | a grey with a little of your hue |
| **`#111` for black on every project** (2026 chrome) | the darkest step of your own palette, leaning to its hue (`colour.md` §3) |
| Dark mode made by inverting | `colour.md`, section 5 |

## 2. Type and words

| Tell | Instead |
|---|---|
| **Inter** (or Geist, Roboto, Space Grotesk) by reflex | decide. It's the strongest single change |
| **One word of the headline** in italic serif or in the accent | a better headline |
| **Eyebrow**: small capitals over a heading | delete it |
| Every Word With A Capital | sentence case |
| **A line under each heading that explains the heading** | delete it |
| "Seamlessly manage your workflow" | say what happens |
| **Section numbers** 01, 02, 03 | only if the order means something |
| Monospace for a "technical" feeling | only for code and things in columns |
| **Meta strings with middle dots** under every title: "Guide · 4 min · Design" | the one fact the reader uses, in words. A dot between two facts, now and then, is punctuation (these files use it in their contents lines); the tell is the string on every card |
| **"WORD — fragment" labels**: "SPEED — for teams" | a heading that says the thing |
| **"→" on the end of every link and button** | the words; an arrow only where you're sent on, to the next step or away |
| Dashes in every sentence, three-word slogans | write like you speak |
| Six sizes, 1 px apart | three |

## 3. Boxes and lines

| Tell | Instead |
|---|---|
| **Cards in cards** | space, then a surface, then a hairline |
| **Coloured stripe down the side** of a card or row | change its surface |
| The **uneven border** on a selected item | a filled surface with the same room on all sides |
| Same radius, padding and height everywhere | the main thing is bigger, closer, heavier |
| Hairline **and** wide shadow on one card | one of them |
| **Broadsheet**: hairlines, no radius, newspaper columns, on something that isn't news (2026, look 3) | the shape of your own content (`composition.md`) |
| Dark dividers, full width | space; a soft line only where things would merge |
| **Pills** for everything: tags, buttons, filters | rectangles with your radius; pills for tags only |
| Shadow on everything | only on what floats |
| A grid or dots behind it all | nothing, unless it's a map or a drawing |

## 4. Layout

| Tell | Instead |
|---|---|
| **Four big numbers in a row** | one number, where it's used; or a chart that answers a question |
| The same fact in three places | the place nearest to where it's used |
| **Three equal cards**: icon, heading, two lines | a list, a table, or one real example |
| Centred everything | left; centre only something short and alone |
| **Everything visible at once**: form, table, filter, export | what this step needs |
| The landing page in the known order | `websites.md` |
| A card that does nothing | remove it |
| Sidebar with ten places for three pages | three places |

## 5. Icons and people

| Tell | Instead |
|---|---|
| **Emoji as icons** | one drawn set |
| An icon before every label | only where it's faster than the word |
| Icon on a coloured rounded square | the icon |
| Filled and outlined mixed | one; filled means selected |
| **Initials in a gradient circle** | the name |
| **Status dot** nobody can explain | a word, or nothing |
| "Active" on every row | show the exception |
| ✨ for anything with AI | a word for what it does |

## 6. Behaviour

| Tell | Instead |
|---|---|
| Buttons that do nothing | remove, or make them work |
| Only the good state | `states.md` |
| A spinner as the only loading state | the shape of what's coming, or words |
| **Pop-up for everything** | beside, or in place |
| Every button shouts | one main button per screen |
| Dialog for "Saved!" | the button says it |
| Placeholder as the only label | a label |
| Hover changes everywhere alike | by kind: rows get a surface, links an underline |
| Breaks at 900 px or with a long name | try it |

## 7. Motion

| Tell | Instead |
|---|---|
| **Everything fades up** while you scroll | one moment, or none |
| Cards that lift on hover and do nothing | no movement where there's no action |
| Counting numbers that aren't news | just the number |
| Bounces in a tool | a short ease-out |
| **The same entrance on everything**: menu, dialog, card and message all rise 8 px in 200 ms | each kind its own way: a menu grows, a drawer slides, a row makes room |
| A dot that pulses for ever, meaning nothing | a sign of work only while there is work, with words next to it |
| Everything grows on hover, even what can't be pressed | colour on hover, 97% while pressed, and only on buttons |
| Blur on every entrance | none; 2 px where a rough change needs hiding |
| Rows that come in one after another, each time you open the list | they are there |
| Headings and text that arrive | text is there: people came to read |
| Words that fade in one by one | text in an even flow, whole words |
| A shining band over "Thinking…" | what is being done, and for how long |

## 8. A quick review

1. **Squint.** What stands out? Is it what matters most?
2. **Count** accents, sizes, weights, boxes, icons. Cut until each has a reason.
3. **Read it aloud.** Remove what the screen already says.
4. **Edges.** Do the left edges line up? Is the room inside a box even?
5. **Break it.** Keyboard only; a very long name; nothing in it; a small window.
6. **Whose is it?** Cover the name. Could this be any app?

## 9. What a fix looks like

> Session list with a purple stripe on the active row, initials in gradient circles, an "Active" pill, "Welcome back!" on top and
> three number cards.

Wrong order: change purple to green. Right order:

1. What's the job? *See which session needs me.* So waiting sessions go to the top, in the accent. Nothing else gets the accent.
2. Delete: the greeting, the circles, the pills, the numbers, the line explaining the list.
3. The active row: a surface instead of a stripe.
4. One line for the name, one for what it's doing and since when.
5. Then font, colours and corners.

The website shows exactly this, with a switch: <https://lukefrost112.github.io/not-vibe-coded/>.
