// Gemeinsame Teile des Wirt-Bereichs: Kopf mit der eigenen Bar, Rückgängig-
// Leiste, Auswahl-Chips, Formularfelder.

import { ArrowCounterClockwise, CaretDown, Check } from "@phosphor-icons/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BAR, BARS } from "@/data/demo";
import { useApp } from "@/lib/store";
import { BarMark, Screen, cx, useBarColor } from "@/ui/kit";

export const inputCls =
  "h-11 w-full rounded-lg border border-line bg-surface px-3 text-[1rem] text-fg placeholder:text-fg-3 focus:border-lit focus:outline-none";

/** Kopf aller Haupt-Tabs: wessen Theke das ist, mit Wechsel auf eine andere Bar. */
export function WirtHeader() {
  const { myBar, setMyBar } = useApp();
  const [open, setOpen] = useState(false);
  const bar = BAR[myBar];
  return (
    <div className="border-b border-line">
      <div className="flex h-16 items-center gap-3 px-4">
        <BarMark id={myBar} size={40} />
        <div className="min-w-0 flex-1">
          <p className="display truncate text-[1.25rem] font-semibold leading-tight" style={{ fontVariationSettings: '"opsz" 32' }}>
            {bar.name}
          </p>
          <p className="text-[0.8125rem] leading-tight text-fg-3">Wirt-Bereich · {bar.kind}</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="inline-flex h-9 items-center gap-1 rounded-lg border border-line px-2.5 text-[0.8125rem] font-semibold text-fg-2 hover:bg-surface hover:text-fg"
        >
          Bar wechseln <CaretDown size={14} weight="bold" className={cx("transition-transform duration-150", open && "rotate-180")} />
        </button>
      </div>
      {open && (
        <div className="flex justify-between px-4 pb-3" role="list" aria-label="Bar wählen">
          {BARS.map((b) => (
            <button
              key={b.id}
              type="button"
              role="listitem"
              onClick={() => {
                setMyBar(b.id);
                setOpen(false);
              }}
              aria-current={b.id === myBar ? "true" : undefined}
              className={cx(
                "flex w-[64px] flex-col items-center gap-1 rounded-lg py-1.5 text-[0.6875rem] font-semibold",
                b.id === myBar ? "bg-surface-2 text-fg" : "text-fg-3 hover:bg-surface hover:text-fg-2",
              )}
            >
              <BarMark id={b.id} size={34} />
              <span className="w-full truncate text-center">{b.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Wirt-Screen: Haupt-Tabs mit Bar-Kopf, Unterseiten mit Titel und Zurück. */
export function WirtScreen({
  active,
  title,
  children,
  right,
}: {
  active?: string;
  title?: string;
  children: ReactNode;
  right?: ReactNode;
}) {
  if (title)
    return (
      <Screen title={title} back tabs="wirt" active={active} right={right}>
        {children}
      </Screen>
    );
  return (
    <Screen tabs="wirt" active={active} header={<WirtHeader />}>
      {children}
    </Screen>
  );
}

/** Rückgängig-Leiste: jede Aktion zeigt sechs Sekunden lang, was passiert ist, und wie man es zurücknimmt. */
export function useSnack() {
  const [snack, setSnack] = useState<{ text: string; undo?: () => void; key: number } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const show = (text: string, undo?: () => void) => {
    clearTimeout(timer.current);
    setSnack({ text, undo, key: Date.now() });
    timer.current = window.setTimeout(() => setSnack(null), 6000);
  };
  const el = snack ? (
    <div className="pointer-events-none sticky bottom-3 z-10 px-3 pt-3" aria-live="polite">
      <div
        key={snack.key}
        className="pointer-events-auto flex items-center gap-3 rounded-xl bg-fg px-4 py-3 text-ground shadow-[0_8px_24px_rgb(0_0_0/0.45)]"
      >
        <Check size={18} weight="bold" className="shrink-0" />
        <span className="min-w-0 flex-1 text-[0.9375rem] font-semibold leading-snug">{snack.text}</span>
        {snack.undo && (
          <button
            type="button"
            onClick={() => {
              snack.undo!();
              setSnack(null);
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[0.875rem] font-bold underline-offset-2 hover:underline"
          >
            <ArrowCounterClockwise size={16} weight="bold" /> Rückgängig
          </button>
        )}
      </div>
    </div>
  ) : null;
  return { el, show };
}

export function Chip({
  on,
  onClick,
  children,
  disabled,
  className,
}: {
  on?: boolean;
  onClick?(): void;
  children: ReactNode;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-pressed={on}
      className={cx(
        "nums inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 text-[0.9375rem] font-semibold transition-colors duration-150 disabled:opacity-40",
        on ? "bg-lit text-on-lit" : "border border-line bg-surface text-fg hover:bg-surface-2",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <label className="block px-5 pt-5">
      <span className="mb-1.5 block text-[0.875rem] font-semibold text-fg-2">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-[0.8125rem] leading-snug text-fg-3">{hint}</span>}
    </label>
  );
}

/** Ruhige Hinweiszeile mit Symbol, für Begründungen und Regeln. */
export function Note({ icon, children, className }: { icon?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <p className={cx("flex gap-2.5 px-5 py-3 text-[0.875rem] leading-snug text-fg-3", className)}>
      {icon && <span className="mt-px shrink-0 text-fg-3">{icon}</span>}
      <span>{children}</span>
    </p>
  );
}

/** Farbpunkt einer Bar, für Kalender und Legenden. */
export function BarDot({ id, dashed, size = 9 }: { id: keyof typeof BAR; dashed?: boolean; size?: number }) {
  const c = useBarColor(id);
  return (
    <span
      className="inline-block shrink-0 rounded-full"
      style={
        dashed
          ? { width: size, height: size, border: `1.5px dashed ${c}` }
          : { width: size, height: size, background: c }
      }
      aria-hidden
    />
  );
}

/* ---------- Datum ---------- */

const pad = (n: number) => String(n).padStart(2, "0");
export const isoLocal = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
export const addDays = (d: Date, n: number) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
export const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** n-ter Wochentag (1 = Montag) eines Monats; über das Monatsende hinaus der letzte. */
export function nthWeekday(year: number, month: number, weekday: number, n: number) {
  const first = new Date(year, month, 1);
  const offset = (weekday - (((first.getDay() + 6) % 7) + 1) + 7) % 7;
  let day = 1 + offset + (n - 1) * 7;
  const last = new Date(year, month + 1, 0).getDate();
  while (day > last) day -= 7;
  return new Date(year, month, day);
}

/** Alle Daten eines Wochentags in einem Monat. */
export function weekdaysOf(year: number, month: number, weekday: number) {
  const out: Date[] = [];
  for (let n = 1; n <= 5; n++) {
    const d = nthWeekday(year, month, weekday, n);
    if (!out.some((x) => sameDay(x, d))) out.push(d);
  }
  return out;
}
