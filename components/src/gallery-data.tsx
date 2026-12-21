import { Archive02Icon, Delete02Icon, PencilEdit02Icon } from "@hugeicons/core-free-icons";
import { useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Button, Segmented } from "./basics";
import { Problem, undoable } from "./feedback";
import { Field, FileDrop, RadioRows, SearchField, TextInput } from "./inputs";
import { plain } from "./behaviour";
import * as D from "./data";
import * as F from "./forms";

/** The gallery's part for forms and data. All data is made up. */
const Item = ({ name, about, wide, children }: { name: string; about: string; wide?: boolean; children: ReactNode }) => <section className="g-item" data-wide={wide || undefined} aria-label={name}><h3>{name}</h3><p>{about}</p><div>{children}</div></section>;
const Group = ({ id, name, children }: { id: string; name: string; children: ReactNode }) => <section className="g-group" id={id}><h2>{name}</h2><div className="g-grid">{children}</div></section>;

const NOW = "2026-03-12"; // a day that stays, so that pictures can be compared
const CITIES: F.Choice[] = [
  { id: "alx", name: "Alexandria", hint: "Egypt", words: ["Iskandariya"] }, { id: "ams", name: "Amsterdam", hint: "Netherlands" }, { id: "asw", name: "أسوان", hint: "مصر", words: ["Aswan"] },
  { id: "bcn", name: "Barcelona", hint: "Spain" }, { id: "cai", name: "Cairo", hint: "Egypt", words: ["القاهرة"] }, { id: "cph", name: "København", hint: "Denmark", words: ["Copenhagen"] },
  { id: "fay", name: "الفيوم", hint: "مصر", words: ["Fayoum"] }, { id: "ist", name: "İstanbul", hint: "Türkiye" }, { id: "lis", name: "Lisboa", hint: "Portugal", words: ["Lisbon"] }, { id: "lux", name: "Luxor", hint: "Egypt" },
  { id: "mrs", name: "مرسى مطروح", hint: "مصر", words: ["Marsa Matruh"] }, { id: "osl", name: "Oslo", hint: "Norway" }, { id: "syd", name: "Sydney", hint: "Australia", off: "No trains there" }, { id: "wie", name: "Wien", hint: "Austria", words: ["Vienna"] },
];
const TAGS: F.Choice[] = ["Soup", "Bread", "Under 30 minutes", "Without an oven", "For a crowd", "حلويات", "Breakfast", "Keeps for a week"].map((name) => ({ id: name, name }));

function Picking() {
  const [city, setCity] = useState<string | null>("cai");
  const [none, setNone] = useState<string | null>(null);
  const [tags, setTags] = useState(TAGS);
  const [on, setOn] = useState(["Soup", "حلويات"]);
  const [seen, setSeen] = useState<"loading" | "problem">("problem");
  return (
    <Group id="picking" name="Choosing by typing">
      <Item name="Combobox" about="One of many. Type a part of the name, in any order, with or without accents and Arabic marks.">
        <F.Combobox label="City" hint="Where the train leaves." options={CITIES} value={city} onChange={setCity} />
        <F.Combobox label="Next stop" options={CITIES} value={none} onChange={setNone} placeholder="Luxor" />
      </Item>
      <Item name="Multi-select" about="What is chosen stands above the box and can be taken away there. The list stays open.">
        <F.MultiSelect label="Tags" hint="A new word makes a new tag." options={tags} value={on} onChange={setOn} onCreate={(name) => { setTags([...tags, { id: name, name }]); setOn([...on, name]); }} />
        <F.MultiSelect label="Front page" options={TAGS} most={2} value={["Bread", "Breakfast"]} onChange={() => {}} />
      </Item>
      <Item name="From elsewhere" about="Looking, failed and closed are said in the list, not on the page." wide>
        <div className="g-full" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
          <F.Combobox label="Station" options={[]} loading={seen === "loading"} problem="The stations didn’t load." onRetry={() => { setSeen("loading"); setTimeout(() => setSeen("problem"), 1500); }} onSearch={() => {}} value={null} onChange={() => {}} />
          <F.Combobox label="Class" options={[{ id: "2", name: "Second" }]} value="2" onChange={() => {}} disabled />
          <F.Combobox label="Platform" options={[]} value={null} onChange={() => {}} error="Choose a platform" />
        </div>
      </Item>
    </Group>
  );
}

