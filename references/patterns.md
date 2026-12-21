# The bigger parts: when, when not, traps

Read the entry before using or building one of these. **Most are in the kit now** (marked ✓ with their names): the entry says when to use them and what people get wrong, the
kit's own page how to call them. Lines marked *(my judgement)* are the researcher's, not a source's. Sources are in `sources.md`, second round.

| Entry | In the kit |
|---|---|
| 1 Data grid | ✓ `DataGrid`. Not: editing in cells, moving columns, thousands of rows drawn at once |
| 2 Combobox, multi-select | ✓ `Combobox`, `MultiSelect`. Not: a sheet for phones |
| 3 Dates | ✓ `DateInput`, `DatePicker`, `DateRange`, `Calendar`. Not: other calendars than the Gregorian |
| 4 Tree | ✓ `Tree`. Not: choosing several, renaming, dragging |
| 5, 6 Forms | ✓ `ErrorSummary`, `useForm`, `FieldGroup`, `CharacterCount` |
| 7 Upload list | ✓ `UploadList`, `useUploads` |
| 8 Steps, task list | ✓ `Stepper`, `StepButtons`, `TaskList` |
| 9 Inline edit | ✓ `InlineEdit` |
| 10 Undo history | ✓ `UndoHistory`, `useUndo`, `useUndoKeys` |
| 11 Notifications, banner | ✓ `NotificationCentre`, `Bell`, `Banner` |
| 12 First run | ✓ `FirstRun` |
| 13 Settings page | ✓ `SettingsPage` |
| 14 Pricing | ✓ `Prices` |
| 15 Charts | small ones only: `Sparkline`, `BarList`, `Meter`. Others: Recharts |
| 16 Timeline | ✓ `Timeline` |
| 17 AI parts | ✓ `Reasoning`, `ToolCall`, `Cite`, `Sources`, `Suggestions`, `Variations`, `LongRun`, `PlanApproval`, `VoiceButton` (its look; the microphone is yours) |

Each entry gives:

- when to use it, and when not;
- the behaviour and accessibility rules people get wrong;
- the states it needs;
- its sources (full entries in `sources.md`).

*(my judgement)* marks what no source said. A new part follows the kit's rules: tokens only, accent kept rare, `dir="auto"` on people's text, and motion only inside `no-preference`.

## Contents

1. Data grid · 2. Combobox and multi-select · 3. Date input, date picker, date range · 4. Tree · 5. Error summary and form validation ·
6. Character count · 7. Upload list · 8. Stepper / wizard and task list · 9. Inline edit · 10. Undo history ·
11. Notification centre and banner · 12. First run and onboarding · 13. Settings page (beyond SettingRow) · 14. Pricing (beyond Prices) ·
15. Charts · 16. Timeline / activity feed · 17. AI parts: reasoning, tool call, sources, suggestions, regenerate and branches,
long-running generation, voice input, plan and approval · 18. Library pointers · 19. A card you can click

---

## 1. Data grid (extends `Table`)

**Use it when:**
- people **find**, **compare**, **view or edit**, and **act on** many records. These are NN/g's four table tasks.

**Not when:**
- there are fewer than about five rows that are read, not compared (use `Facts`);
- people handle one record at a time (use a list plus a reading pane; the Balsamiq webinar shows this "master-detail" layout).

**Rules people get wrong:**

- **The first column is a readable identifier**, and columns go in order of importance (NN/g).
- **Freeze the header row** and the first column once the table is larger than the screen (NN/g).
- **Sorting.** The sort control is a `<button>` inside the `<th>`. Put `aria-sort` on the sorted header only, never on two at once, and give unsorted headers no attribute at all (Roselli).
  - Carbon uses three states (unsorted, ascending, descending). It shows the unsorted arrows only on hover, and an icon only on the active column.
  - VoiceOver on macOS and TalkBack don't announce a sort change. Add a `<caption>` hint, and make a live announcement optional (Roselli).
