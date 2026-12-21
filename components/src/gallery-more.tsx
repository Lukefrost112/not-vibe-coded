import { Archive02Icon, ArrowLeft01Icon, Comment01Icon, File01Icon, GlobeIcon, HelpCircleIcon, KeyboardIcon, MoreHorizontalIcon, PaintBoardIcon, PencilEdit02Icon, Settings01Icon, Tick02Icon, Upload04Icon, UserAdd01Icon, VolumeHighIcon } from "@hugeicons/core-free-icons";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import * as A from "./ai";
import { Button, Icon, IconButton, Segmented } from "./basics";
import { useNow } from "./behaviour";
import { Skeleton } from "./feedback";
import { Select, Slider, Switch, TextInput } from "./inputs";
import { Facts } from "./lists";
import { usePaced } from "./motion";
import * as P from "./more";
import "./more.css";
import * as M from "./moves";

/** The parts of ai.tsx, more.tsx and moves.tsx in their states. All data is made up. */
const Item = ({ name, about, wide, children }: { name: string; about: string; wide?: boolean; children: ReactNode }) => <section className="g-item" data-wide={wide || undefined} aria-label={name}><h3>{name}</h3><p>{about}</p><div>{children}</div></section>;
const Group = ({ id, name, children }: { id: string; name: string; children: ReactNode }) => <section className="g-group" id={id}><h2>{name}</h2><div className="g-grid">{children}</div></section>;
const Flow = ({ children }: { children: ReactNode }) => <div className="g-flow">{children}</div>;

const PLACES = [
  { id: "harbour", name: "Harbour walk", line: "4 km, one hour", text: "Starts at the old crane and follows the water to the lighthouse. Flat all the way, with two places to sit down.", best: "Early morning" },
  { id: "hill", name: "Hill with the chapel", line: "7 km, half a day", text: "Steep for the first half hour, then open fields. Take water: there is none on the way.", best: "Spring" },
  { id: "garden", name: "حديقة النباتات", line: "2 km, 40 minutes", text: "Three glass houses and a pond. The palm house is closed on Mondays.", best: "Any time" },
];
const JOBS = [{ id: "pack", name: "Pack the tent" }, { id: "map", name: "Print the map" }, { id: "bread", name: "Buy bread and cheese" }, { id: "bike", name: "Pump up the tyres" }, { id: "key", name: "Leave the key next door" }];