function Dates() {
  const [born, setBorn] = useState<F.DateParts>({ day: "27", month: "mar", year: "" });
  const read = F.readParts(born, "Date of birth", { max: F.plusDays(NOW, -1), now: NOW });
  const [day, setDay] = useState<F.Day | null>("2026-03-18");
  const [span, setSpan] = useState<F.DaySpan>({ from: "2026-03-26", to: "2026-04-03" });
  const [ar, setAr] = useState<F.Day | null>("2026-03-18");
  return (
    <Group id="dates" name="Dates">
      <Item name="Date input" about="For a day people know by heart. Three boxes, no calendar, and the month may be a word.">
        <F.DateInput label="Date of birth" hint="For example, 27 March 2007" birthday value={born} onChange={setBorn} error={read.wrong} wrong={read.box} />
      </Item>
      <Item name="Date picker" about="For a day near now. Typing always works: “12 mar”, “12/3/26”, “tomorrow”.">
        <F.DatePicker label="Day of the visit" hint="Not on a Friday." value={day} onChange={setDay} min={NOW} max="2026-12-31" now={NOW} off={(d) => new Date(`${d}T00:00:00Z`).getUTCDay() === 5} />
        <div className="g-full" dir="rtl" lang="ar"><F.DatePicker label="يوم الزيارة" locale="ar-EG" weekStart={6} value={ar} onChange={setAr} now={NOW} /></div>
      </Item>
      <Item name="Date range" about="First and last day, typed or picked. The months stay where they are between the two presses." wide>
        <div className="g-full" style={{ maxWidth: 520 }}><F.DateRange label="Stay" names={["First night", "Last night"]} value={span} onChange={setSpan} min={NOW} now={NOW} /></div>
      </Item>
    </Group>
  );
}

const STEPS: F.FormStep[] = [{ id: "what", name: "The recipe", hint: "Lentil soup" }, { id: "need", name: "What you need", hint: "7 things" }, { id: "how", name: "The steps" }, { id: "look", name: "Check and publish" }];

