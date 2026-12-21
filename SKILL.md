---
name: not-vibe-coded
description: How to design a website or app that looks made by a designer, not by an AI ("vibe coded", "AI slop", "generic", "plain", "looks like shadcn"), and that people remember. For landing pages and portfolios, a method from the subject to one idea shown large and a signature moment (drawing, animation, film, interaction), with a gate on the first screen. For apps and tools, rules and numbers for layout, colour, type, space, dark mode, states, words, motion, desktop, phone, accessibility, Arabic and icons. Use it for any new UI, redesign, landing page, component, icon, animation or "samples", and whenever a screen or site looks bad, basic, cheap, boring, plain, static, cluttered, forgettable or AI-made, even if no design word is used. Also before building a button, dialog, menu, toast, table, date picker, form, chat, sidebar or command palette by hand, and before adding any animation. Scripts photograph and measure first screens, states and animations.
---

# Not vibe coded

How we make things that look designed. It comes from talks, articles and guidelines (each listed, with how it was read), about 50 sites looked at and compared,
one app built all the way, and everything its owners corrected on the way.

**Why generated work looks alike.** Asked for "a nice page", a model gives the average of every page it has seen. Its tells are only the
symptoms, and they move: purple gradients and emoji until 2025; in 2026 several looks at once, from cream paper with one orange italic word to near-black with one acid green, with the same chrome on each (`references/tells.md` §0).
Taking them out cures half of it: you get a clean page that nobody remembers. The other half is an **idea that comes from this subject and no other**,
and the courage to show it large. This skill gives you ways to find one, tools to build it and checks that tell you when you haven't. It has no house style: if
two projects come out looking related, something went wrong (`scripts/related.mjs` compares two, `references/checking.md`).

## First: which of the two is it?

| | A page that must **win** somebody | A tool somebody **uses** |
|---|---|---|
| For example | landing page, product site, portfolio, event, a shop's front | app, dashboard, settings, editor, admin, docs |
| Good means | they stay, get it, and could tell a friend about it tomorrow | they finish, and hardly notice the design |
| So | one idea, large, on the first screen; everything else serves it | the frame is quiet, the content isn't; every state is right |
| The usual failure | correct and plain | decorated and unclear |
| Go to | **section A**, then `references/memorable.md` | **section B** |

The site of a tool is the first kind. The tool is the second. Rules from one column spoil the other: a landing page run as a quiet tool is forgettable, a tool with
a signature moment in every panel is tiring.

## A. A page that must win somebody

Read `references/memorable.md` before you lay out anything. In short:

1. **Collect from the subject**, not from websites: what it does (ten verbs), what it's made of, what it can't do, one true number, what annoys people, their words.
2. **Say it in one sentence**: "the site where ___", with a noun you can draw and a verb you can watch. Put a competitor's name in it. If it still works, go back.
3. **Three ways to do it that differ in what happens**, not in colour. Choose the *thing* that carries it: an object, a creature, a place, a drawing, letters
   as a picture. An app window, a card, a chart or a gradient isn't one.
4. **Grey boxes, or a rough drawing of the thing, first screen at rest, at 1440, 390 and the widths between. This is the gate**: the thing is 30% of the height or more, and what the headline says is there to
   see, already happening. If it fails, change the idea, not the styling.
5. **Cut words** until the thing leads. About 40 on the first screen.
6. **Decide where it comes back**, where the page is nearly empty, where it's full, and what the last screen is.
7. **Now** type and colour, from the same source as the thing. Then the voice, down to the buttons. **Motion last**, and only what explains something.
8. **Check** with `scripts/first.mjs` (it also photographs 1024, 768, a short laptop window and a small phone) and three seconds of somebody else's eyes.

If the thing is a drawing, `references/drawing.md`: outline first, few shapes, flat colour, a different crop for each width.

`references/moments.md` shows how sixteen sites got from subject to page, what each kind of moment costs, and the code that's easy to get wrong. They're worked examples,
not a menu. `references/websites.md` has the rest of such a page: what it must say, prices, proof, speed.

**Avoiding every sign of AI is not an idea.** A page that dodges one of this year's looks usually lands in another (out of cream paper, into near-black with one acid green or a broadsheet of hairlines), and either way it is forgettable.

When the owner chooses, show **two or three first screens that differ in what happens**, with the sentence under each and your own pick.

## B. A tool somebody uses

Sections 1 to 6 below. Quiet, exact, every state there. One standout moment at most, and in the place where the person's own work happens.

## Where to start

