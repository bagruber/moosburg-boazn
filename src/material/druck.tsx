// Gedrucktes: Aushang, Monatsprogramm, Plakat der Kneipennacht, Türaufkleber.
// Alles auf Creme, Kanon bei Tag. Maße in CSS-Pixeln bei 96 dpi (A4 = 794 × 1123).

import { Stamp } from "@phosphor-icons/react";
import { BAR, EVENTS, OVERRIDES, type BarId } from "@/data/demo";
import { BarMark, FakeQR, Stripe, Wordmark, nBars } from "@/ui/kit";
import { dateLong, dayShort, hhmm, weekday } from "@/lib/zeit";
import { ALL, CREAM, GOLD_200, INK, RED_500, TIEFROT, Fine, Label, Sheet, StripeBit, day, hour, night, useName } from "./parts";

const opsz = (n: number) => ({ fontVariationSettings: `"opsz" ${n}` });

/* ---------- A4-Aushang für ein Event ---------- */

export function A4Event() {
  const e = EVENTS.find((x) => x.id === "isarblech")!;
  const start = new Date(e.starts);
  const bar = BAR.hirsch;
  const longer = OVERRIDES.find((o) => o.bar === "hirsch" && o.date === "2026-12-04")?.closes;
  const [weekdayName, date] = dateLong(start).split(", ");
  return (
    <Sheet w={794} h={1123} className="flex flex-col">
      <Stripe />
      <div className="relative flex-1 px-14 pt-12">
        <div className="flex items-baseline gap-3">
          <span className="display text-[30px] font-semibold" style={opsz(36)}>
            {bar.name}
          </span>
          <span className="text-[17px] text-fg-2">
            {bar.kind} · {bar.address}
          </span>
        </div>

        <BarMark id="hirsch" variant="stamp" size={214} rotate={-9} color={day("hirsch")} className="absolute right-12 top-10" />

        <div className="mt-[150px]">
          <p className="display text-[34px] font-medium leading-none text-fg-2" style={opsz(40)}>
            {weekdayName}
          </p>
          <p className="display nums mt-2 text-[66px] font-semibold leading-none" style={opsz(60)}>
            {date}
          </p>
          <p className="nums mt-4 text-[24px] font-semibold">Beginn {hour(hhmm(start))} Uhr</p>
        </div>

        <h1
          className="display mt-12 text-[158px] font-bold leading-[0.86] tracking-[-0.025em]"
          style={{ ...opsz(60), color: day("hirsch") }}
        >
          {e.title}
        </h1>
        <p className="mt-6 max-w-[540px] text-[25px] leading-snug text-fg-2">{e.text}</p>

        {longer && (
          <Label bg={RED_500} fg={CREAM} size={24} rotate={-4} className="absolute right-16 top-[360px]">
            Heute länger bis {hour(longer)} Uhr
          </Label>
        )}
      </div>

      <div className="flex items-center gap-10 px-14 py-9" style={{ background: day("hirsch"), color: CREAM }}>
        <div className="flex-1">
          <p className="display text-[32px] font-semibold leading-tight" style={opsz(36)}>
            Alle Termine der fünf Bars, und wer gerade offen hat
          </p>
          <p className="mt-3 text-[18px] leading-snug" style={{ color: GOLD_200 }}>
            Kamera drauf. Keine App aus dem Store nötig.
          </p>
        </div>
        <FakeQR seed="aushang-isarblech" size={176} bg={CREAM} fg={INK} />
      </div>

      <div className="flex items-center justify-between px-14 pb-6 pt-7">
        <div>
          <Wordmark size={32} />
          <Fine className="mt-2 text-fg-3" />
        </div>
        <div className="flex items-center gap-1.5">
          {ALL.map((id, i) => (
            <BarMark key={id} id={id} variant="stamp" size={52} rotate={[-8, 6, -3, 9, -5][i]} color={day(id)} />
          ))}
        </div>
      </div>
    </Sheet>
  );
}