function Forms() {
  const form = F.useForm({
    start: { title: "", mail: "", when: null as F.Day | null, whenWhy: undefined as string | undefined, who: "" as "" | "all" | "link" },
    check: {
      title: (t) => !F.tidy(t) && "Give the recipe a name",
      mail: (m) => (!F.tidy(m) ? "Enter an email address" : !/^\S+@\S+\.\S+$/.test(F.tidy(m)) && "Enter an email address like name@example.com"),
      when: (d, all) => all.whenWhy ?? (!d && "Choose the day it goes online"),
      who: (w) => !w && "Say who can see it",
    },
    send: async (v) => { await new Promise((r) => setTimeout(r, 700)); if (v.title === "Soup") return { title: "There is already a recipe called “Soup”" }; if (v.title === "Fail") throw new Error("The site didn’t answer. Everything you wrote is still here."); toast(`“${v.title}” is planned`); },
  });
  const [note, setNote] = useState("A soup for cold evenings. It keeps for three days and tastes better on the second.");
  const [over, setOver] = useState("The whole story of this soup, from the market to the table, which is longer than it should be.");
  const [at, setAt] = useState(2);
  return (
    <Group id="forms" name="Forms">
      <Item name="Checking a form, error summary" about="Checked when it is sent. What is wrong stands on top, each line a way to its field; it goes at the letter that makes it right." wide>
        <form className="g-full" style={{ display: "grid", gap: 18, maxWidth: 520 }} {...form.form} aria-label="Plan a recipe">
          <F.ErrorSummary errors={form.errors} tries={form.tries} />
          {form.problem && <Problem onClose={form.dismiss}>{form.problem}</Problem>}
          <Field label="Name of the recipe" error={form.wrong("title")}>{(tie) => <TextInput {...tie} name="title" value={form.values.title} onChange={(e) => form.put("title", e.target.value)} />}</Field>
          <Field label="Your email" hint="Only to tell you when it is online." error={form.wrong("mail")}>{(tie) => <TextInput {...tie} name="mail" type="email" autoComplete="email" value={form.values.mail} onChange={(e) => form.put("mail", e.target.value)} />}</Field>
          <F.DatePicker label="Goes online" name="when" now={NOW} min={NOW} value={form.values.when} onChange={(d, why) => { form.put("whenWhy", why); form.put("when", d); }} error={form.wrong("when")} />
          <F.FieldGroup label="Who can see it" name="who" error={form.wrong("who")}><RadioRows label="Who can see it" value={form.values.who} onChange={(w) => form.put("who", w)} options={[{ value: "all", name: "Everybody" }, { value: "link", name: "People with the link" }]} /></F.FieldGroup>
          <div><Button kind="main" type="submit" busy={form.busy}>{form.busy ? "Sending" : "Plan it"}</Button></div>
        </form>
      </Item>
      <Item name="Character count" about="Only for a real limit. Writing past it is allowed: a paste that is cut off is lost.">
        <F.CharacterCount label="Short text" hint="Shown under the name." most={100} value={note} onChange={setNote} />
        <F.CharacterCount label="Headline" most={80} value={over} onChange={setOver} />
      </Item>
      <Item name="Task list" about="For something long, in any order, not in one sitting.">
        <div className="g-full"><F.TaskList label="Before the site goes online" onOpen={(t) => toast(t)} tasks={[{ id: "a", name: "Name and address", state: "done" }, { id: "b", name: "Add ten recipes", hint: "7 so far", state: "started" }, { id: "c", name: "Choose the front page", state: "open" }, { id: "d", name: "Publish", hint: "When the other three are done", state: "locked" }]} /></div>
      </Item>
      <Item name="Stepper" about="A fixed order, for something rare. What is done is the way back; the buttons say where they lead." wide>
        <div className="g-full"><F.Stepper label="Publish a recipe" steps={STEPS} at={at} onGo={setAt} /></div>
        <div className="g-full"><F.StepButtons steps={STEPS} at={at} last="Publish" onBack={() => setAt(at - 1)} onNext={() => setAt(Math.min(3, at + 1))} /></div>
        <div className="g-full" style={{ maxWidth: 360 }}><F.Stepper label="The same, narrow, with a mistake" steps={STEPS.map((s, n) => (n === 1 ? { ...s, wrong: true, hint: "One amount is missing" } : s))} at={2} onGo={() => {}} /></div>
      </Item>
      <Uploads />
    </Group>
  );
}

const FIRST: F.Upload[] = [
  { id: "1", name: "lentils.jpg", size: 3_120_000, state: "done" }, { id: "2", name: "the whole table before anybody sat down, seen from the door.jpg", size: 8_400_000, state: "going", part: 0.42 },
  { id: "3", name: "طبق العدس.jpg", size: 2_050_000, state: "failed", why: "The connection broke after 1.2 MB" }, { id: "4", name: "steam.png", size: 940_000, state: "waiting" }, { id: "5", name: "notes.docx", size: 24_000, state: "failed", why: "It must be an image", refused: true },
];
function Uploads() {
  // A stand-in for a server: it can be stepped by hand from a test (window.uploads).
  const up = F.useUploads((file, { signal, part }) => new Promise((done, fail) => {
    const w = window as unknown as { uploads?: Record<string, { part: typeof part; done: () => void; fail: (why: string) => void }> };
    (w.uploads ??= {})[file.name] = { part, done, fail: (why) => fail(new Error(why)) };
    if (navigator.webdriver) return;
    let n = 0;
    const t = setInterval(() => { part((n += 0.07)); if (n >= 1) (clearInterval(t), done()); }, 160);
    signal.addEventListener("abort", () => clearInterval(t));
  }), { accept: "image/*", largest: 20e6, most: 10 });
  const [still, setStill] = useState(FIRST);
  return (
    <>
      <Item name="Upload list" about="How far each file is, why one failed, and what can be done. One that fails doesn’t hold up the others.">
        <div className="g-full"><F.UploadList list={still} onRemove={(id) => setStill(still.filter((u) => u.id !== id))} onRetry={(id) => setStill(still.map((u) => (u.state === "failed" && !u.refused && (!id || u.id === id) ? { ...u, state: "waiting" } : u)))} /></div>
      </Item>
      <Item name="File drop with its uploads" about="Try it: nothing leaves this page.">
        <FileDrop label="Drop pictures here" hint="Images up to 20 MB, 10 at a time" onFiles={up.add} />
        <div className="g-full"><F.UploadList list={up.list} offline={up.offline} onRemove={up.remove} onRetry={up.retry} /></div>
      </Item>
    </>
  );
}

