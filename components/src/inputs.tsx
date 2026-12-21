import { Alert02Icon, ArrowDown01Icon, ArrowUp02Icon, Cancel01Icon, MinusSignIcon, PlusSignIcon, Search01Icon, StopIcon, Tick02Icon, ViewIcon, ViewOffIcon } from "@hugeicons/core-free-icons";
import { Checkbox as Check, RadioGroup, Select as Pick, Slider as Slide, Switch as Flip } from "radix-ui";
import { useEffect, useId, useLayoutEffect, useRef, useState, type ComponentPropsWithRef, type DragEvent, type ReactNode } from "react";
import { Button, cn, CopyButton, Icon, IconButton } from "./basics";
import { onEnter, pressed } from "./behaviour";

/** A label, what it's about, and what is wrong with it. `children` gets what ties them together. */
export function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string | null; children: (tie: { id: string; "aria-describedby"?: string; "aria-invalid"?: true }) => ReactNode }) {
  const id = useId();
  const about = [hint && `${id}h`, error && `${id}e`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="k-field">
      <label htmlFor={id}>{label}</label>
      {children({ id, "aria-describedby": about, ...(error ? { "aria-invalid": true } : {}) })}
      {hint && <small id={`${id}h`}>{hint}</small>}
      {error && <small id={`${id}e`} className="k-error" role="alert"><Icon i={Alert02Icon} size={16} />{error}</small>}
    </div>
  );
}

export const TextInput = ({ className, ...p }: ComponentPropsWithRef<"input">) => <input dir="auto" className={cn("k-input", className)} {...p} />;

/** Grows with its text, up to `most` pixels, and scrolls after that. */
export function TextArea({ most = 240, className, value, ...p }: { most?: number; value: string } & Omit<ComponentPropsWithRef<"textarea">, "value" | "ref">) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    el.style.height = "0";
    el.style.height = `${Math.min(el.scrollHeight, most)}px`;
  }, [value, most]);
  return <textarea ref={ref} rows={1} dir="auto" value={value} className={cn("k-input", className)} {...p} />;
}

export function SearchField({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="k-input">
      <Icon i={Search01Icon} size={18} />
      <input ref={ref} type="search" dir="auto" aria-label={label} placeholder={label} value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => e.key === "Escape" && value && (e.stopPropagation(), onChange(""))} />
      {value && <IconButton small label="Clear" i={Cancel01Icon} onClick={() => (onChange(""), ref.current?.focus())} />}
    </div>
  );
}

export function PasswordInput(p: ComponentPropsWithRef<"input">) {
  const [seen, see] = useState(false);
  return <div className="k-input"><input dir="ltr" autoComplete="current-password" {...p} type={seen ? "text" : "password"} /><IconButton small label={seen ? "Hide the password" : "Show the password"} i={seen ? ViewOffIcon : ViewIcon} onClick={() => see(!seen)} /></div>;
}

/** For small numbers that are nudged. Typing works too. */
export function NumberStepper({ value, onChange, min = 0, max = 99, label }: { value: number; onChange: (n: number) => void; min?: number; max?: number; label: string }) {
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]);
  const set = (n: number) => {
    const ok = Math.min(max, Math.max(min, Number.isFinite(n) ? Math.round(n) : value));
    setText(String(ok));
    if (ok !== value) onChange(ok);
  };
  return (
    <div className="k-step" role="group" aria-label={label}>
      <button type="button" className="k-btn" data-round aria-label="Less" disabled={value <= min} onClick={() => set(value - 1)}><Icon i={MinusSignIcon} size={16} /></button>
      <input type="number" aria-label={label} min={min} max={max} value={text} onChange={(e) => setText(e.target.value)} onBlur={() => set(text === "" ? value : Number(text))} onKeyDown={(e) => e.key === "Enter" && set(Number(text))} />
      <button type="button" className="k-btn" data-round aria-label="More" disabled={value >= max} onClick={() => set(value + 1)}><Icon i={PlusSignIcon} size={16} /></button>
    </div>
  );
}

