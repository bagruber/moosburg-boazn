import {
  CirclesThree,
  Coins,
  Confetti,
  Cards,
  Cigarette,
  CreditCard,
  Dog,
  Door,
  ForkKnife,
  MicrophoneStage,
  MusicNotes,
  Question,
  SoccerBall,
  Target,
  Television,
  Trophy,
  Waveform,
  Wheelchair,
  type Icon,
} from "@phosphor-icons/react";
import { BAR, EVENT_KIND, type BarEvent, type BarId, type Deal, type EventKind, type Feature } from "@/data/demo";
import { useApp, useBarNow } from "@/lib/store";
import { useNav } from "@/lib/nav";
import { dayRanges, hhmm, inMinutes, nightOf, parse, remaining, toMin, weekday } from "@/lib/zeit";
import { BarMark, Sticker, cx, nBars, useBarColor } from "@/ui/kit";

export const FEATURE: Record<Feature, { label: string; icon: Icon }> = {
  karte: { label: "Kartenzahlung", icon: CreditCard },
  bargeld: { label: "Nur Bargeld", icon: Coins },
  raucher: { label: "Raucherbereich", icon: Cigarette },
  dart: { label: "Dart", icon: Target },
  kicker: { label: "Kicker", icon: SoccerBall },
  billard: { label: "Billard", icon: CirclesThree },
  barrierefrei: { label: "Barrierefreies WC", icon: Wheelchair },
  hunde: { label: "Hunde willkommen", icon: Dog },
  nebenraum: { label: "Nebenraum für Feiern", icon: Door },
  essen: { label: "Küche", icon: ForkKnife },
  sport: { label: "Sport auf der Leinwand", icon: Television },
};

export const KIND_ICON: Record<EventKind, Icon> = {
  live: MusicNotes,
  dj: Waveform,
  quiz: Question,
  sport: SoccerBall,
  schafkopf: Cards,
  turnier: Trophy,
  karaoke: MicrophoneStage,
  fest: Confetti,
};

/** Statuszeile einer Bar in Worten, so wie man sie sich zuruft. */
export function useStatusText(id: BarId) {
  const { now } = useApp();
  const b = useBarNow(id);
  const s = b.state;
  if (s.kind === "open") return { main: `bis ${hhmm(s.closes)}`, sub: remaining(now, s.closes), on: true };
  if (s.kind === "later") return { main: `ab ${hhmm(s.opens)}`, sub: inMinutes(now, s.opens), on: false };
  if (s.kind === "ended") return { main: "schon zu", sub: `seit ${hhmm(s.closed)}`, on: false };
  if (s.kind === "closed" && s.paused) return { main: "vorübergehend zu", sub: "bis auf Weiteres", on: false };
  return { main: "heute zu", sub: s.note ?? "Ruhetag", on: false };
}

export function Flags({ id, className }: { id: BarId; className?: string }) {
  const { flags } = useBarNow(id);
  if (!flags.length) return null;
  return (
    <span className={cx("flex flex-wrap gap-1.5", className)}>
      {flags.map((f, i) => (
        <Sticker key={f.text} tone={f.tone} rotate={i % 2 ? 2 : -3}>
          {f.text}
        </Sticker>
      ))}
    </span>
  );
}

