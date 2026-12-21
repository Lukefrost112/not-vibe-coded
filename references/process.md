# The process: from "make it nice" to something that looks decided

Read this for a new app, a redesign, or when somebody asks for samples.

## Contents
1. The order of work · 2. The design file · 3. Samples to choose from · 4. Finishing the picked look · 5. Moving it into the app ·
6. Refining · 7. The pause · 8. What went wrong for us

## 1. The order of work

1. **The job.** Who uses it, on which screen, how long at a time, and the first thing they must see. One sentence each.
2. **The flow.** Boxes and arrows, on paper or in text. What is needed at each step, and what isn't yet? Can they skip, search, go
   back? This catches more than any later review.
3. **The layout idea.** One sentence that names no library: "every session is a column", "the chat is a document with notes in the
   margin". If the sentence would fit ten other apps, look for another.
4. **The design file** (next section).
5. **Samples**, if the look is open.
6. **One screen, complete**, with every state.
7. **The other screens**, from the same parts.
8. **Check**: measure, look, use (`checking.md`).

Style comes fourth on purpose. A model asked for a screen starts with style, which is why generated screens have polish and no point:
form before fit, in Karri Saarinen's words (2026).

**Before code, the swap test.** Write the plan (colours, type, layout, the one rule), then ask: would a similar prompt for another product
land on the same plan? Run it in your head with a rival's brief. Any part that comes out the same is a default; change that part and say why.
(Anthropic's frontend-design skill asks for this review, September 2026.)

## 2. The design file

`DESIGN.md` in the project, read before every screen. Short enough to be read:

```markdown
# Design

**Job.** Watch several AI sessions; see at once which one needs you; answer it without leaving the keyboard.
**Layout.** Rounded panes on a tinted ground. A list, and one conversation. Things you need next to it open beside it.
**Genre.** Quiet tool. **Moment.** The message box turns into the question.

| Colour | Light | Dark | Only for |
|---|---|---|---|
| ground | #d9ddcb | #070806 | behind everything |
| panel | #fdfdfa | #252722 | what you read |
| lift | #eceee2 | #3a3d35 | what belongs together, what is chosen |
| accent | #f2b51d | #f0bf45 | "do this" and "this needs you". Never links, code or decoration |

**Type.** Figtree 22 / 16 / 13, weights 400 and 600. JetBrains Mono 13 for code.
**Space.** Steps of 4. **Corners.** 26 panes, 18 rows, 14 buttons: a child is rounder than nothing and less round than its parent.
**Icons.** Hugeicons, 20 px, line 1.8.
**Libraries.** Radix (behaviour), cmdk, resizable panels.
**Never.** Cards in cards, coloured side borders, initials in circles, emoji, capitals as labels.
```

Two rules that keep it alive: **a number appears once**, in the stylesheet, and the file says what it's for; and when the owner says
"no, not like that", the reason goes in the file the same day.

## 3. Samples to choose from

Nobody can choose from a description, and most people can't say what they dislike until they see something else.

1. Write **five or six briefs with different layout ideas**. Colour alone doesn't count. Six blues is one sample.
2. Give each the **same content and the same job**. Made-up, but realistic: long names, an error, something waiting.
   People compare designs then, not contents.
3. Build real, small pages. A picture can't show hover, a scroll or a tight window.
4. **One HTML entry per look.** One library's global CSS must not reach another.
5. A plain switcher on top, in no style of its own.
6. Check each one (`checking.md`) *before* showing it. One broken sample loses for the wrong reason.
7. Show one picture each, same size, with a one-line idea, and **say which one you would pick and why**.
8. Let them point. "Number 4, but darker" is a complete answer.

Our six, with every colour and what happened to each: `looks.md`.

## 4. Finishing the picked look

Don't start the app yet. Changing a sample is cheap, changing an app isn't. Finish in the sample:

- dark **and** light; a small and a wide window; nothing in it, too much in it, a very long name;
- hover, press, focus, off, busy; loading, error, ended;
- the question, dialog, menu or palette open;
- if people write in it: another alphabet and right-to-left text (`arabic.md`).

Send the owner pictures of *these*, not only of the pretty one. This round found more for us than the choosing did.

## 5. Moving it into the app

- Keep the tested logic. Replace what is drawn, not what decides.
- Tokens first, then the frame, then the parts. After each step the app works.
- Keep the old one startable until the owner has used the new one for a day.
- Put the app on a made-up data source that can produce every state from the address bar (`?theme=dark&state=question`). It makes
  taking 60 pictures one command, and no private data ever lands in a screenshot.

## 6. Refining

This is the part that gets skipped, and the part people notice.

- **One change at a time**, then look at both versions. Ten changes at once can't be judged.
- Ask for things by name: "remove the eyebrow", "align the icon with the name, not with the row". "Make it nicer" gives you the
  average again.
- For a complicated animation, describe each part that moves.
- When you can't say what is wrong: cover parts of the screen with your hand until it goes away.
- Try removing before adding. Most of our rounds ended with fewer things.

## 7. The pause

Before anything is shown to the owner: stop, open the picture, and answer in words.

1. What do I see first? Is it what matters most?
2. What can go?
3. If the words were gone, could I tell what this is for?
4. Did this come from somewhere, or could it belong to any app?

Passing tests don't answer these. Our worst mistakes all passed.

## 8. What went wrong for us

| What happened | What to do |
|---|---|
| Built a whole interface, then heard "the UI is very bad" | Samples first. It cost a day |
| A different library for each sample, so people compared libraries | Mix per look: one foundation, the same specialists |
| Showed only dark pictures, or only the good state | Both themes, and the ugly states |
| The test pressed Enter and passed; the Send button did nothing | Use it like a person: click too |
| Answers in a question card wrapped unevenly and didn't look like buttons | Rows of one width with one left edge |
| The command stood inside a sentence, so it couldn't be copied | Its own box with a copy button |
| A sample sheet of icons had an M that looked like a burger chain's | Look at your own work as a stranger would |
| The website was only tested in one browser | Test in the one the owner uses |
| After a rename the window said "this session is gone" for a moment (the list shows the new name a beat later) | Test with a fake that is as slow as the real thing; prove the test fails without the fix |
| A side line under each sidebar row held a title and an activity, and both were cut to "Check the pl… Reading …" | One thing per line in a narrow column; the rest in a tooltip or a panel |
| A feature was "tested" against a fake while the real path ran from another OS (Windows reading WSL files) | A read-only smoke run of the real build on the real data; print what it *would* do |
| A panel reading another program's files passed every test and showed nothing on real data: the fake lines lacked a mark every real line had | Build test data from a real file's shape (copy the field names from one real line), and give each such feature a real-data smoke line that prints a count |
| A self-review found nothing; a second agent reading the diff cold found 5 real bugs in 7 commits (two quick switches overwrote a settings file) | After a big batch, ask a fresh reviewer for correctness bugs, verify each, fix one commit each with a test that fails without the fix |
| A cause written into the handbook was a guess ("the event never comes") | Write what you saw; find the cause or say it is unknown |