- **Selection.** A checkbox per row, plus a header checkbox with an **indeterminate** state (Carbon).
  - Selecting rows brings up a **batch bar above the table**. It replaces the toolbar, and row icons are disabled while it's open.
  - Cancel and deselect-all both leave batch mode (Carbon).
  - Single-select uses a radio in the first column (Carbon).
- **Editing.** Make edit mode visibly different, so nobody changes a cell by accident (NN/g).
  - Inline editing fits only narrow tables.
  - A modal editor hides the neighbouring rows; prefer a side panel that isn't modal (NN/g).
- **Keyboard: a grid or a table?** Use `role="grid"` only when the cells are interactive (APG).
  - The grid is then **one Tab stop**. Arrows move cell by cell; Home and End go to the row's ends; Ctrl+Home and Ctrl+End go to the corners.
  - Enter or F2 starts editing a cell, and Escape leaves it.
  - Shift+Space selects the row, Ctrl+A selects all.
  - With virtual rows, set `aria-rowcount` on the grid and `aria-rowindex` on each row (APG).
  - A table that only shows data stays a plain `<table>`.
- **Density.** Carbon's row heights are 24, 32, 40 (its default), 48 and 64 px. The header, toolbar and pagination use the same size as the rows.
- **Filters are visible when active** (NN/g), with a way to clear them all. Keep the toolbar to what users actually asked for (Balsamiq webinar).
- **Columns.** Hiding and reordering must be easy, and must not need drag and drop (NN/g).
- **Numbers** are right-aligned with tabular digits (already in the kit; Schoger agrees).
- **Row actions** go in a menu at the row's end. Don't hide them until hover alone: keyboard and touch can't hover (the skill's own rule; the Balsamiq webinar disagrees).

**States:**
- loading: a skeleton of rows for long loads (Carbon); nothing under about 1 s (Primer);
- empty, first time;
- empty after a filter: say what was filtered, with "Clear filters";
- error: the table stays, with a message above;
- partly loaded, with more coming;
- rows selected, in batch mode;
- a row being edited, and saving;
- a failed cell save: keep the typed value;
- too wide: scrolls in its own box, first column frozen;
- 10,000 rows: virtualise.

**Sources:** NN/g *Data Tables: Four Major User Tasks* (Laubheimer 2022); Carbon *Data table usage*; Roselli *Sortable Table Columns*; APG *Grid pattern*; Balsamiq webinar (Carlson 2021); Schoger CSS Day 2019.

## 2. Combobox (autocomplete) and multi-select

**Use it when:**
- there are more than about 15 options and people know what they're looking for;
- free text is allowed, with suggestions.

**Not when:**
- 2 to 5 options: use radios or `Segmented`;
- 5 to 15 options: prefer the **native `<select>`**. Higley's study found it the most usable single select on every platform, with 100% success;
- **multi-select from a small set**: Higley's words are "a group of checkboxes is almost certainly the way to go".

**Rules people get wrong:**

- **Pick an autocomplete kind** and declare it with `aria-autocomplete` (APG):
  - none: suggestions don't depend on what was typed;
  - list with manual selection: the typed text stays the value unless an option is picked;
  - list with automatic selection: the first match is highlighted and becomes the value when the box is left;
  - inline: the rest of the word appears selected after the cursor.
- **Focus stays in the input.** The highlighted option is pointed to with `aria-activedescendant`. Down moves into the list, Escape closes it, Alt+Down opens it without moving, Enter accepts (APG).
- **Don't filter unless you must.** Filtering confused many participants, who took it for a bug. Moving the highlight automatically to the first match scored well (Higley).
- **Multi-select: chosen items go above the input** as removable buttons. That version had 98% success and a usability score of 79.4.
  - Buttons *inside* the input scored 46.6: the input shrinks, which hurt low-vision and pointer users.
  - A comma-separated list in the input scored 66.9.
  - `<select multiple>` reached 25% success: "never, ever use" it (Higley).
