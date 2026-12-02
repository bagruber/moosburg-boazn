import { CalendarPlus, Check, Hand, ShareNetwork, Ticket, Trophy } from "@phosphor-icons/react";
import { useState } from "react";
import { BAR, EVENT_KIND, type BarEvent, type BarId, type EventKind } from "@/data/demo";
import { useApp } from "@/lib/store";
import { useNav } from "@/lib/nav";
import { dateLong, hhmm, nightOf, parse, relDay } from "@/lib/zeit";
import { BarMark, Button, Screen, SectionHead, Sticker, cx, useBarColor } from "@/ui/kit";
import { EventRow, Foot, KIND_ICON } from "./parts";

const KINDS: (EventKind | "alle")[] = ["alle", "live", "dj", "quiz", "sport", "schafkopf", "turnier", "karaoke"];

export function Events() {
  const app = useApp();
  const nav = useNav();
  const [kind, setKind] = useState<EventKind | "alle">("alle");
  const from = nightOf(app.now).getTime();
  const list = app.events.filter((e) => nightOf(parse(e.starts)).getTime() >= from && (kind === "alle" || e.kind === kind || e.joint));
  const days = new Map<number, BarEvent[]>();
  for (const e of list) {
    const k = nightOf(parse(e.starts)).getTime();
    days.set(k, [...(days.get(k) ?? []), e]);
  }
  return (
    <Screen title="Events" tabs="gast" active="events">
      <div className="reihe flex gap-1.5 overflow-x-auto px-5 pt-2" role="group" aria-label="Art">
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
            className={cx(
              "h-8 shrink-0 rounded-full px-3 text-[0.8125rem] font-semibold",
              kind === k ? "bg-fg text-ground" : "border border-line text-fg-2 hover:text-fg",
            )}
          >
            {k === "alle" ? "Alle" : EVENT_KIND[k]}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => nav.go("gast/quizliga")}
        className="mx-5 mt-4 flex w-[calc(100%-2.5rem)] items-center gap-3 rounded-xl border border-line px-4 py-3 text-left hover:bg-surface"
      >
        <Trophy size={22} className="shrink-0 text-lit-fg" />
        <span className="flex-1 text-[0.9375rem]">
          <span className="font-semibold">Quiz-Liga</span>
          <span className="text-fg-2"> · Runde 4 von 8, Tabelle</span>
        </span>
      </button>
      {[...days.entries()].map(([k, evs]) => {
        const d = new Date(k);
        const rel = relDay(app.now, parse(evs[0].starts));
        return (
          <section key={k}>
            <h2 className="nums sticky top-0 z-10 bg-ground px-5 pb-1 pt-5 text-[0.875rem] font-semibold text-fg-2">
              {(rel === "Heute" || rel === "Morgen") && <span className="text-fg">{rel} · </span>}
              {dateLong(d)}
            </h2>
            <div className="divide-y divide-line">
              {evs.map((e) => (
                <EventRow key={e.id} e={e} />
              ))}
            </div>
          </section>
        );
      })}
      <p className="px-5 pt-6 text-[0.8125rem] leading-relaxed text-fg-3">
        Gemeinsame Abende stehen immer drin, egal welcher Filter. Sportübertragungen kommen aus dem Spielplan, die Bars haken nur ab, ob sie zeigen.
      </p>
      <Foot />
    </Screen>
  );
}

const RALLYE = [
  { bar: "amsel", task: "Welche Zutat steckt in jedem Haussirup? Die Bedienung verrät es nur auf Bairisch." },
  { bar: "krug", task: "Ein Spiel Schafkopf gegen den Stammtisch, verlieren zählt auch." },
  { bar: "keller", task: "Drei Pfeile, eine Zahl über 60." },
  { bar: "laterne", task: "Das Lied des Acts erraten, nach vier Takten." },
  { bar: "eule", task: "Ein Foto vom Mond über dem Stadtplatz, an der Theke zeigen." },
] as const;

const ACTS: Record<string, string> = {
  amsel: "DJ Mira, leise Platten",
  krug: "Stubnmusi Moosburg",
  keller: "Dart-Schnupperkurs",
  laterne: "Isarblech, zwei Sets",
  eule: "Karaoke ab Mitternacht",
};

