// Social: Story, Post, WhatsApp, Wochenvorschau, Restposten, Jahresrückblick.
// Auf Tinte, wie die App nachts aussieht. Entsteht aus den Daten, die der Wirt
// ohnehin einträgt: einmal eintragen, dreimal nutzen.

import { ArrowLeft, Camera, Checks, LinkSimple, Microphone, Paperclip, Phone as PhoneIcon, ShareFat, VideoCamera } from "@phosphor-icons/react";
import { BAR, BARS, DEALS, EVENTS, OVERRIDES, type BarEvent, type BarId } from "@/data/demo";
import { BarMark, Stripe, Wordmark } from "@/ui/kit";
import { dateLong, dayLong, hhmm, weekday } from "@/lib/zeit";
import { ALL, CREAM, INK, RED_500, Fine, Label, Night, hour, night, useName } from "./parts";

const opsz = (n: number) => ({ fontVariationSettings: `"opsz" ${n}` });
const isarblech = () => EVENTS.find((x) => x.id === "isarblech")!;
const longerHirsch = () => OVERRIDES.find((o) => o.bar === "hirsch" && o.date === "2026-12-04")?.closes;

function BarLine({ id, size = 40 }: { id: BarId; size?: number }) {
  return (
    <div className="flex items-center gap-3">
      <BarMark id={id} size={size} color={night(id)} />
      <div className="leading-tight">
        <p className="display text-[22px] font-semibold" style={opsz(32)}>
          {BAR[id].name}
        </p>
        <p className="text-[14px] text-fg-2">{BAR[id].address}</p>
      </div>
    </div>
  );
}

/* ---------- Instagram-Story ---------- */