- **Announce what VoiceOver won't**: the number of results, and that an option is selected. Use polite live regions, only when they add something (Adobe React Aria team).
  - `aria-activedescendant` support is uneven. NVDA stopped reading text edits while an option had virtual focus, so clear virtual focus when the text changes.
- **On phones**, open a full sheet with its own search box, and size it with the `VisualViewport` API, because iOS pushes the page up instead of resizing it (Adobe).
- Use React Aria's `ComboBox` rather than writing this by hand: the Adobe post shows how many edge cases there are. *(my judgement)*

**States:**
- closed;
- open with matches; no matches ("No project called 'foo'", with "Create 'foo'" if creating is allowed);
- loading remote results: show it inside the list, not as a spinner on the input;
- error loading;
- one chosen; several chosen (the chips wrap above);
- maximum reached; disabled; read-only.

**Sources:** APG *Combobox pattern*; Higley, *&lt;select&gt; Your Poison Part 2* (2019); Adobe, *Creating an accessible autocomplete experience*.

## 3. Date input, date picker, date range

**Use when, and not:**

| Date | Use | Source |
|---|---|---|
| One people know or can look up (birthday, the date on a document) | **three text fields**: day, month, year, in a `fieldset` with a legend | GOV.UK date input |
| Near the present (within about a year), or relative ("tomorrow") | a calendar, *and* a typeable text field | NN/g (Angie Li 2017); GOV.UK dates pattern |
| A range for booking | two months side by side, with the range highlighted and the view kept still | NN/g |
| A few valid dates only | a list of them, not a calendar (no more than about 10) | NN/g |

**Rules people get wrong:**

- **Typing always works.** A calendar is extra, never the only way in, and never JavaScript-only (GOV.UK, NN/g).
- **Never auto-advance** between the day, month and year fields (GOV.UK).
- **Accept** month names ("jan", "January"), any separator and leading zeros. GOV.UK changed its component after hundreds of users typed month names and got errors; the error count then "dropped dramatically".
- For birthdays, set `autocomplete="bday-day"`, `bday-month` and `bday-year` (needed for WCAG 1.3.5, GOV.UK).
- **Use specific error wording**, and say which field is wrong (GOV.UK):
  - "Date of birth must include a month";
  - "must be a real date";
  - "must be in the past".
- **Picker keyboard** (APG example):
  - Left and Right move a day, Up and Down a week;
  - Page Up and Page Down move a month, Shift+Page Up and Shift+Page Down a year;
  - Home and End go to the start and end of the week;
  - Enter picks the date and returns focus to the button, which is now named "Change date, 12 March 2026";
  - only one day is in the Tab order.
- **Ranges:** disable dates that make no sense (a return before the departure date). Don't move the calendar after the first click (NN/g).
- Spell out month names when you display dates, to avoid 10/11 confusion (NN/g).

**States:**
- empty; partly filled;
- invalid, per field and whole;
- out of range;
- picker open; range half-chosen;
- unavailable days;
- read-only;
- another locale's first day of the week. *(my judgement)*

**Sources:** GOV.UK *Date input* and *Ask users for dates*; NN/g *Date-Input Form Fields*; APG *Date picker dialog example*, whose code is marked "not intended for production". Use React Aria's DatePicker or DateRangePicker, as the README already says.

## 4. Tree

**Use it for:**
- nested things people open and close: files, folders, an outline, nested navigation.

**Not for:**
- two levels with few items: use grouped lists;
- deep site navigation on phones. *(my judgement)*

**Keyboard** (APG):
- **Right**: on a closed parent, opens it; on an open parent, moves to its first child; on an end node, does nothing.
- **Left**: on an open parent, closes it; on a child, moves to its parent.
- **Up and Down** move without opening or closing anything. **Home and End** go to the first and last node.
- **Type-ahead**: letters jump to the next match. Recommended for all trees, especially with more than seven root nodes.
- `*` opens all siblings. Enter does the node's default action.

**Rules people get wrong:**

