import { Copy01Icon, HelpCircleIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { clsx } from "clsx";
import { ToggleGroup, Tooltip } from "radix-ui";
import { Glide, Swap } from "./motion";
import { useEffect, useState, type ComponentPropsWithRef, type ReactNode } from "react";

export const cn = clsx;
export type { IconSvgElement };

/** One icon set, one line weight. */
export const Icon = ({ i, size = 20 }: { i: IconSvgElement; size?: number }) => <HugeiconsIcon icon={i} size={size} strokeWidth={1.8} aria-hidden />;

type ButtonProps = { kind?: "quiet" | "soft" | "main" | "danger"; small?: boolean; busy?: boolean; why?: string } & ComponentPropsWithRef<"button">;

/** Quiet by default; one `main` on a screen. `busy` keeps its place and its focus. `why`: it is off, and this is the reason. */
export function Button({ kind = "quiet", small, busy, why, className, children, onClick, ...p }: ButtonProps) {
  const b = (
    <button type="button" className={cn("k-btn", className)} data-kind={kind} data-small={small || undefined} data-busy={busy || undefined} aria-busy={busy || undefined} aria-disabled={why || busy ? true : undefined} onClick={why || busy ? (e) => e.preventDefault() : onClick} {...p}>
      {busy && <Dots />}{children}
    </button>
  );
  return why ? <Tip text={why}>{b}</Tip> : b;
}

/** An icon alone always has a name, for the screen reader and for the pointer. */
export function IconButton({ label, i, size, small, ...p }: { label: string; i: IconSvgElement; size?: number; small?: boolean } & ComponentPropsWithRef<"button">) {
  return <Tip text={label}><button type="button" className="k-btn" data-round data-small={small || undefined} aria-label={label} {...p}><Icon i={i} size={size ?? (small ? 16 : 20)} /></button></Tip>;
}

export function Tip({ text, side = "bottom", children }: { text: ReactNode; side?: "top" | "bottom" | "left" | "right"; children: ReactNode }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Tooltip.Portal><Tooltip.Content side={side} sideOffset={6} collisionPadding={8} className="k-tip">{text}</Tooltip.Content></Tooltip.Portal>
    </Tooltip.Root>
  );
}
/** Once, round the whole app: the second tip then opens at once. */
export const Tips = ({ children }: { children: ReactNode }) => <Tooltip.Provider delayDuration={400}>{children}</Tooltip.Provider>;

/** The icon becomes a tick: no toast for something this small. */
export function CopyButton({ text, label = "Copy", className }: { text: () => string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 1500);
    return () => clearTimeout(t);
  }, [done]);
  return (
    <button type="button" className={cn("k-btn", className)} data-round data-small aria-label={done ? "Copied" : label} title={label} onClick={() => void navigator.clipboard.writeText(text()).then(() => setDone(true), () => {})}>
      <Swap id={done ? "done" : "copy"}><Icon i={done ? Tick02Icon : Copy01Icon} size={16} /></Swap>
    </button>
  );
}

/** Two to four equals, one of them on. */
export function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void }) {
  return (
    <ToggleGroup.Root type="single" aria-label={label} style={{ display: "inline-flex" }} value={value} onValueChange={(v) => v && onChange(v as T)}>
      <Glide order={value} className="k-seg">
        {options.map(([v, name]) => <ToggleGroup.Item key={v} value={v} data-label={name}>{v === value && <i data-glide="mark" data-mark aria-hidden />}{name}</ToggleGroup.Item>)}
      </Glide>
    </ToggleGroup.Root>
  );
}

export const Kbd = ({ children }: { children: ReactNode }) => <kbd className="k-kbd" dir="ltr">{children}</kbd>;

/** Something is going on. Next to words that say what. */
export const Dots = ({ label }: { label?: string }) => <span className="k-dots" role={label ? "img" : undefined} aria-label={label} aria-hidden={!label}><i /><i /><i /></span>;

export type Status = "waiting" | "working" | "ready" | "ended";
/** A state as a shape, not only a colour. What has ended has none. */
export const State = ({ status }: { status: Status }) => (
  <span className="k-state">{status === "waiting" ? <Icon i={HelpCircleIcon} /> : status === "working" ? <Dots /> : status === "ready" && <Icon i={Tick02Icon} />}</span>
);