| You were asked for | Do this | Read |
|---|---|---|
| a website or landing page, or "it's plain", "it isn't memorable" | section A | `references/memorable.md`, `references/moments.md`, `references/websites.md` |
| a new app, or "it looks bad, redo it" | samples first, then one look finished in every state | `references/process.md`, `references/looks.md` |
| one screen or component | section 1 in five lines, then build | the topic's file; `components/README.md` if it's React |
| "it looks AI and I can't say why" | the named tells, then the list of 62 with its scanner | `references/tells.md`, `references/slop-list.md` |
| the layout of a page | choose its shape from what's in it | `references/composition.md` |
| "what do you think of this?", a review | say what you see before what to change; the biggest thing first | `references/critique.md` |
| pictures, illustration, texture | first something only this product could show | `references/imagery.md` |
| drawing the thing (SVG): a flower, a tool, a creature | outline first, one shape repeated, a crop per width | `references/drawing.md` |
| an effect, or something that needs a library or a script | often it's a few lines of CSS now | `references/css-now.md`, `references/moments.md` 3 and 4 |
| dark mode | design it, don't invert | `references/colour.md` |
| "it feels static", or anything that should move | answer presses first, then origin, then order | `references/motion.md` |
| "it looks fine but I can't see what runs / find it / it keeps asking / it feels off" | how it behaves is its own skill | `ux-that-works` |
| an icon or a logo | ten options at real sizes, let the owner point | `references/icons.md` |
| a check before showing it | measure, then look | `references/checking.md` |
| a data grid, form, date, tree, notification or AI part | its entry: when, when not, traps | `references/patterns.md` |
| colours for a new project | from the subject first; or generate and measure your own | `references/colour.md`, `references/palettes.md` |

Read only what the task needs: each file stands alone. When a project has its own design rules, those win; say so where they disagree with these.

## 1. Decide first, in writing

A short design file in the project, read before every screen. One line each (for a page that must win somebody, start it with the sentence, the thing and the one rule from section A):

- **Job**: who uses it, for what, and the first thing they must see.
- **Layout idea**, in one sentence and without naming a library. The layout carries more of the look than the components do.
- **Genre**: quiet tool, character, atmosphere, data, or loud. One. Tools are quiet.
- **Colours**: 60 / 30 / 10, each with its job.
- **Type**: one family, its sizes, its two weights. One icon set.
- **The one standout moment**, taken from what this thing does. One: ten of them are the next AI look.
- **Libraries**: one foundation and a few specialists.

If you can't fill a line, ask the owner or show two options. Don't fill it with a default.

## 2. The numbers

| What | Number | Why |
|---|---|---|
| Colour shares | about 60 neutral, 30 second surface, at most 10 accent | the accent only works if it's rare. It means "do this" or "this needs you", nothing else |
| Type | at most 4 sizes, 2 weights, in a tool | rank comes from weight and a quieter colour before it comes from a new size. On a page that must win somebody, a display size or two on top is fine; letters that are the picture don't count |
| Line height | 1.1 to 1.3 for headings, 0.95 to 1.1 for display; 1.4 to 1.6 for text | more for long lines and fonts with a big x-height, less in a narrow column: the eye's way back to the next line is longer on a long one |
| Space | steps of 4 or 8; unrelated things twice as far apart as related ones | distance is the grouping. A heading is nearer to its own text |
| Text contrast | 4.5 to 1, also placeholders, line numbers, comments in code | measured, not guessed, in both themes |
| Dark surfaces | panel on window 1.1 to 1 or more, tile on panel about 1.3 | below that it's grey on grey |
| Targets | 24 px at least, 40 normal, 44 to 48 on phones | |
| Motion | 100 to 300 ms, out shorter than in, and nothing for keys or what's done all day | it answers, or shows where something went. With no such job, delete it |

## 3. The rules that matter most

1. **The frame is quieter than the content.** Lists, bars and buttons step back. What the person came for stands out.
2. **Say a thing once.** No label that repeats its heading, no number in three places. Cutting words is design work.
3. **Fewer boxes.** Space first, then a small change of surface, then a hairline. No card in a card.
4. **One icon family, one weight.** An icon earns its place by being faster than the word. Otherwise write the word.
5. **Every control answers**: hover, pressed, focus, off, busy. A button that looks on and does nothing is worse than none.
6. **Design the states generators skip**: empty, loading, error, over, too many, a very long name, a small window. An error says what
   happened and what to do, and never loses what was typed.
7. **Don't build by hand what's solved**: toasts, menus, dialogs, command palettes, rolling numbers. They're in the kit, or in a library.
8. **Beside, not on top.** What is used together stands together. A pop-up is for a real interruption.
9. **State is a shape first**, and a colour second.
10. **What moves has a job.** It answers a press, or shows where something came from or went. Each kind of thing moves in its own way; what starts with a key
    doesn't move. The still version is the normal one.
11. **Feel like the platform.** On the desktop: an arrow over buttons, only content can be selected, shortcuts work, no browser menu.
12. **Other people's text has its own direction** (`dir="auto"`), code never does.
13. **True content.** Real names and numbers in samples, or plainly made-up ones. No invented customers, stars or figures.

## 4. Parts that are already solved

Menus, dialogs, toasts, date fields and grids are hard to get right and nobody remembers a site for them. Take them from a library, or from the parts in
`components/` (React, or plain HTML and CSS; `components/README.md` has the table, `components/docs/<group>.md` the traps we met, `gallery.html` opens with a double click).

