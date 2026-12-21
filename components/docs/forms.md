# Forms

`src/forms.tsx`, with `src/data.css` after `kit.css`. Origin of all: new for this kit, after the rules in `../references/patterns.md`, sections 2, 3 and 5 to 8.
Each of these **is a whole field**: label, box, hint, error. Give `name` to all of them: the error summary finds them by it.
In a right-to-left app put Radix's `Direction.Provider` round everything once, or its radio rows and tabs stay left to right.

## Combobox

```tsx
<Combobox label="City" options={[{ id: "cai", name: "Cairo", hint: "Egypt", words: ["القاهرة"] }, …]} value={city} onChange={setCity} />
```

One of more than about 15, when people know the name. For 2 to 5 use radio rows, for 5 to 15 a `Select`.

- Finds every typed word in any order, without accents and Arabic marks, ى = ي and ة = ه. `words` is what else people call it.
- The focus stays in the box. Down and Up go through the list, Enter takes, Escape closes, Alt+Down opens.
- The first match is lit while you type and Enter takes it. It is only *pointed at* (`aria-activedescendant`) after an arrow: otherwise NVDA goes silent on the typing.
- Leaving with the whole name, or with only one match left, takes that one. With anything else the text **stays**, the box says so, and
  `onChange(null, typed)` is called. Nothing typed is thrown away without a word.
- `onCreate(name)` allows new ones; add it to `options` and set the value there. `off: "No trains there"`: shown, not to be had, and why.
- From a server: `onSearch(typed)` switches the own filter off; then `loading`, `problem` and `onRetry` are said inside the list.

## MultiSelect

Several of many. **What is chosen stands above the box**, each with its own way out: in Higley's study that got 98% and buttons inside the box far less.
For a handful of choices a group of checkboxes is better. The list stays open; Backspace in the empty box takes the last one away.
The line for the chosen ones is there from the beginning, so the first choice doesn't push the box down under the pointer. `most` says what to do when it's full.

## DateInput, DatePicker, DateRange, Calendar

| The day is | Take |
|---|---|
| known by heart or on a paper (birthday) | `DateInput`: three boxes, no calendar |
| near now | `DatePicker`: a box to type in, and a calendar |
| two that belong together | `DateRange` |
| one of a few | a list of them |

```tsx
const { date, wrong, box } = readParts(born, "Date of birth", { max: plusDays(today(), -1) });
<DateInput label="Date of birth" name="born" birthday value={born} onChange={setBorn} error={sent && wrong} wrong={box} />
<DatePicker label="Goes online" value={day} onChange={(day, why) => …} min={today()} off={(d) => closed.has(d)} />
<DateRange label="Stay" names={["First night", "Last night"]} value={{ from, to }} onChange={setSpan} />
```

- A day is the text `"2026-03-12"`. **Never `new Date("2026-03-12")` for a day**: that is midnight in London, and the day before in New York.
- Typing always works: "12 mar", "12/3/26", "2026-03-12", "tomorrow", ١٢ مارس. `order="mdy"` for the United States. What was read is written
  out with the month in letters, so a swapped 10/11 is seen.
- Two-number years: up to 20 years ahead is this century, the rest the last one.
- A mistake is named when the box is left, since only the box can know it, and the text stays. An empty box is never called wrong.
- `onChange(null, why)`: put `why` in the check of the form, so the summary uses the same words (see the gallery).
- The calendar: arrows by day and week, Home and End in the week, Page Up and Down by month, with Shift by year. One day is in the Tab order.
  Outside `min` and `max` is faint; `off` is struck through.
- `locale` names the months and days; `weekStart` (0 is Sunday) comes from it. Pass `now` in tests, or pictures change every day.
- Range: the months stay where they are between the two presses, an earlier day starts it anew, and on a phone there is one month.

The calendar is Gregorian only. If you need Hijri or Persian years, take React Aria's date picker instead.

## useForm, ErrorSummary, FieldGroup

```tsx
const form = useForm({
  start: { title: "", mail: "" },
  check: { title: (t) => !tidy(t) && "Give the recipe a name", mail: (m) => !m.includes("@") && "Enter an email address like name@example.com" },
  send: async (v) => { const r = await save(v); if (r.taken) return { title: "There is already one called that" }; },
});
<form {...form.form}>
  <ErrorSummary errors={form.errors} tries={form.tries} page />
  {form.problem && <Problem onClose={form.dismiss}>{form.problem}</Problem>}
  <Field label="Name" error={form.wrong("title")}>{(tie) => <TextInput {...tie} name="title" value={form.values.title} onChange={(e) => form.put("title", e.target.value)} />}</Field>
  <Button kind="main" type="submit" busy={form.busy}>Save</Button>
</form>
```

- Nothing is wrong before the first send. After it, a message goes at the letter that makes it right and doesn't come back until the next send.
- The summary takes the focus, uses **the same words** as the fields, and each line leads to its box, or to the wrong one of three.
  What is put right gets a tick and stays, so nothing jumps under the typing.
- `page`: the form is the whole page; the title then starts with "Error: ".
- `send` may return mistakes by field, or throw: the message is `form.problem`, and what was typed stays.
- Write `check` in the order of the fields: the summary follows it.
- The Send button stays on. One that is off can't say why.
- `tidy(s)` takes away spaces round it and the invisible marks of a paste; `onlyDigits(s)` also dots, dashes and Arabic digits. Don't blame people for those.
- Radio rows and checkboxes go in a `FieldGroup`: its legend is the question.

A form with twenty fields, nested lists or a schema: TanStack Form or React Hook Form, with `ErrorSummary` as it is.

## CharacterCount

Only for a real limit. Nothing is cut off, over is said in numbers ("14 characters too many"). How many are left shows from 80% on, and is read aloud when the
typing stops. An emoji counts as one; if the server counts bytes, give it `count`.

## UploadList, useUploads

```tsx
const up = useUploads((file, { signal, part }) => post(file, { signal, onProgress: part }), { accept: "image/*", largest: 20e6, most: 10 });
<FileDrop label="Drop pictures here" hint="Images up to 20 MB, 10 at a time" onFiles={up.add} />
<UploadList list={up.list} offline={up.offline} onRemove={up.remove} onRetry={up.retry} />
```

Three at a time; one that fails doesn't hold up the rest; without a connection the rest wait. Wrong kind, empty or too large is said at once and has no
"Try again", because that wouldn't help. `fetch` can't tell how far an upload is: use `XMLHttpRequest`'s `upload.onprogress`, or leave the number away rather than invent one.

## Stepper, StepButtons, TaskList

- **Stepper**: a fixed order, for something rare. Steps that are done lead back; nobody jumps ahead. Each button says where it leads ("Next: Payment").
  In a narrow place only the current name is left, with "Step 3 of 4".
- **TaskList**: something long, in any order, not in one sitting. Each line says its state in a word and a shape; what can't start yet says why in its hint.
  It isn't for showing the answers.
