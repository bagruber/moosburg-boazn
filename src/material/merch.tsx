// Merch und analoge Gegenstände: Bierdeckel, Papierpass, Gästekarte, der
// NFC-Stempel, Pin, Shirt, Stickerbogen. Gezeichnet, nicht fotografiert.

import { ContactlessPayment, Star } from "@phosphor-icons/react";
import { BAR, type BarId } from "@/data/demo";
import { BAR_ICON, BarMark, FakeQR, Stripe, Wordmark } from "@/ui/kit";
import { ALL, CREAM, GOLD_200, GOLD_500, INK, RED_500, Fine, Grain, Label, StripeBit, Table, day, night, useName } from "./parts";

const opsz = (n: number) => ({ fontVariationSettings: `"opsz" ${n}` });

/* ---------- Bierdeckel ---------- */

function Coaster({ children, rotate = 0 }: { children: React.ReactNode; rotate?: number }) {
  return (
    <div
      data-theme="tag"
      className="relative h-[400px] w-[400px] overflow-hidden rounded-full shadow-[0_12px_28px_rgb(0_0_0/0.55)]"
      style={{ background: "#f2e9d6", transform: `rotate(${rotate}deg)` }}
    >
      <Grain opacity={0.16} freq={1.4} seed={11} />
      <div className="absolute inset-[13px] rounded-full border-[1.5px]" style={{ borderColor: "rgb(28 28 28 / 0.55)" }} />
      <div className="relative flex h-full flex-col items-center text-[#1c1c1c]">{children}</div>
    </div>
  );
}

export function Bierdeckel() {
  const pos = [
    [0, -96],
    [91, -29],
    [57, 79],
    [-57, 79],
    [-91, -29],
  ];
  return (
    <Table w={900} h={480}>
      <div className="absolute left-[30px] top-[22px]">
        <Coaster rotate={-4}>
          <StripeBit width={170} className="mt-[58px]" />
          <p className="display mt-5 max-w-[270px] text-center text-[40px] font-bold leading-[1.0] tracking-[-0.015em]" style={opsz(48)}>
            Wer hat noch offen?
          </p>
          <FakeQR seed="bierdeckel" size={118} bg="#f2e9d6" className="mt-4" />
          <p className="mt-1.5 text-[14px] font-semibold text-[#555]">Kamera drauf, fertig.</p>
          <div className="mt-auto mb-[42px]">
            <Wordmark size={19} />
          </div>
        </Coaster>
      </div>
      <div className="absolute left-[470px] top-[22px]">
        <Coaster rotate={6}>
          <div className="relative mt-[186px] h-0 w-0">
            {ALL.map((id, i) => (
              <BarMark
                key={id}
                id={id}
                variant={id === "laterne" ? "stamp" : "slot"}
                size={id === "laterne" ? 84 : 72}
                rotate={id === "laterne" ? -12 : 0}
                color={day(id)}
                className="absolute"
                style={{ left: pos[i][0] - (id === "laterne" ? 42 : 36), top: pos[i][1] - (id === "laterne" ? 42 : 36) }}
              />
            ))}
          </div>
          <div className="absolute top-[162px] flex w-full flex-col items-center">
            <p className="display text-center text-[21px] font-semibold leading-tight" style={opsz(32)}>
              Fünf Stempel,
              <br />
              ein Pin
            </p>
          </div>
          <p className="absolute bottom-[34px] max-w-[210px] text-center text-[12.5px] leading-snug text-[#555]">
            Stempel gibt's an jeder Theke, auch ohne App.
          </p>
        </Coaster>
      </div>
      <p className="absolute bottom-[14px] left-[30px] text-[13px] font-semibold text-[#cfc8bb]">Vorderseite</p>
      <p className="absolute bottom-[14px] left-[470px] text-[13px] font-semibold text-[#cfc8bb]">
        Rückseite · rund, 107 mm · Platzhalter
      </p>
    </Table>
  );
}

/* ---------- Papierpass ---------- */

