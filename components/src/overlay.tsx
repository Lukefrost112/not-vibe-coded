import { Search01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Command } from "cmdk";
import { ContextMenu, Dialog as Box, DropdownMenu, Popover as Pop } from "radix-ui";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, Icon, Kbd, type IconSvgElement } from "./basics";
import { focusBack, plain } from "./behaviour";

/** Only when nothing else can go on until it is answered. Otherwise: beside, or in place. The focus goes back by itself. */
export function Dialog({ open, onClose, title, text, children, actions }: { open: boolean; onClose: () => void; title: string; text?: string; children?: ReactNode; actions: ReactNode }) {
  const [back] = useState(() => focusBack());
  return (
    <Box.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Box.Portal>
        <Box.Overlay className="k-shade" />
        <Box.Content className="k-dialog k-scroll" {...back} {...(text ? {} : { "aria-describedby": undefined })}>
          <Box.Title>{title}</Box.Title>
          {text && <Box.Description>{text}</Box.Description>}
          {children}
          <footer>{actions}</footer>
        </Box.Content>
      </Box.Portal>
    </Box.Root>
  );
}

/** The question stands where the button was. For one thing in a list that can't be taken back. */
export function ConfirmInPlace({ children, ask, yes, onYes }: { children: ReactNode; ask: string; yes: string; onYes: () => void }) {
  const [open, setOpen] = useState(false);
  const no = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const was = useRef(false);
  useEffect(() => {
    if (open) no.current?.focus();
    else if (was.current) first.current?.focus();
    was.current = open;
  }, [open]);
  if (!open) return <Button ref={first} kind="danger" onClick={() => setOpen(true)}>{children}</Button>;
  return (
    <span role="group" aria-label={ask} className="k-line" style={{ gap: 4 }} onKeyDown={(e) => e.key === "Escape" && (e.stopPropagation(), setOpen(false))}>
      <span style={{ marginInlineEnd: 8 }}>{ask}</span><Button ref={no} onClick={() => setOpen(false)}>Keep it</Button><Button kind="danger" onClick={() => (setOpen(false), onYes())}>{yes}</Button>
    </span>
  );
}

export type MenuEntry = "line" | { label: string } | { name: string; i?: IconSvgElement; keys?: string; on?: boolean; off?: boolean; danger?: boolean; do: () => void };
type Parts = typeof DropdownMenu | typeof ContextMenu;
const entries = (list: MenuEntry[], M: Parts) => list.map((e, n) =>
  e === "line" ? <M.Separator key={n} asChild><hr /></M.Separator>
  : "label" in e ? <M.Label key={n} className="k-menu-label">{e.label}</M.Label>
  : (
    <M.Item key={n} className="k-menu-item" data-kind={e.danger ? "danger" : undefined} disabled={e.off} aria-current={e.on || undefined} onSelect={e.do}>
      {e.i && <Icon i={e.i} size={18} />}<span className="k-cut" dir="auto">{e.name}</span>{e.on && <span style={{ marginInlineStart: "auto" }}><Icon i={Tick02Icon} size={16} /></span>}{e.keys && <Kbd>{e.keys}</Kbd>}
    </M.Item>
  ));

/** Actions for one thing. With `on` it is also the way to choose one of many (a title that opens a list). */
export const Menu = ({ trigger, list, align = "end" }: { trigger: ReactNode; list: MenuEntry[]; align?: "start" | "end" }) => (
  <DropdownMenu.Root>
    <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
    <DropdownMenu.Portal><DropdownMenu.Content align={align} sideOffset={4} collisionPadding={8} className="k-menu k-scroll" style={{ maxWidth: 320, maxHeight: "min(420px, var(--radix-dropdown-menu-content-available-height))" }}>{entries(list, DropdownMenu)}</DropdownMenu.Content></DropdownMenu.Portal>
  </DropdownMenu.Root>
);

/** A shortcut to what is also reachable without a right click. Never the only way. */
export const RightClick = ({ children, list }: { children: ReactNode; list: MenuEntry[] }) => (
  <ContextMenu.Root><ContextMenu.Trigger asChild>{children}</ContextMenu.Trigger><ContextMenu.Portal><ContextMenu.Content className="k-menu" data-now collisionPadding={8}>{entries(list, ContextMenu)}</ContextMenu.Content></ContextMenu.Portal></ContextMenu.Root>
);

/** Something small that belongs to a button. If it needs a title and two buttons, it is a side pane. */
export const Popover = ({ trigger, label, children }: { trigger: ReactNode; label: string; children: ReactNode }) => (
  <Pop.Root><Pop.Trigger asChild>{trigger}</Pop.Trigger><Pop.Portal><Pop.Content className="k-pop" aria-label={label} sideOffset={6} collisionPadding={8}>{children}</Pop.Content></Pop.Portal></Pop.Root>
);

export interface Found { id: string; name: string; hint?: string; keys?: string; i?: IconSvgElement; mark?: ReactNode; words?: string[]; do: () => void }

/** Ctrl+K: everything by name. Put every action of the app in here, with its shortcut: this is also how people learn them. */
export function Palette({ open, onOpen, placeholder, groups }: { open: boolean; onOpen: (o: boolean) => void; placeholder: string; groups: { name: string; list: Found[] }[] }) {
  return (
    <Command.Dialog open={open} onOpenChange={onOpen} label={placeholder} overlayClassName="k-shade" contentClassName="k-find" filter={(_, typed, words) => {
      const all = (words ?? []).map(plain);
      const want = plain(typed).trim().split(/\s+/);
      if (!want.every((w) => all.some((a) => a.includes(w)))) return 0;
      return all[0]?.startsWith(want[0]!) ? 1 : 0.5;
    }}>
      <div className="k-find-in"><Icon i={Search01Icon} /><Command.Input placeholder={placeholder} /></div>
      <Command.List className="k-scroll">
        <Command.Empty>Nothing by that name</Command.Empty>
        {groups.map((g) => g.list.length > 0 && (
          <Command.Group key={g.name} heading={g.name}>
            {g.list.map((f) => (
              <Command.Item key={f.id} value={f.id} keywords={[f.name, ...(f.words ?? []), f.hint ?? ""]} onSelect={() => (onOpen(false), f.do())}>
                {f.mark ?? (f.i && <Icon i={f.i} />)}<span className="k-cut" dir="auto" style={{ flex: "none", maxWidth: "60%" }}>{f.name}</span><small className="k-cut k-grow" dir="auto">{f.hint}</small>{f.keys && <Kbd>{f.keys}</Kbd>}
              </Command.Item>
            ))}
          </Command.Group>
        ))}
      </Command.List>
    </Command.Dialog>
  );
}
