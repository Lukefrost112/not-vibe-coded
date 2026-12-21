import { ArrowDown02Icon, ArrowUp02Icon, SidebarLeftIcon } from "@hugeicons/core-free-icons";
import { useMemo, useState, type ReactNode } from "react";
import { Icon, IconButton, State, Tip, type Status } from "./basics";

export interface RowData { id: string; name: string; line: string; time?: string; status?: Status }

/** Name, and under it what is going on. The whole row is one button. */
export function Row({ row, on, onSelect, short }: { row: RowData; on?: boolean; onSelect: (id: string) => void; short?: boolean }) {
  const b = (
    <button type="button" className="k-row" data-state={row.status} aria-current={on || undefined} aria-label={short ? `${row.name}: ${row.line}` : undefined} onClick={() => onSelect(row.id)}>
      {short ? <><b>{initials(row.name)}</b>{row.status && <State status={row.status} />}</> : (
        <>
          {row.status && <State status={row.status} />}
          <span className="k-grow"><b className="k-cut" dir="auto" title={row.name}>{row.name}</b><small><span className="k-cut" dir="auto">{row.line}</span>{row.time && <time className="k-num">{row.time}</time>}</small></span>
        </>
      )}
    </button>
  );
  return short ? <Tip side="right" text={<>{row.name}<br />{row.line}</>}>{b}</Tip> : b;
}

/** Two letters, for a folded list only: there the tip has the rest. */
export function initials(name: string): string {
  const w = name.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  return (w.length > 1 ? w[0]![0]! + w[1]![0]! : (w[0] ?? name).slice(0, 2)).toUpperCase();
}

/** Grouped by what matters to the person. A group with nothing in it isn't there. */
export function GroupedList({ rows, groups, selected, onSelect, short }: { rows: RowData[]; groups: readonly (readonly [Status, string])[]; selected?: string; onSelect: (id: string) => void; short?: boolean }) {
  return groups.map(([status, name]) => {
    const mine = rows.filter((r) => r.status === status);
    return mine.length > 0 && <section key={status} className="k-group" aria-label={name}><h3>{name}</h3>{mine.map((r) => <Row key={r.id} row={r} on={r.id === selected} onSelect={onSelect} short={short} />)}</section>;
  });
}

/** A list at the side that folds to a strip. */
export function Sidebar({ title, folded, onFold, actions, children }: { title: string; folded: boolean; onFold: () => void; actions?: ReactNode; children: ReactNode }) {
  return (
    <nav className="k-pane k-nav" aria-label={title} data-folded={folded || undefined}>
      <header>{!folded && <h2>{title}</h2>}{actions}<IconButton label={folded ? "Show the sidebar" : "Fold the sidebar"} i={SidebarLeftIcon} aria-expanded={!folded} onClick={onFold} /></header>
      <div className="k-scroll">{children}</div>
    </nav>
  );
}

/** What it is, what it means, and the control at the end of the line. */
export const SettingRow = ({ name, hint, children }: { name: string; hint?: string; children: ReactNode }) => <div className="k-setting"><div><b>{name}</b>{hint && <small>{hint}</small>}</div>{children}</div>;

export interface Column<T> { key: string; name: string; num?: boolean; show: (row: T) => ReactNode; by?: (row: T) => string | number }

/** Numbers end on one line, words start on one. A heading that sorts is a button. */
export function Table<T>({ label, columns, rows, id, empty = "Nothing here yet" }: { label: string; columns: Column<T>[]; rows: T[]; id: (row: T) => string; empty?: string }) {
  const [sort, setSort] = useState<{ key: string; down: boolean } | null>(null);
  const list = useMemo(() => {
    const by = columns.find((c) => c.key === sort?.key)?.by;
    if (!by) return rows;
    return [...rows].sort((a, b) => {
      const [x, y] = [by(a), by(b)];
      return (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true })) * (sort!.down ? -1 : 1);
    });
  }, [rows, columns, sort]);
  return (
    <div className="k-scroll" role="region" aria-label={label} tabIndex={0}>
      <table className="k-table">
        <thead>
          <tr>
            {columns.map((c) => {
              const on = sort?.key === c.key;
              return (
                <th key={c.key} data-num={c.num || undefined} aria-sort={c.by ? (on ? (sort.down ? "descending" : "ascending") : "none") : undefined}>
                  {c.by ? <button type="button" onClick={() => setSort({ key: c.key, down: on ? !sort.down : !!c.num })}>{c.name}{on && <SortMark down={sort.down} />}</button> : c.name}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {list.map((r) => <tr key={id(r)}>{columns.map((c) => <td key={c.key} data-num={c.num || undefined}>{c.show(r)}</td>)}</tr>)}
          {list.length === 0 && <tr><td colSpan={columns.length} className="k-dim">{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
const SortMark = ({ down }: { down: boolean }) => <Icon i={down ? ArrowDown02Icon : ArrowUp02Icon} size={14} />;

/** Names and values that are read, not compared. */
export const Facts = ({ of }: { of: readonly (readonly [string, ReactNode])[] }) => <dl className="k-facts">{of.map(([name, value]) => <FactsRow key={name} name={name}>{value}</FactsRow>)}</dl>;
const FactsRow = ({ name, children }: { name: string; children: ReactNode }) => <><dt>{name}</dt><dd>{children}</dd></>;

/** Everything in view, side by side. The one that needs you is filled. */
export const Board = ({ columns }: { columns: { id: string; name: string; line: string; status: Status; body?: ReactNode }[] }) => (
  <div className="k-board k-scroll" role="region" aria-label="Side by side" tabIndex={0}>
    {columns.map((c) => <section key={c.id} data-state={c.status} aria-label={c.name}><div className="k-line"><State status={c.status} /><h3 className="k-cut" dir="auto">{c.name}</h3></div><small>{c.line}</small>{c.body && <div className="k-grow" style={{ marginTop: 12 }}>{c.body}</div>}</section>)}
  </div>
);