export function Papierpass() {
  const stamped: Partial<Record<BarId, number>> = { amsel: -8, krug: 6, laterne: -3 };
  return (
    <Table w={960} h={400}>
      <div
        data-theme="tag"
        className="absolute left-[52px] top-[62px] flex h-[270px] w-[856px] overflow-hidden rounded-[14px] text-fg shadow-[0_14px_30px_rgb(0_0_0/0.5)]"
        style={{ transform: "rotate(-2deg)", background: CREAM }}
      >
        <div className="relative flex w-1/2 flex-col">
          <Stripe />
          <div className="flex flex-1 flex-col px-6 pb-5 pt-5">
            <div className="flex items-baseline gap-2">
              <Wordmark size={32} />
              <span className="display text-[24px] font-medium text-fg-2" style={opsz(32)}>
                Pass
              </span>
            </div>
            <p className="nums mt-1 text-[14px] text-fg-2">Saison Winter 2026/27</p>
            <div className="mt-7 flex items-end gap-2">
              <span className="text-[12.5px] font-semibold text-fg-3">Name</span>
              <span className="flex-1 border-b border-[#9c968a]" />
            </div>
            <p className="mt-auto max-w-[300px] text-[13px] leading-snug text-fg-2">
              Für Gäste ohne App. An jeder Theke erhältlich, gestempelt wird von Hand.
            </p>
            <Fine className="mt-1.5 text-fg-3">Platzhalter</Fine>
          </div>
        </div>
        <div className="relative flex w-1/2 flex-col border-l border-dashed border-[#cbc3b3] px-6 py-5" style={{ background: "#f4efe4" }}>
          <p className="display text-[19px] font-semibold" style={opsz(32)}>
            Fünf Bars, fünf Stempel
          </p>
          <ul className="mt-4 flex justify-between">
            {ALL.map((id) => (
              <li key={id} className="flex w-[70px] flex-col items-center gap-1.5">
                <span className="grid h-[70px] w-[70px] place-items-center rounded-full border border-dashed border-[#cbc3b3]">
                  {stamped[id] != null ? (
                    <BarMark id={id} variant="stamp" size={66} rotate={stamped[id]} color={day(id)} />
                  ) : (
                    <span className="h-1 w-1 rounded-full bg-[#cbc3b3]" />
                  )}
                </span>
                <span className="text-center text-[11px] leading-tight text-fg-2">{BAR[id].name}</span>
              </li>
            ))}
          </ul>
          <p className="mt-auto text-[13px] leading-snug text-fg-2">Voll? Gegen den Pin tauschen, in jeder Bar.</p>
        </div>
      </div>
    </Table>
  );
}

/* ---------- Gästekarte und Schlüsselanhänger ---------- */

export function Karte() {
  return (
    <Table w={900} h={480} tone="light">
      <div
        data-theme="tinte"
        className="absolute left-[46px] top-[48px] flex h-[270px] w-[428px] flex-col overflow-hidden rounded-[16px] bg-ground text-fg shadow-[0_14px_30px_rgb(0_0_0/0.35)]"
        style={{ transform: "rotate(-4deg)" }}
      >
        <Stripe />
        <div className="flex flex-1 gap-4 px-6 pb-5 pt-5">
          <div className="flex min-w-0 flex-1 flex-col">
            <Wordmark size={28} />
            <p className="mt-1 text-[14px] text-fg-2">Gästekarte</p>
            <ContactlessPayment size={40} weight="regular" className="mt-5 text-lit" />
            <div className="mt-auto">
              <p className="nums text-[17px] font-semibold">Nr. 0417</p>
              <p className="text-[12px] text-fg-3">Platzhalter</p>
            </div>
          </div>
          <div className="self-end rounded-[6px] bg-[#faf7f2] p-1">
            <FakeQR seed="karte-0417" size={100} />
          </div>
        </div>
      </div>

      <svg className="absolute left-[600px] top-[18px]" width="140" height="120" viewBox="0 0 140 120" aria-hidden>
        <circle cx="70" cy="52" r="38" fill="none" stroke="#8c8a86" strokeWidth="6" />
        <circle cx="70" cy="52" r="38" fill="none" stroke="#c9c7c2" strokeWidth="2" strokeDasharray="10 70" />
      </svg>
      <div
        className="absolute left-[592px] top-[92px] flex h-[240px] w-[156px] flex-col items-center rounded-[48px] pt-5 shadow-[0_12px_26px_rgb(0_0_0/0.35)]"
        style={{ background: GOLD_500, transform: "rotate(8deg)", color: INK }}
      >
        <span className="h-4 w-4 rounded-full" style={{ background: "#e7e0d2", boxShadow: "inset 0 1px 2px rgb(0 0 0/0.4)" }} />
        <ContactlessPayment size={34} className="mt-4" />
        <div className="mt-3 rounded-[6px] p-1" style={{ background: CREAM }}>
          <FakeQR seed="anhaenger-0417" size={78} />
        </div>
        <p className="nums mt-2 text-[13px] font-bold">0417</p>
      </div>

      <p className="absolute bottom-[34px] left-[50px] max-w-[520px] text-[16px] leading-snug text-[#1c1c1c]">
        Für Gäste ohne Smartphone und für Bars ohne Technik-Lust: Das Personal hält das Thekengerät an Karte oder
        Anhänger. Der QR-Code geht als Rückfall immer.
      </p>
      <Fine className="absolute bottom-[14px] left-[50px] text-[#625e56]" />
    </Table>
  );
}