- **Focus and selection are different things.** In a multi-select tree they are independent, and the visual design must tell "selected" from "focused" (APG).
  - The kit: `--lift` for selected, the focus ring for focused. Don't use one look for both.
- **Roles:** `role="tree"`, `treeitem` and `group`.
  - Only parents get `aria-expanded`.
  - If nodes load lazily, set `aria-level`, `aria-setsize` and `aria-posinset`.
  - Use either `aria-selected` or `aria-checked`, not both.
- **Multi-select:** Space toggles a node, Shift+arrows extend the selection, Ctrl+A selects all (APG's recommended model).
- Indent around 16 px a level, and align each level's icon on its own column. Long names are cut with the full name in the tip. *(my judgement)*

**States:**
- closed; open;
- loading children (inline, under the parent);
- empty folder; error loading;
- selected; focused; both;
- being renamed (F2 on Windows: Microsoft accelerators);
- a drop target while dragging, always with a "Move to…" alternative (the skill's rule).

**Source:** APG *Tree View pattern*.

## 5. Error summary and form validation

**When:**
- any form of more than one field that is checked on submit.

**Rules** (GOV.UK error summary and validation pattern unless marked):

- On a failed submit:
  - show the page again **with everything as typed**;
  - put "Error: " at the start of the page `<title>`;
  - put a summary at the top of `main` headed "There is a problem", and **move focus to it**;
  - make each item a link to its field, worded exactly like the message beside the field.
- For fields made of several inputs (date), link to the first wrong one; for radios and checkboxes, link to the first option.
- Show the most important error per field first: missing, then impossible, then fails another rule.
- **Ignore harmless extra characters**: spaces in card numbers, hyphens, punctuation added by dictation, spaces pasted before or after.
- **Turn off the browser's own validation**: you can't style its messages, and not every screen reader reads them.
- **Timing** is the contradiction listed in the research notes A1:
  - GOV.UK: on submit, not on blur.
  - Friedman: blur is common; empty required fields on submit; "reward early, punish late" (clear an error at once; flag a new one only on leaving); severe errors that typing can't fix, shown at once.
- **Keep Submit enabled** until the submission starts, then disable it, show it's busy, and send an idempotency key (Vercel). Don't disable it to mean "the form is incomplete" (Friedman): people can't tell why.
  - If you must disable, use `aria-disabled`, keep it focusable, and say why next to it.
  - Primer advises against `aria-disabled` on the button that starts a process.
- Give a way out when the validator may be wrong: an override, or "send this to support" (Friedman).

**States:**
- no errors;
- one error; many errors;
- an error fixed (the message clears at once);
- server error after a valid submit (nothing typed is lost);
- submitting (the button keeps its width).

## 6. Character count

**When:**
- only for a real limit. Test without one first. If people keep hitting a backend limit, raise the limit (GOV.UK).

**Rules:**
- Let people type **over** the limit and then edit down: never cut off a paste.
- Sighted users see the count update; screen readers hear it **when typing stops**, not on every key.
- Put the count under the box.
- Without JavaScript, show a fixed sentence: "You can enter up to 500 characters".

**States:** under; near (at 80%, say how many are left) *(my judgement on 80%)*; at the limit; over ("You have 12 characters too many").

**Source:** GOV.UK *Character count*.

## 7. Upload list (extends `FileDrop`)

**Rules:**
- Ask for uploads only when the service can't do without them (GOV.UK).
- **Let people reuse a file** they uploaded earlier in the same journey (GOV.UK). Think about shared computers before offering previews.
- **The drop zone is always visible and large**, and the button comes first (GOV.UK's 2025 component).
  - People using Dragon (speech control) can't activate the browser's native file input with voice commands; the improved component fixes that.
- **Use these error words** (GOV.UK):
  - "Select a report";
  - "The selected file must be a CSV or ODS";
  - "must be smaller than 2MB";
  - "is empty";
  - "contains a virus";
  - "is password protected";
  - "could not be uploaded – try again";
  - "You can only select up to 10 files at the same time".
- **Per file:** name, size, a progress bar with a real number (the kit's rule), Cancel, Retry, Remove. A failed file doesn't block the others. *(my judgement)*
- Check type and size again on arrival (already in the kit).

**States:**
- empty;
- dragging over (valid and invalid);
- uploading (n of m);
- one failed while others succeeded;
- all done;
- over the limit;
- offline in the middle.

## 8. Stepper / wizard, and task list

**Wizard:**
- **Use** for beginners or rare processes: setup, configuration (NN/g, Budiu 2017).
- **Not** for repeated tasks, for experts, or when people must compare across steps; give experts a faster path.

**Wizard rules** (NN/g):
- Show all the steps and the current one, with short names.
- Steps come in a fixed order; nobody jumps ahead of unfinished ones.
- Next and Back are named after the step ("Next: payment").
- Each step stands on its own. Help opens beside it, not over it.
- Save and resume for long or important flows; reuse earlier answers as defaults next time.

**Task list** (GOV.UK):
- **Use** only if people can't finish in one sitting **and** may choose the order. Simplify the service first.
- Each row is a link: a short task name plus a status ("Not started", "In progress", "Completed", "Cannot start yet").
- Hint text is one short sentence, with no links in it.
- People leave the list only when every task is completed.
- Don't use it to show answers back: that's a summary list.

**States:**
- not started; in progress; done; error in a step;
- cannot start yet, with the reason;
- saved and resumed;
- the review step. NN/g's article doesn't cover review; GOV.UK has a separate "check answers" pattern I didn't read.

## 9. Inline edit

**Use it for:**
- values that already exist and change often, on a record's own page (Atlassian).

**Not:**
- inside a form (Atlassian);
- for long text unless the edit view stays open when focus leaves (see below).

**Rules** (Atlassian):
- **The read view and the edit view look alike**, aligned with the label, so switching doesn't jump.
- Save and Cancel buttons sit at the end of the field and stay visible.
- **Enter saves, Escape cancels.**
- **Saving when focus leaves isn't obvious.** For larger text, keep the edit view open on blur (`keepEditViewOpenOnBlur`), so half-written text isn't saved or lost by accident.
- An empty value shows placeholder text in the read view, never as a label.

**States:**
- read; hover (shows it can be edited, e.g. a pencil or a surface);
- editing; saving;
- saved (a tick in place for 1.5 s, the kit's rule);
- failed (keep the edit open with the value, and say why);
- no permission (read-only, with the reason);
- someone else changed it meanwhile. *(my judgement)*

## 10. Undo history (extends `undoable`)

**Rules:**
- Frequent actions need **several** undo and redo steps, with keyboard shortcuts on the desktop (NN/g heuristic 3).
- Undo must be **visible**: in a toolbar, a menu or a snackbar. Shake-to-undo is rarely found (NN/g).
- Windows standard: Ctrl+Z undo, Ctrl+Y redo; **Del deletes with undo, Shift+Del without** (Microsoft accelerators).
- Optimistic updates: show the result at once, and roll back with a clear message, or offer Undo, if the server refuses (Vercel).
- Pair confirmation with undo rather than replacing it. Confirm only what can't be undone or costs money, and name the buttons after their outcome ("Delete file" / "Keep file") (Nielsen 2018).
- The undo toast stays until the next action (the research notes A2). Ctrl+Z works after it has closed.

**States:** nothing to undo (menu item disabled, not hidden: Apple HIG); undone; redo available; undo failed ("Couldn't restore 'notes': it was changed on another device").

## 11. Notification centre and banner

**Which message goes where** (Carbon; NN/g, Flaherty 2024):

| Kind | Where | Stays |
|---|---|---|
| Result of what you just did | inline, in the working area | until fixed or dismissed |
| Quick note, nothing to do | toast, about 3 lines at most | may close by itself |
| Toast with an action | toast | **until dismissed**, or it may go by itself if the same thing stays in a list they can open |
| System state (offline, maintenance, session ending) | banner under the header, one at a time | until dismissed; may persist between visits |
| Things that happened while you were away | notification centre (panel) | the person opens and closes it |
| Critical, must act now | dialog | blocks until answered |

**Notification centre rules:**
- Newest first, or grouped by source or urgency.
- Settings for which notifications arrive, in the panel itself.
- Never re-send the same unanswered notification (Carbon).
- Each item says enough to be understood out of context (NN/g).
- Match intrusiveness to urgency; irrelevant notifications teach people to ignore all of them (NN/g).
- **Never a timer on critical messages** (Carbon).
- Each item can be marked read and opens its thing. A badge on the bell shows a count only for what needs action, not for everything. *(my judgement)*

**States:**
- empty ("Nothing new");
- unread and read; grouped;
- loading older;
- failed to load;
- muted source;
- a notification whose item has been deleted ("This item no longer exists").

## 12. First run and onboarding

**Rules** (NN/g, Kendrick 2020):
- **Avoid onboarding where you can**: improve the interface instead. Test without it first.
- It is justified when:
  - the app needs information to start (account, verification);
  - features depend on the person's context;
  - a feature is new to most people.
- **No deck of cards** at launch: it makes simple apps look complicated and strains memory. If you must have one: few cards, one idea each, a visible Skip.
- **Tips at first use** of a feature, short, and on request rather than always on. For a shortcut: after the slow way was used a few times, and never again once the key was used. Don't explain standard icons.
- Promote only truly new features, or people learn to dismiss everything.
- Ask for permissions and personal data only when needed, saying why. This is my inference from the article, which doesn't cover permissions.
- The empty state *is* the onboarding (the skill already says "what will be here, and one thing to do"). Offer sample data that can be removed in one click. *(my judgement)*

## 13. Settings page (beyond `SettingRow`)

Microsoft's guidelines mostly match the kit. These are what it adds:

- **Changes apply at once**, with no confirmation button.
- Keep the number of settings small: "four or five" at top level.
- Show the **same settings in every context**. Disable the ones that don't apply and **say why** in the description.
- Use **one-word group headings** ("Accounts", not "Account settings").
- Group less-used options into an expander, one level deep at most.
- Theme choice reads **"Light", "Dark", "Use system setting"**.
- Put **About** at the bottom: name, version, links to report a bug, licences.
- Settings is the last item in the navigation, pinned to the bottom. In a toolbar, it's one of the last items in "More".
- Commands people use while working (brush size, say) don't belong in settings.
- One column, a max width of about 1000–1100 px.
- A search box over settings once there are more than about 20. *(my judgement)*

## 14. Pricing (beyond `Prices`)

The kit's rules (small name, big price, what the next plan adds, at most three plans) come from the skill's video 5. Nothing I read
added to them. I found no NN/g pricing article: the URL I tried returned 404. *(No new sourced rules; gap left open.)*

## 15. Charts (rules for the Recharts hand-off)

- From Datawrapper (Muth 2022):
  - 3 to 10 categorical colours;
  - give them **different lightness**, so they survive greyscale and colour blindness;
  - use tinted greys for context, gridlines and missing data;
  - sequential scales need a wide lightness range;
  - use blue and red rather than green and red for good and bad;
  - big areas want less saturated versions.
- Choosing categorical colours is an optimisation problem: distance, colour-blind distance, contrast with the background, and names that differ ("there's no such thing as the right colors"). The `category-colors` package does it (Ström-Awn 2026).
- WCAG asks 3:1 for chart marks against what's next to them. That narrows the lightness range you can use (Muth notes this).
- Already in the skill: flat bar tops, a zero axis, labels at line ends.

## 16. Timeline / activity feed

No source I read covered it directly. My suggestions, built from the skill's own rules:

- newest first, grouped by day;
- one line per event: who, did what, to which thing, and when, in one time unit;
- repeated events folded ("Edited 6 times");
- the time shows the exact date in its tip;
- `role="feed"` only if it loads more on scroll;
- new events arrive at the top without moving what the reader is looking at.

*(all my judgement)*

## 17. AI parts

The kit has `ToolSummary` (steps counted in one line), `FollowEnd`, `QuestionCard`, `StatusOrQuestion`, `OutputCard` and `Noted`. Missing:

### 17a. Reasoning
- **Opens automatically while the model is thinking, and closes when the answer starts**, keeping a "Thought for 12 s" line that can be opened again (AI Elements' `Reasoning`).
- Several reasoning parts are merged into one.
- Show a compact summary by default and the full trace on request. Simple chats need little; long agent tasks need more, so people can step in (Shape of AI, *Stream of Thought*).

### 17b. Tool call (extends `ToolSummary`)
- **Seven states** (AI Elements' `Tool`):
  - input streaming (pending);
  - input available (running);
  - **approval requested**;
  - approval answered;
  - output available (done);
  - output error;
  - output denied.
- Each state gets a **shape and a word**, not only a colour (the skill's rule).
- **Treat steps as states**: queued, running, waiting for approval, error, retried, completed (Shape of AI).
- Never let people confuse a *proposed* step with a *done* one: present tense while it runs, past when it's done.
- What runs in the background is counted on screen with every panel shut: `ux-that-works/references/status.md`.
- AI Elements opens completed and failed tools by default. The skill keeps them closed with the result in the summary line. Both are defensible; for many tools, the skill's way scales better. *(my judgement)*

### 17c. Sources and citations
- Numbered markers in the text, a **hover preview** for a quick check (title, site, favicon, the quoted passage), and a click through to the place in the source (Shape of AI; YC review).
- **Make missing or broken citations explicit.** "Empty states maintain trust, filler content erodes it" (Shape of AI).
- A citation is not proof: don't style cited text as more certain.
- In tables, sources open from each cell in a popover (YC review, AnswerGrid).

### 17d. Suggestions (prompt chips)
- Show them **when the chat opens and after each answer**, tailored to the page (NN/g chatbot study 2026).
- Follow-ups are **buttons**, not text to retype. Don't repeat ones already declined (NN/g).
- Three kinds, three jobs: use-case examples teach, autocomplete saves typing, follow-ups keep the conversation going. People ignore them when they're misplaced or don't look useful (NN/g, *Prompt suggestions*, Moran & Neusesser 2025). Cards suit a specialised tool with few tasks: that claim is from NN/g's companion article on use-case suggestions, seen only as a search excerpt and not read.
- Better than static examples: suggestions guessed from what the person is doing (YC review).
- Say what the assistant can and can't do in its opening line; avoid "Ask me anything" (NN/g).

### 17e. Controls round the input (extends `Composer`)
- Attachments (show accepted types on hover), mode or model, voice. Pair every icon with a label or tip, use plain names rather than brand terms, and group by purpose (NN/g, *Prompt controls*).

### 17f. Regenerate, branches, variations
- Regenerate without new input; keep earlier versions reachable ("2 of 3" with arrows); compare variations side by side (Shape of AI pattern list).
- **Edit a part and keep the rest**: sending only the change matters for speed and for consistency (YC review, Polymet).

### 17g. Long-running generation
- Steps that stay on screen (a log) rather than jokes that flash by (YC review).
- **Early, lower-quality results** while the full one is made. The flight-search pattern; Argil's blurry video preview "trades fidelity for latency".
- Say how far it is in things that can be counted ("33 of 48") and how long it has run. How long it *will* take only if it was measured before. If it's minutes, let people leave and notify them when it's done (YC review).
- Primer agrees: over 10 s, use a determinate indicator and run the job in the background if possible.

### 17h. Voice input
- Offer voice next to typing: one participant would have left without it, and it helps motor-impaired users (NN/g 2026).
- Hold a key to talk, let go to have it written; a click on the microphone for those who don't know the key. All of it: `ux-that-works/references/voice.md`.
- **Show visibly that it is listening and that it is speaking.** On a muted laptop, nobody could tell whether the demo was broken (YC review).
- Allow **interruption**; latency is part of the interface (YC review).
- States:
  - permission not asked; denied (how to allow);
  - no microphone;
  - listening (level meter);
  - processing;
  - speaking;
  - interrupted;
  - transcript shown and editable before sending. *(my judgement on the editable transcript)*

### 17i. Plan and approval (extends `QuestionCard`)
- **Show the plan before acting**: short, editable, with cost, scope and permissions (Shape of AI).
- Single-letter answer keys only while the card or the conversation has focus. YC's review of an email app raises the same risk the skill already handles: a keystroke meant for a text box presses a button.

**States common to all AI parts:**
- streaming; stopped by the person; failed mid-way (keep the partial text, and say so);
- rate-limited ("Try again in 40 s");
- refused (say what it can do instead);
- offline;
- an answer far longer than the screen;
- an answer in a right-to-left language.

**Sources:** AI Elements (Vercel) *index*, *Tool*, *Reasoning*; Emily Campbell, *The Shape of AI* (index, Stream of Thought, Citations); NN/g *10 Guidelines for Designing Your Site's AI Chatbots* (2026) and *Prompt Controls* (2024); YC *AI Interfaces Of The Future* (2025).
Note: the AI Elements site says it is being folded into shadcn/ui, with deprecation at the end of November 2026. Read it for patterns, and don't depend on the package.

## 18. Library pointers (checked only by name in these sources; versions not checked)

| Need | Take | Said by |
|---|---|---|
| A grid with editing, a tree with dragging, calendars other than the Gregorian | React Aria (`react-aria-components`) | Adobe post for combobox; APG patterns |
| Categorical chart colours | `category-colors` | Ström-Awn |
| Contrast check in CI | a script over every token pair, run on each pull request | GitHub Primer |

The skill's `libraries.md` already lists Base UI, Radix, React Aria, Recharts, Virtuoso and dnd kit. Check versions on npm before adding anything.

## 19. A card you can click

A card that goes somewhere: a post in a list, a product, a project. People click anywhere on it, so the whole card should work, and generated
cards usually do it by wrapping everything in one `<a>`. That breaks three things: a screen reader reads the whole card as one long link, a
button or second link inside it is invalid and does odd things, and the text can't be selected.

**When**: the card has one destination. **When not**: it has several actions of equal weight. Then it's a row of buttons, not a link.

- **The heading's link is the card's one link.** Its words are what a screen reader announces, so they say where it goes.
- **Stretch that link over the card**, not the card round the link:

  ```css
  .card { position: relative; }
  .card h3 a::after { content: ""; position: absolute; inset: 0; }   /* the whole card is the heading's link */
  .card :is(button, a:not(h3 a)) { position: relative; z-index: 1; } /* other controls sit above it */
  .card:focus-within { outline: 2px solid var(--focus); outline-offset: 2px; }
  .card h3 a:focus-visible { outline: none; }                         /* the card shows the ring instead */
  ```

  The cost: text under the stretched link can't be selected. If people copy from the card (an address, a code), use the other way.
- **The other way, with script**: the card listens for a click and follows the heading's link, unless the button was held down longer than
  about 200 ms, which means somebody was selecting text. Keep the real link in the heading, so keys and screen readers don't need the script.
- **Heading first in the source**, the picture moved above it with `order` in a flex or grid column, so the link is the first thing read.
- No "Read more" on every card: it's the same words twenty times. If you keep one, hide it from screen readers; the heading already says it.
- Hover: a surface change or the heading's underline, not a lift (`tells.md` §7).

**Sources:** Heydon Pickering, *Inclusive Components*, "Cards" (free online); Chris Coyier, CodePen, 12 May 2026, lists the card wrapped in one
link round other controls among the mistakes under generated pages.