function Moves() {
  const [open, setOpen] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [jobs, setJobs] = useState(JOBS);
  const [saved, setSaved] = useState(0);
  const [part, setPart] = useState({ done: 12, all: 40, run: 1 });
  const [ready, setReady] = useState(true);
  const [run, setRun] = useState(0);
  const [no, setNo] = useState(0);
  const [code, setCode] = useState("");
  const [gone, setGone] = useState(false);
  const [files, setFiles] = useState(["Plan of the garden", "List of plants"]);
  const file = useRef<HTMLDivElement>(null), box = useRef<HTMLSpanElement>(null), place = useRef<HTMLDivElement>(null);
  const WORDS = ["Save", "Saving the changes", "Saved at 14:20"];
  const PAGES = ["Where to", "Which days", "Who comes along"];
  const load = (ms: number) => { setReady(false); setTimeout(() => setReady(true), ms); };
  return (
    <Group id="moves" name="Moves">
      <Item name="Into" about="The row grows into its detail and goes back into the same row. Close it halfway: it turns round.">
        <M.Into className="g-full" style={{ height: 250 }} open={open} onClose={() => setOpen(null)} label="The walk" detail={(id) => {
          const x = PLACES.find((q) => q.id === id)!;
          return <div style={{ padding: "8px 20px 20px 12px" }}>
            <div className="k-line" style={{ gap: 4 }}><IconButton label="Back to the list" i={ArrowLeft01Icon} onClick={() => setOpen(null)} /><h4 data-shared="name" dir="auto" className="k-cut k-grow" style={{ fontSize: "var(--big)", lineHeight: 1.4, fontWeight: 400 }}>{x.name}</h4></div>
            <div style={{ paddingInlineStart: 12 }}><small data-shared="line" style={{ display: "block" }}>{x.line}</small><p style={{ marginTop: 12 }}>{x.text}</p><div style={{ marginTop: 14 }}><Facts of={[["Best time", x.best]]} /></div></div>
          </div>;
        }}>
          {PLACES.map((x) => <button key={x.id} type="button" className="k-row" data-into={x.id} onClick={() => setOpen(x.id)}><span className="k-grow"><b className="k-cut" dir="auto" data-shared="name">{x.name}</b><small data-shared="line">{x.line}</small></span></button>)}
        </M.Into>
      </Item>
      <Item name="Reorder" about="A line shows where it will land. Without dragging: press the handle, then the place. By keyboard: the arrows, on the handle.">
        <div className="g-full"><M.Reorder label="Before we leave" list={jobs} onOrder={(ids) => setJobs(ids.map((id) => jobs.find((j) => j.id === id)!))} row={(j) => j.name} /></div>
      </Item>
      <Item name="Page" about="Forward comes from one side, back from the other. Only the page moves, the buttons stay where they are.">
        <div className="g-full" style={{ minHeight: 104, overflow: "clip" }}><M.Page of={PAGES[page]!} name={PAGES[page]!}><h4 style={{ fontSize: "var(--big)", lineHeight: 1.4 }}>{PAGES[page]}</h4><p className="k-dim">{["Three places to choose from.", "Any weekend in May is still free.", "Up to six people fit in the hut."][page]}</p></M.Page></div>
        <Flow><Button small kind="soft" disabled={page === 0} onClick={() => M.turnPage(() => setPage((p) => p - 1), "back")}>Back</Button><Button small kind="soft" disabled={page === 2} onClick={() => M.turnPage(() => setPage((p) => p + 1))}>Next</Button><small className="k-num">{page + 1} of 3</small></Flow>
      </Item>
      <Item name="Large title" about="Scroll: it becomes small and gives the room back. Its height stays, so nothing below it moves." >
        <div className="g-full" style={{ height: 230, marginInline: -24, width: "calc(100% + 48px)" }}><M.LargeTitle title="Tide tables" about="Three weeks, two harbours" actions={<IconButton label="More" i={MoreHorizontalIcon} />}>{["High water moves by about fifty minutes from one day to the next, because the moon is a little farther along each time the earth has turned.", "The highest ones come two days after a full or a new moon. Tie the boat up with more rope on those days.", "In the inner harbour everything happens twenty minutes later than outside.", "The numbers are for quiet weather. A strong wind from the sea can add half a metre."].map((t) => <p key={t} style={{ marginBottom: 14 }}>{t}</p>)}</M.LargeTitle></div>
      </Item>
      <Item name="Words, steady progress" about="A word that changes gets the room it needs. A bar never goes back, also when there turns out to be more to do.">
        <Flow><Button kind="soft" onClick={() => setSaved((x) => (x + 1) % 3)}><M.Words>{WORDS[saved]!}</M.Words></Button><span className="k-dim">Next to it</span></Flow>
        <div className="g-full" style={{ marginTop: 10 }}><M.Steady label="Copying the pictures" run={part.run} value={part.done} most={part.all} says={`${part.done} of ${part.all}`} /></div>
        <Flow><Button small kind="soft" onClick={() => setPart((p) => ({ ...p, done: Math.min(p.all, p.done + 9) }))}>Copy 9 more</Button><Button small kind="soft" onClick={() => setPart((p) => ({ ...p, all: p.all + 40 }))}>Find 40 more</Button><Button small onClick={() => setPart((p) => ({ done: 0, all: 40, run: p.run + 1 }))}>Start again</Button></Flow>
      </Item>
      <Item name="Refuse, hold" about="A small no where your hand is, once, with the reason in words. What can’t be undone is held until it’s full.">
        <form className="g-full" onSubmit={(e) => { e.preventDefault(); if (code !== "1234") setNo((n) => n + 1); else setNo(0); }}>
          <div className="k-line" style={{ gap: 8 }}><div className="k-grow"><M.Refuse no={no}><TextInput aria-label="Code of the hut" placeholder="Code of the hut" value={code} aria-invalid={no > 0 || undefined} aria-describedby="no" onChange={(e) => setCode(e.target.value)} /></M.Refuse></div><Button kind="soft" type="submit">Open</Button></div>
          <small id="no" role="status" style={{ display: "block", minHeight: 20, marginTop: 4 }}>{no > 0 ? "That isn’t the code. It’s four numbers, on the back of the key." : "Four numbers, on the back of the key."}</small>
        </form>
        {gone ? <Flow><small>The three files are gone.</small><Button small onClick={() => setGone(false)}>Bring them back for the demo</Button></Flow> : <M.Hold onDone={() => setGone(true)}>Delete 3 files</M.Hold>}
      </Item>
      <Item name="Loaded" about="From the grey shape to the content, and nothing below moves away. A short wait shows no shape at all.">
        <div className="g-full" style={{ minHeight: 104 }}><M.Loaded ready={ready} shape={<div style={{ paddingBlock: 4 }}><Skeleton label="Loading the walk" late={false} widths={["100%", "94%", "62%"]} /></div>}><p>Starts at the old crane and follows the water to the lighthouse. Flat all the way, with two places to sit down and one to buy coffee, except on Mondays.</p></M.Loaded></div>
        <Flow><Button small kind="soft" onClick={() => load(1600)}>Load slowly</Button><Button small kind="soft" onClick={() => load(200)}>Load fast</Button></Flow>
      </Item>
      <Item name="Send to, show where" about="A copy flies to where the thing went. After a jump, the place itself lights up once.">
        <Flow><span ref={box} className="k-strip" style={{ minHeight: 40, paddingInline: 14 }}><Icon i={Archive02Icon} size={18} />Archive<b className="k-num">{2 - files.length}</b></span>{files.length < 2 && <Button small onClick={() => setFiles(["Plan of the garden", "List of plants"])}>Put them back</Button>}</Flow>
        <div className="g-full" style={{ minHeight: 88 }}>{files.map((f, i) => <div key={f} ref={i ? undefined : file} className="k-row" style={{ alignItems: "center", background: "var(--lift)" }}><Icon i={File01Icon} size={18} /><span className="k-grow k-cut">{f}</span><Button small onClick={(e) => { M.sendTo(e.currentTarget.closest<HTMLElement>(".k-row")!, box.current!); setFiles((x) => x.filter((y) => y !== f)); }}>Archive</Button></div>)}</div>
        <div ref={place} style={{ padding: "8px 12px", borderRadius: "var(--r-control)" }}>The third result is this line.</div>
        <Button small kind="soft" onClick={() => M.showWhere(place.current!)}>Go to the third result</Button>
      </Item>
      <Item name="Arrive" about="Choices to be read in order come one after another, five at most, once.">
        <M.Arrive key={run} className="g-full" role="list">{["By train", "By bus", "By bike", "On foot", "By boat", "With friends", "Not at all"].map((t) => <div key={t} role="listitem" className="k-row" style={{ background: "var(--lift)", paddingBlock: 6 }}>{t}</div>)}</M.Arrive>
        <Button small kind="soft" onClick={() => setRun((r) => r + 1)}>Show them again</Button>
      </Item>
      <Item name="Reveal, how far" about="One figure is drawn along as you come to it. The line at the top says how much is left. Scroll in here.">
        <div className="k-scroll g-full" tabIndex={0} role="region" aria-label="A long text" style={{ height: 300, position: "relative", borderRadius: "var(--r-row)", background: "var(--lift)" }}>
          <M.HowFar />
          <div style={{ padding: "16px 20px 24px" }}>
            <p>The path climbs in three steps. After the second you can see both harbours, and from there it is easier than it looks.</p>
            <p style={{ marginTop: 14 }}>Most people turn round at the wall. Go on: the best part is the last ten minutes, along the edge, with the wind behind you.</p>
            <M.Reveal dir="ltr" style={{ marginBlock: 22 }}><svg viewBox="0 0 400 110" width="100%" role="img" aria-label="The height of the path: three steps up, then flat"><path d="M0 100 C40 98 50 74 90 72 S140 70 165 46 S230 44 255 22 S330 18 400 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /><path d="M0 108H400" stroke="currentColor" strokeOpacity=".3" /></svg></M.Reveal>
            <p>Behind the last gate there is a spring. The water is good.</p>
            <p style={{ marginTop: 14 }}>The way down is the same way. In the evening the light comes from the other side, and it feels like another path. Leave an hour before sunset and you’ll have time to sit by the wall for a while.</p>
          </div>
        </div>
      </Item>
    </Group>
  );
}

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const LOG = Array.from({ length: 260 }, (_, i) => `test ${["reads", "writes", "sorts", "finds", "keeps"][i % 5]}_${String(i + 1).padStart(3, "0")} ... ok`).join("\n") + "\n\n260 passed in 4.2 s";
const FAILS = "running 3 tests\ntest opens_at_noon ... ok\ntest closed_on_monday ... FAILED\ntest feast_days ... ok\n\nopening.rs:41: expected Closed, found Open(09:00)\n2 passed, 1 failed";
const SOURCES: A.SourceData[] = [
  { title: "Opening hours of the museum", site: "museum.example", url: "https://museum.example/hours", quote: "From October the museum is open on Thursdays until nine in the evening. It is closed on Mondays." },
  { title: "Buses in the old town", site: "transport.example", url: "https://transport.example/lines", quote: "Line 7 stops in front of the museum every twelve minutes." },
];
const THOUGHT = "They want to go on Thursday evening with two children. The museum closes at six on most days, so I have to look for the long evening first.\n\nThe hours page says Thursdays until nine from October on. The date they gave is in November, so that fits.\n\nThe last bus back leaves at 21:40, twelve minutes after closing time and a short walk. That is enough, but I should say it.";
const SAY = { asks: "Wants to run", now: "Running", done: "Ran" };
const PLAN = { title: "Move the old photos to the archive", steps: ["Look for photos from before 2020", "Leave out those with a star", "Move the other 1,240 to the archive, and keep their folders"], facts: [["Touches", "~/Pictures, nothing else"], ["Takes", "about 6 minutes"], ["Can be undone", "Yes, for 30 days"]] as const };
const PAGES3 = ["Title page", "Contents", "The harbour", "Three walks", "Tide tables", "Where to eat", "Getting there", "Index"];