/* ---------- Der NFC-Stempel ---------- */

function StampDrawing() {
  // Zweifarbig wie die Kanon-Zeichnungen: Linie in Tinte, Farbebene in Rot,
  // leicht versetzt gedruckt.
  const off = "translate(7 5)";
  return (
    <svg viewBox="0 0 440 470" width="440" height="470" aria-hidden>
      <g transform={off} fill={RED_500}>
        <circle cx="150" cy="80" r="40" />
        <path d="M128 118 L172 118 L186 214 L114 214 Z" />
        <rect x="60" y="214" width="180" height="62" rx="6" />
      </g>
      <g fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="150" cy="80" r="40" />
        <path d="M134 64 C140 56 152 52 162 56" strokeWidth="2" />
        <path d="M128 118 L172 118 L186 214 L114 214 Z" />
        <rect x="60" y="214" width="180" height="62" rx="6" />
        <rect x="70" y="276" width="160" height="14" rx="2" fill={INK} />
        {/* Chip im Griff */}
        <rect x="124" y="228" width="52" height="34" rx="3" strokeDasharray="5 4" strokeWidth="2" />
        <path d="M143 245 a8 8 0 0 1 0 0" />
        <path d="M146 238 a10 10 0 0 1 0 14" strokeWidth="2" />
        <path d="M152 234 a16 16 0 0 1 0 22" strokeWidth="2" />
        <path d="M158 230 a22 22 0 0 1 0 30" strokeWidth="2" />
      </g>

      {/* Papierpass mit frischem Abdruck */}
      <g transform="rotate(-6 150 380)">
        <rect x="40" y="330" width="230" height="96" rx="8" fill={CREAM} stroke={INK} strokeWidth="2.5" />
        <line x1="155" y1="336" x2="155" y2="420" stroke={INK} strokeWidth="1.5" strokeDasharray="4 5" />
        <foreignObject x="176" y="342" width="76" height="76">
          <BarMark id="laterne" variant="stamp" size={72} rotate={-10} color={day("laterne")} />
        </foreignObject>
        <circle cx="96" cy="378" r="26" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="3 4" />
      </g>

      {/* Handy, das an den Stempel gehalten wird */}
      <g transform="rotate(14 350 250)">
        <rect x="300" y="150" width="96" height="182" rx="16" fill={CREAM} stroke={INK} strokeWidth="3" />
        <rect x="334" y="160" width="28" height="6" rx="3" fill={INK} />
        <circle cx="348" cy="240" r="20" fill={RED_500} />
        <path d="M339 240 l6 6 l12 -13" fill="none" stroke={CREAM} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round">
        <path d="M258 236 a14 14 0 0 1 0 22" />
        <path d="M268 228 a26 26 0 0 1 0 38" />
        <path d="M278 220 a38 38 0 0 1 0 54" />
      </g>
    </svg>
  );
}

export function NfcStempel() {
  return (
    <div data-theme="tag" className="druck relative flex overflow-hidden" style={{ width: 900, height: 560 }}>
      <div className="absolute inset-x-0 top-0">
        <Stripe />
      </div>
      <Grain opacity={0.05} />
      <div className="mt-10 shrink-0 pl-8">
        <StampDrawing />
      </div>
      <div className="flex flex-1 flex-col pr-12 pt-[70px]">
        <h1 className="display text-[46px] font-bold leading-[0.95] tracking-[-0.015em]" style={opsz(60)}>
          Der NFC-Stempel
        </h1>
        <p className="mt-3 text-[18px] leading-snug text-fg-2">Ein hölzerner Gummistempel mit Chip im Griff. Für Bars, die es lieber analog mögen.</p>
        <ol className="mt-6 space-y-3.5 text-[16.5px] leading-snug">
          {[
            "Das Personal stempelt den Papierpass, wie immer.",
            "Wer die App hat, hält das Handy an denselben Stempel.",
            "Der Chip unterschreibt jedes Antippen neu. Ein weitergeschickter Link gilt kein zweites Mal.",
          ].map((t, i) => (
            <li key={t} className="flex gap-3.5">
              <span className="display nums mt-[-2px] text-[24px] font-bold leading-none" style={{ color: RED_500 }}>
                {i + 1}
              </span>
              <span>{t}</span>
            </li>
          ))}
        </ol>
        <p className="mt-auto pb-10 text-[13.5px] leading-snug text-fg-3">
          Technik: ein Chip, der jedes Antippen signiert (etwa NTAG 424 DNA). Offen: Auf dem iPhone öffnet sich dabei
          der Browser, nicht die installierte App.
        </p>
      </div>
    </div>
  );
}

