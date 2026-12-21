# Parts for something that thinks, does and asks

`src/ai.tsx`. For the conversation itself (`FollowEnd`, `You`, `ToolSummary`, `WorkingLine`) see [chat.md](chat.md). These parts only show: you keep the state,
and give it to them.

## Reasoning

```tsx
<Reasoning text={thought} working={!answer} seconds={12} />
```

Open while it thinks, closed when the answer begins, with how long it took. Touch it once yourself and it stays the way you left it.
While it thinks, only the last lines show, faded at the top: it is a sign of life, not something to be read to the end.

- **Not for** steps that did something. Those are `ToolCall`. Thinking and doing in one list makes both unreadable.
- Without a text there is nothing to open, so then use `WorkingLine`.

## ToolCall

```tsx
<ToolCall state="running" say={{ asks: "Wants to run", now: "Running", done: "Ran" }} what="cargo test" input="cargo test --all" output={out} took="4.2 s" />
```

One thing it does, in one line. `state`: `writing`, `asks`, `running`, `done`, `failed`, `denied`, `stopped`.

- **Three tenses.** "Ran" for something that is only proposed is the most dangerous mistake in this kind of app. The part picks the tense from the state.
- It asks in the line itself. A dialog would hide the text that says whether yes is a good idea.
- Closed by itself. Give a failed one `open`, so that nobody has to look for the reason.
- Long output shows its **last** lines (the result is there), with a button for more. No box that scrolls inside a page that scrolls. That is `LongLines`,
  which can be used by itself: `end` for the last lines, without it for the first.
- More than about five in a row: count them, with `ToolSummary`.
- **Trap.** A `role="status"` inside a button isn't announced when it changes. The line for the screen reader stands beside the button.

## Cite, Cited, Sources

```tsx
<Cited text="Open until nine on Thursdays [1]." sources={list} />
<Sources list={list} />
```

Point at a number, or tab to it, for the passage it stands on; press it to go there. A number without a source stays, marked in red as missing: leaving it out would
turn a sentence without proof into one that looks fine. `Sources` under the answer is not optional: a card that opens on pointing doesn't exist on a phone.

## Suggestions

`start`: two to four cards with what each is for, when the conversation is empty. Without it: one line each, after an answer. They are sent at once, not put in the box.
Write them for **this** moment. The same four at every start are decoration.

## Variations, Pager

```tsx
<Variations list={versions} at={at} onAt={setAt} onAgain={again} working={busy} />
```

Another try doesn't throw the first one away. Go through them, or see them side by side and choose. `Pager` alone (`‹ 2 of 3 ›`) also serves a changed question
with two branches: put it under your own words. The numbers stay in the same place, so ten presses need no aiming.

## LongRun

```tsx
<LongRun title="Making the guide" state="working" done={4} all={8} unit="pages" from={began} now={now} parts={steps} onStop={stop} onGoOn={goOn}>{thumbnails}</LongRun>
```

For minutes, not seconds. How many of how many, a clock, a stop, and what there is so far as `children`. Steps stay as a list; a line that keeps being replaced can't
be read. Stopped or failed, it says that what was made is kept, so only show that when it is true.

- `now` comes from you, once a second. The part has no clock of its own.
- Don't know the whole? Then don't make one up: use `WorkingLine`.

## PlanApproval

```tsx
<PlanApproval plan={{ title, steps, facts: [["Touches", "~/Pictures"], ["Can be undone", "Yes, for 30 days"]] }} onApprove={…} onDecline={…} onChange={setSteps} />
```

Before something large: what it wants to do, what that touches, what it costs, whether it can be undone. The steps can be changed in place; Escape leaves them as they
were. Nothing begins until somebody says so. For one small question use `StatusOrQuestion`.

## VoiceButton

```tsx
<VoiceButton state="listening" levels={levels} line="Listening" onPress={toggle} />
```

**Looks only.** The microphone, the permission and the text are yours. `levels`: 0 to 1, the newest last, about ten times a second. The bars must move with a real voice and lie
flat without one: bars that dance by themselves hide a dead microphone. Say so in words after a few seconds of nothing (`line`).
