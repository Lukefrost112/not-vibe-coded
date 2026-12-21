import { ArrowUp02Icon, BrowserIcon, Copy01Icon, CursorMagicSelection02Icon, Delete02Icon, File01Icon, FileEditIcon, Hexagon01Icon, MoreHorizontalIcon, PencilEdit02Icon, Search01Icon, SquareIcon, TextFontIcon } from "@hugeicons/core-free-icons";
import { useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { toast } from "sonner";
import "./fonts.css";
import * as K from "./index";
import { DataGroups } from "./gallery-data";
import { MoreGroups } from "./gallery-more";
import "./gallery.css";

/** Every component in every state, with a switch for sixteen palettes. All data is made up. */
const PALETTES = [["soft", "Soft"], ["margin", "Margin"], ["columns", "Columns"], ["windows", "Windows"], ["workbench", "Workbench"], ["quiet", "Quiet"], ["clay-cobalt", "Clay and cobalt"], ["slate-tangerine", "Slate and tangerine"], ["graphite-lime", "Graphite and lime"], ["brick-sky", "Brick and sky"], ["kelp-amber", "Kelp and amber"], ["moss-copper", "Moss and copper"], ["ink-lemon", "Ink and lemon"], ["fjord-jade", "Fjord and jade"], ["sandstone-carbon", "Sandstone and carbon"], ["charcoal-signal", "Charcoal and signal red-orange"]] as const;
const ask = new URLSearchParams(location.search);

const ROWS: K.RowData[] = [
  { id: "site", name: "Publish the recipe site", line: "Wants to push a branch", time: "45s", status: "waiting" },
  { id: "plot", name: "Fix the deflection plot", line: "Running the tests", time: "2m", status: "working" },
  { id: "bot", name: "Weather bot alerts", line: "All 12 tests pass", time: "14m", status: "ready" },
  { id: "ar", name: "تصحيح رسم المنحنى", line: "الاختبارات نجحت", time: "1h", status: "ready" },
  { id: "old", name: "Rename the photos of the trip to the mountains by date and place", line: "Ended", time: "2d", status: "ended" },
];
const GROUPS = [["waiting", "Waiting on you"], ["working", "Working"], ["ready", "Ready"], ["ended", "Ended"]] as const;
const FILES = [
  { name: "solver.rs", add: 14, del: 3, size: 8.2 },
  { name: "plot.rs", add: 2, del: 2, size: 3.1 },
  { name: "README.md", add: 40, del: 0, size: 1.9 },
];
const BEFORE = "fn free(node: &Node) -> bool {\n    node.kind != Kind::Pinned\n}\n";
const AFTER = "fn free(node: &Node) -> bool {\n    // The fixed point must not move at all.\n    !matches!(node.kind, Kind::Pinned | Kind::Fixed)\n}\n";
const TEXT = `The solver counted the fixed point as **free**, so the support moved a little.

## What changed

- \`solver.rs\`: a fixed point no longer moves
- one new test for it

| Load | Before | After |
|---|---|---|
| 10 kN | 0.42 mm | 0.00 mm |
| 20 kN | 0.84 mm | 0.00 mm |

الخطأ كان في الدالة \`free\`، والآن كل الاختبارات تنجح.

\`\`\`bash
cargo test --release
\`\`\`
`;

const Item = ({ name, about, wide, children }: { name: string; about: string; wide?: boolean; children: ReactNode }) => <section className="g-item" data-wide={wide || undefined} aria-label={name}><h3>{name}</h3><p>{about}</p><div>{children}</div></section>;
const Group = ({ id, name, children }: { id: string; name: string; children: ReactNode }) => <section className="g-group" id={id}><h2>{name}</h2><div className="g-grid">{children}</div></section>;
const Flow = ({ children }: { children: ReactNode }) => <div className="g-flow">{children}</div>;

function Basics() {
  const [view, setView] = useState<"list" | "board">("list");
  const [on, setOn] = useState(true);
  const [busy, setBusy] = useState(false);
  return (
    <Group id="basics" name="Basics">
      <Item name="Button" about="Quiet by default, one main button on a screen. One that is off says why.">
        <Flow><K.Button kind="main">Publish</K.Button><K.Button kind="soft">Preview</K.Button><K.Button>Cancel</K.Button><K.Button kind="danger">Delete 3 files</K.Button></Flow>
        <Flow><K.Button kind="main" busy={busy} onClick={() => (setBusy(true), setTimeout(() => setBusy(false), 1800))}>{busy ? "Saving" : "Save"}</K.Button><K.Button kind="main" why="Answer the question first">Send</K.Button><K.Button kind="soft" small>Small</K.Button></Flow>
      </Item>
      <Item name="Icon button, copy button" about="The button is bigger than its icon, and its name shows on hover and on focus.">
        <Flow><K.IconButton label="Search (Ctrl+K)" i={Search01Icon} /><K.IconButton label="Rename" i={PencilEdit02Icon} /><K.IconButton label="Changed files" i={FileEditIcon} aria-pressed={on} onClick={() => setOn(!on)} /><K.CopyButton text={() => "copied from the kit"} /></Flow>
      </Item>
      <Item name="Segmented" about="Two to four equals. The room for the bold word is kept, so nothing moves.">
        <K.Segmented label="View" value={view} onChange={setView} options={[["list", "List"], ["board", "Board"]]} />
      </Item>
      <Item name="State, dots, keys" about="A state is a shape first and a colour second.">
        <Flow>{(["waiting", "working", "ready"] as const).map((s) => <span key={s} className="k-line" style={{ gap: 8, marginInlineEnd: 12 }}><K.State status={s} />{s}</span>)}<K.Kbd>Ctrl+K</K.Kbd></Flow>
        <a className="k-link" href="#inputs">A link in a text</a>
      </Item>
    </Group>
  );
}

function Inputs() {
  const [v, set] = useState({ name: "", find: "plot", note: "It grows with its text.\nUp to a limit.", n: 4, size: 60, on: true, check: true, how: "ask", sort: "new" });
  const put = <T extends keyof typeof v>(k: T) => (x: (typeof v)[T]) => set((o) => ({ ...o, [k]: x }));
  const [text, setText] = K.useDraft("gallery");
  const [sent, setSent] = useState("");
  const [asked, setAsked] = useState(true);
  return (
    <Group id="inputs" name="Inputs">
      <Item name="Field with a text input" about="The label is always there. An error says what to do, and is tied to the box.">
        <K.Field label="Project name" hint="You can change it later.">{(tie) => <K.TextInput {...tie} value={v.name} placeholder="Recipe site" onChange={(e) => put("name")(e.target.value)} />}</K.Field>
        <K.Field label="Folder" error="There is no folder “recepies”. Did you mean “recipes”?">{(tie) => <K.TextInput {...tie} defaultValue="~/recepies" />}</K.Field>
      </Item>
      <Item name="Text area, search, password" about="Escape empties the search first, and closes things only after that.">
        <K.TextArea aria-label="Note" value={v.note} onChange={(e) => put("note")(e.target.value)} />
        <K.SearchField label="Search the files" value={v.find} onChange={put("find")} />
        <K.PasswordInput aria-label="Password" defaultValue="made-up-words" />
      </Item>
      <Item name="Checkbox, radio rows" about="The whole row can be pressed. A short line says what a choice means.">
        <div className="g-full"><K.Checkbox label="Tell me when it needs me" hint="Only if this window is hidden." checked={v.check} onCheckedChange={(c) => put("check")(c === true)} /><K.Checkbox label="All files" checked="indeterminate" /></div>
        <div className="g-full"><K.RadioRows label="Permission" value={v.how} onChange={put("how")} options={[{ value: "ask", name: "Ask me each time" }, { value: "once", name: "Ask once for each app", hint: "It asks again in a new session." }]} /></div>
      </Item>
      <Item name="Switch, stepper, slider, select" about="A switch works at once. If it needs a Save, it is a checkbox.">
        <Flow><K.Switch label="Sound" checked={v.on} onCheckedChange={put("on")} /><K.Switch label="Off" checked={false} /><K.NumberStepper label="Copies" value={v.n} min={1} max={12} onChange={put("n")} /></Flow>
        <div className="g-full"><K.Slider label="Text size" value={v.size} onChange={put("size")} /></div>
        <K.Select label="Order" value={v.sort} onChange={put("sort")} options={[["new", "Newest first"], ["old", "Oldest first"], ["name", "By name"]]} />
      </Item>
      <Item name="Message box with the question in it" wide about="The question comes to where you write. Its answers are rows of one width; 1, 2 and 3 press them while the focus is in the card.">
        <div className="g-full" style={{ maxWidth: 700, marginInline: "auto" }}>
          <K.Dock>
            {asked && <K.QuestionCard title="Push the launch branch?" kind="Puts the site online" command="git push origin launch" choices={[{ name: "Yes" }, { name: "Yes, and don’t ask again for git push", hint: "until it ends" }, { name: "No, do something else" }]} onPick={(i) => (setAsked(false), setSent(i < 2 ? "Pushing the branch" : "Waiting for your next word"))} />}
            <K.Composer label="Message Publish the recipe site" value={text} onChange={setText} working={!asked && sent.startsWith("Pushing")} onStop={() => setSent("Stopped")} why={asked ? "Answer the question first" : undefined} onSend={(t) => setSent(`Sent: ${t}`)} />
          </K.Dock>
          <Flow>{sent && <small role="status">{sent}</small>}{!asked && <K.Button small onClick={() => (setAsked(true), setSent(""))}>Ask again</K.Button>}</Flow>
        </div>
      </Item>
      <Item name="Command box" about="Alone, so it can be copied and run by hand."><K.CommandBox command="cargo test --release -- --test-threads=1" /></Item>
      <Item name="File drop" about="A button first. Dropping is the extra."><K.FileDrop label="Drop pictures here" hint="PNG or JPG, up to 20 MB each" accept="image/*" onFiles={(f) => toast(`${K.some(f.length, "file")} chosen`)} /></Item>
    </Group>
  );
}

function Lists() {
  const [on, setOn] = useState("plot");
  const [folded, fold] = useState(false);
  const [sound, setSound] = useState(false);
  return (
    <Group id="lists" name="Lists and tables">
      <Item name="Sidebar with a grouped list" about="Grouped by what needs you. A group with nothing in it isn’t there. The button folds it.">
        <div className="g-ground g-full" style={{ height: 430, display: "flex" }}><K.Sidebar title="Sessions" folded={folded} onFold={() => fold(!folded)}><K.GroupedList rows={ROWS} groups={GROUPS} selected={on} onSelect={setOn} short={folded} /></K.Sidebar></div>
      </Item>
      <Item name="Settings, facts" about="What it is, what it means, and the control at the end of the line.">
        <div className="g-full"><K.SettingRow name="Sound" hint="A short tone when something needs you."><K.Switch label="Sound" checked={sound} onCheckedChange={setSound} /></K.SettingRow><K.SettingRow name="Text size"><K.Segmented label="Text size" value="m" onChange={() => {}} options={[["s", "Small"], ["m", "Normal"], ["l", "Large"]]} /></K.SettingRow></div>
        <K.Facts of={[["Folder", "~/projects/recipes"], ["Started", "14:20"], ["Branch", <code key="b">launch</code>]]} />
      </Item>
      <Item name="Table" about="Numbers end on one line, words start on one. A heading that sorts is a button." wide>
        <K.Table label="Files" id={(f) => f.name} rows={FILES} columns={[{ key: "n", name: "File", show: (f) => f.name, by: (f) => f.name }, { key: "a", name: "Added", num: true, show: (f) => f.add, by: (f) => f.add }, { key: "d", name: "Removed", num: true, show: (f) => f.del, by: (f) => f.del }, { key: "s", name: "Size", num: true, show: (f) => `${f.size} KB`, by: (f) => f.size }]} />
      </Item>
      <Item name="Board" about="Everything in view at once. The column that needs you is filled." wide>
        <div className="g-ground g-full"><K.Board columns={ROWS.slice(0, 3).map((r) => ({ id: r.id, name: r.name, line: `${r.line}, ${r.time}`, status: r.status! }))} /></div>
      </Item>
    </Group>
  );
}

function Feedback({ now }: { now: number }) {
  const [start] = useState(() => Date.now() - 78_000);
  const [n, setN] = useState(128);
  const [bad, setBad] = useState(true);
  return (
    <Group id="feedback" name="Feedback">
      <Item name="Problem, notice" about="What happened and what to do. It stays until you close it, and nothing you typed is lost.">
        {bad ? <K.Problem onClose={() => setBad(false)}>Couldn’t save: the disk is full. Free some space, then try again.</K.Problem> : <K.Button small onClick={() => setBad(true)}>Show the problem again</K.Button>}
        <K.Notice action={<K.Button>Show how</K.Button>}>Reading only, until the update is in.</K.Notice>
      </Item>
      <Item name="Toast with undo" about="It is done already, and this takes it back. Better than asking first.">
        <Flow><K.Button kind="soft" onClick={() => K.undoable("“Weather bot alerts” moved to the bin", () => toast("It’s back"))}>Move to the bin</K.Button><K.Button onClick={() => toast("Published", { description: "It’s at recipes.example" })}>Publish</K.Button></Flow>
      </Item>
      <Item name="Working, progress, loading" about="Nothing at first, then what is being done and for how long. Progress only when you know how far it is.">
        <K.WorkingLine from={start} now={now}>Running the tests</K.WorkingLine>
        <K.Progress label="Copying the pictures" value={37} most={120} says="37 of 120" />
        <div className="g-full" style={{ marginTop: 20 }}><K.Skeleton label="Loading the conversation" late={false} /></div>
      </Item>
      <Item name="Empty, count" about="What will be here, and the one thing to do.">
        <div className="g-full"><K.Empty title="No sessions yet" text="Start one in a terminal and it appears here by itself."><K.Button kind="soft">Show how</K.Button></K.Empty></div>
        <Flow><span style={{ fontSize: "var(--big)", fontWeight: 600 }}><K.Count value={n} /></span> tests<K.Button small onClick={() => setN((x) => x + 17)}>Add 17</K.Button></Flow>
      </Item>
    </Group>
  );
}

function Overlays({ find }: { find: () => void }) {
  const [box, setBox] = useState(ask.get("state") === "dialog");
  const [gone, setGone] = useState(false);
  return (
    <Group id="overlays" name="On top">
      <Item name="Menu, choosing menu, right click" about="Actions for one thing. The right click only repeats them.">
        <Flow>
          <K.Menu trigger={<button type="button" className="k-btn" data-round aria-label="More"><K.Icon i={MoreHorizontalIcon} /></button>} align="start" list={[{ name: "Rename", i: PencilEdit02Icon, keys: "F2", do: () => toast("Renamed") }, { name: "Copy the path", i: Copy01Icon, do: () => toast("Path copied") }, "line", { name: "Delete", i: Delete02Icon, danger: true, do: () => K.undoable("Deleted", () => {}) }]} />
          <K.Menu trigger={<K.Button kind="soft">Newest first</K.Button>} align="start" list={[{ label: "Order" }, { name: "Newest first", on: true, do: () => {} }, { name: "By name", do: () => {} }, { name: "By size", off: true, do: () => {} }]} />
          <K.RightClick list={[{ name: "Open beside", i: BrowserIcon, do: () => toast("Opened beside") }]}><span className="k-strip" style={{ minHeight: 40, paddingInline: 16 }}>Right click here</span></K.RightClick>
        </Flow>
      </Item>
      <Item name="Dialog, question in place" about="A dialog only if nothing else can go on. Otherwise the question stands where the button was.">
        <Flow><K.Button kind="soft" onClick={() => setBox(true)}>Close the project</K.Button>{gone ? <small>Deleted.</small> : <K.ConfirmInPlace ask="Delete 14 pages?" yes="Delete" onYes={() => setGone(true)}>Delete the notes</K.ConfirmInPlace>}</Flow>
        <K.Dialog open={box} onClose={() => setBox(false)} title="Close with 2 unsaved files?" text="solver.rs and plot.rs have changes that aren’t on the disk yet." actions={<><K.Button onClick={() => setBox(false)}>Keep working</K.Button><K.Button kind="danger" onClick={() => setBox(false)}>Lose them</K.Button><K.Button kind="main" onClick={() => setBox(false)}>Save and close</K.Button></>} />
      </Item>
      <Item name="Command palette" about="Everything by name, with its shortcut. It finds Arabic without marks, and every word in any order."><Flow><K.Button kind="soft" onClick={find}><K.Icon i={Search01Icon} size={18} />Find <K.Kbd>Ctrl+K</K.Kbd></K.Button></Flow></Item>
      <Item name="Popover, tip" about="Something small that belongs to its button."><Flow><K.Popover label="Share" trigger={<K.Button kind="soft">Share</K.Button>}><h3>Anyone with the link</h3><p className="k-dim" style={{ marginTop: 4 }}>They can read it, not change it.</p><div style={{ marginTop: 14 }}><K.CommandBox command="https://recipes.example/s/4f2" label="Copy the link" /></div></K.Popover><K.Tip text="A tip never holds the only explanation"><K.Button>Point at me</K.Button></K.Tip></Flow></Item>
    </Group>
  );
}

function Frame() {
  const [side, setSide] = useState(true);
  const [tab, setTab] = useState("changes");
  const [tool, setTool] = useState("select");
  return (
    <Group id="frame" name="Frame">
      <Item name="Beside, with a divider" about="What you use together stands together. In a narrow window it covers instead. The divider listens to the arrow keys." wide>
        <div className="g-ground g-full" style={{ height: 340 }}>
          <K.Beside id="gallery" room={640} onClose={() => setSide(false)} beside={side && <K.Pane label="Changes" title="1 file changed" actions={<K.CloseButton onClose={() => setSide(false)} />}><K.Diff lines={K.changed(BEFORE, AFTER)} /></K.Pane>}>
            <K.Pane title="Fix the deflection plot" about="in ~/projects/recipes" actions={<K.IconButton label="Changed files" i={FileEditIcon} aria-pressed={side} onClick={() => setSide(!side)} />}><p>The support moved a little when it should not move at all. The change is next to this.</p></K.Pane>
          </K.Beside>
        </div>
      </Item>
      <Item name="Title bar" about="As wide as Windows’ own buttons, and it drags the window."><div className="g-ground g-full" style={{ padding: 0, overflow: "hidden" }}><K.TitleBar title="Marigold" onMinimize={() => {}} onMaximize={() => {}} onClose={() => {}} /></div></Item>
      <Item name="Toolbar" about="One stop for Tab, and the arrows move inside it."><K.Tools label="Drawing" list={[{ name: "Select", i: CursorMagicSelection02Icon, on: tool === "select", do: () => setTool("select") }, { name: "Box", i: SquareIcon, on: tool === "box", do: () => setTool("box") }, { name: "Shape", i: Hexagon01Icon, on: tool === "shape", do: () => setTool("shape") }, "line", { name: "Text", i: TextFontIcon, on: tool === "text", do: () => setTool("text") }]} /></Item>
      <Item name="Tabs" about="Two to seven equals. Switching doesn’t animate."><div className="g-full"><K.Tabs label="About this session" value={tab} onChange={setTab} tabs={[{ id: "changes", name: "Changes", body: <p>3 files changed.</p> }, { id: "tests", name: "Tests", body: <p>All 12 pass.</p> }, { id: "notes", name: "Notes", body: <p>Nothing written yet.</p> }]} /></div></Item>
      <Item name="Fold, questions" about="The line says what is inside, so most people never open it."><K.Fold line="Ran 2 commands, edited 1 file" bad="1 failed"><p>What came out.</p></K.Fold><div className="g-full"><K.Questions list={[{ q: "Does it work without internet?", a: "Yes. Only publishing needs it." }, { q: "Where are my files?", a: "On your laptop, in the folder you chose." }]} /></div></Item>
    </Group>
  );
}

function Chat({ now }: { now: number }) {
  const [start] = useState(() => Date.now() - 23_000);
  const [q, setQ] = useState(true);
  return (
    <Group id="chat" name="Chat and work">
      <Item name="Conversation that follows its end" about="It stays at the end while you’re there, and never pulls you back when you read further up." wide>
        <div className="g-full" style={{ height: 420 }}>
          <K.FollowEnd label="Conversation">
            <div style={{ display: "grid", gap: 20 }}>
              <K.You text="The plot is wrong near the support. Can you find out why?" />
              <K.ToolSummary line="Ran 2 commands, read 3 files" failed={1} steps={[{ did: "Ran the tests", in: "cargo test", out: "test support_is_still ... FAILED\n11 passed, 1 failed" }, { did: "Read solver.rs" }]} />
              <K.Markdown text={TEXT} onLink={(h) => toast(h)} />
              <K.OutputCard i={BrowserIcon} title="The new plot" kind="Page" onOpen={() => toast("Opens beside")} />
              <K.You text="شكرا، ارفع التعديل" from="Weather bot" />
              <K.WorkingLine from={start} now={now}>Pushing the branch</K.WorkingLine>
            </div>
          </K.FollowEnd>
        </div>
      </Item>
      <Item name="Text with notes in its margin" about="Point at a note and its paragraph lights up." wide>
        <K.Noted notes={<><button type="button">Read 3 files, 4s</button><button type="button">Ran the tests, 12s</button></>}><p>The solver counted the fixed point as free. It moved by 0.42 mm under 10 kN, and the plot showed exactly that.</p></K.Noted>
      </Item>
      <Item name="Status that turns into a question" about="Nothing moves away from where you looked."><K.StatusOrQuestion status="working" line="Publishing the site" question={q ? "Push the branch?" : undefined} onAnswer={() => setQ(false)} />{!q && <K.Button small onClick={() => setQ(true)}>Ask again</K.Button>}</Item>
      <Item name="Quick bar" about="One line that can stay over other windows."><div className="g-full"><K.QuickBar name="Weather bot alerts" status="ready" line="All 12 tests pass" onSend={(t) => toast(`Sent: ${t}`)} /></div></Item>
    </Group>
  );
}

function Code() {
  return (
    <Group id="code" name="Code and files">
      <Item name="Code block" about="Three inks and a grey, never the accent. Copy appears on hover and on focus."><K.CodeBlock lang="rust" code={AFTER} /></Item>
      <Item name="Changed file" about="A sign as well as a colour."><div className="g-full" style={{ marginInline: -24, width: "calc(100% + 48px)" }}><K.ChangedFile name="solver.rs" lines={K.changed(BEFORE, AFTER)} onOpen={() => toast("Opens beside")} /></div></Item>
      <Item name="Source with line numbers" about="The numbers stay when you scroll sideways, and aren’t copied."><div className="g-full" style={{ height: 150 }}><K.Source name="solver.rs" text={AFTER + "\n" + BEFORE} /></div></Item>
      <Item name="Picture, page of somebody else" about="Transparent parts get a checkerboard. A foreign page stays in a closed box."><K.Picture alt="A beam on two supports" src={`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="220" height="80"><path d="M20 30h180" stroke="#66732f" stroke-width="10" stroke-linecap="round"/><path d="M30 38l-12 24h24zM190 38l-12 24h24z" fill="#b8452a"/></svg>')}`} /><div className="g-full" style={{ height: 90 }}><K.PageFrame title="A made-up page" srcDoc="<body style='font:16px sans-serif;margin:16px'>A page in a closed box.</body>" /></div></Item>
    </Group>
  );
}

const MORE = [["photos", "Sort the photos"], ["mail", "Answer the mail"], ["bill", "Pay the bill"]] as const;
const SAID = "The solver counted the fixed point as free, so the support moved a little under load. A fixed point no longer moves, and there is one new test for it. All twelve tests pass now, and the plot shows a straight line where it should.";
function Motion() {
  const [rows, setRows] = useState([["plot", "Fix the plot"], ["site", "Publish the site"], ["bot", "Weather bot"], ["notes", "Write the notes"]] as (readonly [string, string])[]);
  const [works, setWorks] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [more, setMore] = useState(false);
  const [done, setDone] = useState(1);
  const [text, setText] = useState(SAID);
  const [coming, setComing] = useState(false);
  const paced = K.usePaced(text, coming);
  const next = MORE.find(([id]) => !rows.some((r) => r[0] === id));
  // As it comes from a model: lumps of any size, at uneven times.
  const say = async () => {
    setText(""); setComing(true);
    for (let n = 0; n < SAID.length; ) { await new Promise((r) => setTimeout(r, 120 + Math.random() * 260)); n += 12 + Math.floor(Math.random() * 40); setText(SAID.slice(0, n)); }
    setTimeout(() => setComing(false), 500);
  };
  return (
    <Group id="motion" name="Motion">
      <Item name="Glide" about="What changes its place is seen to go there. What comes rises, what goes fades where it was. Press fast: nothing jumps.">
        <Flow><K.Button small kind="soft" onClick={() => setRows((r) => [r.at(-1)!, ...r.slice(0, -1)])}>Last one first</K.Button><K.Button small kind="soft" onClick={() => next && setRows((r) => [next, ...r])}>Add one</K.Button><K.Button small kind="soft" onClick={() => setRows((r) => r.filter((_, i) => i !== 1))}>Remove the second</K.Button></Flow>
        <div className="g-full" style={{ minHeight: 230 }}><K.Glide order={rows.map((r) => r[0]).join()} role="list" aria-label="Things to do">{rows.map(([id, name]) => <div key={id} role="listitem" data-glide={id} className="k-row" style={{ background: "var(--lift)" }}>{name}</div>)}</K.Glide></div>
      </Item>
      <Item name="Swap, press, marker" about="One thing in place of another, on the same spot. Every button gives way a little while you hold it.">
        <Flow><button type="button" className={works ? "k-stop" : "k-go"} aria-label={works ? "Stop the work" : "Start the work"} onClick={() => setWorks(!works)}><K.Swap id={works ? "stop" : "go"}><K.Icon i={works ? SquareIcon : ArrowUp02Icon} /></K.Swap></button><K.CopyButton text={() => "copied from the kit"} /></Flow>
      </Item>
      <Item name="Drawer" about="Comes from the edge it belongs to and goes back there. The focus goes with it, and Esc closes it.">
        <K.Button kind="soft" onClick={() => setDrawer(true)}>What the helper did</K.Button>
        <K.Drawer open={drawer} onClose={() => setDrawer(false)} label="What the helper did"><K.Pane title="Checked the numbers" about="Took 2m 10s" actions={<K.CloseButton onClose={() => setDrawer(false)} />}><p>Read 3 files and ran the tests twice. All 12 pass.</p></K.Pane></K.Drawer>
      </Item>
      <Item name="Unfold, done" about="A few lines that open. The tick draws itself once, for the end of something people waited for.">
        <Flow><K.Button small kind="soft" aria-expanded={more} onClick={() => setMore(!more)}>{more ? "Show less" : "Show more"}</K.Button><K.Button small kind="soft" onClick={() => setDone((x) => x + 1)}>Finish again</K.Button><K.Done key={done} /></Flow>
        <K.Unfold open={more}><p>It takes about a minute, and you can keep working.</p></K.Unfold>
      </Item>
      <Item name="Light" about="Runs round the edge while something works in there. One in the app, or it’s only decoration.">
        <div className="g-full"><K.Light on={works}><div className="k-strip"><p>{works ? "Working in Paint" : "Nothing is going on here"}</p><K.Button small onClick={() => setWorks(!works)}>{works ? "Stop" : "Start"}</K.Button></div></K.Light></div>
      </Item>
      <Item name="Paced text" about="Text that comes in lumps, paid out evenly, a quarter of a second behind. Old text is simply there.">
        <p className="g-full" style={{ minHeight: 125 }}>{paced}</p>
        <K.Button small kind="soft" disabled={coming} onClick={() => void say()}>Say it again</K.Button>
      </Item>
    </Group>
  );
}

const Site = () => (
  <Group id="site" name="Pages">
    <Item name="60/30/10, surfaces" about="Drawn with the tokens you chose above."><div className="g-full"><K.ColourShare /></div><div className="g-full"><K.SurfaceSteps /></div></Item>
    <Item name="Type" about="Each size shown in itself."><div className="g-full"><K.TypeTable /></div><div className="g-full"><K.Shot title="A figure." text="The caption says something the picture doesn’t."><div style={{ height: 90, background: "var(--lift)" }} /></K.Shot></div></Item>
    <Item name="Prices" about="Small name, large price, what the next one adds. The main button shows the one you recommend." wide><div className="g-full"><K.Prices plans={[{ name: "Alone", price: "0 EGP", has: ["One project", "Everything on your laptop"], action: "Download", do: () => {} }, { name: "Team", price: "120 EGP", per: "a month for each person", has: ["All of Alone", "Shared projects", "History for a year"], action: "Try it for 14 days", main: true, do: () => {} }]} /></div></Item>
    <Item name="Footer, skip link" about="Press Tab at the top of this page to see the skip link." wide><div className="g-full"><K.Footer><p>Fonts: Figtree and others, under the SIL Open Font License.</p></K.Footer></div></Item>
  </Group>
);

function Gallery() {
  const [palette, setPalette] = useState(ask.get("palette") ?? "soft");
  const [theme, setTheme] = useState(ask.get("theme") ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  const [find, setFind] = useState(ask.get("state") === "find");
  const now = K.useNow();
  const root = document.documentElement;
  root.dataset.palette = palette;
  root.dataset.theme = theme;
  K.useKeys({ k: () => setFind(!find) });
  const groups = [["basics", "Basics"], ["inputs", "Inputs"], ["lists", "Lists and tables"], ["feedback", "Feedback"], ["overlays", "On top"], ["frame", "Frame"], ["chat", "Chat and work"], ["code", "Code and files"], ["motion", "Motion"], ["site", "Pages"], ["picking", "Choosing by typing"], ["dates", "Dates"], ["forms", "Forms"], ["grids", "Data"], ["ai", "AI parts"], ["more", "Parts of an app"], ["moves", "Moves"]] as const;
  const go = (id: string) => document.getElementById(id)?.scrollIntoView();
  return (
    <K.Tips>
      <K.SkipLink to="basics">Skip to the components</K.SkipLink>
      <header className="g-top k-on-ground">
        <b>The kit</b>
        <K.Select label="Palette" value={palette} onChange={setPalette} options={PALETTES} />
        <K.Segmented label="Theme" value={theme} onChange={setTheme} options={[["light", "Light"], ["dark", "Dark"]]} />
      </header>
      <main className="g-in">
        <h1>Every component, in every state</h1>
        <p>Change the palette at the top: colours, font, corners and sizes change, and no component knows about it. Everything here is made-up data.</p>
        <nav className="g-index" aria-label="Groups">{groups.map(([id, name]) => <a key={id} className="k-link" href={`#${id}`}>{name}</a>)}</nav>
        <Basics /><Inputs /><Lists /><Feedback now={now} /><Overlays find={() => setFind(true)} /><Frame /><Chat now={now} /><Code /><Motion /><Site /><DataGroups /><MoreGroups />
      </main>
      <K.Palette open={find} onOpen={setFind} placeholder="Find a session, or do something" groups={[
        { name: "Sessions", list: ROWS.slice(0, 4).map((r) => ({ id: r.id, name: r.name, hint: r.line, mark: <K.State status={r.status!} />, do: () => toast(r.name) })) },
        { name: "Go to", list: groups.map(([id, name]) => ({ id: `go ${id}`, name, i: File01Icon, do: () => setTimeout(() => go(id)) })) },
      ]} />
      <K.Toasts theme={theme as "light" | "dark"} />
    </K.Tips>
  );
}
K.holdFramesWhileDragging();
createRoot(document.getElementById("root")!).render(<Gallery />);
