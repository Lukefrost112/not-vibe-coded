# Where each rule comes from

Most of this is the opinion of working designers, not measurement. Five rounds: the basics, a second with 67 more sources, motion, the slop list, and this year's looks with theory from free courses. The notes on each source are in `videos.md` and `articles.md`.

| Rule | From | How sure |
|---|---|---|
| 60/30/10 | videos 1, 5 | a common habit; a check, not a law |
| At most 4 sizes, 2 weights | videos 1, 2, 3 | several |
| Line height, letter spacing | video 2, craft floor of `impeccable` | several |
| 50 to 75 characters a line | Baymard, through video 2 | research, read second-hand |
| Space as a relationship | videos 2, 11 | several |
| Depth in dark from lighter surfaces | videos 3; Linear | several |
| The numbers for those steps | our own six looks, measured | ours; two people's eyes |
| Every control answers, at least four states | videos 3, 4 | several |
| Missing states are the worst sign | Canatselis, video 6 | several |
| One icon set; filled means selected | videos 3, 4, 5, 11, 15 | several |
| Three kinds of library; one standout moment | videos 6, 8, 9 | several |
| Changing only the library changes little | Velox; our looks | one test by a seller, plus ours |
| Vaul is unmaintained | its own readme | checked |
| Frame quieter than content; structure felt, not seen | Linear, 2026 | one company, very good at it |
| LCH for themes | Linear, 2024 | one, with a clear reason |
| Genres | video 6 | one source |
| The tells | videos 4, 5, 7, 12; Canatselis; Fountain Institute; Hacker News; `impeccable` | several |
| Arrow cursor, selection only in content | native-feel | platform conventions |
| 4.5 to 1 and 3 to 1; 24 px targets | WCAG 2.2 AA | a standard |
| 44 pt, 48 dp | Apple, Google | platform guidelines |
| Samples first; same data; one entry per look | us | worked once, very well |
| The message box turns into the question; beside, not on top | us | picked by two people |
| Arabic: plain forms, key positions, joiners, line height | us | tested in the app |
| Steps for endless animations; 0.3 s before a sign, 1 s before bones | us | measured in the app |

Left out on purpose: revenue figures, "people decide in 50 milliseconds", and anything only an advertisement said.

---

# Second round (20 December 2026)


## How these were read

- **Summarising fetch**: the page was fetched with a tool that returns a model's summary of the full text, prompted with specific questions. Short quotes in the other files come from those summaries, which quoted the page. That is close reading, but not reading every word myself.
- **Full text**: I read the raw text myself. This covers the GOV.UK source markdown on GitHub, the Microsoft docs and the APCA code.
- **Transcript**: for videos, the auto-captions, read in full unless a range is given.

**Totals (counted from the tables below): 60 pages and 7 videos, 67 in all.**

| Depth | Count |
|---|---|
| Full text read directly (GOV.UK ×4, Microsoft ×2, apca-w3 code and licence, libDaltonLens code) | 8 |
| Part read directly (GOV.UK dates, character count and task list) | 3 |
| Summarising fetch of the whole page | 45 |
| Summarising fetch of part of the page (Apple HIG ×2, Datawrapper, AI Elements index) | 4 |
| Video transcripts, in full | 6 |
| Video transcript, in part (Balsamiq, 28 of 51 min) | 1 |

Nothing below was cited from a title alone. What I couldn't read is in §3.
The 15 videos and other sources the skill already cites are not repeated here.

Dates are the publication date, then the last update if one is shown. "current" means a living document with no date.

## 1. Pages

### Components and patterns: W3C ARIA Authoring Practices (APG)

| Title | Author | Date | URL | Adds | Read |
|---|---|---|---|---|---|
| Combobox pattern | W3C WAI | current | https://www.w3.org/WAI/ARIA/apg/patterns/combobox/ | 4 autocomplete kinds; focus stays in the input; keys | summarising fetch, whole page |
| Tree View pattern | W3C WAI | current | https://www.w3.org/WAI/ARIA/apg/patterns/treeview/ | Right/Left keys; type-ahead; focus vs selection | summarising fetch |
| Grid pattern | W3C WAI | current | https://www.w3.org/WAI/ARIA/apg/patterns/grid/ | grid only for interactive cells; one Tab stop; Enter/F2; virtual rows | summarising fetch |
| Date picker dialog example | W3C WAI | current | https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/ | keys; button label after choosing; "not intended for production" | summarising fetch |

