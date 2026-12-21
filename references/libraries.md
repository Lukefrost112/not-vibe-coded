# Component libraries

Versions and licences from npm on 20 December 2026. They move quickly: read a package's own documentation before using an API from
memory.

## Contents
1. Does the library matter? · 2. Three kinds · 3. Which one for what · 4. Foundations compared · 5. Show pieces · 6. The mixes we
built · 7. How to mix · 8. Making a library yours · 9. Motion · 10. Traps

## 1. Does the library matter?

Less than people hope. The same brief with four libraries gave four nearly equal sites (`articles.md`, Velox). **The layout is yours;
the library swaps the parts.** What a library really gives you is behaviour that's hard to get right: keyboard, focus, stacking,
dragging. So choose by behaviour, and bring the look yourself.

## 2. Three kinds

- **Foundations**: behaviour, keyboard, focus. Without a look: Base UI, React Aria, Radix. With one: HeroUI, Mantine, Fluent UI,
  Blueprint, Ant Design. **One per app.**
- **Specialists**: one thing done well. Free to combine with any foundation.
- **Show pieces**: finished, eye-catching parts to copy. At most one moment a page.

Two foundations in one app means two focus styles, two sets of theme names and twice the CSS.

## 3. Which one for what

| You need | Take | Version, licence | Not |
|---|---|---|---|
| Dialog, menu, select, tabs, tip | [Base UI](https://base-ui.com) `@base-ui/react`, or [Radix](https://www.radix-ui.com) `radix-ui` | 1.10.0 MIT, 1.9.1 MIT | `<div onClick>` |
| The most careful keyboard and screen reader support | [React Aria](https://react-aria.adobe.com) `react-aria-components` | 1.23.0 Apache-2.0 | |
| Toasts | [Sonner](https://sonner.emilkowal.ski) | 2.0.8 MIT | own stack |
| Command menu | [cmdk](https://github.com/pacocoursey/cmdk) | 1.1.1 MIT, finished rather than active | own key handling |
| Sheet on a phone | [Base UI drawer](https://base-ui.com/react/components/drawer) | | Vaul 1.1.2: its readme says unmaintained |
| Rolling numbers | [NumberFlow](https://number-flow.barvian.me) `@number-flow/react` | 0.6.2 MIT | counting in a timer |
| Springs, layout, exit | [Motion](https://motion.dev) | 15.0.3 MIT | for a hover: CSS is enough |
| Resizable panes | [react-resizable-panels](https://react-resizable-panels.vercel.app) | 4.27.6 MIT | own drag |
| Code colours | [Shiki](https://shiki.style) 4.6.1 MIT: exact, heavier; [highlight.js](https://highlightjs.org) 11.13.0 BSD: small, quick | | |
| Markdown | [react-markdown](https://github.com/remarkjs/react-markdown) + remark-gfm | 10.1.0 MIT | `innerHTML` with somebody's text |
| Terminal | [xterm.js](https://github.com/xtermjs/xterm.js) `@xterm/xterm` | 6.0.0 MIT | |
| Very long lists | [Virtuoso](https://virtuoso.dev) `react-virtuoso` | 4.18.27 MIT | try `content-visibility: auto` first |
| Charts | [Recharts](https://github.com/recharts/recharts); live data: [Liveline](https://github.com/benjitaylor/liveline) | 3.11.3 MIT, 0.0.7 MIT | a chart with one number |
| Drag and drop | [dnd kit](https://dndkit.com) | 6.3.1 MIT | |
| Code input | [input-otp](https://input-otp.rodz.dev) | 1.5.0 MIT | |
| Classes by state | [clsx](https://github.com/lukeed/clsx); real variants: [cva](https://cva.style) | 2.1.1 MIT, 0.7.1 Apache-2.0 | |

Emil Kowalski's skill `pick-ui-library` is a similar, shorter list.

## 4. Foundations compared

| Library | Version | Out of the box | Good for | Watch out |
|---|---|---|---|---|
| Base UI | 1.10.0 | no look | your own look | shadcn has used it by default since July 2026, so only your styling sets you apart |
| Radix | 1.9.1 | no look | your own look; huge experience around it | |
| React Aria | 1.23.0 | no look | demanding input, many languages | more to write |
| shadcn/ui | copied code | the look everybody knows | starting quickly, then changing everything | unchanged it *is* the generated look |
| [coss ui](https://coss.com/ui) | copied code | clean, black and white | business tools | needs colour |
| [HeroUI](https://heroui.com) | 3.2.9 | soft, very round | friendly tools, consumers | brings Tailwind 4 and plain class names |
| [Mantine](https://mantine.dev) | 9.9.1 | neutral, complete | dashboards, forms | large |
| [Fluent UI 2](https://github.com/microsoft/fluentui) | 9.75.3 | Windows 11 | an app that should feel built in | wrong anywhere else |
| [Blueprint](https://blueprintjs.com) | 6.25.1 | dense, desktop | expert tools with much data | not for phones |
| [Ant Design](https://ant.design) | 6.7.4 | corporate, square | admin systems | hard to make yours |
| [daisyUI](https://daisyui.com) | 5.8.3 | Tailwind classes, colourful | no-JavaScript sites | check contrast in chips |
| [Align UI](https://www.alignui.com) | copied code | colourful, Figma first | product teams with Figma | paid tier |
| [Untitled UI](https://www.untitledui.com/react) | copied code | neutral, very large | product sites | paid tier |

We built with HeroUI, Mantine, Fluent, Blueprint, Base UI, React Aria and Radix. The lines for coss, Align, Ant and daisyUI come
from video 10.

## 5. Show pieces

One per page, if any. Check the licence, and what each piece adds to the page's weight.

| | For | Note |
|---|---|---|
| [Beautiful UI (beautifului.dev)](https://www.beautifului.dev) | AI apps: thinking, approvals, agent screens | not the same as [beautiful-ui.dev](https://www.beautiful-ui.dev), which has motion parts for shadcn |
| [affectUI](https://www.affectui.com) | AI apps: tool calls, decisions waiting | |
| [BoardUI](https://www.boardui.com) | dashboards | |
| [Magic UI](https://magicui.design) | animated parts on shadcn | |
| [Aceternity UI](https://ui.aceternity.com) | effects for landing pages | own licence |
| [Animate UI](https://animate-ui.com) | motion for everyday parts | |
| React Bits | text and background effects | heavy for an app |
| [Skiper UI](https://skiper-ui.com) | unusual parts | the free ones ask for credit |
| [Bencho](https://bencho.dev) | things to pull and flick | own licence |
| [Rare UI](https://rareui.in) | animated buttons, backgrounds | |
| [21st.dev](https://21st.dev) | a market; anyone can publish | quality varies |

## 6. The mixes we built

| Look | Mix | What we learned |
|---|---|---|
| **Soft** (picked) | HeroUI, Motion, cmdk, Hugeicons, Figtree | calm, easy to read for long |
| Quiet | Base UI, cmdk, Sonner, NumberFlow, Motion, Phosphor, Hanken Grotesk | close second; the easiest to make ours |
| Columns | Mantine, Spotlight, NumberFlow, Tabler, Onest | best for watching many things |
| Margin | React Aria, Motion, Shiki, Phosphor, Schibsted Grotesk | reads like a document |
| Windows | Fluent UI 2, Sonner, Fluent icons, Segoe UI | familiar, nothing to remember, nothing to love |
| Workbench | Blueprint, cmdk, resizable panels, IBM Plex | dense, for keyboards |

**The finished app** rebuilt Soft without HeroUI: Radix for menus and tips, cmdk, resizable panels, Hugeicons, Figtree, Tailwind 4, and
300 lines of own CSS. Once the look was decided, its ready-made look was only in the way.

## 7. How to mix

One foundation + the specialists you need + one icon set + one font. Nobody publishes a true list of what goes together, so say which
pairings are your own judgement. What helps:

- everything takes its colours from **your** variables (Sonner's `--normal-bg`, cmdk and Radix through your classes);
- one focus ring for all (`:focus-visible` in the base layer);
- one set of corners and one speed;
- soft, round libraries with round icons and fonts; dense ones with narrow, technical ones.

## 8. Making a library yours

In this order, because the first three carry most of the character: **type, colour, radius.** Then the height of controls, the weight
of borders (often to zero), shadows, icons. Last the thing that nobody else has: the layout.

## 9. Motion

Versions and licences from npm on 21 December 2026.

**First: none.** Hover, press, menus, folds, drawers, rows that change places and icons that turn into others are CSS and the browser's own
`animate()`: `components/src/motion.tsx` has them ready. A library is for what's left.

| For | Library | Version, licence | Watch out |
|---|---|---|---|
| Real springs, throwing and dragging, layouts where many parts change size | [Motion](https://motion.dev) `motion` | 15.0.3 MIT | about 33 KB; with `m` and `LazyMotion` about 5 plus the features you load; its small `useAnimate` 3.3 (their figures) |
| Lists that sort, in one line | [AutoAnimate](https://auto-animate.formkit.com) `@formkit/auto-animate` | 0.11.0 MIT | animates every change in that box, wanted or not |
| Numbers | [NumberFlow](https://number-flow.barvian.me) | 0.6.2 MIT | |
| One word that turns into another | [torph](https://torph.lochie.me) `torph` | 0.2.0 MIT | young; on text, less is more |
| Ready classes for Tailwind 4 | `tw-animate-css` | 1.5.0 MIT | the shadcn default: everybody's fade and zoom |

**To look at, not to copy from.** Their licences don't let you pass the code on as part of a kit or a product of parts:

| | What is good there | Licence |
|---|---|---|
| [transitions.dev](https://transitions.dev) | 66 small transitions in plain CSS, each with its name: the best place to point at one and say "like this" | its own: use and change, don't pass on |
| [Animate UI](https://animate-ui.com) | everyday parts with motion, on Radix or Base UI | MIT with the Commons Clause. The npm package `animate-ui` is something else |
| [React Bits](https://reactbits.dev) | text and background effects | MIT with the Commons Clause; heavy for an app |

Free to use: [Motion Primitives](https://motion-primitives.com) (MIT, beta, needs Motion and Tailwind), [Magic UI](https://magicui.design) (MIT, for landing pages),
[Beautiful UI](https://www.beautifului.dev) (MIT, thinking and tool parts for AI apps). How well each of these treats people who switched
movement off wasn't checked: try it before you take one.

## 10. Traps

- **Class names collide.** HeroUI ships plain `.card`, `.button`, `.tooltip`; your `.card` inherits its layout. Prefix yours.
- **Emptying a controlled box** with `el.value = ""` does nothing. Keep the text in state, or call the native setter and send an
  `input` event.
- **The `font:` shorthand** resets ligatures.
- **Hotkey hooks** that get a new list at every render can loop. Make the list once, read the latest values from a ref.
- **Several libraries on one page for comparison**: one HTML entry each, shown in an iframe.
- **The focus jumps to a trigger** that has gone when a menu closes: Radix has `onCloseAutoFocus`.
- **Fonts of Windows or Apple** may be used there, not shipped.
- A component from a market is somebody's code: read it before it goes in.