function Ai() {
  const now = useNow();
  const [thinks, setThinks] = useState(false), [secs, setSecs] = useState(12), [thought, setThought] = useState(THOUGHT);
  const paced = usePaced(thought, thinks);
  const [asked, setAsked] = useState<A.ToolState>("asks");
  const [at, setAt] = useState(1);
  const [plan, setPlan] = useState<A.Plan>(PLAN), [ok, setOk] = useState<"asks" | "approved" | "declined">("asks");
  const [run, setRun] = useState({ done: 4, state: "working" as "working" | "done" | "stopped" | "failed", from: Date.now() - 74_000 });
  const [voice, setVoice] = useState<A.VoiceState>("off"), [levels, setLevels] = useState<number[]>([]);
  const think = async () => {
    setThinks(true); setThought(""); setSecs(0);
    for (let n = 0; n < THOUGHT.length; ) { await wait(160); n += 26; setThought(THOUGHT.slice(0, n)); setSecs((s) => s + 0.16); }
    await wait(400); setThinks(false);
  };
  useEffect(() => {
    if (voice === "listening") { let n = 0; const t = setInterval(() => { n++; setLevels((l) => [...l.slice(-6), Math.max(0.05, Math.abs(Math.sin(n / 2.1) * Math.sin(n / 5.3)))]); }, 100); return () => clearInterval(t); }
    if (voice === "writing") { const t = setTimeout(() => setVoice("off"), 1400); return () => clearTimeout(t); }
  }, [voice]);
  return (
    <Group id="ai" name="AI parts">
      <Item name="Reasoning" about="Open while it thinks, closed when the answer begins. If you opened it yourself, it stays open.">
        <div className="g-full" style={{ minHeight: 210 }}><A.Reasoning text={paced} working={thinks} seconds={secs} />{!thinks && <p style={{ marginTop: 10 }}>Thursday works: the museum is open until nine.</p>}</div>
        <Button small kind="soft" disabled={thinks} onClick={() => void think()}>Think again</Button>
      </Item>
      <Item name="Citations" about="Point at a number for the passage it stands on. One without a source says so.">
        <p><A.Cited sources={SOURCES} text="The museum is open until nine on Thursdays [1], and line 7 stops at its door [2]. Children under twelve don’t pay [3]." /></p>
        <p dir="rtl"><A.Cited sources={SOURCES} text="المتحف مفتوح حتى التاسعة مساء الخميس [1]." /></p>
        <A.Sources list={SOURCES} />
      </Item>
      <Item name="Tool call" about="Three tenses, so nobody takes a proposal for a fact. Long output shows its last lines, with no scroll box in the scroll." wide>
        <div className="g-full" style={{ display: "grid", gap: 4 }}>
          <A.ToolCall state="done" say={SAY} what="cargo test --all" took="4.2 s" input="cargo test --all" output={LOG} />
          <A.ToolCall state="failed" say={SAY} what="cargo test opening" took="0.8 s" input="cargo test opening" output={FAILS} open />
          <A.ToolCall state="running" say={{ asks: "Wants to read", now: "Reading", done: "Read" }} what="docs/opening-hours/2026/november/all-the-days-of-the-month-and-the-exceptions.md" took="3 s" input="docs/opening-hours/2026/november/all-the-days-of-the-month-and-the-exceptions.md" />
          <A.ToolCall state="stopped" say={{ asks: "Wants to search", now: "Searching", done: "Searched" }} what="museum evening" />
          <A.ToolCall state={asked} say={SAY} what="git push origin hours" input="git push origin hours" output={asked === "done" ? "" : undefined} onAnswer={async (yes) => { setAsked(yes ? "running" : "denied"); if (yes) (await wait(1200), setAsked("done")); }} />
          {(asked === "done" || asked === "denied") && <div><Button small onClick={() => setAsked("asks")}>Let it ask again</Button></div>}
        </div>
      </Item>
      <Item name="Suggestions" about="Buttons, not text to type again. Larger at the beginning, with what each is for; one line each after an answer.">
        <A.Suggestions start onPick={(t) => toast(`Sent: ${t}`)} label="To begin with" list={[{ text: "Plan a day in the old town", about: "Opening hours, buses, where to eat" }, { text: "Compare two museums", about: "Side by side, with prices" }]} />
        <A.Suggestions onPick={(t) => toast(`Sent: ${t}`)} list={[{ text: "When does the last bus leave?" }, { text: "Is there something to eat near there?" }, { text: "هل المتحف مناسب للأطفال؟" }]} />
      </Item>
      <Item name="Plan and approval" about="What it wants to do, what that touches and what it costs, before anything happens. You can change it.">
        <A.PlanApproval plan={plan} state={ok} onApprove={() => setOk("approved")} onDecline={() => setOk("declined")} onChange={(steps) => setPlan({ ...plan, steps })} />
        {ok !== "asks" && <Button small onClick={() => (setOk("asks"), setPlan(PLAN))}>Ask again</Button>}
      </Item>
      <Item name="Versions" about="Another try doesn’t throw the first one away. Go through them, or look at them side by side." wide>
        <A.Variations at={at} onAt={setAt} onAgain={() => toast("Another one is on its way")} list={[
          { id: "a", body: <p>Go on Thursday. The museum is open until nine, line 7 stops at the door, and the last bus back is at 21:40.</p> },
          { id: "b", body: <p>Thursday evening is your best day: long hours, few people, and the café on the second floor stays open until eight. Take line 7 there and back.</p> },
          { id: "c", body: <p>If the children get tired early, go on Saturday morning instead. It opens at ten and is quiet until noon.</p> },
        ]} />
      </Item>
      <Item name="Long run" about="Counted, with a clock and a stop. The steps stay, and what is made already can be looked at.">
        <A.LongRun title="Making the guide" state={run.state} done={run.done} all={8} unit="pages" from={run.from} now={now} note="You can leave. You’ll hear when it’s done."
          onStop={() => setRun((r) => ({ ...r, state: "stopped" }))} onGoOn={() => setRun((r) => ({ ...r, state: "working" }))}
          parts={PAGES3.slice(0, Math.min(8, run.done + (run.state === "done" ? 0 : 1))).map((name, i) => ({ id: name, name, state: i < run.done ? "done" : "working", took: i < run.done ? `${9 + ((i * 7) % 12)} s` : undefined }))}>
          <div className="k-line k-scroll" style={{ gap: 8 }}>{PAGES3.slice(0, run.done).map((name) => <div key={name} title={name} style={{ flex: "none", width: 46, height: 62, padding: 7, borderRadius: "var(--r-small)", background: "var(--lift)" }}>{["90%", "60%", "75%"].map((w, i) => <i key={i} style={{ display: "block", width: w, height: 3, marginBottom: 5, borderRadius: 2, background: "var(--outline-strong)" }} />)}</div>)}</div>
        </A.LongRun>
        <Flow><Button small kind="soft" disabled={run.state !== "working"} onClick={() => setRun((r) => ({ ...r, done: r.done + 1, state: r.done + 1 >= 8 ? "done" : "working" }))}>One page more</Button><Button small onClick={() => setRun({ done: 0, state: "working", from: Date.now() })}>From the beginning</Button></Flow>
      </Item>
      <Item name="Voice button" about="It shows that it hears you, not that it’s busy. The bars move only with your voice.">
        <A.VoiceButton state={voice} levels={levels} line={voice === "listening" ? "Listening. Press again when you’re done" : voice === "writing" ? "Writing it down" : "Press and speak"} onPress={() => setVoice(voice === "listening" ? "writing" : "listening")} />
        <div className="g-full" style={{ display: "grid", gap: 10 }}>
          <A.VoiceButton state="listening" levels={[0.3, 0.8, 1, 0.55, 0.2]} line="Listening" onPress={() => {}} />
          <A.VoiceButton state="listening" levels={[0, 0, 0, 0, 0]} line="I can’t hear anything. Is it the right microphone?" onPress={() => {}} />
          <A.VoiceButton state="speaking" line="Speaking. Press to stop" onPress={() => {}} />
          <A.VoiceButton state="blocked" line="The browser doesn’t allow the microphone" onPress={() => {}} />
        </div>
      </Item>
    </Group>
  );
}