export function StoryEvent() {
  const e = isarblech();
  const start = new Date(e.starts);
  const longer = longerHirsch();
  const [wd, date] = dateLong(start).split(", ");
  return (
    <Night w={540} h={960}>
      <Stripe />
      <div className="flex items-start justify-between px-10 pt-9">
        <BarLine id="hirsch" />
        <Wordmark size={20} className="mt-2" />
      </div>

      <BarMark
        id="hirsch"
        variant="stamp"
        size={300}
        rotate={-13}
        color={night("hirsch")}
        className="absolute -right-[86px] top-[560px]"
      />

      <div className="relative px-10 pt-[104px]">
        <Label bg={RED_500} fg={CREAM} size={20} rotate={-6}>
          Live
        </Label>
        <h1 className="display mt-5 text-[112px] font-bold leading-[0.86] tracking-[-0.025em]" style={opsz(60)}>
          {e.title}
        </h1>
        <p className="mt-5 max-w-[400px] text-[22px] leading-snug text-fg-2">{e.text}</p>

        <div className="mt-14">
          <p className="text-[24px] text-fg-2">{wd}</p>
          <p className="display nums text-[50px] font-semibold leading-none" style={opsz(60)}>
            {date}
          </p>
          <p className="display nums mt-3 text-[68px] font-semibold leading-none text-lit-fg" style={opsz(60)}>
            {hhmm(start)}
          </p>
        </div>
        {longer && (
          <Label bg="var(--lit)" fg={INK} size={19} rotate={3} className="mt-6">
            Heute länger bis {hour(longer)} Uhr
          </Label>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-9 flex flex-col items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-[10px] bg-[#faf7f2] px-4 py-2.5 text-[17px] font-bold text-[#1c1c1c] shadow-[0_6px_16px_rgb(0_0_0/0.4)]">
          <LinkSimple size={20} weight="bold" /> Alle Termine
        </span>
        <Fine className="text-fg-3" />
      </div>
    </Night>
  );
}

/* ---------- Feed-Post 4:5 ---------- */

export function PostEvent() {
  const e = isarblech();
  const start = new Date(e.starts);
  const longer = longerHirsch();
  return (
    <Night w={540} h={675}>
      <Stripe />
      <div className="flex items-start justify-between px-9 pt-8">
        <BarLine id="hirsch" size={36} />
        <Wordmark size={18} className="mt-2" />
      </div>
      <BarMark
        id="hirsch"
        variant="stamp"
        size={270}
        rotate={11}
        color={night("hirsch")}
        className="absolute -right-16 top-[250px]"
      />
      <div className="relative px-9 pt-14">
        <h1 className="display text-[104px] font-bold leading-[0.86] tracking-[-0.025em]" style={opsz(60)}>
          {e.title}
        </h1>
        <p className="mt-4 max-w-[330px] text-[19px] leading-snug text-fg-2">Neun Leute, viel Blech, zwei Sets.</p>
        <dl className="nums absolute left-9 top-[420px] flex w-fit text-[15px]">
          {[
            ["Freitag", `${start.getDate()}. Dezember`],
            ["Beginn", `${hour(hhmm(start))} Uhr`],
            ["Eintritt", "frei"],
          ].map(([k, v], i) => (
            <div key={k} className={i ? "border-l border-line pl-5 pr-5" : "pr-5"}>
              <dt className="text-fg-3">{k}</dt>
              <dd className="mt-1 text-[21px] font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      {longer && (
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-band px-9 py-5 text-on-band">
          <p className="display text-[22px] font-semibold" style={opsz(32)}>
            Heute länger bis {hour(longer)} Uhr
          </p>
          <Fine className="text-on-band-2">Platzhalter-Daten</Fine>
        </div>
      )}
    </Night>
  );
}

/* ---------- WhatsApp ---------- */

/** „Jazz Club Hirsch, Corner House und MOG’ 68“ */
function sundayOpen() {
  const names = BARS.filter((b) => !b.paused && b.hours.some((h) => h.day === 7)).map((b) => b.name);
  return names.length > 1 ? `${names.slice(0, -1).join(", ")} und ${names.at(-1)}` : (names[0] ?? "keine");
}

/** Der Text, den die Wochenvorschau automatisch erzeugt. */
export function weekendText(): string {
  const days: [string, BarEvent[]][] = [
    ["Fr 4.12.", EVENTS.filter((e) => e.starts.startsWith("2026-12-04"))],
    ["Sa 5.12.", EVENTS.filter((e) => e.starts.startsWith("2026-12-05"))],
  ];
  const lines = ["*Dieses Wochenende in Moosburg*", ""];
  for (const [d, list] of days) {
    lines.push(`*${d}*`);
    for (const e of list) {
      const where = e.bars.map((b) => BAR[b].name).join(" & ");
      lines.push(`· ${e.title}, ${where}, ${hhmm(new Date(e.starts)).replace(":00", "")} Uhr`);
    }
  }
  lines.push("", `*So* Offen: ${sundayOpen()}.`, "", "Wer gerade offen hat: moosburg.eu/boazn");
  return lines.join("\n");
}

function WaText({ text }: { text: string }) {
  // *fett* wie in WhatsApp
  return (
    <>
      {text.split("\n").map((l, i) => (
        <span key={i} className="block min-h-[1em]">
          {l.split(/(\*[^*]+\*)/).map((p, j) =>
            p.startsWith("*") ? (
              <strong key={j} className="font-bold">
                {p.slice(1, -1)}
              </strong>
            ) : (
              <span key={j}>{p}</span>
            ),
          )}
        </span>
      ))}
    </>
  );
}

function OgImage() {
  const e = isarblech();
  const start = new Date(e.starts);
  return (
    <div data-theme="tinte" className="relative aspect-[1.91/1] overflow-hidden bg-ground text-fg">
      <Stripe />
      <BarMark id="hirsch" variant="stamp" size={130} rotate={-12} color={night("hirsch")} className="absolute -right-5 top-6" />
      <div className="relative px-4 pt-4">
        <p className="display text-[38px] font-bold leading-[0.9]" style={opsz(60)}>
          {e.title}
        </p>
        <p className="nums mt-2 text-[13px] font-semibold text-lit-fg">
          Fr {start.getDate()}. Dezember · {hhmm(start)} · {BAR.hirsch.name}
        </p>
      </div>
      <div className="absolute bottom-3 left-4">
        <Wordmark size={13} />
      </div>
    </div>
  );
}

export function WhatsApp() {
  const name = useName();
  return (
    <div className="flex flex-col overflow-hidden text-[#111b21]" style={{ width: 420, height: 760, background: "#efeae2" }}>
      <header className="flex items-center gap-3 bg-[#f0f2f5] px-3 pb-2.5 pt-3">
        <ArrowLeft size={22} />
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#d1d7db] text-[14px] font-bold text-[#54656f]">FR</span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-[16px] font-semibold">Freitagsrunde</p>
          <p className="truncate text-[12.5px] text-[#667781]">Steffi, Max, Vroni, du · Platzhalter</p>
        </div>
        <VideoCamera size={22} />
        <PhoneIcon size={20} />
      </header>

      <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden px-3 py-3 text-[14.5px] leading-[1.35]">
        <p className="mx-auto rounded-md bg-[#ffffff] px-2.5 py-1 text-[12px] text-[#54656f] shadow-sm">HEUTE</p>

        <div className="max-w-[78%] self-start rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 shadow-sm">
          <p className="text-[12.5px] font-semibold text-[#c2185b]">Steffi</p>
          Was geht heute Abend?
          <span className="nums ml-2 text-[11px] text-[#667781]">20:58</span>
        </div>

        <div className="max-w-[86%] self-end rounded-lg rounded-tr-none bg-[#d9fdd3] p-1 shadow-sm">
          <div className="overflow-hidden rounded-md bg-[#cfe9c7]">
            <OgImage />
            <div className="px-2.5 py-2">
              <p className="text-[14px] font-semibold leading-snug">Isarblech im Jazz Club Hirsch</p>
              <p className="text-[12.5px] leading-snug text-[#54656f]">Neun Leute, viel Blech, zwei Sets. Eintritt frei.</p>
              <p className="mt-0.5 text-[12px] text-[#667781]">moosburg.eu</p>
            </div>
          </div>
          <p className="px-1.5 pt-1 text-[#027eb5]">moosburg.eu/boazn/#/gast/event/isarblech</p>
          <p className="flex items-center justify-end gap-1 px-1.5 text-[11px] text-[#667781]">
            <span className="nums">21:02</span>
            <Checks size={15} color="#53bdeb" weight="bold" />
          </p>
        </div>

        <div className="max-w-[78%] self-start rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 shadow-sm">
          <p className="text-[12.5px] font-semibold text-[#1f7a4a]">Max</p>
          Bin dabei. Danach Eule?
          <span className="nums ml-2 text-[11px] text-[#667781]">21:04</span>
        </div>

        <div className="max-w-[86%] self-end rounded-lg rounded-tr-none bg-[#d9fdd3] px-2.5 py-1.5 shadow-sm">
          <p className="mb-1 flex items-center gap-1 text-[12px] italic text-[#667781]">
            <ShareFat size={13} /> Weitergeleitet aus dem Kanal „{name}“
          </p>
          <WaText text={weekendText()} />
          <p className="flex items-center justify-end gap-1 text-[11px] text-[#667781]">
            <span className="nums">21:05</span>
            <Checks size={15} color="#53bdeb" weight="bold" />
          </p>
        </div>
      </div>

      <footer className="flex items-center gap-2 bg-[#f0f2f5] px-2.5 py-2">
        <div className="flex h-10 flex-1 items-center gap-3 rounded-full bg-white px-4 text-[15px] text-[#667781]">
          Nachricht
          <span className="ml-auto flex gap-3">
            <Paperclip size={20} />
            <Camera size={20} />
          </span>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#00a884] text-white">
          <Microphone size={20} weight="fill" />
        </span>
      </footer>
    </div>
  );
}

/* ---------- Wochenvorschau ---------- */

function closesOn(id: BarId, date: string): string | null {
  const ov = OVERRIDES.find((o) => o.bar === id && o.date === date);
  if (ov?.kind === "closed") return null;
  const wd = weekday(new Date(`${date}T12:00`));
  const h = BAR[id].hours.find((x) => x.day === wd);
  const c = ov?.closes ?? h?.closes;
  if (c === "00:00") return "24";
  return c ? c.replace(/^0/, "").replace(":00", "") : null;
}

export function Wochenvorschau() {
  const days = [
    { label: "Freitag", date: "2026-12-04" },
    { label: "Samstag", date: "2026-12-05" },
  ];
  return (
    <Night w={540} h={675}>
      <Stripe />
      <div className="px-8 pt-7">
        <h1 className="display text-[40px] font-bold leading-[0.95] tracking-[-0.015em]" style={opsz(60)}>
          Dieses Wochenende
          <br />
          <span className="text-lit-fg">in Moosburg</span>
        </h1>
        <p className="nums mt-2 text-[15px] text-fg-2">4. bis 6. Dezember</p>
      </div>

      <div className="mt-5 space-y-4 px-8">
        {days.map((d) => (
          <section key={d.date}>
            <h2 className="display text-[19px] font-semibold" style={opsz(32)}>
              {d.label}
            </h2>
            <ul className="mt-1.5">
              {EVENTS.filter((e) => e.starts.startsWith(d.date))
                .sort((a, b) => a.starts.localeCompare(b.starts))
                .map((e) => (
                <li key={e.id} className="flex items-center gap-3 border-t border-line py-[7px]">
                  <span className="nums w-12 text-[15px] font-semibold text-lit-fg">{hhmm(new Date(e.starts))}</span>
                  <span className="min-w-0 flex-1 truncate text-[15.5px] font-semibold">{e.title}</span>
                  <span className="flex items-center gap-1.5 text-[13px] text-fg-2">
                    {e.bars.map((b) => (
                      <BarMark key={b} id={b} size={18} color={night(b)} />
                    ))}
                    {e.bars.length === 1 ? BAR[e.bars[0]].name : `${e.bars.length} Bars`}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section>
          <h2 className="display text-[19px] font-semibold" style={opsz(32)}>
            Sonntag
          </h2>
          <p className="mt-1 border-t border-line pt-[7px] text-[15px] text-fg-2">
            Offen: {sundayOpen()}.
          </p>
        </section>
      </div>

      <div className="absolute inset-x-0 bottom-0 bg-surface px-8 pb-4 pt-3.5">
        <p className="text-[13px] font-semibold text-fg-3">Offen bis, Freitag · Samstag (Uhr)</p>
        <ul className="nums mt-2 grid grid-cols-5 gap-2">
          {ALL.map((id) => (
            <li key={id} className="flex flex-col items-center gap-1 text-center">
              <BarMark id={id} size={26} color={night(id)} />
              <span className="text-[11.5px] leading-tight text-fg-2">{BAR[id].name}</span>
              <span className="text-[14px] font-semibold">
                {BAR[id].paused ? "Pause" : `${closesOn(id, days[0].date) ?? "zu"} · ${closesOn(id, days[1].date) ?? "zu"}`}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between">
          <Wordmark size={16} />
          <Fine className="text-fg-3">Platzhalter-Daten</Fine>
        </div>
      </div>
    </Night>
  );
}

/* ---------- Restposten ---------- */

function Barrel({ color }: { color: string }) {
  // Zweifarbig wie die Kanon-Zeichnungen: Farbebene leicht versetzt unter der Linie.
  const body = "M70 40 C40 120 40 280 70 360 L250 360 C280 280 280 120 250 40 Z";
  return (
    <svg viewBox="0 0 320 400" width="250" height="312" aria-hidden>
      <clipPath id="fass-clip">
        <path d={body} />
      </clipPath>
      <g transform="translate(9 7)" clipPath="url(#fass-clip)">
        <rect x="0" y="168" width="320" height="240" fill={color} />
      </g>
      <g fill="none" stroke={CREAM} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d={body} />
        <ellipse cx="160" cy="40" rx="90" ry="14" />
        <path d="M52 112 C120 126 200 126 268 112" />
        <path d="M46 288 C120 302 200 302 274 288" />
        <path d="M58 165 C120 176 200 176 262 165" strokeDasharray="2 10" opacity="0.8" />
        <path d="M150 200 h20" />
        <circle cx="160" cy="230" r="9" />
      </g>
    </svg>
  );
}

export function Restposten() {
  const d = DEALS.find((x) => x.id === "fass")!;
  const until = new Date(d.until!);
  return (
    <Night w={540} h={960}>
      <Stripe />
      <div className="flex items-start justify-between px-10 pt-9">
        <BarLine id="larifari" />
        <Label fg={CREAM} border={CREAM} size={16} rotate={4} className="mt-2">
          ab 18
        </Label>
      </div>
      <div className="px-10 pt-[90px]">
        <Label bg="var(--lit)" fg={INK} size={20} rotate={-4}>
          Restposten
        </Label>
        <h1 className="display mt-5 text-[64px] font-bold leading-[0.95] tracking-[-0.02em]" style={opsz(60)}>
          {d.title}
        </h1>
        <p className="mt-4 max-w-[420px] text-[23px] leading-snug text-fg-2">{d.text}</p>
        <p className="nums mt-5 text-[24px] font-semibold text-lit-fg">bis {dateLong(until).replace(",", "")}</p>
      </div>
      <div className="absolute bottom-[110px] left-1/2 -translate-x-1/2">
        <Barrel color={night("larifari")} />
      </div>
      <div className="absolute inset-x-10 bottom-9 flex items-end justify-between">
        <Label fg={CREAM} border="var(--fg-3)" size={15} rotate={-2}>
          Nur Bares
        </Label>
        <div className="text-right">
          <Wordmark size={17} />
          <Fine className="mt-1 text-fg-3" />
        </div>
      </div>
    </Night>
  );
}

/* ---------- Jahresrückblick ---------- */

// Das Jahr des Platzhalter-Gasts. Bewusst nichts über Getränke oder Mengen.
const YEAR = {
  bars: ["hirsch", "corner", "mog", "moosi"] as BarId[],
  events: 11,
  favDay: 3,
  months: 4,
  badges: ["Mittwochsheld", "Drei Türen", "Vier Monate"],
};

export function Rueckblick() {
  return (
    <Night w={540} h={960}>
      <Stripe />
      <div className="flex items-center justify-between px-10 pt-8">
        <Wordmark size={20} />
        <span className="nums text-[18px] font-semibold text-fg-2">2026</span>
      </div>
      <div className="px-10 pt-16">
        <h1 className="display text-[50px] font-bold leading-[0.98] tracking-[-0.015em]" style={opsz(60)}>
          Dein Jahr in Moosburgs Boazn
        </h1>
        <p className="mt-3 text-[19px] text-fg-2">Vroni, seit September dabei</p>
      </div>

      <div className="px-10 pt-14">
        <p className="display nums text-[116px] font-bold leading-[0.85] text-lit-fg" style={opsz(60)}>
          4 von 5
        </p>
        <p className="mt-2 text-[21px] font-semibold">Bars besucht</p>
        <div className="mt-5 flex items-center gap-1">
          {ALL.map((id, i) => (
            <BarMark
              key={id}
              id={id}
              variant={YEAR.bars.includes(id) ? "stamp" : "slot"}
              size={80}
              rotate={[-8, 6, -3, 9, -5][i]}
              color={night(id)}
            />
          ))}
        </div>
        <p className="mt-2 text-[15px] text-fg-3">Das LariFari fehlt noch.</p>
      </div>

      <dl className="mx-10 mt-12 grid grid-cols-[0.8fr_1.35fr_1fr] border-y border-line">
        {[
          [String(YEAR.events), "Events"],
          [dayLong(YEAR.favDay), "dein Tag"],
          [String(YEAR.months), "Monate am Stück"],
        ].map(([v, k], i) => (
          <div key={k} className={i ? "border-l border-line py-4 pl-4" : "py-4"}>
            <dd className="display nums text-[31px] font-semibold leading-none" style={opsz(48)}>
              {v}
            </dd>
            <dt className="mt-1.5 text-[14px] text-fg-2">{k}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap gap-3 px-10">
        {YEAR.badges.map((b, i) => (
          <Label key={b} bg={i === 0 ? "var(--lit)" : undefined} fg={i === 0 ? INK : CREAM} border={i ? "var(--fg-3)" : undefined} size={15} rotate={[-3, 2, -1][i]}>
            {b}
          </Label>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-9 flex flex-col items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-[17px] font-bold" style={{ background: CREAM, color: INK }}>
          <ShareFat size={20} weight="fill" /> Teilen
        </span>
        <Fine className="text-fg-3" />
      </div>
    </Night>
  );
}