/** Works at once. If it needs a "Save", it is a checkbox. */
export const Switch = ({ label, ...p }: { label: string } & ComponentPropsWithRef<typeof Flip.Root>) => <Flip.Root className="k-switch" aria-label={label} {...p}><Flip.Thumb /></Flip.Root>;

export function Checkbox({ label, hint, ...p }: { label: string; hint?: string } & ComponentPropsWithRef<typeof Check.Root>) {
  return (
    <label className="k-option">
      <Check.Root className="k-check" aria-label={label} {...p}><Check.Indicator>{p.checked === "indeterminate" ? <Icon i={MinusSignIcon} size={14} /> : <Icon i={Tick02Icon} size={14} />}</Check.Indicator></Check.Root>
      <span>{label}{hint && <small>{hint}</small>}</span>
    </label>
  );
}

/** One of a few, with room to say what each means. */
export function RadioRows<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly { value: T; name: string; hint?: string }[]; onChange: (v: T) => void }) {
  return (
    <RadioGroup.Root aria-label={label} value={value} onValueChange={(v) => onChange(v as T)}>
      {options.map((o) => <label key={o.value} className="k-option"><RadioGroup.Item value={o.value} className="k-check" data-round aria-label={o.name} /><span>{o.name}{o.hint && <small>{o.hint}</small>}</span></label>)}
    </RadioGroup.Root>
  );
}

/** One of 5 to 15. Fewer: radio rows. More: the command palette, where you can type. */
export function Select<T extends string>({ id, label, value, options, onChange }: { id?: string; label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void }) {
  return (
    <Pick.Root value={value} onValueChange={(v) => onChange(v as T)}>
      <Pick.Trigger id={id} className="k-input" aria-label={label}><span className="k-grow k-cut"><Pick.Value /></span><Pick.Icon asChild><span><Icon i={ArrowDown01Icon} size={16} /></span></Pick.Icon></Pick.Trigger>
      <Pick.Portal>
        <Pick.Content position="popper" sideOffset={4} className="k-menu k-scroll" style={{ width: "var(--radix-select-trigger-width)", maxHeight: "min(320px, var(--radix-select-content-available-height))" }}>
          <Pick.Viewport>{options.map(([v, name]) => <Pick.Item key={v} value={v} className="k-menu-item"><span className="k-grow"><Pick.ItemText>{name}</Pick.ItemText></span><Pick.ItemIndicator><Icon i={Tick02Icon} size={16} /></Pick.ItemIndicator></Pick.Item>)}</Pick.Viewport>
        </Pick.Content>
      </Pick.Portal>
    </Pick.Root>
  );
}

/** For "about this much". If the exact number matters, a stepper beside it or instead. */
export const Slider = ({ label, value, onChange, min = 0, max = 100, step = 1 }: { label: string; value: number; onChange: (n: number) => void; min?: number; max?: number; step?: number }) => (
  <Slide.Root className="k-slider" value={[value]} min={min} max={max} step={step} onValueChange={([n]) => onChange(n!)}><Slide.Track><Slide.Range data-range="" /></Slide.Track><Slide.Thumb aria-label={label} /></Slide.Root>
);

/** A button first; dropping is the extra. */
export function FileDrop({ label, hint, accept, onFiles }: { label: string; hint?: string; accept?: string; onFiles: (f: File[]) => void }) {
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const drag = (on: boolean) => (e: DragEvent) => (e.preventDefault(), setOver(on));
  return (
    <div className="k-drop" data-over={over || undefined} onDragOver={drag(true)} onDragLeave={drag(false)} onDrop={(e) => (drag(false)(e), onFiles([...e.dataTransfer.files]))}>
      <input ref={input} type="file" multiple hidden accept={accept} onChange={(e) => (onFiles([...(e.target.files ?? [])]), (e.target.value = ""))} />
      <p>{label}</p>
      {hint && <small>{hint}</small>}
      <Button kind="soft" style={{ marginTop: 8 }} onClick={() => input.current?.click()}>Choose files</Button>
    </div>
  );
}