const NOTES: P.NoteData[] = [
  { id: "q", group: "Needs you", title: "Which photo goes on the cover?", line: "Making the guide", time: "4 min", unread: true, i: HelpCircleIcon },
  { id: "d", group: "Today", title: "The tide tables are finished", line: "Three weeks, two harbours", time: "1 h", unread: true, i: Tick02Icon },
  { id: "c", group: "Today", title: "New note on “Hill with the chapel”", line: "“The gate is closed in winter”", time: "3 h", i: Comment01Icon },
  { id: "o", group: "Earlier", title: "The old map was shared with you", time: "Mon", i: File01Icon, gone: true },
];
const ON = new Date(2026, 10, 12, 15, 30), day = (d: number, h: number, m: number) => new Date(2026, 10, 12 - d, h, m);
const HAPPENED: P.Happening[] = [
  { id: "1", at: day(0, 14, 20), who: "You", did: "published", what: "Harbour walk", i: Upload04Icon },
  { id: "2", at: day(0, 11, 5), who: "The guide helper", did: "changed", what: "Tide tables", times: 6, i: PencilEdit02Icon },
  { id: "3", at: day(1, 18, 42), who: "You", did: "wrote a note on", what: "حديقة النباتات", i: Comment01Icon, more: <p className="k-dim">The palm house is closed on Mondays.</p> },
  { id: "4", at: day(1, 9, 10), who: "You", did: "invited two people", i: UserAdd01Icon },
];

