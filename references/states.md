# States: what generators skip

A generated screen shows the good case with three tidy rows. Everything else is where people decide whether to trust the thing.

## The list to go through

For each **control**: normal, hover, pressed, focus (keyboard), off, busy, chosen, wrong.

For each **area**:

| State | Show | Not |
|---|---|---|
| Empty, first time | what will be here, and the one thing to do | a drawing with "No data" |
| Empty, after a search | what was searched, and how to get back | a blank list |
| Loading under 0.3 s | nothing | a flash of grey |
| Loading 0.3 to 1 s | a small sign where it was asked for; once it came, at least 0.5 s | grey bars that flash |
| Loading longer | the shape of what is coming, or what is being done in words | a spinner alone in the middle |
| Loading very long | progress, or the time since it started; a way to stop | "Please wait" |
| A bit | one row must not look lost | |
| Too much | 2,000 rows, 80 tabs, a 40,000-line file | a frozen window |
| Wrong | what happened, what to do; keep what was typed | "Something went wrong" |
| Offline, or the thing behind it is gone | what still works | silence |
| Ended or read-only | say so where the input was | an input that does nothing |
| Not allowed | why, and who can | a hidden button that others talk about |
| Gone while you look at it | its name, and that it has gone; what you were typing | jumping to something else |

## Rules

**A control that can't work isn't drawn**, or is off and says why. A button that looks on and does nothing is worse than none.

**The first answer within 100 ms**: the pressed look. Then busy. Then the result where the person is looking.

**Off.** `disabled` removes it from the keyboard. If people must be able to find out why, use `aria-disabled="true"`, keep it
focusable, and explain in a tip or next to it.

**Busy.** The button keeps its width and its place. Don't let a second press send it twice.

**Never lose what was typed**, not through an error, not through a switch to another item, not through the thing ending. Drafts belong
to the item, not to the box.

**Errors stay** until the person dismisses them or the thing works. Good news may go by itself after 4 to 5 seconds; stop the clock
while the pointer or the focus is on it.

**Undo beats "Are you sure?"** Do it, and offer Undo for some seconds. Ask first only when it can't be taken back; then say exactly
what will be lost, and name the button after the action ("Delete 3 files").

**Ask in place.** If the question is about the row, ask in the row.

**When it breaks, only that part breaks.** An error boundary round each big area, with a way on. One message that can't be drawn must
not take the window with it.

## Long and strange content

Try these on every screen. Each one broke something of ours at some time.

- a name of 120 characters without a space, and one of a single letter;
- an Arabic name in an English list, an English path in an Arabic sentence;
- 0, 1, 2 and 2,418 of something ("1 file", not "1 files");
- a word wider than the column; a table wider than the pane;
- text with `<b>` and `&amp;` in it;
- a picture 8,000 px wide, 1 px high, transparent, or missing;
- the clock: "now", "59s", "23h", "400d".

## Feedback, by size

| What happened | Say it with |
|---|---|
| Copied, saved, turned on | the control itself: the icon becomes a tick for 1.5 s |
| Done, and it's elsewhere | a toast, with the way there |
| Something needs you | the thing itself moves to the top and changes colour; maybe a system notification if the window is hidden |
| It failed | next to where it was done, in words, staying |
| It will take a while | one line: what, how long already, how to stop |
| Renamed, stopped, removed, and the list shows it | nothing more: the row changing **is** the feedback; a toast would say it twice |

## Charts

- A number is better than a chart with one number in it.
- An axis with a zero for bars. Flat tops: a round one hides where the bar ends.
- As many bars as things (7 days, 7 bars).
- Label the line at its end instead of a legend, when there are up to four.
- Ask "which question does it answer?" If there's none, it's decoration.