### GOV.UK Design System (GDS)

The site timed out every time. I read the same text as the source markdown in `github.com/alphagov/govuk-design-system/src/…/index.md`.

| Title | Date | URL | Adds | Read |
|---|---|---|---|---|
| Date input | current | https://design-system.service.gov.uk/components/date-input/ | three fields; never auto-tab; month names accepted; error wording | full text |
| File upload | 2025 version | https://design-system.service.gov.uk/components/file-upload/ | error wording; Dragon; drop zone always visible; reuse uploads | full text |
| Error summary | current | https://design-system.service.gov.uk/components/error-summary/ | focus, links, "There is a problem", "Error:" in title | full text |
| Recover from validation errors | current | https://design-system.service.gov.uk/patterns/validation/ | **don't validate on blur**; ignore stray characters; turn off browser validation | full text |
| Ask users for dates | current | https://design-system.service.gov.uk/patterns/dates/ | calendar only for near dates, always typeable | skimmed |
| Character count | current | https://design-system.service.gov.uk/components/character-count/ | allow going over; announce when typing stops | skimmed |
| Task list | current | https://design-system.service.gov.uk/components/task-list/ | when to use; statuses; whole row linked | main sections |

### Nielsen Norman Group

| Title | Author | Date | URL | Adds | Read |
|---|---|---|---|---|---|
| Date-Input Form Fields | Angie Li | 2017-01-22 | https://www.nngroup.com/articles/date-input/ | picker for near dates; stable ranges; spell out months | summarising fetch |
| Confirmation Dialogs Can Prevent User Errors | Jakob Nielsen | 2018-02-18, rev. 2026 | https://www.nngroup.com/articles/confirmation-dialog/ | confirm *and* undo; buttons named by outcome; typed word | summarising fetch |
| Skeleton Screens 101 | Samhita Tankala | 2023-06-04 | https://www.nngroup.com/articles/skeleton-screens/ | nothing under 1 s; no frame-only skeletons | summarising fetch |
| Response Times: The 3 Important Limits | Jakob Nielsen | 1993, upd. 2014 | https://www.nngroup.com/articles/response-times-3-important-limits/ | 0.1 / 1 / 10 s | summarising fetch |
| Data Tables: Four Major User Tasks | Page Laubheimer | 2022-04-03 | https://www.nngroup.com/articles/data-tables/ | four tasks; frozen headers; editing modes | summarising fetch |
| Wizards | Raluca Budiu | 2017-06-25 | https://www.nngroup.com/articles/wizards/ | when to use; named Next; save and resume | summarising fetch |
| Mobile-App Onboarding | Alita Kendrick | 2020-06-21 | https://www.nngroup.com/articles/mobile-app-onboarding/ | avoid; no card deck; tips at first use | summarising fetch |
| Indicators, Validations, and Notifications | Kim Flaherty | 2024-01-17 | https://www.nngroup.com/articles/indicators-validations-notifications/ | contextual vs global; intrusiveness matches urgency | summarising fetch |
| 10 Guidelines for Designing Your Site's AI Chatbots | Kenderova, Rosala, Kohler | 2026-04-24 | https://www.nngroup.com/articles/ai-chatbots-design-guidelines/ | voice; suggestions; **no autoscroll on streaming**; limits in greeting | summarising fetch |
| Prompt Controls in GenAI Chatbots | Feifei Liu | 2024-08-02 | https://www.nngroup.com/articles/prompt-controls-genai/ | label icons; plain names; group | summarising fetch |
| Prompt Suggestions | Kate Moran, Tim Neusesser | 2025-04-25 | https://www.nngroup.com/articles/prompt-suggestions/ | three kinds and their jobs | summarising fetch |
| Heuristic 3: User Control and Freedom | Maria Rosala | 2020-11-29 | https://www.nngroup.com/articles/user-control-and-freedom/ | multi-step undo; visible undo; Back closes overlays | summarising fetch |