/* ---------- Emaille-Pin ---------- */

function PinFace() {
  const name = useName();
  return (
    <svg viewBox="0 0 280 280" width="280" height="280" style={{ filter: "drop-shadow(0 8px 10px rgb(0 0 0 / 0.35))" }} aria-hidden>
      <defs>
        <path id="pin-ring" d="M140,140 m-110,0 a110,110 0 1,1 220,0 a110,110 0 1,1 -220,0" />
      </defs>
      <circle cx="140" cy="140" r="138" fill={GOLD_500} />
      <circle cx="140" cy="140" r="132" fill="none" stroke={GOLD_200} strokeWidth="2" />
      <circle cx="140" cy="140" r="127" fill={INK} />
      <circle cx="140" cy="140" r="94" fill="none" stroke={GOLD_500} strokeWidth="4" />
      <text fill={CREAM} style={{ fontFamily: "var(--font-sans)", fontSize: 17, fontWeight: 700, letterSpacing: 1 }}>
        <textPath href="#pin-ring" textLength={2 * Math.PI * 110 - 6} lengthAdjust="spacing">
          Alle fünf · Moosburg · Alle fünf · Moosburg ·
        </textPath>
      </text>
      {ALL.map((id, i) => {
        const a = (-90 + i * 72) * (Math.PI / 180);
        const x = 140 + Math.cos(a) * 56;
        const y = 140 + Math.sin(a) * 56;
        const I = BAR_ICON[BAR[id].icon];
        return (
          <g key={id}>
            <circle cx={x} cy={y} r="19" fill={night(id)} stroke={GOLD_500} strokeWidth="3" />
            <I x={x - 11} y={y - 11} size={22} weight="fill" color={INK} />
          </g>
        );
      })}
      <circle cx="140" cy="140" r="22" fill={CREAM} stroke={GOLD_500} strokeWidth="3" />
      <Star x={128} y={128} size={24} weight="fill" color={RED_500} />
      <path d="M28 96 A134 134 0 0 1 78 34" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      <title>{name}</title>
    </svg>
  );
}

export function Pin() {
  return (
    <Table w={600} h={600}>
      <div
        data-theme="tag"
        className="absolute left-1/2 top-[44px] flex h-[512px] w-[400px] -translate-x-1/2 flex-col items-center rounded-[10px] text-fg shadow-[0_14px_30px_rgb(0_0_0/0.5)]"
        style={{ background: CREAM }}
      >
        <Grain opacity={0.05} />
        <span className="mt-4 h-5 w-12 rounded-full" style={{ background: "#2b2622" }} />
        <div className="mt-8">
          <PinFace />
        </div>
        <p className="display mt-9 text-center text-[24px] font-semibold leading-tight" style={opsz(32)}>
          Pass voll.
          <br />
          Danke fürs Rumkommen.
        </p>
        <div className="mt-auto mb-5 flex w-full items-center justify-between px-6">
          <Wordmark size={18} />
          <Fine className="text-fg-3">Belohnung, nicht käuflich · Platzhalter</Fine>
        </div>
      </div>
    </Table>
  );
}

/* ---------- T-Shirt ---------- */

const TEE_FRONT =
  "M150,20 C165,46 235,46 250,20 L330,45 L395,122 L345,162 L320,136 L320,432 L80,432 L80,136 L55,162 L5,122 L70,45 Z";
const TEE_BACK =
  "M150,20 C170,30 230,30 250,20 L330,45 L395,122 L345,162 L320,136 L320,432 L80,432 L80,136 L55,162 L5,122 L70,45 Z";

