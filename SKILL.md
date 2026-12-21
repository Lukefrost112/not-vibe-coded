---
name: not-vibe-coded
description: How to design an app or website that looks made by a designer, not by an AI ("vibe coded", "AI slop", "generic", "looks like shadcn"). A kit of 130 React components in sixteen measured palettes (open the gallery), with their animations, and references on layout, colour (60/30/10), type, space, dark mode, states, words, motion, pictures, modern CSS, accessibility, Arabic and right-to-left, desktop, phone, websites and icons, with the talks and articles behind each rule. Use it for any new UI, redesign, landing page, component, icon, animation, or "samples" to choose from, and whenever a screen looks bad, basic, cheap, boring, static, cluttered or AI-made, even if no design word is used. Also before building a button, dialog, menu, toast, table, data grid, date picker, form, chat, sidebar or command palette by hand, and before adding any animation. Has scripts that photograph and measure every state and film every animation.
---

# Not vibe coded

How we make screens that look designed. It comes from talks, articles and guidelines (each listed, with how it was read), six full
sample looks of one app, the app built from the chosen one, and everything its two owners corrected on the way.

**Why generated screens look alike.** Asked for "a nice app", a model gives the average of every app it has seen: a little of everything, so
no point of view. Purple gradients and emoji are only symptoms, and another library doesn't cure it. The cure is to **decide** the layout, the colours, the type and
the one memorable thing before building, write them down, hold every screen to them, and then look at the result with your own eyes.

## Where to start

| You were asked for | Do this | Read |
|---|---|---|
| a new app, or "it looks bad, redo it" | samples first, then one look finished in every state | `references/process.md`, `references/looks.md` |
| one screen or component | section 1 in five lines, then take the parts from the kit | `components/README.md` |
| "it looks AI and I can't say why" | go through the named tells, then the list of 62 with its scanner | `references/tells.md`, `references/slop-list.md` |
| a website or landing page | choose its shape from what's in it, one job for the page, the real product in view | `references/composition.md`, `references/websites.md` |
| "what do you think of this?", a review | say what you see before what to change; the biggest thing first | `references/critique.md` |
| pictures, illustration, texture | first something only this product could show | `references/imagery.md` |
| an effect, or something that needs a library or a script | often it's a few lines of CSS now | `references/css-now.md` |
| dark mode | design it, don't invert | `references/colour.md` |
| "it feels static", or anything that should move | answer presses first, then origin, then order; one moment of its own | `references/motion.md` |
| "it looks fine but I can't see what runs / find it / it keeps asking / it feels off" | how it behaves is its own skill | `ux-that-works` |
| an icon or a logo | ten options at real sizes, let the owner point | `references/icons.md` |
| a check before showing it | measure, then look | `references/checking.md` |
| a data grid, form, date, tree, notification or AI part | its entry: when, when not, traps; then the kit's page on it | `references/patterns.md` |
| colours for a new project | pick one of sixteen, or generate and measure your own | `references/palettes.md` |

Read only what the task needs: each file stands alone. When a project has its own design rules, those win; say so where they disagree with these.

## 1. Decide first, in writing

A short design file in the project, read before every screen. One line each:

- **Job**: who uses it, for what, and the first thing they must see.
- **Layout idea**, in one sentence and without naming a library. The layout carries more of the look than the components do.
- **Genre**: quiet tool, character, atmosphere, data, or loud. One. Tools are quiet.
- **Colours**: 60 / 30 / 10, each with its job.
- **Type**: one family, its sizes, its two weights. One icon set.
- **The one standout moment.** One per page: ten of them are the next AI look.
- **Libraries**: one foundation and a few specialists.

If you can't fill a line, ask the owner or show two options. Don't fill it with a default.

## 2. The numbers

| What | Number | Why |
|---|---|---|
| Colour shares | about 60 neutral, 30 second surface, at most 10 accent | the accent only works if it's rare. It means "do this" or "this needs you", nothing else |
| Type | at most 4 sizes, 2 weights | rank comes from weight and a quieter colour before it comes from a new size |
| Line height | 1.1 to 1.3 for headings, 1.4 to 1.6 for text | |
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

## 4. The component kit

`components/gallery.html` opens with a double click: over 130 components in their states, with a switch for sixteen palettes, light and dark.
For the bigger ones (grid, dates, forms, tree, notifications, first run, settings, AI parts) `references/patterns.md` says when to use them, and what the kit
leaves out. Look at the gallery before building anything, and show it to the owner when they choose.

- `components/README.md`: how to use it with React, with Tailwind, or as plain HTML and CSS, and the table of all components.
- `components/docs/<group>.md`: what each is for, when not to use it, and the traps we met. Read the group you're about to use:
  basics, inputs, forms, lists, data, feedback, overlay, layout, more, motion, moves, chat, ai, code, site, behaviour.
- `components/src/`: the code. Copy what you need into the project, and change the tokens there.

**Change the look through `tokens.css` first** (accent and greys, font, corners, control height), not by editing components. And do change it:
the kit's default palette on every project would only be a new sameness.

## 5. Samples first, for a new look

1. Five or six briefs that differ in **layout idea**, not only in colour.
2. Each a small real page with the same made-up data and the same job, with its own HTML entry.
3. Check them, show one picture each with one line, and name your own pick and why.
4. After the pick, finish that look before touching the app: every state, both themes, a small and a wide window. Changing is cheap here.
5. Then move the app to it, and keep the app's tested logic.

People who aren't designers can't say what they want, but they can point. What they correct afterwards is worth more than any article: write it down.

## 6. Check: measure, then look

```bash
PLAYWRIGHT_FROM=<a project with playwright> node <this skill>/scripts/look.mjs plan.mjs shots/
```

Without a project that has it: `npm init -y && npm i playwright && npx playwright install chromium-headless-shell` in an empty folder, and name that one.
The plan lists every state (`scripts/example.plan.mjs` is a small one, `components/gallery.plan.mjs` a full one). For each, the script saves a picture and reports
faint text, sizes and weights, surface steps, sideways scrolling, small or nameless buttons, cut-off names and errors. Use the
page like a person: **click** Send as well as pressing Enter.

Motion has its own: `scripts/film.mjs` stops each animation at four moments and puts them in one strip (`components/film.plan.mjs` is a plan to copy).

**Then the slop list**: run the scanner in `references/slop-list.md`, or read the page against its tables. A hit is a question: did we decide this?

**Then open every picture.** Everything measured was fine while a toast was plain black in an olive app, a price list had its lines pulled apart, and
an icon had vanished into its own background. Ask of each: what do I see first, and is that right? What can go? With the words covered, would I know what this is for?

## All references

| File | Read it when |
|---|---|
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
| `references/sources.md` | where each rule comes from, and how far to trust it (three rounds; the third is about motion) |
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