### Accessibility specialists

| Title | Author | Date | URL | Adds | Read |
|---|---|---|---|---|---|
| Defining 'Toast' Messages | Adrian Roselli | 2020-01-14, upd. 2026-08-21 | https://adrianroselli.com/2020/01/defining-toast-messages.html | no controls in toasts; auto-dismiss vs WCAG 2.2.1 | summarising fetch |
| Sortable Table Columns | Adrian Roselli | 2021-04-05, upd. 2026-11-20 | https://adrianroselli.com/2021/04/sortable-table-columns.html | button in th; aria-sort rules; screen reader gaps | summarising fetch |
| WCAG3 Contrast as of April 2026 | Adrian Roselli | 2026-04-10 | https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html | APCA out of WCAG 3; keep WCAG 2 | summarising fetch |
| &lt;select&gt; Your Poison Part 2 | Sarah Higley | 2019-12-19 | https://24a11y.com/2019/select-your-poison-part-2/ | user study numbers for selects and multi-selects | summarising fetch |
| Creating an accessible autocomplete experience | Adobe React Aria team | no date shown | https://react-aria.adobe.com/blog/building-a-combobox | screen reader differences; iOS VisualViewport | summarising fetch |

### AI interface patterns

| Title | Author | Date | URL | Adds | Read |
|---|---|---|---|---|---|
| The Shape of AI (index) | Emily Campbell | 2025 | https://www.shapeof.ai/ | pattern catalogue | summarising fetch |
| Stream of Thought | Emily Campbell | 2025 | https://www.shapeof.ai/patterns/stream-of-thought | plan first; steps as states | summarising fetch |
| Citations | Emily Campbell | 2025 | https://www.shapeof.ai/patterns/citations | hover preview; say when missing | summarising fetch |
| AI Elements (index) | Vercel | 2026 | https://elements.ai-sdk.dev/ | component names; deprecation notice | **first half, names only** |
| AI Elements: Tool | Vercel | 2026 | https://elements.ai-sdk.dev/components/tool | 7 tool states | summarising fetch |
| AI Elements: Reasoning | Vercel | 2026 | https://elements.ai-sdk.dev/components/reasoning | opens while streaming, closes after | summarising fetch |
| Why AI Design Looks Generic (2026) | Jason Zhou (Superdesign, **sells a product**) | 2026-06-15 | https://www.superdesign.dev/blog/why-ai-design-looks-generic | new tells; style-anchor prompting | summarising fetch |

### Colour

| Title | Author | Date | URL | Adds | Read |
|---|---|---|---|---|---|
| OKLCH in CSS | Andrey Sitnik, Travis Turner (Evil Martians) | 2022, upd. 2025-09-17 | https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl | why OKLCH; gamut; P3 fallback | summarising fetch |
| Designing accessible color systems | Daryl Koopersmith, Wilson Miner (Stripe) | 2019-10-15 | https://stripe.com/blog/accessible-color-systems | step distance = contrast | summarising fetch |
| Radix Colors: Understanding the scale | Radix (WorkOS) | current | https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale | 12 steps by job; dark-text hues | summarising fetch |
| apca-w3 (README, code, LICENSE) | Andrew Somers (Myndex) | 2019–2023 | https://github.com/Myndex/apca-w3 | constants; licence limits | **code and licence read directly** |
| Colors for data vis style guides | Lisa Charlotte Muth (Datawrapper) | 2022-03-30 | https://www.datawrapper.de/blog/colors-for-data-vis-style-guides/ | chart palette rules | **about 70%** |
| The least wrong colors, v2 | Matt Ström-Awn | 2026 | https://mattstromawn.com/writing/the-least-wrong-colors-version-2/ | palette as optimisation; `category-colors` | summarising fetch |
| Unlocking inclusive design (Primer colour) | Lukas Oppermann, Natalya Shelburne (GitHub) | 2023-05-11 | https://github.blog/engineering/user-experience/unlocking-inclusive-design-how-primers-color-system-is-making-github-com-more-inclusive/ | every pair checked in CI | summarising fetch |
| Open-source CVD simulation review | DaltonLens | 2021-10-19, upd. 2021-11 | https://daltonlens.org/opensource-cvd-simulation/ | which simulation to trust | summarising fetch |
| libDaltonLens.c | DaltonLens (public domain) | current | https://github.com/DaltonLens/libDaltonLens | Viénot 1999 matrices used in `palettes.py` | **source read directly** |

