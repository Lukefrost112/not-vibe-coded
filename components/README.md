# The component kit

Over 130 components, from the [Marigold](https://github.com/Lukefrost112/marigold) app, its six sample looks and its website, plus the ones those didn't need but the
next app will. **Open `gallery.html`** (double click): every component in every state, with a switch for sixteen palettes and dark/light.

## Contents
1. How to use it · 2. What is where · 3. Rules all of them follow · 4. Changing the look · 5. Building the gallery · 6. All components

## 1. How to use it

**In a React project** (React 19, TypeScript):

1. Copy `src/tokens.css`, `src/kit.css` (and `data.css` or `more.css` for the parts that need them, see section 2) and the `.tsx`/`.ts` files you need. The files import each other by name: `basics` and `behaviour`
   are used by all.
2. Install what those files import. Everything: `npm i radix-ui cmdk sonner @number-flow/react react-resizable-panels
   @hugeicons/react @hugeicons/core-free-icons clsx highlight.js react-markdown remark-gfm rehype-highlight`.
   Versions that were tested together are in `package.json`.
3. Once, round the app: `<Tips>…<Toasts /></Tips>`. For an app in a window also `notABrowser()`, `holdFramesWhileDragging()` and the
   class `k-app` on the body. A page that runs right to left also needs Radix' `<Direction.Provider dir="rtl">` round it.

**Without React** (plain HTML, Svelte, Vue, Laravel…): copy `tokens.css` and `kit.css` and write the markup shown in the docs. All looks
are plain classes starting with `k-` and normal attributes (`aria-pressed`, `data-state`). The behaviour of dialogs, menus, selects
and tabs comes from Radix here; take your framework's equivalent (Bits UI for Svelte, Reka UI for Vue) or the browser's own
`<dialog>`, `popover`, `<select>`, `<details>`.

**Native** (Compose, egui, SwiftUI): use the numbers in `tokens.css` and the rules in the docs. The code doesn't carry over.

**With Tailwind**: map the tokens once, `@theme inline { --color-panel: var(--panel); … }`, and put `kit.css` in `@layer components`,
so that a utility class wins over it.

## 2. What is where

| File | In it | Docs |
|---|---|---|
| `src/tokens.css` | colours, type, time, corners, sixteen palettes | section 4 |
| `src/kit.css` | how everything looks | |
| `src/behaviour.ts` | keys, focus, drafts, time, search text, terminal colours | [behaviour.md](docs/behaviour.md) |
| `src/basics.tsx` | buttons, tips, states | [basics.md](docs/basics.md) |
| `src/inputs.tsx` | fields, switches, message box, question | [inputs.md](docs/inputs.md) |
| `src/motion.tsx` | gliding lists, swaps, drawer, light, paced text | [motion.md](docs/motion.md) |
| `src/moves.tsx`, `more.css` | movements with a job: a row that grows into its page, a word that changes, hold to delete, drag to sort | [moves.md](docs/moves.md) |
| `src/lists.tsx` | rows, sidebar, settings, tables, board | [lists.md](docs/lists.md) |
| `src/feedback.tsx` | errors, toasts, loading, empty | [feedback.md](docs/feedback.md) |
| `src/overlay.tsx` | dialog, menus, palette | [overlay.md](docs/overlay.md) |
| `src/layout.tsx` | title bar, panes, tabs, folds | [layout.md](docs/layout.md) |
| `src/chat.tsx` | conversation, work, quick bar | [chat.md](docs/chat.md) |
| `src/ai.tsx`, `more.css` | thinking, tool calls, sources, plans, versions, long runs | [ai.md](docs/ai.md) |
| `src/forms.tsx`, `data.css` | choosing by typing, dates, a whole form with its errors, uploads, steps | [forms.md](docs/forms.md) |
| `src/data.tsx`, `data.css` | a grid to work in, a tree, undo and its history | [data.md](docs/data.md) |
| `src/more.tsx`, `more.css` | edit in place, notifications, banner, timeline, first run, settings page, small figures | [more.md](docs/more.md) |
| `src/code.tsx` | code, changes, Markdown, foreign pages | [code.md](docs/code.md) |
| `src/site.tsx` | parts for pages | [site.md](docs/site.md) |
| `src/gallery.tsx` | the gallery: also the best example of how to call each one | |
| `gallery.plan.mjs`, `data.plan.mjs`, `more.plan.mjs` | the checks: every palette, and using the parts like a person | |
| `film.plan.mjs`, `moves.film.mjs` | every motion, stopped at four moments | |

## 3. Rules all of them follow

- No component holds a colour, font or radius. They're in `tokens.css`.
- One foundation: **Radix**. Specialists: cmdk, Sonner, NumberFlow, react-resizable-panels. One icon set: Hugeicons.
- Every control has hover, pressed, focus, off, and works from the keyboard.
- The accent is only on the main button, Send, and what needs you. Switches, ticks and progress use the **text colour**: a page full of
  switches would otherwise be a page full of accent.
- People's text has `dir="auto"`, code has `dir="ltr"`, positions are logical.
- The still version is the normal one; motion is added inside `prefers-reduced-motion: no-preference`.
- Nothing loads from the network.

## 4. Changing the look

Change in this order and look after each: **accent and greys → font → corners → control height**. Those four are most of the character;
the gallery's palette switch changes exactly these.

```css
[data-palette="mine"] {
  --ground: light-dark(#e8e4dc, #0c0b09); --panel: light-dark(#fffdf8, #24211b); --lift: light-dark(#f3efe5, #35312a);
  --text: light-dark(#26221a, #eeeae0); --dim: light-dark(#665f50, #b9b2a2);
  --accent: light-dark(#0b6e6e, #6fd0cb); --on-accent: light-dark(#ffffff, #04211f); --focus: var(--accent);
  --tint: light-dark(#d3ecea, #173f3d); --outline: light-dark(#ddd7c9, #433e35);
  --sans: "Onest", system-ui, sans-serif; --r-pane: 16px; --r-row: 10px; --r-control: 8px; --r-small: 6px;
}
```

`light-dark()` needs `color-scheme`, which `tokens.css` sets. `data-theme="dark"` or `"light"` on the html element forces one; without it
the system decides. Measure the pairs afterwards (`../references/colour.md`, section 6): copy the tokens into the gallery and run the plan.

## 5. Building the gallery

```bash
npm install
npm run dev      # while you change things
npm run build    # checks types, writes gallery.html
PLAYWRIGHT_FROM=<project with playwright> node ../scripts/look.mjs gallery.plan.mjs shots/
PLAYWRIGHT_FROM=<project with playwright> node ../scripts/film.mjs film.plan.mjs film/
```

Fonts in `gallery.html`: Figtree, Schibsted Grotesk, Onest, Hanken Grotesk, IBM Plex Sans, IBM Plex Sans Arabic and JetBrains Mono, all
under the SIL Open Font License 1.1 (`FONT-LICENCES.txt`). The packages inside the page: `CODE-LICENCES.txt`. On a computer without Segoe UI the Windows palette shows your system's font.

## 6. All components

The rows below are the names to import. Origin: **A** the Marigold app, **L** one of the six looks, **S** the website, **N** new for this kit. A, L and S were used in real
screens first; N only in the gallery so far.

| Component | File | From | For |
|---|---|---|---|
| Button, IconButton, CopyButton | basics | A | actions |
| Tip, Tips | basics | A | a name on hover and focus |
| Segmented | basics | S | two to four equals |
| Kbd, Dots, State | basics | A | keys, work going on, states as shapes |
| Field, TextInput, TextArea | inputs | N | text, with label, hint and error |
| SearchField, PasswordInput, NumberStepper | inputs | N | |
| Switch, Checkbox, RadioRows, Select, Slider | inputs | N | |
| FileDrop | inputs | N | |
| Composer, Dock | inputs | A | where you write |
| QuestionCard, CommandBox | inputs | A | a question with answers; a command to copy |
| Row, GroupedList, Sidebar | lists | A | lists grouped by what needs you |
| SettingRow, Facts | lists | N | settings; names and values |
| Table | lists | N | sortable, numbers aligned |
| Board | lists | L | columns side by side |
| Skeleton, Empty, Problem, WorkingLine, Boundary | feedback | A | |
| Progress, Notice | feedback | N | |
| Toasts, undoable | feedback | L | done, with Undo |
| Count | feedback | L | a rolling number |
| Dialog, ConfirmInPlace, RightClick, Popover | overlay | N | |
| Menu | overlay | A | actions, or choosing one of many |
| Palette | overlay | A | everything by name |
| Drawer | motion | A | next to your work when there is no room |
| Glide, Swap, Presence, Unfold | motion | N | order, change, leaving, opening |
| Done, Light | motion | N | finished; working |
| usePaced | motion | N | text that arrives in lumps |
| TitleBar, Pane, Beside, CloseButton, Fold | layout | A | the frame |
| Tabs, Questions | layout | N | |
| FollowEnd, You, ToolSummary, OutputCard, QuickBar | chat | A | a conversation |
| Noted | chat | L | notes in the margin |
| StatusOrQuestion | chat | L | a line that turns into a question |
| Tools | chat | N | a toolbar |
| CodeBlock, Source, Diff, ChangedFile, Markdown, Picture, PageFrame | code | A | |
| SkipLink, ColourShare, TypeTable, SurfaceSteps, Shot, Footer | site | S | pages about a design |
| Prices | site | N | |
| Combobox, MultiSelect | forms | N | choosing by typing |
| DateInput, DatePicker, DateRange, Calendar | forms | N | days |
| FieldGroup, ErrorSummary, `useForm`, CharacterCount | forms | N | a form and its errors |
| UploadList, `useUploads` | forms | N | files on their way |
| Stepper, StepButtons, TaskList | forms | N | something in several parts |
| DataGrid | data | N | find, compare, choose, act on many |
| Tree | data | N | folders, an outline |
| UndoHistory, `useUndo`, `useUndoKeys` | data | N | taking steps back |
| Reasoning, ToolCall, LongLines | ai | N | what it thought and did |
| Cite, Cited, Sources | ai | N | what an answer stands on |
| Suggestions, Variations, Pager | ai | N | what to ask; other tries |
| LongRun, PlanApproval | ai | N | work of minutes; yes before it starts |
| VoiceButton | ai | N | the look of listening |
| InlineEdit | more | N | text that is edited where it stands |
| NotificationCentre, Bell, Banner | more | N | what happened; what is wrong for everybody |
| Timeline, FirstRun, SettingsPage | more | N | |
| Sparkline, BarList, Meter | more | N | a small figure next to its number |
| Into, Page, LargeTitle, HowFar, Reveal, Arrive | moves | N | where you are and where it came from |
| `sendTo`, `showWhere`, Reorder | moves | N | where it went, where it will land |
| Words, Steady, Loaded, Refuse, Hold | moves | N | a change you can follow |

Not in the kit, take a library: code input (`input-otp`), a sheet on phones (Base UI's drawer), charts (Recharts), very long lists
(Virtuoso), dragging between lists (dnd kit; one list: `Reorder`), a terminal (xterm.js with `terminalTheme()` from here).
