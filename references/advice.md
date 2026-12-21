# Advice, second round

Deeper notes by topic from a second research round (20 December 2026, 67 sources). Read the section you need; each ends where good sources disagree. The first-round rules in the other references still hold unless a line here says a source contradicts them (those were fixed in place).


Only what is new compared with the current `references/`. Where a source agrees with the skill, I say so in one line and move on.
*(my judgement)* marks what no source said. Full source entries are in `sources.md`. Videos are listed in `sources.md` §2, with what each teaches.

## Contents

1. Colour: method, contrast, colour blindness, charts, what real products do · 2. Type · 3. Layout and density · 4. Motion ·
5. Words · 6. Empty, error and loading states · 7. Forms · 8. Phones · 9. Desktop conventions · 10. Performance as design ·
11. Accessibility · 12. New tells and fixes · 13. Quality and process · 14. Where good sources disagree

---

## 1. Colour

### 1.1 Build scales, not swatches

- **Perceptual lightness first.** HSL's lightness isn't what eyes see: at the same HSL lightness, blue looks dark and yellow looks light (Stripe 2019).
  Adam Argyle's demo: every hue at HSL 50% measured anywhere from about 30 to 97 in perceived lightness, while OKLCH at L 50 stayed even.
  Evil Martians: "HSL is bad for color modification". The skill already says to use OKLCH; these are the reasons.