export function EventDetail({ id }: { id: string }) {
  const app = useApp();
  const nav = useNav();
  const e = app.events.find((x) => x.id === id) ?? app.events[0];
  const d = parse(e.starts);
  const I = KIND_ICON[e.kind];
  const mine = app.going.includes(e.id);
  const c = useBarColor(e.bars[0]);
  return (
    <Screen title="" back tabs="gast" active="events">
      <div className={cx("relative overflow-hidden px-5 pb-6 pt-4", e.joint ? "bg-band text-on-band" : "bg-surface")}>
        {e.joint ? (
          <div className="absolute -right-6 top-3 flex flex-wrap justify-end gap-0 opacity-90" style={{ width: 170 }}>
            {e.bars.map((b, i) => (
              <BarMark key={b} id={b} variant="stamp" size={64} rotate={[-10, 6, -4, 12, -8][i]} color="var(--on-band-2)" style={{ margin: -4 }} />
            ))}
          </div>
        ) : (
          <BarMark id={e.bars[0]} variant="stamp" size={120} rotate={-9} className="absolute -right-4 top-4" />
        )}
        <h1 className="display mt-1 max-w-[250px] text-[2.25rem] font-semibold leading-[1.04]" style={{ fontVariationSettings: '"opsz" 60', textWrap: "balance" }}>
          {e.title}
        </h1>
        <p className="nums mt-3 text-[1.0625rem] font-semibold">
          {dateLong(d)}, {hhmm(d)}
          {e.ends && `–${hhmm(parse(e.ends))}`}
        </p>
        <p className={cx("mt-1 flex items-center gap-1.5 text-[0.9375rem]", e.joint ? "text-on-band-2" : "text-fg-2")}>
          <I size={16} weight="bold" style={e.joint ? undefined : { color: c }} />
          {e.joint ? "Alle fünf zusammen" : `${EVENT_KIND[e.kind]} · ${e.bars.map((b) => BAR[b].name).join(" und ")}`}
        </p>
        {e.adult && (
          <Sticker tone="plain" rotate={-2} className="mt-3">
            ab 18
          </Sticker>
        )}
      </div>

      <div className="space-y-2.5 px-5 pt-5">
        <Button tone={mine ? "lit" : "action"} size="lg" className="w-full" icon={mine ? Check : Hand} onClick={() => app.toggleGoing(e.id)}>
          {mine ? "Du kommst" : "Ich komm"}
        </Button>
        <p className="nums text-center text-[0.8125rem] text-fg-3">
          {e.interest + (mine ? 1 : 0)} haben „Ich komm“ gedrückt. Die Bar sieht nur die Zahl, keine Namen.
        </p>
        <div className="flex gap-2 pt-1">
          <Button icon={CalendarPlus} className="flex-1">
            In den Kalender
          </Button>
          <Button icon={ShareNetwork} className="flex-1">
            Teilen
          </Button>
        </div>
      </div>

      <p className="px-5 pt-6 text-[1rem] leading-relaxed text-fg-2" style={{ maxWidth: "65ch" }}>
        {e.text}
      </p>

      {e.joint && e.id === "kneipennacht" && (
        <>
          <SectionHead>Programm</SectionHead>
          <ul className="divide-y divide-line">
            {e.bars.map((b) => (
              <li key={b}>
                <button type="button" onClick={() => nav.go(`gast/bar/${b}`)} className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-surface">
                  <BarMark id={b} size={32} />
                  <span className="flex-1">
                    <span className="display block text-[1rem] font-semibold">{BAR[b].name}</span>
                    <span className="block text-[0.875rem] text-fg-2">{ACTS[b]}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <SectionHead>Rallye</SectionHead>
          <p className="px-5 text-[0.9375rem] leading-relaxed text-fg-2">
            In jeder Bar eine Aufgabe, keine davon mit Trinken. Wer alle fünf schafft, bekommt den Abzeichen-Stempel „Kneipennacht 2026“ und kommt in die
            Verlosung für das Kneipenfest.
          </p>
          <ol className="mt-3 space-y-2 px-5">
            {RALLYE.map((r, i) => (
              <li key={r.bar} className="flex gap-3 rounded-lg bg-surface p-3">
                <BarMark id={r.bar} size={28} variant={i < 2 ? "stamp" : "slot"} rotate={i < 2 ? -8 : 0} />
                <span className="text-[0.9375rem] leading-snug">
                  <span className="font-semibold">{BAR[r.bar].name}: </span>
                  <span className="text-fg-2">{r.task}</span>
                </span>
              </li>
            ))}
          </ol>
          <SectionHead>Bändchen</SectionHead>
          <p className="flex items-start gap-3 px-5 text-[0.9375rem] leading-relaxed text-fg-2">
            <Ticket size={22} className="mt-0.5 shrink-0 text-fg" />
            An jeder Theke erhältlich. Auf dem Bändchen steht ein Code: Wer ihn in der App scannt, bekommt den Event-Bonus, ohne dass an fünf Theken
            gescannt werden muss.
          </p>
        </>
      )}

      {!e.joint && (
        <>
          <SectionHead>Wo</SectionHead>
          {e.bars.map((b) => (
            <button key={b} type="button" onClick={() => nav.go(`gast/bar/${b}`)} className="flex w-full items-center gap-3 px-5 py-2 text-left hover:bg-surface">
              <BarMark id={b} size={36} />
              <span>
                <span className="display block text-[1.0625rem] font-semibold">{BAR[b].name}</span>
                <span className="block text-[0.875rem] text-fg-2">
                  {BAR[b].address} · {BAR[b].walk}
                </span>
              </span>
            </button>
          ))}
          <p className="px-5 pt-4 text-[0.875rem] text-fg-3">Besuch bei einem Event: +10 Punkte zusätzlich zum Stempel.</p>
        </>
      )}
      <Foot />
    </Screen>
  );
}

const TEAMS: { name: string; pts: number[]; home: BarId }[] = [
  { name: "Wissen ist Moos", pts: [42, 38, 45], home: "laterne" },
  { name: "Die Zuagroastn", pts: [39, 41, 40], home: "amsel" },
  { name: "Quizzly Bears", pts: [44, 31, 39], home: "laterne" },
  { name: "Stammtisch Ost", pts: [30, 36, 37], home: "krug" },
  { name: "Ratefüchse", pts: [33, 29, 35], home: "eule" },
  { name: "Bierdeckelphilosophen", pts: [28, 34, 30], home: "keller" },
];

const ROUNDS = [
  { n: 1, bar: "laterne", date: "Oktober" },
  { n: 2, bar: "amsel", date: "Oktober" },
  { n: 3, bar: "krug", date: "November" },
  { n: 4, bar: "laterne", date: "9. Dezember" },
  { n: 5, bar: "amsel", date: "13. Januar" },
  { n: 6, bar: "keller", date: "Februar" },
  { n: 7, bar: "eule", date: "März" },
  { n: 8, bar: "laterne", date: "Finale, April" },
] as const;

export function QuizLiga() {
  const sorted = [...TEAMS].sort((a, b) => b.pts.reduce((x, y) => x + y) - a.pts.reduce((x, y) => x + y));
  return (
    <Screen title="Quiz-Liga" back tabs="gast" active="events">
      <p className="px-5 pt-2 text-[0.9375rem] leading-relaxed text-fg-2">
        Eine Saison, acht Runden, jede in einer anderen Bar. Die Tabelle zählt Teams, nicht einzelne Gäste.
      </p>
      <SectionHead>Tabelle nach Runde 3</SectionHead>
      <table className="nums mx-5 w-[calc(100%-2.5rem)] text-[0.9375rem]">
        <thead>
          <tr className="text-left text-[0.75rem] font-semibold text-fg-3">
            <th className="pb-2 font-semibold">#</th>
            <th className="pb-2 font-semibold">Team</th>
            <th className="pb-2 text-right font-semibold">R1</th>
            <th className="pb-2 text-right font-semibold">R2</th>
            <th className="pb-2 text-right font-semibold">R3</th>
            <th className="pb-2 text-right font-semibold">Σ</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((t, i) => (
            <tr key={t.name} className="border-t border-line">
              <td className={cx("py-2.5 pr-2 font-semibold", i === 0 ? "text-lit-fg" : "text-fg-3")}>{i + 1}</td>
              <td className="py-2.5 font-semibold">
                <span className="flex items-center gap-2">
                  <BarMark id={t.home} size={18} />
                  {t.name}
                </span>
              </td>
              {t.pts.map((p, j) => (
                <td key={j} className="py-2.5 text-right text-fg-2">
                  {p}
                </td>
              ))}
              <td className="py-2.5 text-right font-bold">{t.pts.reduce((x, y) => x + y)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <SectionHead>Runden</SectionHead>
      <ol className="px-5">
        {ROUNDS.map((r) => (
          <li key={r.n} className={cx("flex items-center gap-3 border-b border-line py-2.5 last:border-0", r.n < 4 && "text-fg-3")}>
            <span className="nums w-6 text-[0.875rem] font-semibold">{r.n}</span>
            <BarMark id={r.bar} size={24} variant={r.n < 4 ? "stamp" : "badge"} rotate={r.n < 4 ? -8 : 0} />
            <span className="flex-1 text-[0.9375rem] font-semibold">{BAR[r.bar].name}</span>
            <span className="nums text-[0.875rem]">{r.date}</span>
            {r.n === 4 && (
              <Sticker tone="lit" rotate={3}>
                nächste
              </Sticker>
            )}
          </li>
        ))}
      </ol>
      <Foot />
    </Screen>
  );
}