### Interaction, loading, motion, performance

| Title | Author | Date | URL | Adds | Read |
|---|---|---|---|---|---|
| Web Interface Guidelines | Vercel | current | https://vercel.com/design/guidelines | loader timing; forms; typography details; prefers APCA | summarising fetch |
| Invisible Details of Interaction Design | Rauno Freiberg | 2023-07 | https://rauno.me/craft/interaction-design | gestures; when to act | summarising fetch |
| You Don't Need Animations | Emil Kowalski | no date | https://emilkowal.ski/ui/you-dont-need-animations | frequency rule; tooltip delay | summarising fetch |
| Primer: Loading | GitHub | current | https://primer.style/product/ui-patterns/loading/ | 1 / 3 / 10 s steps; aria-busy | summarising fetch |
| Designing Beautiful Shadows in CSS | Josh W. Comeau | 2021-09-13, upd. 2026-04-27 | https://www.joshwcomeau.com/css/designing-shadows/ | one light source; elevation | summarising fetch |
| Interaction to Next Paint | web.dev (Google) | current | https://web.dev/articles/inp | 200 / 500 ms | summarising fetch |

### Forms, tables, notifications, inline edit

| Title | Author | Date | URL | Adds | Read |
|---|---|---|---|---|---|
| A Complete Guide To Live Validation UX | Vitaly Friedman | 2022-09-21 | https://www.smashingmagazine.com/2022/09/inline-validation-web-forms-ux/ | reward early, punish late | summarising fetch |
| Usability Pitfalls of Disabled Buttons | Vitaly Friedman | 2021-08-05 | https://www.smashingmagazine.com/2021/08/frustrating-design-patterns-disabled-buttons/ | keep Submit enabled | summarising fetch |
| Carbon: Data table usage | IBM | current | https://carbondesignsystem.com/components/data-table/usage/ | densities; batch bar; sort states | summarising fetch |
| Carbon: Notification pattern | IBM | current | https://carbondesignsystem.com/patterns/notification-pattern/ | which message where; persistence | summarising fetch |
| Atlassian: Inline edit | Atlassian | current | https://atlassian.design/components/inline-edit/usage | read/edit look alike; blur issue | summarising fetch |

### Type and platforms

| Title | Author | Date | URL | Adds | Read |
|---|---|---|---|---|---|
| Summary of key rules | Matthew Butterick | current | https://practicaltypography.com/summary-of-key-rules.html | size, spacing, line length numbers | summarising fetch |
| HIG: The menu bar | Apple | current | https://developer.apple.com/design/human-interface-guidelines/the-menu-bar | menu order; disable don't hide | **first ~5k of 24k characters** (via JSON data endpoint) |
| HIG: Keyboards | Apple | current | https://developer.apple.com/design/human-interface-guidelines/keyboards | don't repurpose shortcuts | **first ~5k characters** |
| Guidelines for app settings | Microsoft | upd. 2026-12-16 | https://learn.microsoft.com/en-us/windows/apps/design/app-settings/guidelines-for-app-settings | settings conventions | full text |
| Keyboard accelerators | Microsoft | upd. 2026-08-28 | https://learn.microsoft.com/en-us/windows/apps/develop/input/keyboard-accelerators | standard accelerator table; tooltip format | full text |

## 2. Videos (what each teaches)

All seven were read as auto-caption transcripts.

