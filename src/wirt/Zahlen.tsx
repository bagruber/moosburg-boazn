import { Info, ShieldCheck } from "@phosphor-icons/react";
import { useState } from "react";
import { BAR, LEVELS, PERKS, STATS } from "@/data/demo";
import { useApp } from "@/lib/store";
import { dateShort, dayLong, dayShort, nightOf } from "@/lib/zeit";
import { Button, SectionHead, cx } from "@/ui/kit";
import { Chip, Note, WirtScreen, inputCls, useSnack } from "./parts";

/** Besuche je Wochentag: eine Reihe, eine Farbe, Wert nur am höchsten Balken
 *  und beim Zeigen oder Antippen. Darunter dieselben Zahlen als Tabelle. */
function WeekdayBars() {
  const values = STATS.visitsByWeekday;
  const max = Math.max(...values);
  const [hover, setHover] = useState<number | null>(null);
  const shown = hover ?? values.indexOf(max);
  return (
    <figure className="mx-4 rounded-xl border border-line bg-surface p-4">
      <figcaption className="text-[0.9375rem] font-semibold">Besuche je Wochentag, {STATS.month}</figcaption>
      <div className="relative mt-4 flex h-[150px] items-end gap-2 border-b border-line" onMouseLeave={() => setHover(null)}>
        {values.map((v, i) => (
          <button
            key={i}
            type="button"
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            aria-label={`${dayLong(i + 1)}: ${v === 0 ? "geschlossen" : `${v} Besuche`}`}
            className="relative flex h-full flex-1 flex-col items-center justify-end"
          >
            {v > 0 && i === shown && (
              <span className="nums absolute text-[0.8125rem] font-semibold text-fg" style={{ bottom: `calc(${(v / max) * 100}% + 4px)` }}>
                {v}
              </span>
            )}
            {v > 0 ? (
              <span
                className={cx("w-full max-w-[30px] rounded-t-[4px] transition-opacity duration-150", hover !== null && hover !== i ? "opacity-55" : "")}
                style={{ height: `${(v / max) * 100}%`, background: "var(--lit)" }}
              />
            ) : (
              <span className="pb-1 text-[0.75rem] text-fg-3">zu</span>
            )}
          </button>
        ))}
      </div>
      <div className="mt-1.5 flex gap-2" aria-hidden>
        {values.map((_, i) => (
          <span key={i} className="flex-1 text-center text-[0.75rem] font-semibold text-fg-3">
            {dayShort(i + 1)}
          </span>
        ))}
      </div>
      <table className="sr-only">
        <caption>Besuche je Wochentag, {STATS.month}</caption>
        <tbody>
          {values.map((v, i) => (
            <tr key={i}>
              <th scope="row">{dayLong(i + 1)}</th>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

export function Zahlen() {
  const { myBar, events, now } = useApp();
  const pct = Math.round(STATS.elsewhereShare * 100);
  const upcoming = events.filter((e) => e.bars.includes(myBar) && new Date(e.starts) >= nightOf(now)).slice(0, 4);
  const maxInterest = Math.max(1, ...upcoming.map((e) => e.interest));
  return (
    <WirtScreen active="zahlen">
      <p className="display px-5 pt-6 text-[1.625rem] font-semibold leading-snug" style={{ fontVariationSettings: '"opsz" 36' }}>
        <span className="nums text-lit-fg">{pct} Prozent</span> eurer Gäste waren im {STATS.month} auch in einer anderen Bar.
      </p>
      <p className="px-5 pt-2 text-[0.9375rem] leading-snug text-fg-2">
        Das ist die Zahl, um die es geht: Wer bei euch war, geht auch zu den anderen, und umgekehrt.
      </p>

      <SectionHead>Wann sie kommen</SectionHead>
      <WeekdayBars />

      <dl className="mx-4 mt-2.5 overflow-hidden rounded-xl border border-line bg-surface">
        {[
          ["Zum ersten Mal bei euch", `${Math.round(STATS.newShare * 100)} %`],
          ["Besuche im " + STATS.month, String(STATS.visits)],
          ["Verschiedene Gäste", String(STATS.guests)],
        ].map(([k, v], i) => (
          <div key={k} className={cx("flex items-baseline justify-between px-4 py-3", i > 0 && "border-t border-line")}>
            <dt className="text-[0.9375rem] text-fg-2">{k}</dt>
            <dd className="nums text-[1.0625rem] font-bold">{v}</dd>
          </div>
        ))}
      </dl>

      <SectionHead>Wer kommen will</SectionHead>
      {upcoming.length === 0 ? (
        <p className="mx-4 rounded-xl border border-dashed border-line p-4 text-[0.9375rem] text-fg-3">Keine kommenden Events.</p>
      ) : (
        <ul className="mx-4 overflow-hidden rounded-xl border border-line bg-surface">
          {upcoming.map((e, i) => (
            <li key={e.id} className={cx("px-4 py-3", i > 0 && "border-t border-line")}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="min-w-0 truncate font-semibold">{e.title}</span>
                <span className="nums shrink-0 text-[0.9375rem] font-bold">{e.interest}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-3">
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                  <span className="block h-full rounded-full" style={{ width: `${(e.interest / maxInterest) * 100}%`, background: "var(--lit)" }} />
                </span>
                <span className="nums w-[92px] shrink-0 text-right text-[0.75rem] text-fg-3">{dateShort(new Date(e.starts)).replace(/ \S+$/, "")}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="px-5 pt-2 text-[0.8125rem] text-fg-3">„Ich komm“ ist anonym. Ihr seht die Zahl, nicht die Leute.</p>

      <Note icon={<ShieldCheck size={18} />} className="mt-3">
        Nur Summen. Wer wann da war, seht ihr nie, und unter fünf Personen zeigen wir gar nichts, sonst ließe sich der Einzelne herauslesen.
      </Note>
      <div className="h-6" />
    </WirtScreen>
  );
}

const SUGGESTIONS = [
  "Thekenplatz reservieren",
  "Wunschlied beim DJ",
  "Vorverkauf 48 Stunden früher",
  "Alkoholfreies aufs Haus, monatlich",
  "Name an der Stammgast-Tafel",
  "Dartscheibe vorab buchen",
  "Garderobe umsonst",
];

export function Perks() {
  const { myBar } = useApp();
  const bar = BAR[myBar];
  const [texts, setTexts] = useState<Record<number, string>>(() =>
    Object.fromEntries(LEVELS.map((l) => [l.id, PERKS.filter((p) => p.bar === myBar && p.level === l.id).map((p) => p.text).join("\n")])),
  );
  const [sel, setSel] = useState(2);
  const snack = useSnack();
  const add = (s: string) =>
    setTexts((t) => ({ ...t, [sel]: t[sel] ? (t[sel].includes(s) ? t[sel] : `${t[sel]}\n${s}`) : s }));

  return (
    <WirtScreen title="Was ein Level bringt" active="zahlen">
      <p className="px-5 pt-4 text-[0.9375rem] leading-snug text-fg-2">
        Das Level gilt in allen Bars. Was es bei {bar.name === "Zum Krug" ? "euch im Krug" : `euch in der ${bar.name}`} bringt, legt ihr hier fest.
      </p>
      <ul className="mx-4 mt-4 space-y-2.5">
        {LEVELS.map((l) => (
          <li key={l.id}>
            <div
              className={cx("rounded-xl border bg-surface p-3.5 transition-colors duration-150", sel === l.id ? "border-lit" : "border-line")}
              onFocusCapture={() => setSel(l.id)}
            >
              <button type="button" onClick={() => setSel(l.id)} className="flex w-full items-baseline justify-between text-left">
                <span className="display text-[1.125rem] font-semibold">{l.name}</span>
                <span className="nums text-[0.8125rem] text-fg-3">ab {l.from} Punkten</span>
              </button>
              <textarea
                aria-label={`Vorteile ab Level ${l.name}`}
                value={texts[l.id]}
                onChange={(e) => setTexts((t) => ({ ...t, [l.id]: e.target.value }))}
                placeholder={l.id === 1 ? "z. B. ein Willkommen an der Theke" : "Noch nichts. Vorschlag antippen oder selbst schreiben."}
                className={cx(inputCls, "mt-2 h-auto min-h-[68px] resize-none py-2 text-[0.9375rem] leading-snug")}
                rows={Math.max(2, (texts[l.id] || "").split("\n").length)}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="px-5 pt-4 text-[0.875rem] font-semibold text-fg-2">
        Vorschläge für „{LEVELS.find((l) => l.id === sel)!.name}“
      </p>
      <div className="flex flex-wrap gap-1.5 px-5 pt-2">
        {SUGGESTIONS.map((s) => (
          <Chip key={s} onClick={() => add(s)} className="h-9 px-3 text-[0.8125rem]">
            + {s}
          </Chip>
        ))}
      </div>
      <Note icon={<Info size={18} />} className="mt-3">
        Ihr legt selbst fest, was es gibt, und tragt die Kosten selbst. Es gibt keine gemeinsame Kasse und keine abgesprochenen Preise. Freigetränke mit
        Alkohol sind nicht vorgesehen. Die Level-Namen sind Arbeitstitel.
      </Note>
      <div className="px-4 pt-2">
        <Button tone="lit" size="lg" className="w-full" onClick={() => snack.show("Gespeichert. Gäste sehen es ab sofort im Pass.")}>
          Speichern
        </Button>
      </div>
      <div className="h-6" />
      {snack.el}
    </WirtScreen>
  );
}
