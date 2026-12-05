import { ArrowRight, CaretRight, Train } from "@phosphor-icons/react";
import { useState } from "react";
import { BAR, BARS, HOMEWARD, type BarId, type Feature } from "@/data/demo";
import { sortByClosing, useApp, useBarNow, type StartVariant } from "@/lib/store";
import { useNav } from "@/lib/nav";
import { dateLong, hhmm, kitchenOpen, nightOf, openState, parse, sessionFor, weekday } from "@/lib/zeit";
import { BarMark, Screen, SectionHead, Sticker, Wordmark, cx, nBars, theBar, useBarColor } from "@/ui/kit";
import { EventRow, Flags, Foot, dealNow, useStatusText } from "./parts";

const WORDS = ["Keine", "Eine", "Zwei", "Drei", "Vier", "Alle fünf"];

type Filter = "kueche" | Extract<Feature, "karte" | "dart" | "raucher" | "barrierefrei">;
const FILTERS: { id: Filter; label: string }[] = [
  { id: "kueche", label: "Küche offen" },
  { id: "karte", label: "Kartenzahlung" },
  { id: "dart", label: "Dart" },
  { id: "raucher", label: "Raucher" },
  { id: "barrierefrei", label: "Barrierefrei" },
];

function useOrder() {
  const { overrides, now } = useApp();
  return sortByClosing(
    BARS.map((b) => b.id),
    (id) => openState(BAR[id], overrides, now),
  );
}

function useMatcher(filters: Filter[]) {
  const { now, signals } = useApp();
  return (id: BarId) =>
    filters.every((f) =>
      f === "kueche" ? !!BAR[id].kitchen && kitchenOpen(BAR[id], now).open && !signals[id].kitchenClosed : BAR[id].features.includes(f),
    );
}

/** Ein Satz, der die Lage zusammenfasst, wie man sie am Tresen sagen würde. */
function Summary() {
  const { overrides, now } = useApp();
  const states = BARS.map((b) => ({ b, s: openState(b, overrides, now) }));
  const open = states.filter((x) => x.s.kind === "open");
  const later = states.filter((x) => x.s.kind === "later");
  let text: string;
  if (open.length) {
    const last = open.reduce((a, x) => (x.s.kind === "open" && a.s.kind === "open" && x.s.closes > a.s.closes ? x : a));
    const lastClose = last.s.kind === "open" ? hhmm(last.s.closes) : "";
    text =
      open.length === 1
        ? `Nur ${theBar(last.b.id)} hat offen, bis ${lastClose}.`
        : `${WORDS[open.length]} haben offen. Am längsten ${theBar(last.b.id)}, bis ${lastClose}.`;
    if (later.length) text += ` ${WORDS[later.length]} ${later.length === 1 ? "macht" : "machen"} noch auf.`;
  } else if (later.length) {
    const first = later.reduce((a, x) => (x.s.kind === "later" && a.s.kind === "later" && x.s.opens < a.s.opens ? x : a));
    text = `Noch hat keine offen. Als Erstes ${theBar(first.b.id)}, ab ${first.s.kind === "later" ? hhmm(first.s.opens) : ""}.`;
  } else text = "Für heute ist überall zu.";
  return (
    <p className="display px-5 pb-1 pt-4 text-[1.5rem] font-medium leading-[1.2] text-fg" style={{ fontVariationSettings: '"opsz" 36', textWrap: "balance" }}>
      {text}
    </p>
  );
}

/* ---------- Variante 1: Bierdeckel ---------- */