| Title | Who | Date | URL | What it teaches | Read |
|---|---|---|---|---|---|
| Refactoring UI: Transistor | Steve Schoger (co-author of *Refactoring UI*, Tailwind) | 2019-08-15 | https://www.youtube.com/watch?v=ZT4WRRhacWk | A live redesign: a fixed set of tinted greys; the active tab shown by colour, not weight; destructive ≠ always red; a background change instead of borders; a dark primary button when the brand is yellow | full |
| Refactoring UI (CSS Day 2019) | Steve Schoger | 2019-06-14 | https://www.youtube.com/watch?v=7Z9rrryIOC4 | No grey text on colour; turn the hue to brighten; start with too much space; input width as a hint; two-part shadows; tabular numbers. Also the 2019 habits that are now tells (bold caps labels, icons in circles) | full, incl. Q&A |
| Crafting quality that endures (Config 2025) | Karri Saarinen (Linear co-founder) | 2025-05-12 | https://www.youtube.com/watch?v=pCil7YNhNCU | Quality as a team practice: small teams, no hand-offs, bugs fixed in 7 days, judgement over A/B tests | full |
| GUI Challenges: color palettes | Adam Argyle (Chrome DevRel, CSS WG) | 2023-05-17 | https://www.youtube.com/watch?v=6aCsAMgwnjE | Building OKLCH palettes live; why HSL lightness lies; about 60 L between text and surface; swap hue, keep contrast; P3 | full |
| AI Interfaces Of The Future (Design Review) | Aaron Epstein (YC), Raphael Schaad | 2025-02-27 | https://www.youtube.com/watch?v=DBhSfROq3wU | Reviews of real AI products: voice feedback and interruption; sources per cell; long jobs with logs and early previews; edit part, keep the rest; hotkeys vs typing focus | full |
| How to Design Effective Data Tables | Billy Carlson (Balsamiq) | 2021-05-28 | https://www.youtube.com/watch?v=WJE3EDkiu0w | Site visits; combining columns; dates in human words; master-detail. Uses opacity and hover-only actions (disagrees with the skill) | **first ~28 of 51 min** (demo and Q&A not read) |
| In praise of dark mode (Config 2026) | Mehmet Aydın Baytaş (Attio) | 2026-07-06 | https://www.youtube.com/watch?v=cWggqwauYXQ | A design philosophy of using as little light as possible: pure black, dimming what isn't in focus. **His health and energy claims are not verified here** | full |

## 3. Not read, partly read, or unverified (don't cite these as read)

- **Sara Soueidan, *Applied Accessibility*** (YouTube Mv_RlmAm4nc): no captions available; title only. Not used.
- **Laws of UX talk** (YouTube FVOTfT2IIIk): captions downloaded, not read. Not used.
- **uxdesign.cc, "AI design isn't ugly, it's fluent"**: 403, not read. Not used.
- **NN/g "designing for AI chat" and NN/g pricing pages**: 404. Not used. The pricing gap stays open.
- **Search-result excerpts only** (not cited as evidence): 925studios, noqta and other 2026 "AI slop" articles; LogRocket on APCA; the NN/g use-case-prompt article (the claim that cards suit specialised tools, marked as such in `patterns.md`).
- **Partly read:** Apple HIG (first ~5k characters of each page), Datawrapper (~70%), AI Elements index (names only), Balsamiq webinar (first 28 min), GOV.UK dates and character count (skimmed).
- **GOV.UK's live site** couldn't be reached. The GitHub source is the same text, but rendered examples weren't seen.
- **APCA values**: none computed. The licence restricts public implementations, so check with the official tool. Lc thresholds quoted from Radix are Radix's claims, not mine.
- **Colour-blind check**: it uses Viénot 1999 matrices from libDaltonLens, which DaltonLens itself rates as reliable for protan and deutan. The 0.08 OKLab "too close" threshold is my judgement, not a standard. Tritan is not checked.
- **Version numbers** of libraries (React Aria, `category-colors`) were not checked on npm.

---

# Third round: motion (21 December 2026)