/** The box you write in. The text stays until `onSend` has worked. `why`: it can't be used now, and that is the reason. */
export function Composer({ label, value, onChange, onSend, onStop, working, why }: { label: string; value: string; onChange: (v: string) => void; onSend: (text: string) => void | Promise<void>; onStop?: () => void; working?: boolean; why?: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [sending, setSending] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current!;
    el.style.height = "0";
    el.style.height = `${Math.min(el.scrollHeight, 240)}px`;
  }, [value]);
  const latest = useRef(value);
  latest.current = value;
  const can = value.trim() !== "" && !sending && !why;
  const send = async () => {
    if (!can) return;
    ref.current?.focus();
    setSending(true);
    try {
      await onSend(value.trim());
      // Typed while it was being sent: that stays.
      onChange(latest.current.startsWith(value) ? latest.current.slice(value.length) : latest.current);
    } catch { /* whoever sends it shows what went wrong; the text is still here */ } finally {
      setSending(false);
    }
  };
  return (
    <div className="k-say" onClick={(e) => e.target === e.currentTarget && ref.current?.focus()}>
      <textarea ref={ref} rows={1} dir="auto" value={value} placeholder={why ?? (working ? "Add something while it works" : label)} aria-label={label} className="k-scroll" onChange={(e) => onChange(e.target.value)} onKeyDown={onEnter(() => void send())} />
      {working && <button type="button" className="k-stop" aria-label="Stop" title="Stop" onClick={onStop}><Icon i={StopIcon} /></button>}
      {(!working || value.trim()) && <button type="button" className="k-go" aria-label="Send" title={why ?? "Send (Enter)"} disabled={!can} onClick={() => void send()}><Icon i={ArrowUp02Icon} size={22} /></button>}
    </div>
  );
}

/** A command, alone, so it can be taken and run somewhere else. */
export const CommandBox = ({ command, label = "Copy the command" }: { command: string; label?: string }) => (
  <div className="k-command" dir="ltr"><pre tabIndex={0} className="k-scroll k-select-text">{command}</pre><CopyButton text={() => command} label={label} /></div>
);

/** A question in the place where you write. The answers are rows of one width; 1, 2, 3 press them while you are in the
 *  card or in what `within` selects (the conversation): a digit typed anywhere else must not approve something. */
export function QuestionCard({ title, kind, command, choices, onPick, within = "[role=log]" }: { title: string; kind?: string; command?: string; choices: { name: string; hint?: string }[]; onPick: (i: number) => void | Promise<void>; within?: string }) {
  const card = useRef<HTMLElement>(null);
  const [busy, setBusy] = useState(false);
  const pick = (i: number) => {
    if (busy || !choices[i]) return;
    setBusy(true);
    void Promise.resolve(onPick(i)).catch(() => {}).finally(() => setBusy(false));
  };
  const now = useRef(pick);
  now.current = pick;
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const at = e.target as Element;
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || at.closest("textarea, input") || !(card.current!.contains(at) || at.closest(within))) return;
      const n = Number(pressed(e));
      if (n >= 1) now.current(n - 1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [within]);
  return (
    <section ref={card} dir="auto" tabIndex={-1} aria-label={title} className="k-ask k-scroll k-enter">
      <h2>{title}</h2>
      {kind && <small>{kind}</small>}
      {command && <CommandBox command={command} />}
      <div className="k-choices">
        {choices.map((c, i) => <Button key={i} kind={i === 0 ? "main" : "quiet"} disabled={busy} onClick={() => pick(i)}><kbd>{i + 1}</kbd><span className="k-grow k-stands" dir="auto">{c.name}</span>{c.hint && <small>{c.hint}</small>}</Button>)}
      </div>
    </section>
  );
}
/** What holds the question and the box you write in, as one piece. */
export const Dock = ({ children }: { children: ReactNode }) => <div className="k-dock">{children}</div>;
