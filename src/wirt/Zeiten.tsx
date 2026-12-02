import { CalendarX, ForkKnife, Info, Trash } from "@phosphor-icons/react";
import { useState } from "react";
import { BAR, CONFIG, type Hours } from "@/data/demo";
import { useApp } from "@/lib/store";
import { dayLong, toMin } from "@/lib/zeit";
import { Button, SectionHead, Toggle, cx } from "@/ui/kit";
import { Note, WirtScreen, inputCls, useSnack } from "./parts";

type Day = { day: number; on: boolean; opens: string; closes: string };

const toDays = (hours: Hours[] | undefined, fallback: [string, string]): Day[] =>
  [1, 2, 3, 4, 5, 6, 7].map((day) => {
    const h = hours?.find((x) => x.day === day);
    return { day, on: !!h, opens: h?.opens ?? fallback[0], closes: h?.closes ?? fallback[1] };
  });

function TimeInput({ value, onChange, label, disabled }: { value: string; onChange(v: string): void; label: string; disabled?: boolean }) {
  return (
    <input
      type="time"
      aria-label={label}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      className="nums h-10 w-[70px] rounded-lg border border-line bg-surface-2 px-1 text-center text-[1rem] font-semibold text-fg focus:border-lit focus:outline-none disabled:opacity-40 [&::-webkit-calendar-picker-indicator]:hidden"
    />
  );
}

function Week({ days, setDays, label }: { days: Day[]; setDays(d: Day[]): void; label: string }) {
  const set = (i: number, patch: Partial<Day>) => setDays(days.map((d, j) => (j === i ? { ...d, ...patch } : d)));
  return (
    <ul className="mx-4 overflow-hidden rounded-xl border border-line bg-surface" aria-label={label}>
      {days.map((d, i) => {
        const overnight = d.on && toMin(d.closes) <= toMin(d.opens);
        const tooLate = overnight && toMin(d.closes) > toMin(CONFIG.latestClose);
        return (
          <li key={d.day} className={cx("px-4 py-3", i > 0 && "border-t border-line")}>
            <div className="flex items-center gap-3">
              <Toggle on={d.on} onChange={(on) => set(i, { on })} label={`${dayLong(d.day)} geöffnet`} />
              <span className={cx("min-w-0 flex-1 text-[0.9375rem] font-semibold", !d.on && "text-fg-3")}>{dayLong(d.day)}</span>
              {d.on ? (
                <span className="flex shrink-0 items-center gap-1">
                  <TimeInput value={d.opens} onChange={(v) => set(i, { opens: v })} label={`${dayLong(d.day)} ab`} />
                  <span className="text-fg-3">–</span>
                  <TimeInput value={d.closes} onChange={(v) => set(i, { closes: v })} label={`${dayLong(d.day)} bis`} />
                </span>
              ) : (
                <span className="shrink-0 text-[0.9375rem] text-fg-3">Ruhetag</span>
              )}
            </div>
            {overnight && (
              <p className={cx("mt-1.5 pl-[60px] text-[0.8125rem]", tooLate ? "font-semibold text-lit-fg" : "text-fg-3")}>
                {tooLate
                  ? `Später als ${CONFIG.latestClose} geht nicht (Sperrzeit), wir kappen auf ${CONFIG.latestClose}.`
                  : `Über Mitternacht, zählt zum ${dayLong(d.day)}.`}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Zeiten() {
  const { myBar } = useApp();
  const bar = BAR[myBar];
  const [days, setDays] = useState(() => toDays(bar.hours, ["20:00", "01:00"]));
  const [kitchenOn, setKitchenOn] = useState(!!bar.kitchen);
  const [kitchen, setKitchen] = useState(() => toDays(bar.kitchen, ["17:30", "22:00"]));
  const [holidays, setHolidays] = useState([{ from: "2027-02-15", to: "2027-02-28", note: "Betriebsferien" }]);
  const [from, setFrom] = useState("2027-08-02");
  const [to, setTo] = useState("2027-08-16");
  const snack = useSnack();

  const fmt = (iso: string) => {
    const d = new Date(iso + "T12:00");
    return `${d.getDate()}.${d.getMonth() + 1}.${String(d.getFullYear()).slice(2)}`;
  };

  return (
    <WirtScreen title="Öffnungszeiten" active="mehr">
      <Note icon={<Info size={18} />} className="pt-4">
        Hier steht die normale Woche. Für einen einzelnen Abend reicht die Theke: länger, später, zu. Was hier steht, ändert ihr fast nie.
      </Note>

      <SectionHead>Die Woche</SectionHead>
      <Week days={days} setDays={setDays} label="Öffnungszeiten je Wochentag" />

      <SectionHead>Küche</SectionHead>
      <div className="mx-4 flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
        <ForkKnife size={22} />
        <span className="flex-1 text-[0.9375rem] font-semibold">Es gibt warmes Essen</span>
        <Toggle on={kitchenOn} onChange={setKitchenOn} label="Küche vorhanden" />
      </div>
      {kitchenOn && (
        <div className="mt-2.5">
          <Week days={kitchen} setDays={setKitchen} label="Küchenzeiten je Wochentag" />
          <Note>Nach Küchenschluss zeigt die App von selbst „Küche zu“. Früher zumachen geht an der Theke mit einem Tap.</Note>
        </div>
      )}

      <SectionHead>Betriebsferien</SectionHead>
      <ul className="mx-4 space-y-2">
        {holidays.map((h, i) => (
          <li key={h.from} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
            <CalendarX size={22} className="text-lit-fg" />
            <span className="nums flex-1 text-[0.9375rem] font-semibold">
              {fmt(h.from)} bis {fmt(h.to)}
            </span>
            <button
              type="button"
              aria-label="Zeitraum löschen"
              onClick={() => {
                const removed = holidays[i];
                setHolidays(holidays.filter((_, j) => j !== i));
                snack.show("Zeitraum gelöscht", () => setHolidays((x) => [...x, removed]));
              }}
              className="grid h-9 w-9 place-items-center rounded-full text-fg-3 hover:bg-surface-2 hover:text-fg"
            >
              <Trash size={18} />
            </button>
          </li>
        ))}
      </ul>
      <div className="mx-4 mt-3 rounded-xl border border-dashed border-line p-4">
        <p className="text-[0.875rem] font-semibold text-fg-2">Neuer Zeitraum</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <label className="text-[0.8125rem] text-fg-3">
            von
            <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className={cx(inputCls, "nums mt-1")} />
          </label>
          <label className="text-[0.8125rem] text-fg-3">
            bis
            <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className={cx(inputCls, "nums mt-1")} />
          </label>
        </div>
        <Button
          tone="quiet"
          className="mt-3 w-full"
          onClick={() => {
            setHolidays((x) => [...x, { from, to, note: "Betriebsferien" }]);
            snack.show(`Zu vom ${fmt(from)} bis ${fmt(to)}`, () => setHolidays((x) => x.filter((h) => h.from !== from)));
          }}
        >
          Zeitraum eintragen
        </Button>
        <p className="mt-2 text-[0.8125rem] leading-snug text-fg-3">In der App steht dann „Betriebsferien bis …“, die Bar bleibt in der Liste.</p>
      </div>

      <div className="px-4 pt-6">
        <Button tone="lit" size="lg" className="w-full" onClick={() => snack.show("Woche gespeichert")}>
          Speichern
        </Button>
      </div>
      <div className="h-6" />
      {snack.el}
    </WirtScreen>
  );
}