/* ---------- A4-Monatsprogramm einer analogen Bar ---------- */

interface Entry {
  date: Date;
  title: string;
  text: string;
  joint?: boolean;
}

// Ergänzungen nur für dieses Blatt, ebenso erfunden wie die übrigen Daten.
// Kurztexte fürs Blatt, wo der Event-Text für die App geschrieben ist.
const BLATT_TEXT: Record<string, string> = {
  dart: "Doppel-K.o., Anmeldung bis 20:15 an der Theke.",
};

const BLATT_EXTRA: Entry[] = [
  { date: new Date("2026-12-10T20:00"), title: "Offener Dartabend", text: "Scheibe frei für alle, Pfeile liegen bereit." },
  { date: new Date("2026-12-17T20:30"), title: "Kickerturnier", text: "Zweierteams, ausgelost an der Theke." },
  { date: new Date("2026-12-19T20:00"), title: "Offene Bühne", text: "Wer spielen will, trägt sich an der Theke ein." },
  { date: new Date("2026-12-26T20:00"), title: "Stefanitag", text: "Wer Weihnachten überstanden hat, kommt vorbei." },
];

export function A4Monat() {
  const bar = BAR.larifari;
  const c = day("larifari");
  const entries: Entry[] = [
    ...EVENTS.filter((e) => e.bars.includes("larifari") && e.starts.startsWith("2026-12")).map((e) => ({
      date: new Date(e.starts),
      title: e.title,
      text: e.joint ? `Gemeinsam, ${nBars(e.bars.length)}.` : (BLATT_TEXT[e.id] ?? e.text),
      joint: e.joint,
    })),
    ...BLATT_EXTRA,
  ].sort((a, b) => a.date.getTime() - b.date.getTime());

  return (
    <Sheet w={794} h={1123} className="flex flex-col">
      <Stripe />
      <div className="relative px-14 pt-12">
        <h1 className="display text-[70px] font-bold leading-[0.9] tracking-[-0.02em]" style={opsz(60)}>
          {bar.name}
        </h1>
        <p className="display mt-2 text-[36px] font-medium leading-none" style={{ ...opsz(48), color: c }}>
          Dezember
        </p>
        <BarMark id="larifari" variant="stamp" size={160} rotate={8} color={c} className="absolute right-14 top-7" />
        <Label fg={INK} border={INK} size={20} rotate={-6} className="absolute right-[176px] top-[128px] bg-[#faf7f2]">
          Nur Bares
        </Label>

        <dl className="nums mt-8 grid grid-cols-5 border-y border-line text-[17px]">
          {[
            ["Mittwoch", "18–1 Uhr"],
            ["Donnerstag", "18–3 Uhr"],
            ["Freitag", "20–3 Uhr"],
            ["Samstag", "20–5 Uhr"],
            ["So bis Di", "zu"],
          ].map(([d, t], i) => (
            <div key={d} className={i ? "border-l border-line py-3 pl-5" : "py-3"}>
              <dt className="text-fg-2">{d}</dt>
              <dd className="mt-0.5 text-[21px] font-semibold">{t}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ol className="flex-1 px-14 pt-2">
        {entries.map((e) => (
          <li key={e.title + e.date.toISOString()} className="flex items-center gap-6 border-b border-dashed border-line py-[9px]">
            <span className="nums flex w-[92px] shrink-0 items-baseline gap-2">
              <span className="display text-[32px] font-semibold leading-none" style={{ ...opsz(40), color: c }}>
                {e.date.getDate()}.
              </span>
              <span className="text-[15px] font-semibold text-fg-2">{dayShort(weekday(e.date))}</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="display flex items-center gap-3 text-[23px] font-semibold leading-tight" style={opsz(32)}>
                {e.title}
                {e.joint && (
                  <Label bg={TIEFROT} fg={CREAM} size={13} rotate={-3}>
                    gemeinsam
                  </Label>
                )}
              </span>
              <span className="mt-0.5 block text-[15px] text-fg-2">{e.text}</span>
            </span>
            <span className="nums shrink-0 text-[21px] font-semibold">{hhmm(e.date)}</span>
          </li>
        ))}
      </ol>

      <div className="flex items-end justify-between gap-8 px-14 pb-9 pt-5">
        <div className="max-w-[420px] space-y-2 text-[16px] leading-snug text-fg-2">
          <p>Dartscheibe vorab reservieren? Einfach an der Theke fragen.</p>
          <p>Stempel für den Pass gibt's an der Theke, auch auf Papier.</p>
          <div className="pt-3">
            <Wordmark size={26} />
            <Fine className="mt-1.5 text-fg-3" />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <p className="max-w-[130px] text-right text-[14px] leading-snug text-fg-2">Was die anderen heute machen</p>
          <FakeQR seed="larifari-monat" size={118} />
        </div>
      </div>
    </Sheet>
  );
}

/* ---------- Plakat Kneipennacht ---------- */

const ACTS: Partial<Record<BarId, string>> = {
  hirsch: "Isarblech, zweites Set um 23 Uhr",
  larifari: "Rallye-Station: Dart auf die Zwanzig",
  corner: "Stubnmusi in der Gaststube",
  mog: "Plattenabend mit DJ Mira",
};

/** Wer bei der Kneipennacht mitmacht. Das MOOSI pausiert gerade. */
const DABEI = EVENTS.find((x) => x.id === "kneipennacht")!.bars;

const RALLYE = [
  "Eine Frage zur Hausgeschichte",
  "Ein Kickertor gegen die Bedienung",
  "Ein Lied auf der Jukebox erraten",
  "Ein Foto mit dem Stempel",
];

function Wristband() {
  return (
    <div
      className="absolute -right-[150px] top-[24px] flex h-[58px] w-[560px] items-center gap-3 rounded-full pl-10 shadow-[0_8px_22px_rgb(0_0_0/0.4)]"
      style={{ background: CREAM, transform: "rotate(24deg)" }}
      aria-hidden
    >
      <span className="nums text-[15px] font-bold tracking-[0.02em]" style={{ color: TIEFROT }}>
        Kneipennacht · 12. Dezember
      </span>
      <span className="flex gap-1">
        {DABEI.map((id) => (
          <span key={id} className="h-4 w-4 rounded-[2px]" style={{ background: day(id) }} />
        ))}
      </span>
      <span className="ml-1 h-3 w-3 rounded-full border-2" style={{ borderColor: TIEFROT }} />
    </div>
  );
}

export function A4Kneipennacht() {
  const e = EVENTS.find((x) => x.id === "kneipennacht")!;
  const start = new Date(e.starts);
  return (
    <div
      data-theme="tiefrot"
      className="relative flex flex-col overflow-hidden shadow-[0_18px_50px_rgb(0_0_0/0.45)]"
      style={{ width: 794, height: 1123, background: TIEFROT, color: CREAM }}
    >
      <Stripe />
      <Wristband />
      <div className="px-14 pt-11">
        <Wordmark size={28} />
        <h1 className="display mt-9 text-[112px] font-bold leading-[0.86] tracking-[-0.025em]" style={opsz(60)}>
          Kneipennacht
        </h1>
        <p className="display mt-2 text-[60px] font-medium leading-none" style={{ ...opsz(60), color: GOLD_200 }}>
          im Advent
        </p>
        <p className="nums mt-6 text-[27px] font-semibold">
          {dateLong(start).replace(",", "")} · ab {hour(hhmm(start))} Uhr
        </p>
        <p className="mt-1.5 text-[19px]" style={{ color: GOLD_200 }}>
          Ein Bändchen für alle vier, an jeder Theke.
        </p>
      </div>

      <ul className="mt-7 px-14">
        {DABEI.map((id, i) => (
          <li key={id} className="flex items-center gap-5 border-t py-[6px]" style={{ borderColor: "rgb(250 247 242 / 0.22)" }}>
            <BarMark id={id} variant="stamp" size={58} rotate={[-9, 7, -4, 10, -6][i]} color={night(id)} />
            <span className="display w-[200px] shrink-0 text-[27px] font-semibold" style={opsz(32)}>
              {BAR[id].name}
            </span>
            <span className="text-[18px] leading-snug" style={{ color: GOLD_200 }}>
              {ACTS[id]}
            </span>
          </li>
        ))}
      </ul>

      <div className="mx-14 mt-6 flex gap-7">
      <div className="flex-1 rounded-[6px] border px-6 py-5" style={{ borderColor: "rgb(232 213 163 / 0.6)" }}>
        <p className="display text-[28px] font-semibold" style={opsz(32)}>
          Die Rallye
        </p>
        <p className="mt-1 text-[17px]" style={{ color: GOLD_200 }}>
          Eine Aufgabe pro Bar. Keine davon hat mit Trinken zu tun.
        </p>
        <ol className="nums mt-3 space-y-1.5 text-[16px]">
          {RALLYE.map((r, i) => (
            <li key={r} className="flex gap-2.5">
              <span className="font-bold" style={{ color: GOLD_200 }}>
                {i + 1}
              </span>
              {r}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[16px] font-semibold">Wer alle vier schafft, bekommt den Pin.</p>
      </div>
      <div className="flex w-[170px] shrink-0 flex-col justify-end">
        <FakeQR seed="kneipennacht" size={150} bg={CREAM} fg={TIEFROT} />
        <p className="display mt-3 text-[19px] font-semibold leading-tight" style={opsz(32)}>
          Programm und wer gerade offen hat
        </p>
      </div>
      </div>

      <div className="mt-auto px-14 pb-8">
        <Fine style={{ color: "rgb(250 247 242 / 0.7)" }} />
      </div>
    </div>
  );
}

/* ---------- Türaufkleber ---------- */

export function Tuer() {
  const name = useName();
  return (
    <div className="relative grid place-items-center overflow-hidden" style={{ width: 500, height: 500, background: "#2f2a26" }}>
      <div
        data-theme="tag"
        className="relative grid h-[400px] w-[400px] place-items-center rounded-full shadow-[0_10px_26px_rgb(0_0_0/0.5)]"
        style={{ background: "#fffdf8", color: INK, transform: "rotate(-6deg)" }}
      >
        <div className="relative grid h-[376px] w-[376px] place-items-center rounded-full" style={{ background: CREAM }}>
          <svg viewBox="0 0 376 376" className="absolute inset-0" aria-hidden>
            <defs>
              <path id="tuer-ring" d="M188,188 m-150,0 a150,150 0 1,1 300,0 a150,150 0 1,1 -300,0" />
            </defs>
            <circle cx="188" cy="188" r="178" fill="none" stroke={INK} strokeWidth="5" />
            <circle cx="188" cy="188" r="124" fill="none" stroke={INK} strokeWidth="1.6" />
            <text fill={INK} style={{ fontFamily: "var(--font-sans)", fontSize: 26, fontWeight: 700 }}>
              <textPath href="#tuer-ring" textLength={2 * Math.PI * 150 - 6} lengthAdjust="spacing">
                {`Hier wird gestempelt · ${name}-Pass gilt hier · `}
              </textPath>
            </text>
          </svg>
          <div className="relative flex flex-col items-center text-center">
            <Stamp size={74} weight="fill" color={RED_500} />
            <StripeBit width={120} className="mt-3" />
            <p className="display mt-3 text-[28px] font-semibold leading-tight" style={opsz(32)}>
              Alle fünf Bars,
              <br />
              ein Pass
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
