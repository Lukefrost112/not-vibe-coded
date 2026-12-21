import { Alert02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons";
import NumberFlow from "@number-flow/react";
import { Progress as Bar } from "radix-ui";
import { Component, type ReactNode } from "react";
import { Toaster, toast } from "sonner";
import { Button, Dots, Icon } from "./basics";
import { since } from "./behaviour";

/** The shape of what is coming. Only after a moment (`late`): a short wait shows nothing. */
export const Skeleton = ({ label, widths = ["100%", "84%", "92%", "50%"], late = true }: { label: string; widths?: string[]; late?: boolean }) => (
  <div role="status" aria-label={label} className={late ? "k-late" : undefined} style={{ display: "grid", gap: 14 }}>{widths.map((w, i) => <span key={i} className="k-bone" style={{ width: w }} />)}</div>
);

/** When you know how far it is. If you don't, say what is being done and for how long (WorkingLine). */
export const Progress = ({ label, value, most = 100, says }: { label: string; value: number; most?: number; says?: string }) => (
  <div className="k-progress">
    <div className="k-line"><span className="k-grow">{label}</span><small className="k-num">{says ?? `${Math.round((value / most) * 100)}%`}</small></div>
    <Bar.Root value={value} max={most} aria-label={label}><Bar.Indicator style={{ width: `${(value / most) * 100}%` }} /></Bar.Root>
  </div>
);

/** What will be here, and the one thing to do. */
export const Empty = ({ title, text, alert, children }: { title: string; text?: string; alert?: boolean; children?: ReactNode }) => (
  <div className="k-empty" role={alert ? "alert" : undefined}><div><h2 dir="auto">{title}</h2>{text && <p>{text}</p>}{children}</div></div>
);

/** Something didn't work: what, and what to do. It stays until the person closes it. */
export const Problem = ({ children, onClose, action }: { children: ReactNode; onClose: () => void; action?: ReactNode }) => (
  <div role="alert" className="k-strip k-enter" data-kind="bad"><Icon i={Alert02Icon} /><p dir="auto">{children}</p>{action}<Button onClick={onClose}>Dismiss</Button></div>
);

/** Something to know, or a small question, where it matters. */
export const Notice = ({ children, action, ask }: { children: ReactNode; action?: ReactNode; ask?: boolean }) => (
  <div role="status" className="k-strip" data-kind={ask ? "ask" : undefined}><Icon i={InformationCircleIcon} /><p dir="auto">{children}</p>{action}</div>
);

/** Put this once in the app. */
export const Toasts = ({ theme = "system" }: { theme?: "light" | "dark" | "system" }) => <Toaster theme={theme} position="bottom-center" className="k-toaster" toastOptions={{ className: "k-toast" }} icons={{ success: null, error: <Icon i={Alert02Icon} /> }} />;

/** It is done already; this takes it back. Better than asking first. */
export const undoable = (said: string, undo: () => void) => toast(said, { duration: 8000, action: { label: "Undo", onClick: undo } });

/** What, for how long, and nothing else. The clock isn't read aloud. */
export const WorkingLine = ({ children, from, now }: { children: ReactNode; from: number; now: number }) => (
  <div className="k-working" role="status"><Dots /><span className="k-cut" dir="auto">{children}</span><small className="k-num" aria-hidden>{since(from, now)}</small></div>
);

/** A number whose change is the news. */
export const Count = ({ value, ...p }: { value: number; suffix?: string; prefix?: string }) => <NumberFlow value={value} {...p} style={{ fontVariantNumeric: "tabular-nums" }} />;

/** What breaks in here takes only this down. `of`: what is drawn; when that changes, it gets a new try. */
export class Boundary extends Component<{ of: unknown; fallback: ReactNode; children: ReactNode }, { of: unknown; broken: boolean }> {
  state = { of: this.props.of, broken: false };
  static getDerivedStateFromProps(p: { of: unknown }, s: { of: unknown }) {
    return p.of === s.of ? null : { of: p.of, broken: false };
  }
  static getDerivedStateFromError() {
    return { broken: true };
  }
  render() {
    return this.state.broken ? this.props.fallback : this.props.children;
  }
}