export function EventRow({ e, showDay }: { e: BarEvent; showDay?: boolean }) {
  const nav = useNav();
  const { going, now } = useApp();
  const d = parse(e.starts);
  const I = KIND_ICON[e.kind];
  const mine = going.includes(e.id);
  const running = d <= now && (!e.ends || parse(e.ends) > now);
  return (
    <button
      type="button"
      onClick={() => nav.go(`gast/event/${e.id}`)}
      className={cx(
        "flex w-full items-start gap-4 px-5 py-3.5 text-left",
        e.joint ? "bg-band text-on-band hover:brightness-110" : "hover:bg-surface",
      )}
    >
      <span className="w-[52px] shrink-0 pt-0.5">
        <span className={cx("nums display block text-[1.375rem] font-semibold leading-none", e.joint ? "text-on-band" : "text-fg")}>
          {hhmm(d)}
        </span>
        {showDay && (
          <span className={cx("mt-1 block text-[0.75rem] font-semibold", e.joint ? "text-on-band-2" : "text-fg-3")}>
            {["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"][weekday(d) - 1]} {d.getDate()}.
          </span>
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[1.0625rem] font-semibold leading-snug">{e.title}</span>
        <span className={cx("mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem]", e.joint ? "text-on-band-2" : "text-fg-2")}>
          <I size={15} weight="bold" />
          {EVENT_KIND[e.kind]}
          <span aria-hidden>·</span>
          {e.joint ? nBars(e.bars.length) : e.bars.map((b) => BAR[b].name).join(", ")}
          {e.adult && <Sticker tone="plain" rotate={0} className="ml-0.5">ab 18</Sticker>}
          {running && <Sticker tone="lit" rotate={-2}>läuft</Sticker>}
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1.5 pt-0.5">
        <span className="flex -space-x-1.5">
          {e.bars.slice(0, 3).map((b) => (
            <BarMark key={b} id={b} size={24} className="ring-2 ring-ground" />
          ))}
        </span>
        <span className={cx("nums text-[0.75rem] font-semibold", mine ? (e.joint ? "text-on-band-2" : "text-lit-fg") : e.joint ? "text-on-band-2" : "text-fg-3")}>
          {mine ? "du kommst" : `${e.interest} kommen`}
        </span>
      </span>
    </button>
  );
}

/** Ob ein Deal gerade läuft und wie lange noch, gemessen an der Demo-Zeit. */
export function dealNow(d: Deal, now: Date, left?: number) {
  if (d.type === "restposten") {
    const until = parse(d.until!);
    const active = now < until && (left == null || left > 0);
    const daysAway = Math.round((nightOf(until).getTime() - nightOf(now).getTime()) / 86_400_000);
    const when = daysAway === 0 ? `bis ${hhmm(until)}` : daysAway < 7 ? `bis ${["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"][weekday(until) - 1]}` : "";
    return { active, when, left };
  }
  if (d.type === "happy_hour" && d.windows) {
    const day = weekday(nightOf(now));
    // Minuten seit 06:00, damit ein Fenster über Mitternacht zum Abend davor gehört.
    const shift = (m: number) => (m + 24 * 60 - 6 * 60) % (24 * 60);
    const min = shift(now.getHours() * 60 + now.getMinutes());
    const w = d.windows.find((x) => x.days.includes(day));
    const to = w ? shift(toMin(w.to)) : 0;
    const active = !!w && min >= shift(toMin(w.from)) && min < to;
    const end = new Date(now.getTime() + (to - min) * 60_000);
    const plan = d.windows.map((x) => `${dayRanges(x.days)} ${x.from}–${x.to}`).join(" · ");
    return { active, when: active ? remaining(now, end).replace("noch", "läuft noch") : plan, left: undefined };
  }
  return { active: true, when: "immer", left: undefined };
}

export function DealCard({ d }: { d: Deal }) {
  const nav = useNav();
  const { now, dealLeft } = useApp();
  const c = useBarColor(d.bar);
  const st = dealNow(d, now, dealLeft[d.id]);
  return (
    <article className={cx("relative overflow-hidden rounded-xl border border-line bg-surface p-4", !st.active && "opacity-60")}>
      <div className="flex items-start gap-3">
        <button type="button" onClick={() => nav.go(`gast/bar/${d.bar}`)} aria-label={BAR[d.bar].name}>
          <BarMark id={d.bar} size={36} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[0.8125rem] font-semibold" style={{ color: c }}>
            {BAR[d.bar].name}
          </p>
          <h3 className="mt-0.5 text-[1.0625rem] font-semibold leading-snug text-fg">{d.title}</h3>
          <p className="mt-1 text-[0.875rem] leading-snug text-fg-2">{d.text}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 pl-12">
        <Sticker tone={d.type === "restposten" ? "action" : d.type === "happy_hour" ? "lit" : "plain"} rotate={-2}>
          {d.type === "restposten" ? "Restposten" : d.type === "happy_hour" ? "Happy Hour" : "Dauerhaft"}
        </Sticker>
        {st.left != null && st.active && (
          <span className="nums text-[0.8125rem] font-bold text-fg">noch {st.left}</span>
        )}
        {st.when && <span className="nums text-[0.8125rem] text-fg-2">{st.when}</span>}
        {d.alcoholic && <span className="text-[0.75rem] font-semibold text-fg-3">ab 18</span>}
        {!st.active && <span className="text-[0.8125rem] text-fg-3">gerade nicht</span>}
      </div>
    </article>
  );
}

export function FeatureList({ id }: { id: BarId }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-3 px-5">
      {BAR[id].features.map((f) => {
        const I = FEATURE[f].icon;
        return (
          <li key={f} className="flex items-center gap-2.5 text-[0.9375rem] text-fg-2">
            <I size={20} className="shrink-0 text-fg" />
            {FEATURE[f].label}
          </li>
        );
      })}
    </ul>
  );
}

export function Foot() {
  return (
    <p className="px-5 pb-10 pt-8 text-[0.75rem] leading-relaxed text-fg-3">
      Bars und Öffnungszeiten sind echt, Beschreibungen, Ausstattung, Events und Deals erfunden. Ein gemeinsames Projekt der Moosburger Nachtgastro, Entwurf.
    </p>
  );
}