function More() {
  const [name, setName] = useState("Walks round the harbour"), [about, setAbout] = useState("");
  const [notes, setNotes] = useState(NOTES), [mode, setMode] = useState<"ready" | "empty" | "failed">("ready");
  const [banners, setBanners] = useState<P.BannerData[]>([{ id: "off", kind: "ask", text: "You’re offline. What you write is kept here and sent later.", stays: true }, { id: "work", text: "On Sunday from 6 to 7 nothing can be published." }]);
  const [events, setEvents] = useState(HAPPENED);
  const [steps, setSteps] = useState<P.Step[]>([{ id: "make", name: "Make your first walk", hint: "", done: true }, { id: "photo", name: "Add a photo", hint: "One is enough. It’s shown at the top of the walk.", action: { name: "Choose a photo", do: () => finish("photo") } }, { id: "share", name: "Share it with somebody", hint: "They can read it, not change it.", action: { name: "Copy the link", do: () => finish("share") } }]);
  function finish(id: string): void { setSteps((x) => x.map((s) => s.id === id ? { ...s, done: true } : s)); }
  const [first, setFirst] = useState(true);
  const [set, setSet] = useState({ sound: true, size: 60, theme: "system", lang: "en", keys: true });
  const put = (k: keyof typeof set) => (v: string | number | boolean) => setSet((o) => ({ ...o, [k]: v }));
  const centre = (list: P.NoteData[], state: "ready" | "failed" = "ready") => <P.NotificationCentre list={list} state={state} onOpen={(id) => (setNotes((x) => x.map((n) => n.id === id ? { ...n, unread: false } : n)), toast("Opens it"))} onRead={(id, read) => setNotes((x) => x.map((n) => n.id === id ? { ...n, unread: !read } : n))} onReadAll={() => setNotes((x) => x.map((n) => ({ ...n, unread: false })))} onSettings={() => toast("Which ones arrive")} onRetry={() => setMode("ready")} />;
  return (
    <Group id="more" name="Parts of an app">
      <Item name="Inline edit" about="Reads as text, changes where it stands. Enter saves, Escape goes back. If saving fails, your text is still there.">
        <P.InlineEdit label="Name" value={name} check={(v) => v ? null : "It needs a name."} onSave={async (v) => { await wait(500); if (/fail/i.test(v)) throw new Error("You’re offline. Try again when you’re back."); setName(v); }} />
        <P.InlineEdit label="About" long value={about} placeholder="Say in a sentence what it’s for" onSave={setAbout} />
        <P.InlineEdit label="Address" value="walks.example/harbour" onSave={() => {}} why="Only the owner can change this." />
      </Item>
      <Item name="Notification centre" about="The number on the bell counts only what needs an answer. The list is grouped the same way.">
        <Flow><P.Bell needs={notes.filter((n) => n.unread && n.group === "Needs you").length} fresh={notes.some((n) => n.unread)}>{centre(notes)}</P.Bell><Segmented label="State of the list" value={mode} onChange={setMode} options={[["ready", "Some"], ["empty", "None"], ["failed", "Failed"]]} /></Flow>
        <div className="g-full" style={{ marginInline: -20, width: "calc(100% + 40px)", minHeight: 330 }}>{centre(mode === "ready" ? notes : [], mode === "failed" ? "failed" : "ready")}</div>
      </Item>
      <Item name="Banner" about="What is true for the whole app, under its header. One at a time, the worst first." wide>
        <div className="g-full"><P.Banner list={banners} onClose={(id) => setBanners((x) => x.filter((b) => b.id !== id))} /></div>
        <Flow><Button small kind="soft" onClick={() => setBanners((x) => x.some((b) => b.id === "bad") ? x : [...x, { id: "bad", kind: "bad", text: "Publishing doesn’t work at the moment. Your walks are safe.", action: { name: "Try again", do: () => setBanners((y) => y.filter((b) => b.id !== "bad")) } }])}>Something breaks</Button><Button small onClick={() => setBanners((x) => x.filter((b) => b.id !== "off"))}>Back online</Button></Flow>
      </Item>
      <Item name="Timeline" about="Newest first, by day. What others do meanwhile waits behind a button, so nothing moves while you read.">
        <P.Timeline label="What happened" list={events} now={ON} locale="en-GB" />
        <Button small kind="soft" onClick={() => setEvents((x) => [{ id: `n${x.length}`, at: day(0, 15, x.length), who: "The guide helper", did: "added a photo to", what: "Harbour walk", i: File01Icon }, ...x])}>Something happens</Button>
      </Item>
      <Item name="First run" about="A few real things to do, not a tour. The next one is open, and it can be put away at any time.">
        <div className="g-full" style={{ minHeight: 262 }}>{first ? <P.FirstRun title="Begin here" steps={steps} onHide={() => setFirst(false)} /> : <Button small kind="soft" onClick={() => (setFirst(true), setSteps((x) => x.map((s, i) => ({ ...s, done: i === 0 }))))}>Show it again</Button>}</div>
      </Item>
      <Item name="Settings page" about="One group at a time, one column, no Save. What can’t be changed now stays, and says why." wide>
        <P.SettingsPage search groups={[
          { id: "look", name: "Look", i: PaintBoardIcon, list: [{ name: "Theme", words: "dark light", control: <Select label="Theme" value={set.theme} onChange={put("theme")} options={[["light", "Light"], ["dark", "Dark"], ["system", "Use system setting"]]} /> }, { name: "Text size", control: <div style={{ width: 160 }}><Slider label="Text size" value={set.size} onChange={put("size")} /></div> }, { name: "Moving parts", why: "Your system asks for less motion, and that comes first.", control: <Switch label="Moving parts" checked={false} /> }] },
          { id: "sound", name: "Sound", i: VolumeHighIcon, list: [{ name: "A tone when something needs you", hint: "Short, and only when the window is hidden.", control: <Switch label="A tone when something needs you" checked={set.sound} onCheckedChange={put("sound")} /> }] },
          { id: "keys", name: "Keyboard", i: KeyboardIcon, list: [{ name: "Single keys answer questions", hint: "1, 2 and 3 while the question has the focus.", control: <Switch label="Single keys answer questions" checked={set.keys} onCheckedChange={put("keys")} /> }], more: [{ name: "Keys as on another layout", hint: "For Arabic and Russian keyboards.", control: <Switch label="Keys as on another layout" checked /> }] },
          { id: "lang", name: "Language", i: GlobeIcon, list: [{ name: "Language of the app", control: <Select label="Language of the app" value={set.lang} onChange={put("lang")} options={[["en", "English"], ["ar", "العربية"]]} /> }] },
          { id: "about", name: "About", i: Settings01Icon, list: [{ name: "Version", hint: "2.4, from 3 November", control: <Button small kind="soft" onClick={() => toast("This is the newest one")}>Look for a newer one</Button> }] },
        ]} />
      </Item>
      <Item name="Sparkline, bar list" about="A shape next to its number, and a ranking with the name on the bar. Neither takes the accent.">
        <div className="g-full" style={{ display: "grid", gap: 10 }}>{([["Readers", "1,284", [12, 14, 13, 18, 17, 22, 21, 26, 31, 30]], ["Copies sold", "96", [9, 9, 8, null, null, 7, 8, 6, 7, 6]], ["Refunds", "0", [0, 0, 0, 0, 0, 0]]] as const).map(([n, v, of]) => <div key={n} className="k-line"><span className="k-grow">{n}</span><P.Sparkline label={n} values={[...of]} /><b className="k-num" style={{ minWidth: "5ch", textAlign: "end" }}>{v}</b></div>)}</div>
        <div className="g-full" style={{ marginTop: 10 }}><P.BarList label="Most read walks" onPick={() => toast("Opens it")} list={[{ id: "a", name: "Harbour walk", value: 612 }, { id: "b", name: "Hill with the chapel", value: 401 }, { id: "c", name: "حديقة النباتات", value: 188 }, { id: "d", name: "The long way round the bay, with the ferry at the end", value: 83 }]} /></div>
      </Item>
      <Item name="Meter" about="How much of something limited is used, and by what. Near the end, words say so.">
        <P.Meter label="Space" value={31} most={50} show={(n) => `${n} GB`} parts={[{ name: "Photos", value: 18 }, { name: "Maps", value: 9 }, { name: "The rest", value: 4 }]} />
        <P.Meter label="Pages this month" value={46} most={50} full="It starts again on 1 December." />
        <P.Meter label="People" value={7} most={5} full="Two of them can only read until somebody leaves." />
      </Item>
    </Group>
  );
}

export function MoreGroups({ only }: { only?: string | null } = {}) {
  const all = { ai: Ai, more: More, moves: Moves };
  return Object.entries(all).map(([id, Part]) => (!only || only.split(",").includes(id)) && <Part key={id} />);
}