interface Order { id: string; what: string; who: string; day: F.Day; loaves: number; price: number; paid: F.Day | null }
const WHAT = ["Rye, two days old", "Flat bread", "خبز بلدي", "Small rolls with sesame", "Olive bread", "Sweet braid with raisins and orange peel, sliced", "White loaf", "فطير بالعسل"], WHO = ["Corner shop", "School kitchen", "مقهى النيل", "Harbour hotel", "Market stall 9"];
const ORDERS: Order[] = Array.from({ length: 40 }, (_, n) => ({ id: `B-${1041 + n}`, what: WHAT[(n * 5) % 8]!, who: WHO[(n * 3) % 5]!, day: F.plusDays("2026-03-02", (n * 7) % 24), loaves: ((n * 37) % 90) + 6, price: ((n * 5333) % 41000) / 100 + 9, paid: n % 3 === 1 ? null : F.plusDays("2026-03-05", (n * 5) % 20) }));
const money = new Intl.NumberFormat("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const short = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const COLUMNS: D.GridColumn<Order>[] = [
  { key: "what", name: "Bread", show: (o) => o.what, by: (o) => o.what, width: 220 }, { key: "id", name: "Order", show: (o) => o.id, by: (o) => o.id, width: 100 }, { key: "who", name: "For", show: (o) => o.who, by: (o) => o.who, width: 150 },
  { key: "day", name: "Baked", show: (o) => short.format(Date.parse(o.day)), by: (o) => o.day, width: 100 }, { key: "loaves", name: "Loaves", num: true, show: (o) => o.loaves, by: (o) => o.loaves, width: 100 },
  { key: "price", name: "Price, EGP", num: true, show: (o) => money.format(o.price), by: (o) => o.price, width: 120 }, { key: "paid", name: "Paid", show: (o) => (o.paid ? short.format(Date.parse(o.paid)) : <span className="k-dim">Not yet</span>), by: (o) => o.paid, width: 110 },
];