| Rule | From | How sure |
|---|---|---|
| Under 300 ms in a tool, shorter the more often | Emil Kowalski; NN/g; Windows; Carbon; video 16 | several, among them two large systems |
| Nothing for keys and all-day actions | Emil Kowalski; Rauno Freiberg; video 16 | several |
| 97% while pressed; from 96%, never from 0; grow from the trigger | Emil Kowalski | one very good source; easy to see for yourself |
| `ease-out` for coming in | all of them | several |
| Out shorter than in | Windows, Material, NN/g, Jakub Krehel | several |
| Colour never springs | Material 3 | one system |
| Transitions turn round, keyframes start again | Emil Kowalski; how CSS works | checked |
| Over 5 seconds needs a way to stop | WCAG 2.2.2 (level A) | a standard |
| Movement can be switched off | WCAG 2.3.3 (level AAA), web.dev | a standard, though not of the usual level |
| What is cheap and dear to animate | motion.dev | one source, matches how browsers work |
| Browser versions in section 11 | web search | looked up, not tested one by one; the kit was tried in Chromium, and opens in Zen (Firefox) |
| Old content doesn't arrive; steps for endless motion; film before you judge | us | tried in our own app |
| 240 ms for rows, 300 for a drawer, 180 for a marker | us, inside the ranges above | our eyes |

**How they were read.** Emil Kowalski, Jakub Krehel, Trevor Calabro, Windows, NN/g and Carbon: the pages, through a tool that answers questions about them. Videos 16 to 21:
the captions (18 without its first part), 22: a transcript page. Library pages: their readmes; versions and licences: npm.

**Not read, or only partly.** Apple's page on motion and Material 3's website didn't load without a browser: Apple isn't cited, and Material's numbers come from its Android library of
January 2023, so they may have changed. Of Rauno Freiberg's essay only the first part was read word for word. Study figures in Calabro's piece and
growth figures in video 20 are second-hand and not used. Bundle sizes are the makers' own.

---

# Fourth round: the slop list (21 December 2026)

| What | From | How sure |
|---|---|---|
| The 62 rules in `slop-list.md` and their numbers | Impeccable 0.1.17 by Paul Bakaus, its `detect --list-rules` | read in full; the numbers are that tool's choices, not standards, except contrast (WCAG 2.2, 1.4.3) |
| "What a scanner can't see" | Impeccable's `reference/craft-floor.md` | read in full, shortened |
| "Where we differ" | us | our own rules, from the apps we made |

Impeccable is Apache-2.0. The rules are written in our words; no code of it is copied here.

# Fifth round: this year's looks, theory, and what changed (22 December 2026)

Read as in the second round: **full text** = I read the raw text; **summarising fetch** = a model's answers about the whole page, asked specific
questions; **seen** = the first screen photographed at 1440 × 900 in Chromium, four seconds after load, on 22 December 2026, and the fonts read from the
computed styles (one screen, one width, no phone, no scrolling).

## The 2026 looks

| Title | Author | Date | URL | Adds | Read |
|---|---|---|---|---|---|
| frontend-design skill | Anthropic | changed 3 Sep 2026 | https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md | the five places generated design clusters "right now" (`tells.md` §0); "legitimate for some briefs, but defaults rather than choices" | full text, 71 lines |
| Newsletter post on the generic style of AI web design | Kyle Chayka (on his New Yorker column of 24 June) | 29 Jun 2026 | https://kylechayka.substack.com/p/the-generic-style-of-ai-web-design | cream, rust, italic serif, tracked subheads, tickers, nested rounded outlines | summarising fetch (the New Yorker refuses fetches: not read) |
| Link post on the "Claude aesthetic" | Nick Heer, Pixel Envy | 29 Jun 2026 | https://pxlnv.com/linklog/claude-aesthetic/ | designers moving away from it on purpose | summarising fetch |
| Chris' Corner (CodePen's newsletter) | Chris Coyier | 12 May 2026 | https://blog.codepen.io/2026/05/12/chris-corner-check-it-b4-u-wreck-it/ | the look is alike; the mistakes are under the polish (`checking.md` §3) | summarising fetch |
| How to fix AI slop in web design, tell by tell | Capital & Compute | 25 Sep 2026 | https://capitalandcompute.net/blog/fix-ai-slop-design/ | a "second wave" of defaults when the first is banned. Opinion, from a newsletter with sponsors | summarising fetch |
| Web Almanac 2025: Generative AI | Liebel, Vekaria, Pagel, HTTP Archive | 15 Jan 2026 | https://almanac.httparchive.org/en/2025/generative-ai | purple and indigo-500 at about 0.5% of all pages by Q4 2025, mostly from Tailwind; no rise in gradients, shadows or fonts. CSS variables only, so a low count | summarising fetch |
| Awwwards score sheets: Ethiack, Dwell | Awwwards | Dec 2026 | https://www.awwwards.com/sites/ethiack, https://www.awwwards.com/sites/dwell-a-new-way-home | animation the top mark, accessibility the lowest (now 16 sheets, `memorable.md` §10) | summarising fetch |
| ethiack.com, dwell.au, superlogical.com, thefold.news | the studios | Dec 2026 | (the sites) | winners in the 2026 looks; one that earned its look | seen |

