# Words

Text is most of the interface. Cutting it is design work, and the cheapest kind.

## Rules

1. **Say what happens.** "Files changed in this session", not "Seamlessly manage your workflow".
2. **Say it once.** Not in the heading, the line under it and the button. No "Price" before a price. No sentence that describes
   what is plainly there.
3. **Use the words of the person**, not of the code: "Claude is asking", not "PermissionRequest pending".
4. **Buttons are verbs, and say the result**: "Delete 3 files", "Add to cart, 24 EGP". Not "OK", "Submit", "Yes".
5. **One name per thing** everywhere. Make a list: session, chat, folder. If it's "session" in the list it isn't "thread" in the menu.
6. **Sentence case.** Not Title Case, not CAPITALS. One exception: Mac menu titles longer than one word use Title Case (Apple HIG).
7. **Short, but a sentence where a sentence helps.** "It needs an answer first." beats "Input blocked."
8. **Would somebody say this aloud?** If not, rewrite it.

## Patterns

| Where | Pattern | Example |
|---|---|---|
| Error | what happened, then what to do | "Couldn't save: the disk is full. Free some space, then try again." |
| Error, your text is safe | say so | "It didn't get your message. It's still here." |
| Empty | what comes here, then the one action | "No sessions yet. Start one in a terminal and it appears here." |
| Question | the question itself is the heading | "Run this command?" |
| Can't be undone | what is lost, and the button names it | "Delete “notes”? Its 14 pages go too." · **Delete notes** · Keep it |
| Waiting | what is being done | "Running the tests, 1m 20s" |
| Off | why | "Answer the question first" |
| Time | short, one unit | now · 45s · 12m · 3h · 2d |
| Numbers | with the unit, right plural | "1 file", "2 files" |
| Placeholder | an example or a hint, never the only label | "Message Mechanics" |
| Tip | the name, then the key | "Terminal (Ctrl+`)" |

## Words and signs that give it away

Seamlessly, effortlessly, powerful, robust, unlock, elevate, supercharge, "all-in-one", "Welcome back! 👋", three-part slogans ("Fast.
Simple. Secure."), long dashes everywhere, a capital letter at each word, an exclamation mark after good news, and small sentences
under each heading that explain the heading.

## For a landing page

One promise that only this product can make, in the heading. Who it's for. What it looks like. Then one thing to do.
If the heading would also fit a competitor, it isn't finished.

## In the code

Keep all words in one file (`words.ts`). You can read them in one go, hear whether they sound like one person, and translate them
later. Functions for anything with a number or a name in it: `t.files(n)`, not `n + " files"`.

Don't include real people's names in examples and screenshots, unless they asked for it.