- **Give each step a job** (Radix's 12-step scale):
  - 1–2: backgrounds;
  - 3–5: component normal, hover and pressed;
  - 6–8: borders (non-interactive, interactive, strong and focus);
  - 9–10: solid fill and its hover;
  - 11–12: dim and normal text.
  The kit's tokens are a compressed version of this. A full 12-step scale per hue makes hover and pressed states free. *(my judgement)*
- **Contrast by step distance.** Stripe tuned its scales so that any two colours **five or more steps apart pass 4.5:1**, and four or more pass 3:1.
  Then a designer never has to measure a pair inside the system. *(Worth copying if the skill grows a scale generator.)*
- **Rule of thumb from Argyle**: a lightness difference of about 60 (OKLCH L, out of 100) between text and surface gives comfortable contrast.
  It's his estimate, and generous: my measured palettes pass 4.5:1 at about 45–50.
- **Chroma peaks in the middle.** Very light and very dark steps need less chroma, or they turn muddy or fall out of gamut (Argyle; Datawrapper says the same for charts).
  Dark colours crowd below L 10.
- **Gamut.** Browsers clip OKLCH colours outside sRGB or P3, and clipping can shift the hue. Give an sRGB value and a P3 value inside `@media (color-gamut: p3)` (Evil Martians).
  The script here reduces chroma until the colour fits sRGB, keeping L and hue.
- **Tinted greys.** Schoger (two videos) and Linear agree: greys with a little of a hue look finished. For HSL, raise saturation at the light and dark ends to keep the tint even (Schoger).
  The opposite view is in §14.

### 1.2 Contrast: WCAG 2, APCA, and what to do

- **Keep WCAG 2 as the baseline.** APCA was removed from the WCAG 3 draft in July 2023. The April 2026 editor's draft says the contrast algorithm is "yet to be determined", and WCAG 3 is "perhaps 2030 at the soonest" (Roselli 2026).
  If you also use APCA, pick colours that pass both, or write down why one fails.
- **Who prefers APCA:** Vercel's guidelines ("prefer APCA over WCAG 2"), Radix (steps 11 and 12 guaranteed at Lc 60 and Lc 90 on step 2), and Evil Martians.
- **Licence.** The APCA reference code (apca-w3) is licensed for W3C/WCAG use. Any public tool must follow the current constants and output clamp exactly, or it breaches the licence.
  That's why `palettes.py` doesn't compute APCA. Check with the official tool instead.
- **Every pair, in every theme, in CI.** GitHub Primer audited over 100 pairs across all themes. They blend translucent colours onto the real background before measuring, and the script runs as a check on every pull request.
  The skill's `look.mjs` measures the rendered page; a token-level check would catch regressions before anything is drawn. *(my judgement on combining both)*
- **Text on a coloured surface** takes a colour tinted from that surface, not grey (Schoger: "don't use gray text on colored backgrounds"; the skill agrees).
  To lighten text on a strong colour without losing intensity, **turn the hue towards the nearest bright hue** (blue towards cyan) instead of only raising lightness (Schoger).
- **Bright accents (yellow, lime, amber) take dark text.** White on them can't reach 4.5:1 without turning the colour into bronze (Schoger; Radix lists Sky, Mint, Lime, Yellow and Amber as dark-text colours).
  When the brand colour is yellow or red, **use near-black for the main button**, and keep the brand colour for the brand (Schoger, Transistor).
- **Soft badges and alerts**: a pale background with dark text of the same hue passes more easily than white on a strong colour (Schoger). See the tell in §12 before overusing it.

### 1.3 Colour blindness

- Simulate protanopia and deuteranopia with **Viénot 1999 or Brettel 1997**, and tritanopia with Brettel. Decode sRGB to linear first, or "colors look way too dark" (DaltonLens).
- **Vary lightness, not only hue** (Datawrapper). In my first palette run, danger and success set at the same contrast were only 0.04–0.06 apart in OKLab under simulated deuteranopia. An orange or red accent also collapsed into warning, at 0.01–0.03.
  The fix in `palettes.py`: each palette searches hues and lightness targets for danger, warning and success, and fails if any pair of those three plus the accent is under 0.08 apart. In the final run every palette passes; the closest pairs are 0.080–0.100.
  Two palettes with warm accents had to move the accent's lightness in light mode to pass (moss-copper +0.09, charcoal-signal +0.05). Charcoal-signal also takes a magenta-leaning danger (`#b23571`) and a dark brown-gold warning (`#5c3b00`). A warm accent next to amber and red is the hardest case. *(the 0.08 floor is my judgement)*
- Blue and red, not green and red, for good and bad in charts (Datawrapper). Words and shapes as well, always (the skill's rule).

### 1.4 Chart colours

- 3 to 10 categorical colours, each at a different lightness; tinted greys for context and missing data; less saturated versions for big areas (Muth, Datawrapper).
- Choosing them is an optimisation: perceptual distance, colour-blind distance, contrast with the background, and easy-to-name colours whose names differ. `category-colors` does it (Ström-Awn).
- 3:1 against neighbours for marks narrows what's possible (Muth).

### 1.5 Accent restraint, from real products

- **Linear**: a theme from three values (base, accent, contrast); a dimmer frame (already in the skill).
- **Stripe**: "Accessible doesn't mean vibrant." They kept hues vibrant by tuning them within Lab rather than darkening everything.
- **GitHub**: CVD-friendly and high-contrast themes on the same token layers. Fixes were kept to "the smallest possible change to the overall user experience".
- **Transistor redesign** (Schoger): yellow brand, dark grey primary button, yellow only in the brand.
- **Attio's designer** (Baytaş, Config 2026): reduce light. Dim everything not in focus when one item is hovered. This is reduction as a design method, not only a dark mode. *(the dimming is his own site's interaction)*

### 1.6 The palettes

`palettes.md` and `palettes.json` hold ten complete palettes in light and dark, every pair measured, with a colour-blind check.
They avoid purple, default shadcn grey and beige with a serif. Their accents are not the skill's six (marigold, pine, coral, Windows blue, turquoise, rose), but two are blues (cobalt and a lighter sky) beside the skill's Windows blue, and one has no accent hue at all (sandstone-carbon).
`palettes-preview.png` shows all twenty themes on one small sample.

## 2. Type

- **Butterick's numbers** for reading text: 15–25 px on screen; line spacing 120–145%; 45–90 characters a line; caps and small caps with 5–12% extra letter spacing.
  Bold or italic as little as possible, "and not together". The skill's 50–75 characters and 1.5–1.6 fit inside these.
- **Base size 16 px** for apps you read in, with spacing scaled to the font (Schoger, Transistor: from 14 to 16 px). The skill's dense palettes use 13–15 px; that's fine for tools, and the 16 px floor in inputs on phones still applies.
- **Typographic details** (Vercel):
  - curly quotes;
  - the single ellipsis character (…), not three dots;
  - a non-breaking space between number and unit (`10&nbsp;MB`);
  - `translate="no"` on brand names and code;
  - `scroll-margin-top` on headings you link to;
  - no widows or orphans.
- **The active tab or link by colour, not weight**: bold text is wider, so the row shifts when you switch (Schoger, Transistor).
  The kit's `Segmented` already keeps room for the bold word. Do the same for `Tabs` and sidebar items, or use colour.
- **Bigger text reads louder.** When you raise text size, lower its contrast a step (still passing) so it doesn't take over (Schoger).
- **System fonts.** Butterick advises against them for documents. Schoger likes the system stack in apps. The skill avoids reflex choices but allows Segoe UI for Windows-native looks. For desktop apps meant to feel native, the system font is a decision, not a default. *(my judgement)*

## 3. Layout and density

- **Start with too much space and remove it**, instead of adding a little at a time. Adding stops at "no longer bad" (Schoger).
- **The width of an input is a hint**: a postcode field is short (Schoger).
- **Inputs and buttons 40–48 px tall** in consumer apps (Schoger, both videos). The skill's denser palettes go to 28–36; keep them for expert tools.
- **Max content width** of about 960–1024 px for forms and settings (Schoger); about 1000–1100 px for a settings page (Microsoft).
- **Density as a setting** for data: Carbon's five row heights (24–64 px). Everything attached to the table uses the same size.
- **Separate with a change of background before a border**; too many borders look busy (Schoger, both videos; the skill agrees).
- **Labels can go** when the value explains itself: a price has a currency sign, a website ends in .com. Then you're free to rank by importance (Schoger).
- **Consolidate columns** that are never sorted: put secondary facts under the primary one in a dimmer line (Schoger; the Balsamiq webinar).
- **Don't stretch to fill a huge screen.** Do a site visit, or a screen share, to see the user's real monitors: a logistics team worked on three screens, one of them vertical (Balsamiq webinar).
- **Check at 50% zoom** to imitate an ultra-wide screen (Vercel).

## 4. Motion

*The full chapter is now `motion.md`; these are the notes from the second round.*

Mostly agrees with the skill. New:

- **Light gestures act during the gesture; destructive ones wait for its end**, so people can change their mind (Rauno).
  A pinch scales at once, with no threshold, to show the thing can be handled. Animations should be interruptible.
- **Things done all day don't animate.** Raycast has no open animation and is "the optimal experience". Keyboard-triggered actions that repeat should never animate. UI motion stays under 300 ms (Emil Kowalski; the skill agrees).
- **Tooltips**: a delay before the first, then neighbours open at once with no animation (Emil; Vercel). The kit's `Tips` already does the "second tip without a wait" part; check that it also skips the animation.
- **Never `transition: all`**; prefer CSS, then the Web Animations API, then a library (Vercel).
- **Motion over 5 seconds** next to other content needs pause, stop or hide controls (Vercel; this is WCAG 2.2.2).
- **Shadows** (if the skill ever adds levels):
  - one light source, so every shadow shares the same offset ratio;
  - offset and blur grow with height while opacity falls;
  - several layers for softness;
  - shadows tinted from the background, not black (Comeau);
  - Schoger splits each shadow into a tight ambient one plus a soft directional one.

## 5. Words

- **Error wording is written per case**, and says what to do. GOV.UK's patterns are a ready library:
  - "Enter your date of birth";
  - "Date of birth must include a month";
  - "must be a real date";
  - "The selected file must be smaller than 2MB";
  - "could not be uploaded – try again".
- **Confirmation dialogs**: restate the request, name the item and its effects, and name buttons by outcome ("Delete file" / "Keep file"). No default "Yes".
  For the worst actions, ask for a typed word (Nielsen). "If you warn people too much, they stop paying attention."
- **Ellipsis on menu items that open something more** ("Rename…") and on progress ("Saving…") (Vercel; Apple's menu guidance says the same for items that need more input).
- **Say what the assistant can't do**, in its first message (NN/g 2026).
- **Plain feature names**, not branded ones, around an AI input (NN/g).
- **Human values in tables**: carrier names rather than codes, "Nov 11" rather than 11/11 (Balsamiq webinar). Spell out months to avoid 10/11 confusion (NN/g).
- **Windows theme wording**: "Light", "Dark", "Use system setting" (Microsoft).
- **Vercel's copy rules are explicitly brand preferences** ("They aren't universal guidelines"): Title Case, "&". Don't copy them as rules.

## 6. Empty, error and loading states

| Wait | Show | Source |
|---|---|---|
| under 0.1 s | the result is the feedback | Nielsen |
| under about 1 s | nothing; a flash makes it feel slower | Primer, NN/g skeletons |
| from 150–300 ms (Vercel) or 0.3 s (the skill) | a loader may appear, but then **stays at least 300–500 ms** | Vercel |
| 1–3 s | indeterminate: spinner beside words, or a skeleton for a big area | Primer |
| 3–10 s | determinate if at all possible | Primer |
| over 10 s | percent done, time left, a way to stop; run it in the background if possible | Nielsen, Primer |

- **A skeleton matches the final layout exactly** (Vercel). Not a frame-only skeleton: people think it's broken (NN/g). Not for uploads or downloads: those take a progress bar (NN/g).
- **Load what you have**: don't wait for a whole list before showing any of it. Don't put a loader on every element. Avoid layout shift (Primer).
- **`aria-busy`** on a region while it updates; `role="status"` for results (Primer).
- **Empty citations are said out loud**: "Empty states maintain trust, filler content erodes it" (Shape of AI).
- **Show early, rough results** for long jobs, as flight search does (YC review).

## 7. Forms

See `patterns.md` §5 for the full rules. The essentials:

- Error summary at the top with focus and links; "Error:" in the title; keep everything typed (GOV.UK).
- **Validation timing**: GOV.UK says submit, not blur; Friedman says reward early, punish late; Vercel says allow incomplete submissions so validation can run. See §14.
- Ignore harmless extra characters (spaces, hyphens, dictation punctuation) instead of rejecting them (GOV.UK).
- Turn off the browser's own validation (GOV.UK).
- Keep Submit enabled; disable it only once sending starts, and send an idempotency key (Vercel). Disabled-for-incomplete leaves people guessing (Friedman).
- Enter submits a single text input; in a textarea, Ctrl/⌘+Enter submits (Vercel).
- No spellcheck in email, code and username fields (Vercel). `autocomplete` tokens such as `bday-day` (GOV.UK, WCAG 1.3.5).
- Accept month names in dates (GOV.UK research).

## 8. Phones

The skill's `phone.md` covers most of this. New:

- **`touch-action: manipulation`** on controls, to remove the double-tap zoom delay (Vercel).
- **Keyboard and sheets on iOS**: Safari pushes the page up instead of resizing it, so size sheets with the `VisualViewport` API (Adobe).
- **Gestures always have a tap, click or key alternative** unless the gesture is the point (Vercel).
- **Onboarding**: no card deck; tips at first use; visible Skip (NN/g).

## 9. Desktop conventions (platform guidelines the skill doesn't cite yet)

**macOS** (Apple HIG, *The menu bar* and *Keyboards*):
- **Menu order**: App name, File, Edit, Format, View, app menus, Window, Help.
- **Always show the same menu items**; disable what can't be done now, don't hide it.
- **One-word menu titles**; Title Case if longer.
- **Support the standard shortcuts** of standard items (copy, paste, save, print) and **don't give them other jobs**.
- The app menu starts with "About AppName", then "Settings…".
- Support Full Keyboard Access.

**Windows** (Microsoft, *Keyboard accelerators*):
- **Standard accelerators**:
  - Ctrl+E edit; F2 rename;
  - Ctrl+N new; Ctrl+Shift+N new secondary item;
  - **Del delete with undo, Shift+Del without**;
  - Ctrl+F find, F3 next result;
  - **F6 / Shift+F6 next and previous pane**;
  - F5 or Ctrl+R refresh;
  - Ctrl+0 reset zoom;
  - Ctrl+W close; Ctrl+Y redo.
- **Show the shortcut in the tooltip**, "Copy (Ctrl+C)", and next to menu item text.
- **Scope** context-menu shortcuts to their list. Text boxes' own shortcuts win when they have focus. Localise shortcuts in localised apps: Spanish Windows uses Ctrl+N for bold.

**Settings** (Microsoft): see `patterns.md` §13.

**Note on the skill's `desktop.md`** (line 24: "Ctrl+K find"): it should read "Ctrl+K command palette". Find is Ctrl+F on Windows (Microsoft) and ⌘F on the Mac. F6 to cycle panes would suit apps with panes. *(my judgement on the wording fix)*

## 10. Performance as design

- **INP**: 200 ms or less is good, over 500 ms is poor. "The next frame … is the earliest opportunity" to show a press was noticed (web.dev).
- **Mutations** (POST, PATCH, DELETE) should finish in under 500 ms; otherwise go optimistic, with rollback or Undo (Vercel).
- **Virtualise long lists**; preload only above-the-fold images, with set dimensions; subset fonts; prefer a looping `<video>` to a GIF (Vercel; the skill has most of this).
- **Latency is the interface** in voice and agents: show it in developer mode, and design for interruption (YC review).
- **Trade quality for speed** to keep people in the loop: a blurry preview now, the full render in 12 minutes (YC review, Argil).
- **Don't use skeletons to hide slowness**: they aren't a substitute for making it faster (NN/g).

## 11. Accessibility

- **Toasts** (Roselli): live regions read raw text, so no controls inside them. A toast that dismisses itself fails WCAG 2.2.1 unless the timing can be changed.
  Prefer a persistent message area, or a "messages holder" where messages wait until dismissed.
  `alert` is assertive; `status` and `log` are polite; none of them should take focus. The live region must exist in the page before the message arrives.
- **Native first**: the native `<select>` beat every custom single select in Higley's study. "No ARIA is better than Bad ARIA" (APG).
- **Speech control**: Dragon users can't activate a native file input by voice; GOV.UK rebuilt its upload control as a button for that.
- **Focus vs selection** must look different in trees and grids (APG).
- **Disabled controls**: `aria-disabled` plus a reason keeps them findable (Friedman).
  Primer advises against `aria-disabled` on the button that started a process. Disable briefly after a click instead, with a busy label.
- **Test with assistive technology.** The APG examples are "not intended for production". Adobe found VoiceOver, NVDA and TalkBack all behave differently: "manual testing is irreplaceable".

## 12. New tells, with fixes

Additions to `tells.md`.

| Tell | Why it reads as AI-made | Fix | Source |
|---|---|---|---|
| **Badge or pill above the headline** ("✦ New: AI-powered") | a top pattern in an audit of Show HN launch pages | delete it; if the news matters, say it in the headline | Superdesign (citing that audit) |
| **Glassmorphism**: frosted panels on a blurred blob | same audit; also YC's review shows prompts asking for it by name | flat surfaces; depth from lightness steps | Superdesign; YC review |
| **Soft-tinted pill badge on every status** (pale green "Active", pale red "Failed") | Refactoring UI taught this in 2019 and Tailwind made it one class; models learned it everywhere *(my judgement on why)* | a word, or an icon and a word, in the text colour; colour only for the exception | Schoger recommended it; the skill's "show the exception" |
| **Small bold capital labels** over every group | also 2019 Refactoring UI advice, now default output *(my judgement)* | sentence-case labels in the dim colour, or none if the content explains itself | Schoger (for); the skill (against) |
| **Icon in a tinted circle** before every heading | Schoger used it to make icons "appear larger"; now a stock card pattern *(my judgement)* | the icon alone, at text height, or no icon | Schoger (for); the skill's tells |
| **Joke loading messages** that flash by ("assembling pixels with tweezers") | entertaining once, says nothing about progress | steps that stay on screen, a time estimate, early results | YC review |
| **"Ask me anything"** as an assistant's greeting | overpromises; people don't learn what it does | one line of what it can and can't do, plus 3 tailored suggestions | NN/g 2026 |
| **Deck of welcome cards** | added by reflex; NN/g doesn't recommend it | no onboarding, or one tip at first use | NN/g 2020 |
| **Disabled Submit until the form is valid** | common generated pattern *(my judgement)*; blocks without saying why | enabled Submit, errors on submit, summary at the top | Friedman; GOV.UK |
| **Everything centred with three feature boxes and an icon each** | the "statistical centre" of training data | already in `tells.md`; Superdesign's term for the cause is "distributional convergence" | Superdesign |

**A process fix that works on the model itself.** Superdesign credits **style-anchor prompting** ("make it look like a Qt app") with removing most of the slop feel.
They also split taste direction, visual exploration and implementation into separate steps. The skill's "samples first" already does the second; the anchor is a cheap extra for the brief. The author sells a design agent, so weigh the claim.

## 13. Quality and process

- **Quality is a choice made by individuals**, not a process (Saarinen, Linear, Config 2025).
  Linear's practices: small teams that iterate together without hand-offs; MVPs only internally or in limited betas; **every bug fixed within 7 days**; judgement over A/B tests. Quality covers the whole experience, including sales and support.
- **Ship accessibility fixes as the smallest visible change**, behind a feature flag, with interviews before a full rollout (GitHub Primer).
- **Watch people work** before designing a data screen: a screen share counts. Review the raw data with them to find what is never used (Balsamiq webinar).
- **One decision that makes a hundred others**: Baytaş's dark-only rule is an example of a design philosophy that removes choices. The skill's "Decide first, in writing" is the same idea. *(my judgement on the link)*

## 14. Where good sources disagree

| Question | One side | Other side | What I'd do *(my judgement)* |
|---|---|---|---|
| When to validate | GOV.UK: on submit; never on blur | Friedman: blur is common; reward early, punish late. The skill: on blur | submit first; then live re-checking of fields that have shown an error |
| Toast with Undo | the skill: 8 s; Vercel: undo "within a safe window" | Roselli: no controls in toasts, no auto-dismiss; Carbon: toast with action stays until dismissed | stays until the next action or dismissed; Ctrl+Z as well |
| Show a loader | Vercel: after 150–300 ms, minimum 300–500 ms; the skill: a small sign after 0.3 s | Primer and NN/g: nothing under 1 s | 0.3 s, then at least 0.5 s on screen; full skeletons only past about 1 s |
| Contrast maths | Vercel: prefer APCA; Radix and Evil Martians use it | Roselli: WCAG 2 is the baseline; APCA isn't in WCAG 3 | WCAG 2 must pass; APCA as a second opinion with the official tool |
| Following a streaming answer | the skill: pin to the end while the reader is there | NN/g 2026: keep the start of the new answer in view | pin the start once the answer fills the view |
| Pure black vs tinted ground | Baytaş: start from #000; tinting creates needless light | Linear, Schoger, the skill: tinted greys | tinted, for tools; pure black is a valid brand decision if made on purpose |
| Zebra stripes | Schoger: yes; Carbon: optional | the skill: hairlines, no stripes | stripes for wide tables read across many columns; hairlines otherwise |
| Secondary text by opacity | Balsamiq webinar: opacity | Schoger and the skill: a solid, hand-picked colour | solid colour (opacity changes contrast on every surface) |
| Row actions on hover only | Balsamiq webinar: yes | the skill and keyboard/touch needs: no | always reachable by keyboard and touch; showing them on hover only as a visual extra |
| Destructive buttons red | common default | Schoger: if it isn't the main action, a quiet secondary style; hierarchy before semantics | red only in the confirmation step |
| Native vs custom select | Higley: native wins | the kit: Radix Select | native in forms; custom only for rich options |
| Title Case | Vercel brand, Apple menu titles | the skill, GOV.UK: sentence case | sentence case, except macOS menu titles |
| Confirmation vs undo | the skill: undo beats "Are you sure?" | Nielsen: pair them; confirm the serious and irreversible | both, as Nielsen says |
| Tool steps open or closed | AI Elements: completed and failed tools open by default | the skill: closed, the summary says what happened | closed, with failures said in the closed line |