/** Ein Bierdeckel: Karton auf dem dunklen Tisch, bedruckt in der Farbe der Bar. */
function Coaster({ id, dim }: { id: BarId; dim: boolean }) {
  const nav = useNav();
  const st = useStatusText(id);
  const print = BAR[id].color.day;
  const { flags } = useBarNow(id);
  return (
    <button
      type="button"
      onClick={() => nav.go(`gast/bar/${id}`)}
      className={cx(
        "relative grid aspect-square w-[168px] shrink-0 place-items-center rounded-full text-center text-[#1c1c1c] transition-[opacity,transform] duration-200 active:scale-[0.97]",
        dim && "opacity-40",
      )}
      style={{ background: "#f1ece1", boxShadow: "0 12px 26px rgb(0 0 0 / 0.45), inset 0 0 0 1px #d6cfc0, inset 0 -3px 0 #e4dccb" }}
    >
      <span className="absolute inset-[6px] rounded-full border-[3px]" style={{ borderColor: print }} aria-hidden />
      <span className="absolute inset-[13px] rounded-full border border-dashed" style={{ borderColor: print, opacity: 0.55 }} aria-hidden />
      <span className="flex flex-col items-center">
        <BarMark id={id} variant="stamp" size={46} rotate={-9} color={print} />
        <span className="display mt-0.5 text-[0.9375rem] font-semibold leading-tight">{BAR[id].name}</span>
        <span className="nums display text-[1.875rem] font-semibold leading-[1.05]" style={{ fontVariationSettings: '"opsz" 60' }}>
          {st.main.replace("bis ", "")}
        </span>
        <span className="nums text-[0.75rem] font-semibold text-[#555555]">{st.on ? st.sub : st.main}</span>
      </span>
      {flags[0] && (
        <span className="absolute -right-1 top-3">
          <Sticker tone={flags[0].tone} rotate={8}>
            {flags[0].text}
          </Sticker>
        </span>
      )}
      {flags[1] && (
        <span className="absolute -left-2 bottom-6">
          <Sticker tone={flags[1].tone} rotate={-6}>
            {flags[1].text}
          </Sticker>
        </span>
      )}
    </button>
  );
}

