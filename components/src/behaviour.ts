import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent as ReactKey, type RefObject } from "react";

/** Which key was meant, also with an Arabic or Russian layout. There Ctrl+K gives another letter, so its position counts. */
export function pressed(e: { key: string; code: string }): string {
  if (e.code === "Backquote") return "`";
  if (e.code === "Period" && /[^\x00-\x7f]/.test(e.key)) return ".";
  if (/^[٠-٩۰-۹]$/.test(e.key)) return String(e.key.charCodeAt(0) & 15);
  return /^Key[A-Z]$/.test(e.code) && !/^[a-z]$/i.test(e.key) ? e.code[3]!.toLowerCase() : e.key;
}

/** Ctrl (or Cmd) + a key, anywhere in the window. The map may change at every render. */
export function useKeys(keys: Record<string, () => void>) {
  const now = useRef(keys);
  now.current = keys;
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
      const f = now.current[pressed(e).toLowerCase()];
      if (f) (e.preventDefault(), f());
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
}

/** Enter sends, Shift+Enter makes a line. While an Asian word is being composed, Enter belongs to that. */
export const onEnter = (send: () => void) => (e: ReactKey) => {
  if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
  e.preventDefault();
  send();
};

/** Text as people search for it: without accents and Arabic marks, with the two ي and ه spellings made one. */
export const plain = (s: string) => s.normalize("NFKD").replace(/[\p{M}\u200e\u200f\u2066-\u2069]/gu, "").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase();

/** "45s", "12m", "3h", "2d". */
export function since(from: number, now: number): string {
  const s = Math.max(0, Math.floor((now - from) / 1000));
  return s < 60 ? `${s}s` : s < 3600 ? `${Math.floor(s / 60)}m` : s < 86400 ? `${Math.floor(s / 3600)}h` : `${Math.floor(s / 86400)}d`;
}

/** 1 file, 2 files. */
export const some = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;

/** The time, again and again. One of these near the top, not one for each row. */
export function useNow(every = 1000): number {
  const [now, set] = useState(Date.now);
  useEffect(() => {
    const t = setInterval(() => set(Date.now()), every);
    return () => clearInterval(t);
  }, [every]);
  return now;
}

/** After something closed: if the focus went with it, back to `to`, or else to the first of `home` (a selector) that is there. */
export function settle(to: Element | null, home: string) {
  setTimeout(() => {
    const now = document.activeElement;
    if (now && now !== document.body) return;
    if (to instanceof HTMLElement && to.isConnected) to.focus();
    if (!document.activeElement || document.activeElement === document.body) document.querySelector<HTMLElement>(home)?.focus();
  });
}

/** What is typed for each thing and not sent yet. It belongs to the thing, not to the box on the screen, so switching
 *  away loses nothing. It also survives a reload. */
const KEY = "drafts";
let drafts: Record<string, string> = {};
try {
  drafts = JSON.parse(sessionStorage.getItem(KEY) ?? "{}") as Record<string, string>;
} catch { /* no storage here, or something else wrote to it */ }
const listeners = new Set<() => void>();
const listen = (f: () => void) => (listeners.add(f), () => void listeners.delete(f));
export function useDraft(id: string): [string, (text: string) => void] {
  const text = useSyncExternalStore(listen, () => drafts[id] ?? "");
  return [text, (t) => {
    drafts = { ...drafts, [id]: t };
    try {
      sessionStorage.setItem(KEY, JSON.stringify(drafts));
    } catch { /* too long to keep */ }
    listeners.forEach((f) => f());
  }];
}

/** True while the element is at least so wide. For deciding between beside and on top. */
export function useWide(ref: RefObject<HTMLElement | null>, px: number): boolean {
  const [wide, set] = useState(true);
  useEffect(() => {
    const o = new ResizeObserver(([e]) => set(e!.contentRect.width >= px));
    o.observe(ref.current!);
    return () => o.disconnect();
  }, [ref, px]);
  return wide;
}

/** While a divider is held, a page in a frame must not catch the pointer (kit.css: [data-dragging] iframe). */
export function holdFramesWhileDragging() {
  const on = (e: PointerEvent) => document.documentElement.toggleAttribute("data-dragging", e.type === "pointerdown" && !!(e.target as Element).closest?.(".k-divider"));
  for (const n of ["pointerdown", "pointerup", "pointercancel"] as const) window.addEventListener(n, on, true);
  return () => (["pointerdown", "pointerup", "pointercancel"] as const).forEach((n) => window.removeEventListener(n, on, true));
}

/** For an app in a window: no reload, no print, no browser menu where nothing is selected. */
export function notABrowser() {
  const off = new AbortController();
  const o = { signal: off.signal, capture: true };
  window.addEventListener("keydown", (e) => {
    if (e.key === "F5" || e.key === "F7" || (e.ctrlKey && !e.altKey && /^[rpgsu]$/i.test(pressed(e)))) e.preventDefault();
  }, o);
  window.addEventListener("contextmenu", (e) => {
    if (!(e.target as Element).closest("textarea, input") && !getSelection()?.toString()) e.preventDefault();
  }, o);
  return () => off.abort();
}

/** The sixteen colours of a terminal from your palette, for xterm.js: `{ theme: terminalTheme(), minimumContrastRatio: 4.5 }`.
 *  Make it again when the theme changes. */
export function terminalTheme(of: Element = document.documentElement) {
  const probe = document.createElement("i");
  of.append(probe);
  const c = (v: string) => ((probe.style.color = v), getComputedStyle(probe).color);
  const dark = getComputedStyle(of).colorScheme === "dark" || (getComputedStyle(of).colorScheme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  const [red, green, yellow, blue, magenta, cyan] = dark
    ? ["#f2997c", "#b5d98a", "#e8c468", "#9dbfe8", "#dcaada", "#9fd3c7"]
    : ["#b0341a", "#42691c", "#805300", "#2f5f9a", "#8a3f86", "#1f6358"];
  const t = {
    background: c("var(--panel)"), foreground: c("var(--text)"), cursor: c("var(--text)"), cursorAccent: c("var(--panel)"),
    selectionBackground: c("color-mix(in srgb, var(--focus) 45%, var(--panel))"),
    black: c(dark ? "var(--outline)" : "var(--text)"), white: c(dark ? "var(--text)" : "var(--dim)"), brightBlack: c("var(--dim)"), brightWhite: c("var(--text)"),
    red, green, yellow, blue, magenta, cyan, brightRed: red, brightGreen: green, brightYellow: yellow, brightBlue: blue, brightMagenta: magenta, brightCyan: cyan,
  };
  probe.remove();
  return t;
}

/** For a Radix dialog that isn't opened by its own Trigger: Radix gives the focus back only to that, so otherwise it is lost.
    `self`: the box takes the focus, not its first button (whose tip would open over the text). */
export function focusBack(self = false) {
  let was: Element | null = null;
  return {
    onOpenAutoFocus: (e: Event) => { was = document.activeElement; if (self) { e.preventDefault(); (e.target as HTMLElement).focus(); } },
    onCloseAutoFocus: (e: Event) => { e.preventDefault(); if (was instanceof HTMLElement && was.isConnected) was.focus(); },
  };
}