function Tee({ d, children }: { d: string; children: React.ReactNode }) {
  return (
    <div className="relative h-[440px] w-[400px]">
      <svg viewBox="0 0 400 440" width="400" height="440" className="absolute inset-0" style={{ filter: "drop-shadow(0 10px 14px rgb(0 0 0 / 0.25))" }} aria-hidden>
        <path d={d} fill="#262422" stroke="#151413" strokeWidth="2" strokeLinejoin="round" />
        <path d="M80 136 L80 432" stroke="#1c1b19" strokeWidth="1" />
        <path d="M320 136 L320 432" stroke="#1c1b19" strokeWidth="1" />
        <path d="M84 418 L316 418" stroke="#1c1b19" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
      <div data-theme="tinte" className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}

export function Shirt() {
  return (
    <div className="relative flex items-start justify-center gap-14 pt-10" style={{ width: 1000, height: 560, background: "#f1ece1" }}>
      <Grain opacity={0.08} />
      <figure className="flex flex-col items-center">
        <Tee d={TEE_FRONT}>
          <div className="absolute left-[222px] top-[92px] flex flex-col items-start gap-1.5">
            <Wordmark size={19} />
            <StripeBit width={56} height={3} />
          </div>
        </Tee>
        <figcaption className="mt-3 text-[14px] font-semibold text-[#555]">vorne</figcaption>
      </figure>
      <figure className="flex flex-col items-center">
        <Tee d={TEE_BACK}>
          <div className="absolute left-[100px] top-[92px] flex w-[200px] flex-col items-center text-center">
            <p className="display text-[32px] font-bold leading-[0.95] text-fg" style={opsz(48)}>
              Moosburg
            </p>
            <p className="display text-[32px] font-bold leading-[0.95]" style={{ ...opsz(48), color: GOLD_200 }}>
              bei Nacht
            </p>
            <div className="mt-5 flex">
              {ALL.map((id, i) => (
                <BarMark key={id} id={id} variant="stamp" size={40} rotate={[-8, 6, -3, 9, -5][i]} color={night(id)} />
              ))}
            </div>
            <p className="mt-4 text-[9.5px] font-semibold leading-relaxed text-fg-2">
              {ALL.map((id) => BAR[id].name).join(" · ")}
            </p>
            <StripeBit width={150} height={3} className="mt-4" />
          </div>
        </Tee>
        <figcaption className="mt-3 text-[14px] font-semibold text-[#555]">hinten · Platzhalter</figcaption>
      </figure>
    </div>
  );
}

/* ---------- Stickerbogen ---------- */

function Cut({ children, className, style, round = true }: { children: React.ReactNode; className?: string; style?: React.CSSProperties; round?: boolean }) {
  return (
    <div
      className={`absolute grid place-items-center ${round ? "rounded-full" : "rounded-[14px]"} ${className ?? ""}`}
      style={{ background: "#ffffff", boxShadow: "0 0 0 1px #ddd6c8, 0 3px 6px rgb(0 0 0 / 0.12)", ...style }}
    >
      {children}
    </div>
  );
}

export function Sticker() {
  const spots: { id: BarId; x: number; y: number; r: number }[] = [
    { id: "amsel", x: 56, y: 60, r: -8 },
    { id: "krug", x: 222, y: 46, r: 6 },
    { id: "keller", x: 400, y: 66, r: -4 },
    { id: "laterne", x: 74, y: 250, r: 9 },
    { id: "eule", x: 252, y: 236, r: -10 },
  ];
  return (
    <Table w={800} h={560}>
      <div data-theme="tag" className="absolute left-[40px] top-[36px] h-[488px] w-[720px] overflow-hidden rounded-[10px] shadow-[0_14px_30px_rgb(0_0_0/0.5)]" style={{ background: "#fbf9f4" }}>
        {spots.map((s) => (
          <Cut key={s.id} style={{ left: s.x, top: s.y, width: 142, height: 142, transform: `rotate(${s.r}deg)` }}>
            <div className="grid h-[132px] w-[132px] place-items-center rounded-full" style={{ background: CREAM }}>
              <BarMark id={s.id} variant="stamp" size={118} color={day(s.id)} />
            </div>
          </Cut>
        ))}
        <Cut round={false} style={{ left: 430, top: 250, width: 248, height: 100, transform: "rotate(-3deg)" }}>
          <div data-theme="tinte" className="flex h-[90px] w-[238px] flex-col overflow-hidden rounded-[10px] bg-ground">
            <Stripe />
            <div className="grid flex-1 place-items-center">
              <Wordmark size={36} />
            </div>
          </div>
        </Cut>
        <Cut style={{ left: 566, top: 54, width: 132, height: 132, transform: "rotate(7deg)" }}>
          <div className="flex h-[122px] w-[122px] flex-col items-center justify-center rounded-full" style={{ background: GOLD_500, color: INK }}>
            <p className="display text-[25px] font-bold leading-none" style={opsz(36)}>
              Alle fünf
            </p>
            <p className="mt-1 text-[11px] font-bold">Moosburg</p>
          </div>
        </Cut>
        <div className="absolute left-[448px] top-[384px]">
          <Label bg={RED_500} fg={CREAM} size={22} rotate={-5}>
            Letzte Runde
          </Label>
        </div>
        <Fine className="absolute bottom-3 right-4 text-[#9c968a]">Stickerbogen A6 · Platzhalter</Fine>
      </div>
    </Table>
  );
}