function Grids() {
  const [rows, setRows] = useState(ORDERS);
  const [on, setOn] = useState<string[]>([]);
  const [find, setFind] = useState("");
  const [seen, setSeen] = useState<"loading" | "empty" | "problem">("loading");
  const list = rows.filter((o) => plain(`${o.what} ${o.who} ${o.id}`).includes(plain(find).trim()));
  const drop = (ids: string[]) => { const was = rows; setRows(rows.filter((o) => !ids.includes(o.id))); setOn([]); undoable(`${ids.length === 1 ? "1 order" : `${ids.length} orders`} deleted`, () => setRows(was)); };
  return (
    <Group id="grids" name="Data">
      <Item name="Data grid" about="Many records to find, compare and act on. One stop for Tab, then arrows; Shift+Space or the box selects, Shift and a press selects a stretch. Drag the edge of a heading, or Shift and an arrow on it." wide>
        <div className="g-full">
          <D.DataGrid label="Orders" height={430} things={["order", "orders"]} columns={COLUMNS} rows={list} id={(o) => o.id} rowName={(o) => `${o.what}, ${o.id}`} selected={on} onSelect={setOn} onOpen={(o) => toast(`Opened ${o.id}`)}
            tools={<SearchField label="Find an order" value={find} onChange={setFind} />} filter={find.trim() ? { says: `No order with “${find.trim()}”`, onClear: () => setFind("") } : undefined}
            batch={<><Button small onClick={() => { toast(`${on.length} marked as paid`); setRows(rows.map((o) => (on.includes(o.id) ? { ...o, paid: NOW } : o))); setOn([]); }}>Mark as paid</Button><Button small kind="danger" onClick={() => drop(on)}>Delete</Button></>}
            actions={(o) => [{ name: "Rename", i: PencilEdit02Icon, do: () => toast(o.id) }, { name: "Put away", i: Archive02Icon, do: () => toast(o.id) }, "line", { name: "Delete", i: Delete02Icon, danger: true, do: () => drop([o.id]) }]} />
        </div>
      </Item>
      <Item name="Data grid: loading, empty, failed" about="The head stays, so nothing jumps when the rows come. An error stands over the grid and the rows that are there stay." wide>
        <Segmented label="Shown" value={seen} onChange={setSeen} options={[["loading", "Loading"], ["empty", "Empty"], ["problem", "Failed"]]} />
        <div className="g-full"><D.DataGrid dense label="Suppliers" things={["order", "orders"]} columns={COLUMNS.slice(0, 5)} rows={seen === "problem" ? ORDERS.slice(0, 3) : []} id={(o) => o.id} rowName={(o) => o.what} loading={seen === "loading"} problem={seen === "problem" ? "The newest orders didn’t come. These are from 14:20." : undefined} onRetry={() => setSeen("loading")} empty={{ title: "No orders yet", text: "An order shows up here as soon as somebody sends one.", action: <Button kind="soft">Write one yourself</Button> }} /></div>
      </Item>
      <Item name="Tree" about="Folders, an outline. The ring is where you are, the surface is what is chosen. Type a letter to jump; * opens everything beside it."><Files /></Item>
      <Item name="Undo history" about="The buttons say what they would do. Press a step to go there; what was undone stays until something new is done."><Past /></Item>
    </Group>
  );
}

const FILES: D.TreeNode[] = [
  { id: "bread", name: "Bread", hint: "3", children: [{ id: "rye", name: "Rye, two days.md" }, { id: "flat", name: "خبز بلدي.md" }, { id: "photos", name: "Photos", children: [{ id: "p1", name: "the whole table before anybody sat down, seen from the door.jpg" }, { id: "p2", name: "crumb.jpg" }] }] },
  { id: "old", name: "From the old site", children: "later" }, { id: "broken", name: "Shared drive", children: "later" }, { id: "none", name: "Drafts", children: [] }, { id: "readme", name: "Read me first.md" },
];
function Files() {
  const [on, setOn] = useState<string | null>("rye");
  const tries = useRef(0);
  return <div className="g-full"><D.Tree label="Recipes" nodes={FILES} start={["bread", "none"]} selected={on} onSelect={setOn} onOpen={(id) => toast(`Opened ${id}`)} onLoad={(id) => new Promise((ok, no) => setTimeout(() => (id === "broken" && tries.current++ === 0 ? no() : ok(id === "broken" ? [{ id: "s1", name: "Price list.csv" }] : [{ id: "o1", name: "Lentil soup.html" }, { id: "o2", name: "Stock.html" }])), 600))} /></div>;
}
function Past() {
  const past = D.useUndo(["Lentils", "Onion", "Cumin"]);
  const box = useRef<HTMLDivElement>(null);
  D.useUndoKeys(box, past);
  return (
    <div ref={box} className="g-full" style={{ display: "grid", gap: 14 }}>
      <p dir="auto">{past.value.length ? past.value.join(", ") : "Nothing left"}</p>
      <div className="g-flow">{["Lemon", "Salt", "كمون"].map((x) => <Button key={x} small kind="soft" onClick={() => past.set([...past.value, x], `Add ${x}`)}>Add {x}</Button>)}<Button small kind="soft" disabled={!past.value.length} onClick={() => past.set(past.value.slice(0, -1), `Remove ${past.value[past.value.length - 1]}`)}>Remove the last</Button></div>
      <D.UndoHistory {...past} first="The recipe as it was" />
    </div>
  );
}

export const DataGroups = () => <><Picking /><Dates /><Forms /><Grids /></>;
