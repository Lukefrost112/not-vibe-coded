# Chat and work

## FollowEnd

The hardest small thing in a chat. It opens at the end and stays there while text arrives, **but never pulls a reader back**.
Once a new answer is taller than the view, stop at its **start**, not its end: people read from the top, and a page that keeps running
away makes them chase it (NN/g chatbot study, 2026). Short answers just follow.

- "At the end" means within 60 px of it.
- Only a **person** moving up leaves the end (wheel, keys, touch, dragging the bar). Text that arrives, or that turns out shorter than
  guessed, moves the page too, and must not count.
- What you open in it (a fold) stays where it is: you're about to read it.
- "Latest" appears when you're away, inside the part that scrolls, so that the wheel works over it.
- For thousands of messages: draw the last 80, more when the top comes near, and `content-visibility: auto` on each.

## You, Markdown

Your own words in a bubble at the end side; the answer as plain text over the full width. **Two kinds of text, two shapes.** Bubbles for both make long
answers hard to read. A long paste is folded: it's yours, you know it. From somebody else (`from`) it has an outline instead of a fill.

## ToolSummary

What was done, counted, in one line. Each step opens to what went in and what came out. Failures are said in the closed line. Twenty cards for
twenty commands is the mistake this replaces.

## OutputCard

Something that was made and can be looked at: opens beside. This is one of the few real cards: the whole thing is one action.

## WorkingLine

In `feedback`. Last in the conversation, where the next words will appear.

## Noted

Notes about a paragraph stand next to it: what was read, what was run, a source. Point at one and its paragraph lights up. Under 640 px they stand above it.

## StatusOrQuestion

One line that says what is going on, and turns into the question when there is one. The smaller brother of `QuestionCard`, for yes and no.
Give both answers words if "Yes" isn't clear.

## QuickBar

One line and a box, for a small window over other programs. It must not take the focus from the app under it, and Escape hides it.

## Tools

A toolbar is **one** stop for Tab, and the arrows move inside. Group with a line. It floats, so it has a shadow. Selected has the `--lift` surface.
