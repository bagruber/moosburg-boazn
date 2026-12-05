import { Bell, BellRinging, Lifebuoy, MapPin, NavigationArrow, ShareNetwork, Stamp } from "@phosphor-icons/react";
import { useState } from "react";
import { BAR, BARS, LEVELS, PERKS, type BarId } from "@/data/demo";
import { sortByClosing, useApp, useBarNow } from "@/lib/store";
import { useNav } from "@/lib/nav";
import { dayLong, dayRanges, hhmm, nightOf, openState, parse, weekday } from "@/lib/zeit";
import { BarMark, Button, Row, Screen, SectionHead, cx, useBarColor } from "@/ui/kit";
import { DealCard, EventRow, FeatureList, Flags, Foot, useStatusText } from "./parts";

function BarRow({ id }: { id: BarId }) {
  const nav = useNav();
  const st = useStatusText(id);
  return (
    <Row
      onClick={() => nav.go(`gast/bar/${id}`)}
      left={<BarMark id={id} size={40} />}
      title={
        <span className="flex items-center gap-2">
          <span className="display text-[1.0625rem]">{BAR[id].name}</span>
          <Flags id={id} />
        </span>
      }
      sub={`${BAR[id].kind} · ${BAR[id].line}`}
      right={
        <span className="text-right">
          <span className={cx("nums block text-[0.9375rem] font-semibold", st.on ? "text-fg" : "text-fg-3")}>{st.main}</span>
          <span className="nums block text-[0.75rem] text-fg-3">{st.sub}</span>
        </span>
      }
    />
  );
}

