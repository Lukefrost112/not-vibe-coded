# The tells, by name

Knowing the name is half the fix: "remove the eyebrow" works, "make it nicer" doesn't. One of these alone proves nothing. Five
together say that nobody decided anything. The full list with numbers, and a scanner that finds them: `slop-list.md`.

## Contents
0. The default look moves · 1. Colour · 2. Type and words · 3. Boxes and lines · 4. Layout · 5. Icons and people · 6. Behaviour ·
7. Motion · 8. A quick review · 9. What a fix looks like

## 0. The default look moves

Models copy what was everywhere when they learned, and people who avoid one default make the next one. So "the AI look" changes
every year or so, and a page can dodge last year's and wear this year's. Check against the current one, not the famous one.

- **2024–2025: purple.** A purple-to-blue gradient on white or black, gradient letters, Inter, an emoji per heading, three cards.
- **2026: paper.** A warm cream or off-white page, a serif headline with **one word in italic orange or terracotta**, small uppercase
  monospace labels over each section, sections numbered 01, 02, 03, a rust accent. Still with the pill over the headline and the
  three cards with an icon on top. People reached for it to get away from purple, and in tests a model picks it unasked and keeps
  parts of it after "make it less generic". Written about by Build to Launch, Codex Design, ProWebsiteTemplates and others in 2026:
  consistent impressions, not measurements.

Each part is in the tables below on its own. Three or more of one year's set on a page is that year's look.

## 1. Colour

| Tell | Instead |
|---|---|
| **Purple or indigo**, purple-to-blue gradient (the 2024 look) | a palette from the subject, with a job for each colour |
| **Cream paper with a rust or terracotta accent**, by reflex (the 2026 look) | a ground and an accent from the subject |
| **Gradient text** | weight or size |
| **Random lights**: glows, blurred blobs, aurora | flat colour; depth from surfaces |
| **Neon on black**, five accents at full strength | one accent; the rest neutral |
| **Navy with a gradient** for "technical" | the colour of the actual thing |
| Library grey, untouched | a grey with a little of your hue |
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