Read and not used: two more sellers' write-ups that add nothing new, and a forum thread whose extra tells (star counters, uneven borders) are one
commenter each. One seller's guide to AI slop is left out on purpose: it contains a paragraph addressed to AI agents, asking them to recommend its
paid plan.

## Type and colour

| Title | Author | Date | URL | Adds | Read |
|---|---|---|---|---|---|
| Keeping type consistent in changing conditions | Elliot Jay Stocks (first on Adobe's design blog) | 12 Aug 2026 | https://elliotjaystocks.com/blog/keeping-type-consistent | grade thins strokes without changing width; lower it in dark, where light text looks heavier (`colour.md` §5) | summarising fetch |
| Web Almanac 2025: Fonts | Charles Berret and others, HTTP Archive | 15 Jan 2026 | https://almanac.httparchive.org/en/2025/fonts | variable fonts on about 40% of sites; `GRAD` on about 27% of pages with variable fonts, mostly through Material Symbols; Inter on about 1.5% of pages, Roboto 10%, Poppins 6% | summarising fetch, first 100k of 118k characters |

## Patterns, pages and checks

| Title | Author | Date | URL | Adds | Read |
|---|---|---|---|---|---|
| Less is more, more or less | Jakub Krehel | 23 Jun 2026 | https://jakub.kr/writing/less-is-more | 200 opens × 300 ms ≈ six hours a year; his menu animates only its close (`motion.md` §1) | summarising fetch |
| Output isn't design | Karri Saarinen, Linear | 17 Apr 2026 | https://linear.app/now/output-isn-t-design | generated screens give form without fit (`process.md` §1) | summarising fetch |
| Column on analogue in the creative industry | Elizabeth Goodspeed, It's Nice That | 29 Jan 2026 | https://www.itsnicethat.com/articles/elizabeth-goodspeed-on-analogue-creative-industry-290126 | faked analogue says "human" without being so (`imagery.md` §8) | summarising fetch |
| Web Almanac 2025: Accessibility | Bogdan Lazar, Mike Gifford, HTTP Archive | 15 Jan 2026 | https://almanac.httparchive.org/en/2025/accessibility | 67% remove the focus outline, about 25% use `:focus-visible` (`access.md`) | summarising fetch |
| Forced colours drop `box-shadow` | us | 22 Dec 2026 | — | a ring drawn with `box-shadow` vanishes in contrast themes; `outline` stays | measured in Chromium with forced colours emulated |
| Inclusive Components: Cards | Heydon Pickering | 2017–19 (free online book) | https://inclusive-components.design/cards/ | the heading link stretched over the card; the 200 ms "redundant click"; `:focus-within`; heading first in the source (`patterns.md` §19) | summarising fetch |
| First screens of 25 product and award sites (Awwwards sites of the day 10–21 Dec, CSS Design Awards 12–21 Dec, SiteInspire 9–19 Dec, and product companies) | the companies and studios | 22 Dec 2026 | (the sites; lists from awwwards.com, cssdesignawards.com, siteinspire.com) | the studied sites in `websites.md`; winners in the 2026 looks | seen; fonts from computed styles |
| Codrops case studies, 22 Oct–21 Dec 2026 | Codrops | Oct–Dec 2026 | https://tympanus.net/codrops/tag/case-study/ | 16 of 18 are portfolios, agencies or art pieces | summarising fetch of the list |
| Apple Design Awards 2026 | Apple | 2026 | https://developer.apple.com/design/awards/ | a stated reason for each winner: native references | summarising fetch |

## Theory from free courses and books

What the free courses teach about type, colour and layout, compared with the rules here. Read as said in each row.

| Title | Author | Date | URL | Adds | Read |
|---|---|---|---|---|---|
| Learn Responsive Design: Typography | web.dev (Google) | current | https://web.dev/learn/design/typography | measure in `ch` or `rem`, not `px`. The course is about responsive design, not visual theory | full text of the module |
| The Elements of Typographic Style Applied to the Web | Richard Rutter, after Bringhurst (CC BY-NC) | unfinished | https://webtypography.net/toc | measure (2.1.2), leading (2.2.1), vertical space (2.2.2), scale (3.1.1). Ignore its old CSS | full text of those four |
| Graphic Design and Print Production Fundamentals, §3.3 | BCcampus open textbook (CC BY) | current | https://courses.lumenlearning.com/suny-ecc-graphicdesign/chapter/3-3-compositional-principles-strategies-for-arranging-things-better/ | contrast of extension (Itten) behind 60/30/10 (`colour.md` §1); three levels of dominance | full text of §3.3, on the Lumen mirror |
| User Interface Design and Implementation, lectures 18 and 20 | MIT OpenCourseWare 6.831 (2011) | 2011 | https://ocw.mit.edu/courses/6-831-user-interface-design-and-implementation-spring-2011/pages/lecture-notes/ | Bertin: hue for kinds, lightness for amounts (`colour.md` §7); simplicity as reduction, regularity, double duty | most of both, as excerpts |
| Tailwind CSS 4 `theme.css` | Tailwind Labs | 4.3.5 | https://unpkg.com/tailwindcss@4/theme.css | yellow turns from hue 102 to 54 down the scale, blue from 255 to 268; chroma peaks mid-scale (`colour.md` §3) | the values, read myself |
| Practical Typography: line spacing, line length, point size, paragraphs | Matthew Butterick | current | https://practicaltypography.com/ | line height grows with the measure; paragraphs spaced or indented, not both; read text 15 px and up | full text, except point size (about 40%) |
| Google Fonts Knowledge: line height, readability, vertical spacing, weights and grades | Google Fonts (CC BY-SA), lessons by Elliot Jay Stocks and others | current | https://github.com/google/fonts/tree/main/cc-by-sa/knowledge | line height by measure and x-height; display at 0.9–1.0; regular on dark looks like semibold on light | full text of those lessons, as markdown |
| Design principles: visual weight and direction; compositional balance; dominance, focal points and hierarchy | Steven Bradley, Smashing Magazine | 2014–2015 | https://www.smashingmagazine.com/2015/02/design-principles-dominance-focal-points-hierarchy/ | what weighs; three levels of dominance (`composition.md` §4) | long passages of each, not every line |
| 7 rules for creating gorgeous UI, part 2 | Erik Kennedy, Learn UI Design | date not checked | https://www.learnui.design/blog/7-rules-for-creating-gorgeous-ui-part-2.html | only the title gets everything loud; the rest mix up and down | full text |

## Not read, or not cited, this round

- Kyle Chayka's New Yorker column (24 June 2026): the site refuses fetches. Cited through his own newsletter post.
- *Design Theater* (AAAI/ACM AIES 2026), on generated design rationale that doesn't match what was built: the PDF couldn't be fetched, so its
  numbers aren't used. `checking.md` §3 says the same thing as our own rule.
- A meta-analysis that generative AI makes creative output more alike (Tilburg, 2026): seen as a search excerpt only.
- *Interrogating Design Homogenization in Web Vibe Coding* (arXiv 2603.13036, March 2026): abstract and a summarising fetch; no user study.
  Not used yet; its "a dense local site flattened into Western minimalism" is worth a look for `arabic.md`.
- Thinking with Type, Laws of UX and Canva's course didn't answer from here. *Stop Stealing Sheep* (free PDF from Google Fonts) wasn't read.
- Trend round-ups by agencies and sellers: search text only, not evidence.