function Tabs({ value }: { value: "liste" | "plan" }) {
  const nav = useNav();
  return (
    <div className="mx-5 mt-3 flex rounded-lg bg-surface p-1" role="tablist">
      {(
        [
          ["liste", "Liste", "gast/bars"],
          ["plan", "Plan", "gast/plan"],
        ] as const
      ).map(([id, l, to]) => (
        <button
          key={id}
          role="tab"
          aria-selected={value === id}
          type="button"
          onClick={() => nav.go(to)}
          className={cx("h-9 flex-1 rounded-md text-[0.875rem] font-semibold", value === id ? "bg-surface-2 text-fg" : "text-fg-3")}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Bars() {
  const { overrides, now } = useApp();
  const order = sortByClosing(
    BARS.map((b) => b.id),
    (id) => openState(BAR[id], overrides, now),
  );
  return (
    <Screen title="Alle Bars" back tabs="gast" active="mehr">
      <Tabs value="liste" />
      <div className="mt-2 divide-y divide-line">
        {order.map((id) => (
          <BarRow key={id} id={id} />
        ))}
      </div>
      <Foot />
    </Screen>
  );
}

/** Schematischer Plan der Altstadt. Bewusst nicht maßstäblich und ohne Ortung. */
export function Plan() {
  const nav = useNav();
  const { overrides, now } = useApp();
  return (
    <Screen title="Alle Bars" back tabs="gast" active="mehr">
      <Tabs value="plan" />
      <div className="relative mx-5 mt-4 aspect-[4/5] overflow-hidden rounded-xl border border-line bg-surface">
        {/* Straßenzüge nach OpenStreetMap, begradigt und gestreckt: Die Bars
            liegen in Wirklichkeit auf 300 Metern. */}
        <svg viewBox="0 0 100 125" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M92 -2 C 90 30, 88 60, 86 88 S 72 114, 62 128" stroke="var(--surface-2)" strokeWidth="3.5" fill="none" />
          <text x="95.5" y="18" transform="rotate(90 95.5 18)" fill="var(--fg-3)" style={{ fontSize: 3.4, fontStyle: "italic", fontFamily: "var(--font-display)" }}>
            Mühlbach
          </text>
          <g stroke="var(--line)" strokeWidth="1.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 30 L56 27" />
            <path d="M24 58 L58 90" />
            <path d="M56 27 L58 52 L60 76 L58 90" />
            <path d="M58 90 L66 128" />
            <path d="M56 27 L54 -2" />
            <path d="M12 58 L2 46" />
          </g>
          <rect x="12" y="14" width="12" height="46" rx="1.5" fill="none" stroke="var(--fg-3)" strokeWidth="0.6" strokeDasharray="1.2 1.2" />
          <text x="18" y="65.5" textAnchor="middle" fill="var(--fg-3)" style={{ fontSize: 3, fontFamily: "var(--font-sans)" }}>
            Stadtplatz
          </text>
          <g fill="var(--fg-3)" style={{ fontSize: 2.4, fontFamily: "var(--font-sans)" }}>
            <text x="44" y="26.4" transform="rotate(-5.4 44 26.4)">Herrnstraße</text>
            <text x="30.5" y="62.3" transform="rotate(43.3 30.5 62.3)">Weingraben</text>
            <text x="54.6" y="39" transform="rotate(85 54.6 39)">Auf dem Gries</text>
            <text x="60.2" y="109.5" transform="rotate(78 60.2 109.5)">Landshuter Str.</text>
            <text x="1" y="40">zum</text>
            <text x="1" y="43">Bahnhof</text>
          </g>
        </svg>
        {BARS.map((b) => {
          const s = openState(b, overrides, now);
          const open = s.kind === "open";
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => nav.go(`gast/bar/${b.id}`)}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{ left: `${b.plan.x}%`, top: `${b.plan.y}%` }}
            >
              <span className={cx("rounded-full p-[3px]", open ? "bg-lit" : "bg-surface-2")}>
                <BarMark id={b.id} size={34} style={{ opacity: open ? 1 : 0.5 }} />
              </span>
              <span className="mt-1 whitespace-nowrap rounded-[3px] bg-ground/90 px-1.5 py-0.5 text-[0.75rem] font-semibold">
                {b.name}
                <PlanTime id={b.id} />
              </span>
            </button>
          );
        })}
      </div>
      <p className="px-5 pt-3 text-[0.8125rem] leading-relaxed text-fg-3">
        Schematisch, nicht maßstäblich. Der Plan kennt deinen Standort nicht und fragt auch nicht danach. „Route“ in einer Bar übergibt an die Karten-App
        deines Handys.
      </p>
      <Foot />
    </Screen>
  );
}

function PlanTime({ id }: { id: BarId }) {
  const st = useStatusText(id);
  return <span className={cx("nums ml-1.5", st.on ? "text-lit-fg" : "text-fg-3")}>{st.main}</span>;
}

export function BarDetail({ id }: { id: BarId }) {
  const nav = useNav();
  const app = useApp();
  const bar = BAR[id];
  const c = useBarColor(id);
  const { state, kitchen } = useBarNow(id);
  const st = useStatusText(id);
  const [fav, setFav] = useState(id === "hirsch");
  const today = weekday(nightOf(app.now));
  const evs = app.events.filter((e) => e.bars.includes(id) && parse(e.starts) > new Date(app.now.getTime() - 4 * 3600_000)).slice(0, 4);
  const deals = app.deals.filter((d) => d.bar === id && (app.adult || !d.alcoholic));
  const lost = app.lost.filter((l) => l.bar === id);
  const stamped = app.stamps.includes(id);
  const level = [...LEVELS].reverse().find((l) => app.points >= l.from)!;
  const perks = PERKS.filter((p) => p.bar === id);

  return (
    <Screen
      title=""
      back
      tabs="gast"
      active="heute"
      right={
        <button
          type="button"
          onClick={() => setFav(!fav)}
          aria-pressed={fav}
          className={cx("mr-1 flex h-10 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-semibold", fav ? "bg-lit text-on-lit" : "border border-line text-fg-2")}
        >
          {fav ? <BellRinging size={16} weight="fill" /> : <Bell size={16} />} {fav ? "Lieblingsbar" : "Merken"}
        </button>
      }
    >
      <div className="relative px-5 pb-5 pt-1">
        <BarMark id={id} variant="stamp" size={112} rotate={-8} className="absolute right-4 top-0" />
        <h1 className="display mt-1 max-w-[230px] text-[2.5rem] font-semibold leading-[1.02]" style={{ fontVariationSettings: '"opsz" 60' }}>
          {bar.name}
        </h1>
        <p className="mt-2 max-w-[240px] text-[0.9375rem] text-fg-2">
          <span className="font-semibold" style={{ color: c }}>
            {bar.kind}
          </span>{" "}
          · {bar.line}
        </p>
      </div>

      <div className="mx-5 rounded-xl bg-surface p-4">
        <div className="flex items-baseline justify-between gap-3">
          <span className={cx("nums display text-[1.75rem] font-semibold leading-none", st.on ? "text-fg" : "text-fg-2")}>
            {state.kind === "open" ? `Offen ${st.main}` : st.main.charAt(0).toUpperCase() + st.main.slice(1)}
          </span>
          <span className="nums text-[0.875rem] text-fg-2">{st.sub}</span>
        </div>
        {(state.kind === "open" || state.kind === "later") && state.note && <p className="mt-2 text-[0.875rem] text-lit-fg">{state.note}</p>}
        <Flags id={id} className="mt-3" />
        {kitchen && (
          <p className="nums mt-3 text-[0.875rem] text-fg-2">
            Küche {kitchen.open && kitchen.until ? `offen bis ${hhmm(kitchen.until)}` : "heute zu oder schon geschlossen"}
          </p>
        )}
      </div>

      <div className="flex gap-2 px-5 pt-4">
        <Button icon={NavigationArrow} className="flex-1">
          Route
        </Button>
        <Button icon={ShareNetwork} className="flex-1">
          Teilen
        </Button>
      </div>

      <p className="px-5 pt-5 text-[0.9375rem] leading-relaxed text-fg-2" style={{ maxWidth: "65ch" }}>
        {bar.description}
      </p>

      {!bar.paused && (
        <>
          <SectionHead>Zeiten</SectionHead>
          <table className="nums mx-5 w-[calc(100%-2.5rem)] text-[0.9375rem]">
            <tbody>
              {[1, 2, 3, 4, 5, 6, 7].map((d) => {
                const h = bar.hours.find((x) => x.day === d);
                const on = d === today;
                return (
                  <tr key={d} className={cx(on ? "text-fg" : "text-fg-2")}>
                    <th scope="row" className={cx("py-1.5 text-left font-semibold", on && "text-lit-fg")}>
                      {dayLong(d)}
                      {d === bar.quietDay && <span className="ml-2 text-[0.75rem] font-semibold text-fg-3">ruhiger Tag, +5 Punkte</span>}
                    </th>
                    <td className={cx("py-1.5 text-right", on && "font-semibold")}>{h ? `${h.opens}–${h.closes}` : "zu"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </>
      )}
      {bar.kitchen && (
        <p className="nums px-5 pt-2 text-[0.875rem] text-fg-3">
          Küche {bar.kitchen[0].opens}–{bar.kitchen[0].closes}, {dayRanges(bar.kitchen.map((k) => k.day))}
        </p>
      )}

      {bar.features.length > 0 && (
        <>
          <SectionHead>Ausstattung</SectionHead>
          <FeatureList id={id} />
        </>
      )}

      {evs.length > 0 && (
        <>
          <SectionHead>Kommt hier</SectionHead>
          <div className="divide-y divide-line">
            {evs.map((e) => (
              <EventRow key={e.id} e={e} showDay />
            ))}
          </div>
        </>
      )}

      {deals.length > 0 && (
        <>
          <SectionHead>Deals</SectionHead>
          <div className="space-y-3 px-5">
            {deals.map((d) => (
              <DealCard key={d.id} d={d} />
            ))}
          </div>
        </>
      )}

      <SectionHead action="Zum Pass" onAction={() => nav.go("gast/pass")}>
        Dein Stand hier
      </SectionHead>
      <div className="mx-5 flex items-center gap-4 rounded-xl border border-line p-4">
        <BarMark id={id} variant={stamped ? "stamp" : "slot"} size={64} rotate={stamped ? -6 : 0} />
        <p className="text-[0.9375rem] leading-snug text-fg-2">
          {stamped ? (
            <>
              Diese Saison <span className="font-semibold text-fg">gestempelt</span>. Jeder weitere Besuch: +10 Punkte.
            </>
          ) : (
            <>
              Noch kein Stempel. Der erste Besuch hier bringt <span className="font-semibold text-fg">+25 Punkte</span>.
            </>
          )}
        </p>
      </div>
      <ul className="mt-3 space-y-2 px-5">
        {perks.map((p) => {
          const has = level.id >= p.level;
          return (
            <li key={p.text} className={cx("flex items-start gap-3 text-[0.9375rem]", has ? "text-fg" : "text-fg-3")}>
              <Stamp size={18} weight={has ? "fill" : "regular"} className={cx("mt-0.5 shrink-0", has && "text-lit-fg")} />
              <span>
                {p.text}
                <span className="block text-[0.75rem] text-fg-3">ab „{LEVELS[p.level - 1].name}“{has ? ", hast du" : ""}</span>
              </span>
            </li>
          );
        })}
      </ul>

      {bar.luisa && (
        <button type="button" onClick={() => nav.go("gast/awareness")} className="mx-5 mt-6 flex w-[calc(100%-2.5rem)] items-start gap-3 rounded-xl bg-surface p-4 text-left">
          <Lifebuoy size={22} className="mt-0.5 shrink-0 text-lit-fg" />
          <span className="text-[0.9375rem] leading-snug text-fg-2">
            <span className="font-semibold text-fg">Macht mit bei „Ist Luisa hier?“</span>
            <br />
            Wer sich unwohl fühlt, fragt an der Theke nach Luisa und bekommt diskret Hilfe.
          </span>
        </button>
      )}

      {lost.length > 0 && (
        <>
          <SectionHead action="Alle Fundsachen" onAction={() => nav.go("gast/fundsachen")}>
            Liegen geblieben
          </SectionHead>
          {lost.map((l) => (
            <Row key={l.id} title={l.what} sub={`${l.when}, ${l.kept}`} />
          ))}
        </>
      )}

      <SectionHead>Adresse</SectionHead>
      <p className="flex items-start gap-2 px-5 text-[0.9375rem] text-fg-2">
        <MapPin size={20} className="mt-0.5 shrink-0 text-fg" />
        <span>
          {bar.address}, Moosburg a. d. Isar
          <span className="block text-fg-3">{bar.walk}</span>
        </span>
      </p>
      <Foot />
    </Screen>
  );
}
