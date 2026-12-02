import {
  CalendarDots,
  CalendarPlus,
  CaretRight,
  Check,
  CheckCircle,
  Copy,
  Image,
  Info,
  InstagramLogo,
  MusicNotes,
  Warning,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import { ARTISTS, BAR, BARS, EVENT_KIND, type BarEvent, type BarId, type EventKind } from "@/data/demo";
import { useNav } from "@/lib/nav";
import { useApp } from "@/lib/store";
import { dateLong, dateShort, dayShort, hhmm, monthName, nightOf, weekday } from "@/lib/zeit";
import { BarMark, Button, Row, SectionHead, Sticker, Toggle, cx } from "@/ui/kit";
import { BarDot, Chip, Field, Note, WirtScreen, addDays, inputCls, isoLocal, nthWeekday, sameDay, useSnack, weekdaysOf } from "./parts";

const monthKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}`;
const monthLabel = (d: Date) => `${monthName(d)} ${d.getFullYear()}`;
const shortDate = (d: Date) => `${dayShort(weekday(d))} ${d.getDate()}. ${monthName(d).slice(0, 3)}.`;

/** Bayerische Feiertage im Januar: kein Hindernis, aber ein Hinweis wert. */
const HOLIDAYS: Record<string, string> = { "2027-0-1": "Neujahr", "2027-0-6": "Heilige Drei Könige" };
const holidayOf = (d: Date) => HOLIDAYS[`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`];

/** Events anderer Bars am selben Abend. */
function useClashes() {
  const { events, myBar } = useApp();
  return (d: Date, ignore?: string) =>
    events.filter((e) => e.id !== ignore && !e.bars.includes(myBar) && sameDay(nightOf(new Date(e.starts)), nightOf(d)))
      .concat(events.filter((e) => e.joint && e.id !== ignore && sameDay(nightOf(new Date(e.starts)), nightOf(d)) && e.bars.includes(myBar)));
}

function DateBlock({ d }: { d: Date }) {
  return (
    <span className="flex w-12 shrink-0 flex-col items-center rounded-lg bg-surface-2 py-1.5">
      <span className="text-[0.6875rem] font-bold text-fg-3">{dayShort(weekday(d))}</span>
      <span className="display nums text-[1.375rem] font-semibold leading-none">{d.getDate()}</span>
    </span>
  );
}

/* ---------- Liste ---------- */

export function Events() {
  const nav = useNav();
  const { myBar, events, now, addEvents } = useApp();
  const snack = useSnack();
  const start = nightOf(now);
  const own = events.filter((e) => e.bars.includes(myBar) && new Date(e.starts) >= start);
  const groups = useMemo(() => {
    const m = new Map<string, BarEvent[]>();
    for (const e of own) {
      const k = monthKey(new Date(e.starts));
      m.set(k, [...(m.get(k) ?? []), e]);
    }
    return [...m.values()];
  }, [own]);

  const duplicate = (e: BarEvent) => {
    const d = addDays(new Date(e.starts), 7);
    addEvents([{ ...e, id: `${e.id}-k${Date.now()}`, starts: isoLocal(d), ends: undefined, interest: 0, joint: false }]);
    snack.show(`Kopie am ${dateShort(d)} angelegt`);
  };

  return (
    <WirtScreen active="events">
      <div className="grid gap-2.5 px-4 pt-4">
        <Button tone="lit" size="lg" icon={CalendarPlus} onClick={() => nav.go("wirt/event-neu")}>
          Event anlegen
        </Button>
        <Button tone="quiet" icon={Copy} onClick={() => nav.go("wirt/kopieren")}>
          Dezember nach Januar kopieren
        </Button>
      </div>
      <Note icon={<Info size={18} />}>
        Eure Events wiederholen sich nicht streng. Deshalb gibt es keine Regeln wie „jeden zweiten Mittwoch“, sondern Kopieren: ein Event oder den ganzen Monat.
      </Note>

      {groups.length === 0 && (
        <div className="mx-4 mt-4 rounded-xl border border-dashed border-line p-6 text-center">
          <CalendarDots size={32} className="mx-auto text-fg-3" />
          <p className="mt-2 font-semibold">Noch nichts geplant</p>
          <p className="mt-1 text-[0.875rem] text-fg-3">Ein Event anlegen dauert eine Minute, kopieren zehn Sekunden.</p>
        </div>
      )}

      {groups.map((list) => (
        <section key={list[0].id}>
          <SectionHead>{monthLabel(new Date(list[0].starts))}</SectionHead>
          <ul className="mx-4 overflow-hidden rounded-xl border border-line bg-surface">
            {list.map((e, i) => {
              const d = new Date(e.starts);
              const shared = e.joint || e.bars.length > 1;
              return (
                <li key={e.id} className={cx("flex items-center gap-3 px-3.5 py-3", i > 0 && "border-t border-line")}>
                  <DateBlock d={d} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[1rem] font-semibold leading-snug">{e.title}</p>
                    <p className="nums mt-0.5 text-[0.8125rem] text-fg-3">
                      {e.joint ? "" : `${EVENT_KIND[e.kind]} · `}
                      {hhmm(d)} · {e.interest > 0 ? `${e.interest} wollen kommen` : "neu"}
                    </p>
                    {e.joint && (
                      <span className="mt-1.5 inline-block rounded-[3px] bg-band px-1.5 py-0.5 text-[0.6875rem] font-bold text-on-band">
                        Gemeinsam mit allen
                      </span>
                    )}
                  </div>
                  {!shared ? (
                    <button
                      type="button"
                      onClick={() => duplicate(e)}
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-line px-2.5 text-[0.8125rem] font-semibold text-fg-2 hover:bg-surface-2 hover:text-fg"
                    >
                      <Copy size={16} /> +1 Woche
                    </button>
                  ) : (
                    !e.joint && <span className="shrink-0 text-[0.75rem] text-fg-3">Spielplan</span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <div className="mx-4 mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <Row
          onClick={() => nav.go("wirt/kalender")}
          left={<CalendarDots size={22} className="text-lit-fg" />}
          title="Wirte-Kalender"
          sub="Was die anderen planen, auch Entwürfe"
          right={<CaretRight size={18} className="text-fg-3" />}
        />
      </div>
      <div className="h-6" />
      {snack.el}
    </WirtScreen>
  );
}

/* ---------- Monat kopieren ---------- */

interface Plan {
  ev: BarEvent;
  on: boolean;
  date: Date;
  open: boolean;
}

export function Kopieren() {
  const nav = useNav();
  const { myBar, events, addEvents } = useApp();
  const clashes = useClashes();
  const source = events.filter(
    (e) => e.bars.length === 1 && e.bars[0] === myBar && !e.joint && e.kind !== "sport" && e.starts.startsWith("2026-12"),
  );
  const [plans, setPlans] = useState<Plan[]>(() =>
    source.map((ev) => {
      const d = new Date(ev.starts);
      const target = nthWeekday(2027, 0, weekday(d), Math.ceil(d.getDate() / 7));
      target.setHours(d.getHours(), d.getMinutes());
      return { ev, on: true, date: target, open: false };
    }),
  );
  const [done, setDone] = useState<BarEvent[] | null>(null);
  const set = (i: number, p: Partial<Plan>) => setPlans((x) => x.map((pl, j) => (j === i ? { ...pl, ...p } : pl)));
  const chosen = plans.filter((p) => p.on);

  if (done)
    return (
      <WirtScreen title="Monat kopieren" active="events">
        <div className="px-5 pt-8 text-center">
          <CheckCircle size={56} weight="fill" className="mx-auto text-lit" />
          <h2 className="display mt-3 text-[1.625rem] font-semibold">
            {done.length} {done.length === 1 ? "Event steht" : "Events stehen"} im Januar
          </h2>
          <p className="mt-1.5 text-[0.9375rem] text-fg-2">Gäste sehen sie ab sofort. Ändern geht jederzeit einzeln.</p>
        </div>
        <ul className="mx-4 mt-5 overflow-hidden rounded-xl border border-line bg-surface">
          {done.map((e, i) => (
            <li key={e.id} className={cx("flex items-center gap-3 px-3.5 py-3", i > 0 && "border-t border-line")}>
              <DateBlock d={new Date(e.starts)} />
              <span className="flex-1 font-semibold">{e.title}</span>
              <Check size={18} weight="bold" className="text-lit-fg" />
            </li>
          ))}
        </ul>
        <div className="grid gap-2.5 px-4 pt-5">
          <Button tone="lit" size="lg" icon={InstagramLogo} onClick={() => nav.go("wirt/material")}>
            Material dazu erzeugen
          </Button>
          <Button tone="quiet" onClick={() => nav.go("wirt/events")}>
            Zu den Events
          </Button>
        </div>
      </WirtScreen>
    );

  return (
    <WirtScreen title="Monat kopieren" active="events">
      <div className="flex items-center gap-3 px-5 pt-4">
        <span className="display text-[1.375rem] font-semibold">Dezember</span>
        <CaretRight size={18} weight="bold" className="text-fg-3" />
        <span className="display text-[1.375rem] font-semibold text-lit-fg">Januar</span>
      </div>
      <p className="px-5 pt-1.5 text-[0.875rem] leading-snug text-fg-3">
        Vorschlag: gleicher Wochentag, gleiche Woche im Monat. Datum antippen zum Verschieben, Häkchen weg zum Weglassen.
      </p>

      {plans.length === 0 && (
        <p className="mx-4 mt-5 rounded-xl border border-dashed border-line p-5 text-center text-[0.9375rem] text-fg-3">
          Im Dezember hat {BAR[myBar].name} keine eigenen Events, die sich kopieren lassen.
        </p>
      )}

      <ul className="mx-4 mt-4 space-y-2.5">
        {plans.map((p, i) => {
          const c = clashes(p.date);
          const hol = holidayOf(p.date);
          const from = new Date(p.ev.starts);
          return (
            <li key={p.ev.id} className={cx("rounded-xl border bg-surface p-3.5", p.on ? "border-line" : "border-dashed border-line opacity-60")}>
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={p.on}
                  aria-label={`${p.ev.title} übernehmen`}
                  onClick={() => set(i, { on: !p.on })}
                  className={cx(
                    "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md",
                    p.on ? "bg-lit text-on-lit" : "border-2 border-fg-3",
                  )}
                >
                  {p.on && <Check size={16} weight="bold" />}
                </button>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-snug">{p.ev.title}</p>
                  <div className="nums mt-1.5 flex flex-wrap items-center gap-2 text-[0.875rem]">
                    <span className="text-fg-3 line-through decoration-fg-3/60">{shortDate(from)}</span>
                    <CaretRight size={12} className="text-fg-3" />
                    <button
                      type="button"
                      onClick={() => set(i, { open: !p.open })}
                      aria-expanded={p.open}
                      className="rounded-md border border-line bg-surface-2 px-2 py-1 font-semibold text-fg hover:border-lit"
                    >
                      {shortDate(p.date)} · {hhmm(p.date)}
                    </button>
                  </div>
                  {p.open && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {weekdaysOf(2027, 0, weekday(p.date)).map((d) => {
                        d.setHours(p.date.getHours(), p.date.getMinutes());
                        return (
                          <Chip key={d.getDate()} on={sameDay(d, p.date)} onClick={() => set(i, { date: d, open: false })} className="h-9 px-2.5 text-[0.875rem]">
                            {d.getDate()}. Jan.
                          </Chip>
                        );
                      })}
                    </div>
                  )}
                  {c.length > 0 && (
                    <p className="mt-2 flex gap-1.5 text-[0.8125rem] font-semibold leading-snug text-lit-fg">
                      <Warning size={16} weight="fill" className="mt-px shrink-0" />
                      <span>
                        Am selben Abend: {c.map((e) => `${e.title} (${e.bars.map((b) => BAR[b].name).join(", ")})`).join("; ")}
                      </span>
                    </p>
                  )}
                  {hol && <p className="mt-1.5 text-[0.8125rem] text-fg-3">Feiertag: {hol}</p>}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <Note>Sport kommt aus dem Spielplan, gemeinsame Abende plant ihr zusammen im Wirte-Kalender. Beides fehlt hier mit Absicht.</Note>

      <div className="sticky bottom-0 border-t border-line bg-ground px-4 py-3">
        <Button
          tone="lit"
          size="lg"
          className="w-full"
          disabled={chosen.length === 0}
          onClick={() => {
            const add = chosen.map((p) => ({ ...p.ev, id: `${p.ev.id}-jan${Date.now()}`, starts: isoLocal(p.date), ends: undefined, interest: 0 }));
            addEvents(add);
            setDone(add);
          }}
        >
          {chosen.length === 1 ? "1 Event übernehmen" : `${chosen.length} Events übernehmen`}
        </Button>
      </div>
    </WirtScreen>
  );
}

/* ---------- Neues Event ---------- */

const KINDS = (Object.keys(EVENT_KIND) as EventKind[]).filter((k) => k !== "fest");

export function EventNeu() {
  const nav = useNav();
  const { myBar, events, addEvents } = useApp();
  const clashes = useClashes();
  const templates = events.filter((e) => e.bars.length === 1 && e.bars[0] === myBar && !e.joint).slice(0, 3);
  const [title, setTitle] = useState("");
  const [kind, setKind] = useState<EventKind>("live");
  const [date, setDate] = useState("2026-12-10");
  const [time, setTime] = useState("21:00");
  const [text, setText] = useState("");
  const [adult, setAdult] = useState(false);
  const [ticket, setTicket] = useState("");
  const [done, setDone] = useState<BarEvent | null>(null);

  const when = new Date(`${date}T${time}`);
  const c = isNaN(when.getTime()) ? [] : clashes(when);

  if (done)
    return (
      <WirtScreen title="Event anlegen" active="events">
        <div className="px-5 pt-8 text-center">
          <CheckCircle size={56} weight="fill" className="mx-auto text-lit" />
          <h2 className="display mt-3 text-[1.625rem] font-semibold">Steht drin</h2>
          <p className="mt-1.5 text-[0.9375rem] text-fg-2">
            {done.title}, {dateLong(new Date(done.starts))}, {hhmm(new Date(done.starts))}
          </p>
        </div>
        <div className="mx-4 mt-6 rounded-xl border border-line bg-surface p-4">
          <p className="font-semibold">Jetzt noch Werbung dafür?</p>
          <p className="mt-1 text-[0.875rem] leading-snug text-fg-3">
            Aus dem Eintrag entstehen Story, Beitrag, Aushang und WhatsApp-Text. Nichts davon müsst ihr selbst setzen.
          </p>
          <Button tone="lit" size="lg" icon={InstagramLogo} className="mt-3 w-full" onClick={() => nav.go("wirt/material")}>
            Material erzeugen
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2.5 px-4 pt-3">
          <Button tone="quiet" onClick={() => setDone(null)}>
            Noch eins
          </Button>
          <Button tone="quiet" onClick={() => nav.go("wirt/events")}>
            Zu den Events
          </Button>
        </div>
      </WirtScreen>
    );

  return (
    <WirtScreen title="Event anlegen" active="events">
      {templates.length > 0 && (
        <div className="px-5 pt-4">
          <p className="text-[0.875rem] font-semibold text-fg-2">Altes Event als Vorlage</p>
          <div className="reihe -mx-5 mt-2 flex gap-2 overflow-x-auto px-5">
            {templates.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTitle(t.title);
                  setKind(t.kind);
                  setText(t.text);
                  setTime(hhmm(new Date(t.starts)));
                  setAdult(!!t.adult);
                }}
                className="shrink-0 rounded-lg border border-line bg-surface px-3 py-2 text-left hover:bg-surface-2"
              >
                <span className="block text-[0.875rem] font-semibold">{t.title}</span>
                <span className="block text-[0.75rem] text-fg-3">{EVENT_KIND[t.kind]}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <Field label="Titel">
        <input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="z. B. Isarblech live" />
      </Field>

      <div className="px-5 pt-5">
        <p className="mb-1.5 text-[0.875rem] font-semibold text-fg-2">Art</p>
        <div className="flex flex-wrap gap-1.5">
          {KINDS.map((k) => (
            <Chip key={k} on={kind === k} onClick={() => setKind(k)} className="h-9 px-3 text-[0.875rem]">
              {EVENT_KIND[k]}
            </Chip>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-[1fr_112px] gap-2 px-5 pt-5">
        <label>
          <span className="mb-1.5 block text-[0.875rem] font-semibold text-fg-2">Datum</span>
          <input type="date" className={cx(inputCls, "nums")} value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>
          <span className="mb-1.5 block text-[0.875rem] font-semibold text-fg-2">Beginn</span>
          <input type="time" className={cx(inputCls, "nums")} value={time} onChange={(e) => setTime(e.target.value)} />
        </label>
      </div>

      {c.length > 0 && (
        <div className="mx-5 mt-3 flex gap-2.5 rounded-xl border border-line bg-surface p-3.5">
          <Warning size={20} weight="fill" className="mt-0.5 shrink-0 text-lit" />
          <div className="text-[0.875rem] leading-snug">
            {c.map((e) => (
              <p key={e.id}>
                {e.joint ? (
                  <>
                    Am {dateLong(new Date(e.starts))} ist <b>{e.title}</b>, da machen alle mit.
                  </>
                ) : (
                  <>
                    Am {dateLong(new Date(e.starts))} hat {e.bars.map((b) => (b === "krug" ? "der Krug" : `die ${BAR[b].name}`)).join(" und ")} schon{" "}
                    <b>{e.title}</b> ({hhmm(new Date(e.starts))}).
                  </>
                )}
              </p>
            ))}
            <p className="mt-1 text-fg-3">Muss nicht stören. Aber vielleicht nehmt ihr euch gegenseitig das Publikum weg.</p>
          </div>
        </div>
      )}

      <Field label="Ein, zwei Sätze">
        <textarea
          className={cx(inputCls, "h-24 resize-none py-2.5 leading-snug")}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Was erwartet die Leute? Eintritt?"
        />
      </Field>

      <div className="px-5 pt-5">
        <p className="mb-1.5 text-[0.875rem] font-semibold text-fg-2">Bild</p>
        <button
          type="button"
          className="flex h-28 w-full flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-line text-fg-3 hover:border-lit hover:text-fg-2"
        >
          <Image size={28} />
          <span className="text-[0.875rem] font-semibold">Foto oder Plakat hinzufügen</span>
          <span className="text-[0.75rem]">ohne Bild nehmen wir eure Stempelmarke</span>
        </button>
      </div>

      <div className="mx-5 mt-5 flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
        <span className="flex-1">
          <span className="block text-[0.9375rem] font-semibold">Nur ab 18</span>
          <span className="block text-[0.8125rem] text-fg-3">Jüngere sehen das Event nicht</span>
        </span>
        <Toggle on={adult} onChange={setAdult} label="Nur ab 18" />
      </div>

      <Field label="Ticket-Link (wenn es einen gibt)">
        <input className={inputCls} value={ticket} onChange={(e) => setTicket(e.target.value)} placeholder="https://" inputMode="url" />
      </Field>

      <div className="sticky bottom-0 mt-6 border-t border-line bg-ground px-4 py-3">
        <Button
          tone="lit"
          size="lg"
          className="w-full"
          disabled={!title.trim()}
          onClick={() => {
            const ev: BarEvent = {
              id: `neu-${Date.now()}`,
              bars: [myBar],
              kind,
              title: title.trim(),
              starts: `${date}T${time}`,
              text: text.trim() || "Mehr an der Theke.",
              adult,
              ticket: ticket || undefined,
              interest: 0,
            };
            addEvents([ev]);
            setDone(ev);
          }}
        >
          {title.trim() ? "Veröffentlichen" : "Erst einen Titel eintragen"}
        </Button>
      </div>
    </WirtScreen>
  );
}

/* ---------- Wirte-Kalender ---------- */

/** Entwürfe: sehen nur Wirte, gestrichelt im Kalender. */
const DRAFTS: { bar: BarId; date: string; title: string }[] = [
  { bar: "amsel", date: "2026-12-16", title: "Gin-Abend mit Brennerei (Entwurf)" },
  { bar: "krug", date: "2026-12-22", title: "Weißwurst-Frühschoppen (Entwurf)" },
  { bar: "keller", date: "2026-12-26", title: "Jukebox-Abend (Entwurf)" },
];

export function Kalender() {
  const { events } = useApp();
  const [sel, setSel] = useState(12);
  const first = new Date(2026, 11, 1);
  const lead = (first.getDay() + 6) % 7;
  const cells = Array.from({ length: 35 }, (_, i) => i - lead + 1);
  const dec = events.filter((e) => e.starts.startsWith("2026-12"));
  const on = (day: number) => dec.filter((e) => new Date(e.starts).getDate() === day);
  const drafts = (day: number) => DRAFTS.filter((d) => Number(d.date.slice(8)) === day);
  const selEvents = on(sel);
  const selDrafts = drafts(sel);

  return (
    <WirtScreen title="Wirte-Kalender" active="events">
      <p className="px-5 pt-4 text-[0.875rem] leading-snug text-fg-3">
        Nur für Wirte. Hier seht ihr, was die anderen vorhaben, auch was noch nicht öffentlich ist.
      </p>
      <div className="mx-4 mt-3 rounded-xl border border-line bg-surface p-3">
        <p className="display px-1 pb-2 text-[1.125rem] font-semibold">Dezember 2026</p>
        <div className="grid grid-cols-7 gap-y-1 text-center">
          {[1, 2, 3, 4, 5, 6, 7].map((d) => (
            <span key={d} className="pb-1 text-[0.6875rem] font-bold text-fg-3">
              {dayShort(d)}
            </span>
          ))}
          {cells.map((day, i) => {
            if (day < 1 || day > 31) return <span key={i} />;
            const evs = on(day);
            const drs = drafts(day);
            const joint = evs.some((e) => e.joint);
            const bars = [...new Set(evs.filter((e) => !e.joint).flatMap((e) => e.bars))];
            return (
              <button
                key={i}
                type="button"
                onClick={() => setSel(day)}
                aria-pressed={sel === day}
                aria-label={`${day}. Dezember, ${evs.length + drs.length} Einträge`}
                className={cx(
                  "flex h-[50px] flex-col items-center rounded-lg pt-1",
                  sel === day ? "bg-surface-2 ring-1 ring-lit" : "hover:bg-surface-2",
                )}
              >
                <span className={cx("nums text-[0.875rem] font-semibold", evs.length + drs.length === 0 && "text-fg-3")}>{day}</span>
                <span className="mt-1 flex flex-wrap justify-center gap-[3px] px-0.5">
                  {bars.map((b) => (
                    <BarDot key={b} id={b} size={7} />
                  ))}
                  {drs.map((d) => (
                    <BarDot key={d.title} id={d.bar} size={7} dashed />
                  ))}
                </span>
                {joint && <span className="mt-auto mb-1 h-[3px] w-6 rounded-full bg-on-band-2" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-4 mt-3 flex flex-wrap gap-x-3.5 gap-y-1.5 px-1">
        {BARS.map((b) => (
          <span key={b.id} className="inline-flex items-center gap-1.5 text-[0.75rem] text-fg-2">
            <BarDot id={b.id} /> {b.name}
          </span>
        ))}
        <span className="inline-flex items-center gap-1.5 text-[0.75rem] text-fg-2">
          <BarDot id="amsel" dashed /> Entwurf
        </span>
        <span className="inline-flex items-center gap-1.5 text-[0.75rem] text-fg-2">
          <span className="h-[3px] w-4 rounded-full bg-on-band-2" /> gemeinsam
        </span>
      </div>

      <SectionHead>{sel}. Dezember</SectionHead>
      {selEvents.length + selDrafts.length === 0 ? (
        <p className="mx-4 rounded-xl border border-dashed border-line p-4 text-[0.9375rem] text-fg-3">Frei. Niemand hat etwas vor.</p>
      ) : (
        <ul className="mx-4 overflow-hidden rounded-xl border border-line bg-surface">
          {selEvents.map((e, i) => (
            <li key={e.id} className={cx("flex items-center gap-3 px-3.5 py-3", i > 0 && "border-t border-line")}>
              {e.joint ? (
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-band text-on-band">
                  <CalendarDots size={18} weight="fill" />
                </span>
              ) : (
                <BarMark id={e.bars[0]} size={36} />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{e.title}</p>
                <p className="nums text-[0.8125rem] text-fg-3">
                  {hhmm(new Date(e.starts))} · {e.joint ? "alle Bars" : e.bars.map((b) => BAR[b].name).join(", ")}
                </p>
              </div>
            </li>
          ))}
          {selDrafts.map((d, i) => (
            <li key={d.title} className={cx("flex items-center gap-3 px-3.5 py-3", (selEvents.length > 0 || i > 0) && "border-t border-line")}>
              <BarMark id={d.bar} size={36} variant="slot" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-fg-2">{d.title}</p>
                <p className="text-[0.8125rem] text-fg-3">{BAR[d.bar].name} überlegt noch</p>
              </div>
              <Sticker tone="plain" rotate={2}>
                Entwurf
              </Sticker>
            </li>
          ))}
        </ul>
      )}

      <SectionHead>Künstlerpool</SectionHead>
      <p className="-mt-1 px-5 pb-2.5 text-[0.875rem] leading-snug text-fg-3">Wer schon bei einer von euch gespielt hat. Eine Bar bucht, was bei der anderen funktioniert hat.</p>
      <ul className="mx-4 overflow-hidden rounded-xl border border-line bg-surface">
        {ARTISTS.map((a, i) => (
          <li key={a.name} className={cx("flex items-center gap-3 px-3.5 py-3", i > 0 && "border-t border-line")}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface-2 text-lit-fg">
              <MusicNotes size={18} weight="fill" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold leading-snug">{a.name}</p>
              <p className="text-[0.8125rem] text-fg-3">{a.what}</p>
              <p className="mt-1 flex items-center gap-1.5 text-[0.75rem] text-fg-3">
                spielte in
                {a.played.map((b) => (
                  <span key={b} className="inline-flex items-center gap-1 text-fg-2">
                    <BarDot id={b} size={7} /> {BAR[b].name}
                  </span>
                ))}
              </p>
            </div>
            <Button tone="quiet" size="sm">
              Kontakt
            </Button>
          </li>
        ))}
      </ul>
      <div className="h-6" />
    </WirtScreen>
  );
}
