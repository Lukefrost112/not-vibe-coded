# Inputs

## Field

```tsx
<Field label="Project name" hint="You can change it later." error={problem}>
  {(tie) => <TextInput {...tie} value={name} onChange={…} />}
</Field>
```

The label is always visible; a placeholder is an example and disappears. `tie` joins the box with its label, hint and error, so a screen
reader says all three. **Check when the form is sent**, not when the person leaves the box (GOV.UK: "Do not validate when the user moves
away from a field"; an error that flashes on blur interrupts people who were only tabbing past). After a mistake, check that box at each
letter, so the message goes away as soon as it's right ("reward early, punish late"). Check while typing only for limits, availability
and password strength. A form with several errors gets a summary at the top that takes the focus and links to each box
(`references/patterns.md`, error summary). The message says what to do: "There is no folder “recepies”. Did you mean “recipes”?"

```html
<div class="k-field"><label for="n">Project name</label><input id="n" class="k-input" aria-describedby="nh"><small id="nh">You can change it later.</small></div>
```

**Trap.** Text under 16 px in a box makes an iPhone zoom in. In dense palettes set 16 px there for phones.

## TextArea, SearchField, PasswordInput, NumberStepper

- `TextArea` grows with its text up to `most`. (New browsers do it with `field-sizing: content`; this works in all.)
- `SearchField`: Escape empties it first, and only the next Escape closes what is round it.
- `PasswordInput` shows the password on request. Never block pasting.
- `NumberStepper` for small numbers that are nudged. Typing works; what is out of range goes to the nearest allowed number when you leave.

## Switch, Checkbox, RadioRows, Select, Slider

| | When |
|---|---|
| Switch | works at once |
| Checkbox | is sent with a form, or several of many |
| RadioRows | one of 2 to 5, with a line for what each means |
| Segmented | one of 2 to 4 short words |
| Select | one of 5 to 15. In forms prefer the native `<select>` where its look is acceptable: in a study (Higley, 12 people) it beat every custom single select on every platform. Keep the custom one for options with icons or a second line |
| Palette | one of many: people type |
| Slider | "about this much". If the number matters, a stepper |

On is drawn in the **text colour**, not in the accent. The whole row can be pressed, not only the box.

## FileDrop

A button first, dropping as the extra: nobody can drop on a phone or with a keyboard. Say the limits before, not after.
Check type and size again when the files arrive: `accept` is only a suggestion to the file window.

## Composer, Dock

```tsx
const [text, setText] = useDraft(session.id);
<Dock><Composer label="Message Mechanics" value={text} onChange={setText} onSend={send} working={busy} onStop={stop} why={blocked} /></Dock>
```

- Enter sends, Shift+Enter makes a line, and Enter while a Chinese or Japanese word is being composed belongs to that.
- **The text goes away only when `onSend` has worked.** Let it throw, show a `Problem` above, and the text is still there. What was typed
  during sending stays too.
- Drafts belong to the thing, not to the box (`useDraft(id)`).
- While it works: Stop is there, and Send comes back as soon as something is typed.
- Writing is allowed while a question is open (`why`), only sending waits.

**Trap.** Test it by **clicking** Send, not only with Enter. One of our six samples had a button that did nothing, and passed.

## QuestionCard

```tsx
<QuestionCard title="Push the launch branch?" kind="Puts the site online" command="git push origin launch"
  choices={[{ name: "Yes" }, { name: "Yes, and don’t ask again", hint: "until it ends" }, { name: "No, do something else" }]} onPick={answer} />
```

It stands in the `Dock`, over the box you write in: eyes and hands are already there. What our two users corrected:

- the title is clearly bigger than the small print (22 against 13);
- **the command is alone in a box**, exactly as it will run, with a copy button;
- the answers are rows of one width with one left edge, each on its own surface, so they look like buttons;
- each shows its number, and the number presses it, but **only while you're in the card or the conversation**. A digit typed anywhere else
  must not approve something;
- the command gives way in a low window, so that the answers are always in view.

Put the safe answer first or last, never hide it, and don't make "No" look switched off.

## CommandBox

A command, link or code that has to be taken somewhere else. Always left to right, wraps, can be selected.

```html
<div class="k-command" dir="ltr"><pre tabindex="0">git push origin launch</pre><button class="k-btn" data-round data-small aria-label="Copy the command">…</button></div>
```