function Deckel({ match }: { match(id: BarId): boolean }) {
  const nav = useNav();
  const { overrides, now } = useApp();
  const order = useOrder();
  const open = order.filter((id) => openState(BAR[id], overrides, now).kind === "open");
  const later = order.filter((id) => openState(BAR[id], overrides, now).kind === "later");
  const shut = order.filter((id) => !BAR[id].paused && ["closed", "ended"].includes(openState(BAR[id], overrides, now).kind));
  const paused = order.filter((id) => BAR[id].paused);
  return (
    <>
      {open.length > 0 && (
        <div className="reihe flex gap-3 overflow-x-auto px-5 pb-6 pt-4" role="list" aria-label="Jetzt offen, am längsten offen zuerst">
          {open.map((id) => (
            <div role="listitem" key={id}>
              <Coaster id={id} dim={!match(id)} />
            </div>
          ))}
          <span className="w-2 shrink-0" />
        </div>
      )}
      {later.length > 0 && (
        <div className="px-5 pt-1">
          <p className="pb-1 text-[0.8125rem] font-semibold text-fg-3">Öffnet heute noch</p>
          {later.map((id) => (
            <LaterRow key={id} id={id} />
          ))}
        </div>
      )}
      {shut.length > 0 && (
        <p className="px-5 pt-3 text-[0.875rem] text-fg-3">
          <span className="font-semibold">Heute zu: </span>
          {shut.map((id, i) => (
            <span key={id}>
              <button type="button" onClick={() => nav.go(`gast/bar/${id}`)} className="underline decoration-line underline-offset-4 hover:text-fg-2">
                {BAR[id].name}
              </button>
              {i < shut.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
      )}
      {paused.length > 0 && (
        <p className="px-5 pt-1.5 text-[0.875rem] text-fg-3">
          <span className="font-semibold">Vorübergehend zu: </span>
          {paused.map((id, i) => (
            <span key={id}>
              <button type="button" onClick={() => nav.go(`gast/bar/${id}`)} className="underline decoration-line underline-offset-4 hover:text-fg-2">
                {BAR[id].name}
              </button>
              {i < paused.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
      )}
    </>
  );
}

function LaterRow({ id }: { id: BarId }) {
  const nav = useNav();
  const st = useStatusText(id);
  return (
    <button type="button" onClick={() => nav.go(`gast/bar/${id}`)} className="flex w-full items-center gap-3 border-b border-line py-2.5 text-left last:border-0">
      <BarMark id={id} size={26} />
      <span className="flex-1 text-[1rem] font-semibold">{BAR[id].name}</span>
      <span className="nums text-[1rem] font-semibold text-fg">{st.main}</span>
      <span className="nums w-[86px] text-right text-[0.8125rem] text-fg-3">{st.sub}</span>
    </button>
  );
}

/* ---------- Variante 2: Nachtachse ---------- */

const AXIS_FROM = 18 * 60;
const AXIS_SPAN = 11 * 60; // 18:00 bis 05:00

function Achse({ match }: { match(id: BarId): boolean }) {
  const nav = useNav();
  const { overrides, now, signals, events } = useApp();
  const order = useOrder();
  const night = nightOf(now);
  const pos = (d: Date) => {
    const m = (d.getTime() - night.getTime()) / 60_000;
    return Math.max(0, Math.min(1, (m - AXIS_FROM) / AXIS_SPAN)) * 100;
  };
  const nowPct = pos(now);
  const ticks = [18, 20, 22, 24, 26, 28];
  return (
    <div className="px-5 pb-4 pt-4">
      <div className="relative">
        <div className="nums relative mb-2 h-4 text-[0.6875rem] font-semibold text-fg-3">
          {ticks.map((t) => (
            <span key={t} className={cx("absolute", t !== 18 && "-translate-x-1/2")} style={{ left: `${((t * 60 - AXIS_FROM) / AXIS_SPAN) * 100}%` }}>
              {String(t % 24).padStart(2, "0")}
            </span>
          ))}
        </div>
        <ul className="space-y-1">
          {order.map((id) => {
            const s = openState(BAR[id], overrides, now);
            const c = BAR[id];
            const span =
              s.kind === "open" ? { a: s.opened, b: s.closes } : s.kind === "later" ? { a: s.opens, b: s.closes } : null;
            const ks = c.kitchen ? sessionFor(c.kitchen, [], night) : null;
            const kSpan = ks && ks !== "closed" ? { a: ks.start, b: ks.end } : null;
            const evs = events.filter((e) => e.bars.includes(id) && nightOf(parse(e.starts)).getTime() === night.getTime());
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => nav.go(`gast/bar/${id}`)}
                  className={cx("block w-full rounded-lg py-2 text-left hover:bg-surface", !match(id) && "opacity-40")}
                >
                  <span className="flex items-baseline justify-between gap-2 pb-1.5">
                    <span className="flex items-center gap-2">
                      <BarMark id={id} size={20} />
                      <span className="display text-[1rem] font-semibold">{c.name}</span>
                      <Flags id={id} />
                    </span>
                    <AxisLabel id={id} />
                  </span>
                  <span className="relative block h-3.5 rounded-full bg-surface">
                    {span && (
                      <AxisBar id={id} left={pos(span.a)} right={pos(span.b)} nowPct={nowPct} lastRound={signals[id].lastRound && s.kind === "open"} />
                    )}
                    {kSpan && !signals[id].kitchenClosed && (
                      <span
                        className="absolute -bottom-1.5 h-[3px] rounded-full bg-fg-3"
                        style={{ left: `${pos(kSpan.a)}%`, width: `${pos(kSpan.b) - pos(kSpan.a)}%` }}
                        title="Küche"
                      />
                    )}
                    {evs.map((e) => (
                      <span
                        key={e.id}
                        className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ground bg-fg"
                        style={{ left: `${pos(parse(e.starts))}%` }}
                        title={e.title}
                      />
                    ))}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <span className="pointer-events-none absolute bottom-0 top-5 w-0.5 -translate-x-1/2 bg-lit" style={{ left: `${nowPct}%` }} aria-hidden>
          <span className="nums absolute -top-5 left-1/2 -translate-x-1/2 rounded-[3px] bg-lit px-1 text-[0.6875rem] font-bold text-on-lit">
            {hhmm(now)}
          </span>
        </span>
      </div>
      <p className="mt-3 flex items-center gap-4 text-[0.75rem] text-fg-3">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border-2 border-ground bg-fg" /> Event
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-[3px] w-4 rounded-full bg-fg-3" /> Küche
        </span>
      </p>
    </div>
  );
}

function AxisBar({ id, left, right, nowPct, lastRound }: { id: BarId; left: number; right: number; nowPct: number; lastRound: boolean }) {
  const c = useBarColor(id);
  const past = Math.max(0, Math.min(right, nowPct) - left);
  return (
    <>
      <span className="absolute inset-y-0 rounded-full" style={{ left: `${left}%`, width: `${right - left}%`, background: c }} />
      <span className="absolute inset-y-0 rounded-l-full bg-ground/55" style={{ left: `${left}%`, width: `${past}%` }} />
      {lastRound && (
        <span className="absolute inset-y-0 rounded-r-full bg-action" style={{ left: `${Math.max(left, right - 4.5)}%`, width: `${Math.min(4.5, right - left)}%` }} />
      )}
    </>
  );
}

function AxisLabel({ id }: { id: BarId }) {
  const st = useStatusText(id);
  return <span className={cx("nums text-[0.875rem] font-semibold", st.on ? "text-fg" : "text-fg-3")}>{st.main}</span>;
}

/* ---------- Variante 3: Fenster ---------- */

const HOUSES: { w: number; h: number; roof: "giebel" | "flach" | "stufe" }[] = [
  { w: 64, h: 150, roof: "giebel" },
  { w: 72, h: 128, roof: "flach" },
  { w: 62, h: 162, roof: "stufe" },
  { w: 70, h: 136, roof: "giebel" },
  { w: 64, h: 146, roof: "flach" },
];

function House({ id, x, w, h, roof, dim }: { id: BarId; x: number; w: number; h: number; roof: string; dim: boolean }) {
  const { overrides, now } = useApp();
  const s = openState(BAR[id], overrides, now);
  const c = useBarColor(id);
  const base = 188;
  const top = base - h;
  const lit = s.kind === "open";
  const soon = s.kind === "later";
  const roofPath =
    roof === "giebel"
      ? `M${x} ${top + 22} L${x + w / 2} ${top} L${x + w} ${top + 22}`
      : roof === "stufe"
        ? `M${x} ${top + 18} h8 v-8 h8 v-8 h${w - 32} v8 h8 v8 h8`
        : `M${x - 2} ${top + 8} h${w + 4}`;
  const body = roof === "giebel" ? top + 22 : roof === "stufe" ? top + 18 : top + 8;
  const cols = 2;
  const rows = 3;
  const winW = 12;
  const winH = 16;
  const gapX = (w - cols * winW) / (cols + 1);
  return (
    <g opacity={dim ? 0.35 : 1}>
      <path d={`${roofPath} V${base} H${x} Z`} fill="var(--surface-2)" stroke="var(--line)" strokeWidth="1.2" />
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, ci) => {
          const on = lit || (soon && r === rows - 1 && ci === 0);
          return (
            <rect
              key={`${r}${ci}`}
              x={x + gapX + ci * (winW + gapX)}
              y={body + 12 + r * (winH + 10)}
              width={winW}
              height={winH}
              rx="1.5"
              fill={on ? "var(--lit)" : "var(--ground)"}
              opacity={on && soon && !lit ? 0.5 : 1}
              stroke={on ? "none" : "var(--line)"}
            />
          );
        }),
      )}
      <path d={`M${x + w / 2 - 9} ${base} v-20 a9 9 0 0 1 18 0 v20`} fill={lit ? "var(--lit)" : "var(--ground)"} opacity={lit ? 0.85 : 1} stroke="var(--line)" />
      <line x1={x + w - 2} y1={base - 50} x2={x + w - 16} y2={base - 50} stroke="var(--fg-3)" strokeWidth="1.5" />
      <circle cx={x + w - 12} cy={base - 40} r="7" fill={c} stroke="var(--ground)" strokeWidth="1.5" />
    </g>
  );
}

function Fenster({ match }: { match(id: BarId): boolean }) {
  const nav = useNav();
  const order = useOrder();
  let x = 6;
  const placed = order.map((id, i) => {
    const h = HOUSES[i];
    const p = { id, x, ...h };
    x += h.w + 6;
    return p;
  });
  return (
    <div className="px-3 pb-2 pt-3">
      <svg viewBox="0 0 360 196" className="block w-full" aria-hidden>
        <line x1="0" y1="188.5" x2="360" y2="188.5" stroke="var(--line)" strokeWidth="1.5" />
        {placed.map((p) => (
          <House key={p.id} {...p} dim={!match(p.id)} />
        ))}
      </svg>
      <ul
        className="grid"
        style={{ paddingLeft: `${(6 / 360) * 100}%`, gridTemplateColumns: placed.map((p) => `minmax(0, ${p.w + 6}fr)`).join(" ") }}
      >
        {placed.map((p) => (
          <li key={p.id} className="min-w-0">
            <button type="button" onClick={() => nav.go(`gast/bar/${p.id}`)} className="block w-full pr-1 pt-1.5 text-left">
              <span className="display block text-[0.75rem] font-semibold leading-tight [overflow-wrap:anywhere] [hyphens:manual]" lang="de">
                {BAR[p.id].name}
              </span>
              <FensterTime id={p.id} />
            </button>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-1.5 px-2 pt-3">
        {order.map((id) => (
          <Flags key={id} id={id} />
        ))}
      </div>
    </div>
  );
}

function FensterTime({ id }: { id: BarId }) {
  const st = useStatusText(id);
  return <span className={cx("nums block text-[0.75rem] font-semibold", st.on ? "text-lit-fg" : "text-fg-3")}>{st.main}</span>;
}

/* ---------- Der ganze Screen ---------- */

export function Heute({ variant: forced }: { variant?: StartVariant }) {
  const app = useApp();
  const nav = useNav();
  const variant = forced ?? app.variant;
  const [filters, setFilters] = useState<Filter[]>([]);
  const match = useMatcher(filters);
  const night = nightOf(app.now).getTime();
  const tonight = app.events.filter((e) => nightOf(parse(e.starts)).getTime() === night);
  const upcoming = app.events.filter((e) => parse(e.starts) > app.now && nightOf(parse(e.starts)).getTime() !== night).slice(0, 2);
  const joint = app.events.find((e) => e.joint && parse(e.starts) > app.now && parse(e.starts).getTime() - app.now.getTime() < 14 * 86_400_000);
  const deals = app.deals.filter((d) => (app.adult || !d.alcoholic) && d.type !== "standing" && dealNow(d, app.now, app.dealLeft[d.id]).active);
  const late = app.now.getHours() >= 23 || app.now.getHours() < 6;

  return (
    <Screen
      tabs="gast"
      active="heute"
      header={
        <div className="flex h-14 items-center justify-between px-5">
          <Wordmark size={26} />
          <span className="nums text-[0.9375rem] font-semibold text-fg-2" title={dateLong(app.now)}>
            {["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"][weekday(app.now) - 1]} {hhmm(app.now)}
          </span>
        </div>
      }
    >
      <Summary />
      <div className="reihe flex gap-1.5 overflow-x-auto px-5 pt-3" role="group" aria-label="Filter">
        {FILTERS.map((f) => {
          const on = filters.includes(f.id);
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilters((x) => (on ? x.filter((y) => y !== f.id) : [...x, f.id]))}
              className={cx(
                "h-8 shrink-0 rounded-full px-3 text-[0.8125rem] font-semibold transition-colors duration-150",
                on ? "bg-fg text-ground" : "border border-line text-fg-2 hover:text-fg",
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {variant === "deckel" && <Deckel match={match} />}
      {variant === "achse" && <Achse match={match} />}
      {variant === "fenster" && <Fenster match={match} />}


      <SectionHead action="Alle Events" onAction={() => nav.go("gast/events")}>
        {tonight.length ? "Heute Abend" : "Als Nächstes"}
      </SectionHead>
      <div className="divide-y divide-line">
        {(tonight.length ? tonight : upcoming).map((e) => (
          <EventRow key={e.id} e={e} showDay={!tonight.length} />
        ))}
      </div>

      {joint && !tonight.includes(joint) && (
        <button type="button" onClick={() => nav.go(`gast/event/${joint.id}`)} className="mt-6 block w-full bg-band px-5 py-5 text-left text-on-band">
          <span className="display block text-[1.5rem] font-semibold leading-tight" style={{ fontVariationSettings: '"opsz" 40' }}>
            {joint.title}
          </span>
          <span className="nums mt-1 flex items-center gap-2 text-[0.9375rem]">
            {dateLong(parse(joint.starts))}, ab {hhmm(parse(joint.starts))}, {nBars(joint.bars.length)} <ArrowRight size={16} weight="bold" />
          </span>
          <span className="mt-3 flex gap-1.5">
            {joint.bars.map((b, i) => (
              <BarMark key={b} id={b} size={30} variant="stamp" rotate={i % 2 ? 8 : -6} />
            ))}
          </span>
        </button>
      )}

      {deals.length > 0 && (
        <>
          <SectionHead action="Alle Deals" onAction={() => nav.go("gast/deals")}>
            Läuft gerade
          </SectionHead>
          <ul className="divide-y divide-line">
            {deals.slice(0, 3).map((d) => {
              const st = dealNow(d, app.now, app.dealLeft[d.id]);
              return (
                <li key={d.id}>
                  <button type="button" onClick={() => nav.go("gast/deals")} className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-surface">
                    <BarMark id={d.bar} size={30} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.9375rem] font-semibold">{d.title}</span>
                      <span className="nums block text-[0.8125rem] text-fg-2">
                        {BAR[d.bar].name} · {st.when}
                      </span>
                    </span>
                    {st.left != null ? (
                      <Sticker tone="action" rotate={3}>
                        noch {st.left}
                      </Sticker>
                    ) : (
                      <Sticker tone={d.type === "restposten" ? "action" : "lit"} rotate={3}>
                        {d.type === "restposten" ? "Restposten" : "Happy Hour"}
                      </Sticker>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {late && (
        <button
          type="button"
          onClick={() => nav.go("gast/heimweg")}
          className="mx-5 mt-5 flex w-[calc(100%-2.5rem)] items-center gap-3 rounded-xl border border-line px-4 py-3 text-left hover:bg-surface"
        >
          <Train size={24} className="shrink-0 text-lit-fg" />
          <span className="min-w-0 flex-1">
            <span className="block text-[0.9375rem] font-semibold">Heimweg</span>
            <span className="nums block text-[0.8125rem] text-fg-2">
              Letzter Zug Freising {HOMEWARD.trains[0].times.at(-1)}, Landshut {HOMEWARD.trains[1].times.at(-1)}
            </span>
          </span>
          <CaretRight size={18} className="text-fg-3" />
        </button>
      )}
      {!late && (
        <button type="button" onClick={() => nav.go("gast/heimweg")} className="mt-6 flex w-full items-center gap-3 px-5 py-2 text-left text-fg-2 hover:text-fg">
          <Train size={20} /> <span className="text-[0.9375rem]">Heimweg: Züge und Taxi</span>
        </button>
      )}
      <Foot />
    </Screen>
  );
}