They're parts, **not a look**. Give them the project's own colours, font, corners and control height in `tokens.css` before the first screen; the kit as it comes, on
every project, would be the next sameness. Never start a design by looking through the gallery, and never let what's in it decide what's on the page.

## 5. Samples first, for a new look

1. Five or six briefs that differ in **layout idea**, not only in colour. For a page of section A: two or three that differ in **what happens**.
2. Each a small real page with the same made-up data and the same job, with its own HTML entry.
3. Check them, show one picture each with one line, and name your own pick and why.
4. After the pick, finish that look before touching the app: every state, both themes, a small and a wide window. Changing is cheap here.
5. Then move the app to it, and keep the app's tested logic.

People who aren't designers can't say what they want, but they can point. What they correct afterwards is worth more than any article: write it down.

## 6. Check: measure, then look

```bash
PLAYWRIGHT_FROM=<a project with playwright> node <this skill>/scripts/look.mjs plan.mjs shots/
```

Without a project that has it: `npm init -y && npm i playwright && npx playwright install --with-deps chromium` in an empty folder, and name that one.
The plan lists every state (`scripts/example.plan.mjs` is a small one, `components/gallery.plan.mjs` a full one). For each, the script saves a picture and reports
faint text, sizes and weights, surface steps, sideways scrolling, small or nameless buttons, cut-off names and errors. Use the
page like a person: **click** Send as well as pressing Enter.

For a website, `scripts/first.mjs <address> <folder>`: the first screen in five ways, the page cut in nine, words, pace, the headline at 360 wide, and the size of the
thing you marked (`data-thing` on the drawing, `data-product` on a picture of the product: `references/memorable.md` §9).

Motion has its own: `scripts/film.mjs` stops each animation at four moments and puts them in one strip (`components/film.plan.mjs` is a plan to copy).

**Then the slop list**: run the scanner in `references/slop-list.md`, or read the page against its tables. A hit is a question: did we decide this?

**Then open every picture.** Everything measured was fine while a toast was plain black in an olive app, a price list had its lines pulled apart, and
an icon had vanished into its own background. Ask of each: what do I see first, and is that right? What can go? With the words covered, would I know what this is for?

## All references

| File | Read it when |
|---|---|
| `references/memorable.md` | a page has to win somebody: from subject to idea, the gate, eleven checks |
| `references/moments.md` | finding or building the one moment: sixteen worked examples, what each kind takes, the code |
| `references/process.md` | starting something new; talking with the owner; writing the design file |
| `references/looks.md` | you want six worked examples and what people said about them |
| `references/tells.md` | something looks AI-made |
| `references/slop-list.md` | before showing it: Impeccable's 62 rules with their ids, what to do instead, and how to run its scan |
| `references/colour.md` | choosing or checking colours; dark mode; ready palettes |
| `references/type.md` | fonts, sizes, pairing with Arabic |
| `references/space.md` | layout, rhythm, density, corners |
| `references/states.md` | empty, loading, error, waiting, offline, too many |
| `references/words.md` | buttons, errors, headings |
| `references/motion.md` | anything that moves, or something that feels static |
| `references/access.md` | keyboard, focus, screen readers, contrast |
| `references/arabic.md` | Arabic or right-to-left text, or a whole app in it |
| `references/desktop.md` | an app in its own window (Tauri, Electron) |
| `references/phone.md` | phones, touch, Android and iOS |
| `references/websites.md` | landing pages, product sites, prices |
| `references/icons.md` | icon sets; app icons and logos |
| `references/libraries.md` | which library for what, and which go together |
| `references/checking.md` | before showing, sending or publishing |
| `references/videos.md` | what each of the 22 videos taught, with links |
| `references/articles.md` | the same for articles and sites |
| `references/sources.md` | where each rule comes from, and how far to trust it (five rounds; the fifth is this year's looks, free-course theory and the new CSS) |
| `references/patterns.md` | using or building a bigger part: grids, forms, dates, trees, notifications, AI parts |
| `references/composition.md` | laying out a page: twelve shapes, the grid, edges, rhythm, the first five seconds |
| `references/typography-in-practice.md` | looking at a font, pairing by skeleton, figures, Arabic beside Latin |
| `references/imagery.md` | pictures, screenshots, illustration, texture, what a licence allows |
| `references/css-now.md` | what the browser does itself now, with the version of each and the fallback |
| `references/critique.md` | reviewing a screen, yours or somebody's |
| `references/more-sources.md` | the newest round of talks and articles, and where they disagree |
| `references/advice.md` | deeper advice by topic, and where good sources disagree |
| `references/palettes.md` | the sixteen measured palettes and how `scripts/palettes.py` makes and checks new ones |

## With other skills

`ux-that-works` is the other half: how it behaves (<https://github.com/Lukefrost112/ux-that-works>). `impeccable`, if installed, brings its own `detect` scan
(`references/slop-list.md`). Neither is needed.

Where a project already has a look of its own, or another design skill says the opposite, the project wins until its owner decides: half of each is worse than either.
