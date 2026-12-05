import { ArrowClockwise, ContactlessPayment, Gift, Stamp } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { BAR, BARS, GUEST, LEVELS, type BarId } from "@/data/demo";
import { useApp, type CheckinMethod } from "@/lib/store";
import { useNav } from "@/lib/nav";
import { hhmm } from "@/lib/zeit";
import { BarMark, Button, FakeQR, Screen, Sticker, cx } from "@/ui/kit";
import { PassCard } from "./Pass";

const METHODS: { id: CheckinMethod; label: string }[] = [
  { id: "qr", label: "QR" },
  { id: "nfc", label: "NFC" },
  { id: "karte", label: "Karte" },
  { id: "papier", label: "Papier" },
];

function useTick(ms = 1000) {
  const [t, set] = useState(() => Date.now());
  useEffect(() => {
    const i = setInterval(() => set(Date.now()), ms);
    return () => clearInterval(i);
  }, [ms]);
  return t;
}

function QrPanel() {
  const t = useTick();
  const app = useApp();
  const level = [...LEVELS].reverse().find((l) => app.points >= l.from)!;
  const window = Math.floor(t / 30_000);
  const left = 30 - Math.floor((t / 1000) % 30);
  return (
    <div className="flex flex-col items-center px-5 pt-4">
      <div className="rounded-2xl bg-[#faf7f2] p-4 shadow-[0_18px_40px_rgb(0_0_0/0.45)]">
        <FakeQR seed={`vroni-${window}`} size={232} />
      </div>
      <div className="mt-4 h-1 w-[232px] overflow-hidden rounded-full bg-surface-2" aria-hidden>
        <div className="h-full rounded-full bg-lit transition-[width] duration-1000 ease-linear" style={{ width: `${(left / 30) * 100}%` }} />
      </div>
      <p className="nums mt-2 text-[0.8125rem] text-fg-3">neuer Code in {left} s</p>
      <p className="display mt-4 text-[1.375rem] font-semibold">{GUEST.name}</p>
      <p className="text-[0.875rem] text-fg-2">{level.name}</p>
      <p className="mt-5 max-w-[300px] text-center text-[0.9375rem] leading-relaxed text-fg-2">
        Beim Zahlen kurz zeigen. Das Personal scannt, du musst nichts tun. Der Code wechselt alle 30 Sekunden, ein weitergeschickter Screenshot zählt nicht.
      </p>
    </div>
  );
}

function NfcPanel() {
  return (
    <div className="px-5 pt-4">
      <svg viewBox="0 0 300 190" className="mx-auto block w-full max-w-[300px]" aria-hidden>
        <ellipse cx="150" cy="176" rx="96" ry="8" fill="var(--surface)" />
        <rect x="104" y="116" width="92" height="40" rx="5" fill="var(--surface-2)" stroke="var(--line)" />
        <rect x="110" y="152" width="80" height="10" rx="2" fill="var(--fg-3)" />
        <path d="M128 116 C 128 90, 138 76, 150 76 C 162 76, 172 90, 172 116" fill="#8b5a32" stroke="#5e3a1f" strokeWidth="2" />
        <circle cx="150" cy="70" r="15" fill="#8b5a32" stroke="#5e3a1f" strokeWidth="2" />
        <g transform="translate(150 132)" fill="none" stroke="var(--lit)" strokeWidth="2.4" strokeLinecap="round">
          <path d="M-6 -6 a9 9 0 0 1 0 12" />
          <path d="M0 -11 a15 15 0 0 1 0 22" />
          <path d="M6 -16 a21 21 0 0 1 0 32" />
        </g>
        <g transform="rotate(-14 236 70)">
          <rect x="206" y="18" width="62" height="118" rx="11" fill="var(--ground)" stroke="var(--fg-2)" strokeWidth="2.5" />
          <rect x="214" y="30" width="46" height="88" rx="4" fill="var(--surface)" />
          <circle cx="237" cy="74" r="12" fill="none" stroke="var(--lit)" strokeWidth="2.5" />
          <path d="M231 74 l4 4 l8 -8" fill="none" stroke="var(--lit)" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <path d="M200 96 C 190 108, 186 116, 184 126" fill="none" stroke="var(--fg-3)" strokeWidth="1.5" strokeDasharray="3 4" />
      </svg>
      <ol className="mt-4 space-y-2.5">
        {[
          "Das Personal hält den Stempel hin. Im Griff steckt ein Chip.",
          "Du hältst dein Handy oben an den Stempel.",
          "Das Handy öffnet die Bestätigung, der Stempel ist drin.",
        ].map((s, i) => (
          <li key={s} className="flex gap-3 text-[0.9375rem] leading-snug text-fg-2">
            <span className="nums grid h-6 w-6 shrink-0 place-items-center rounded-full bg-surface-2 text-[0.75rem] font-bold text-fg">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
      <p className="mt-4 rounded-lg border border-line p-3 text-[0.8125rem] leading-relaxed text-fg-3">
        Das Handy liest den Chip selbst, das geht auf iPhone und Android. Jede Berührung erzeugt einen neuen, einmaligen Code; ein abfotografierter Link gilt
        nicht ein zweites Mal. In analogen Bars ist es derselbe Stempel, der auch den Papierpass stempelt.
      </p>
    </div>
  );
}

function KartePanel() {
  return (
    <div className="px-5 pt-5">
      <div className="relative mx-auto aspect-[85.6/54] w-full max-w-[320px] rounded-[14px] p-4 text-[#1c1c1c]" style={{ background: "#f1ece1", boxShadow: "0 16px 36px rgb(0 0 0 / 0.45)" }}>
        <div className="absolute inset-x-0 top-0 flex h-1.5 overflow-hidden rounded-t-[14px]">
          {["#e91e8c", "#e5202e", "#f4830a", "#f5d400", "#0a9e4c", "#009ac7", "#3b3f9a", "#8b4a2a", "#1a1a1a"].map((c) => (
            <span key={c} className="flex-1" style={{ background: c }} />
          ))}
        </div>
        <p className="display mt-2 text-[1.25rem] font-semibold">Gästekarte</p>
        <p className="nums text-[0.8125rem] text-[#555]">Nr. 0412</p>
        <ContactlessPayment size={30} className="absolute bottom-4 left-4 text-[#6e5a30]" />
        <div className="absolute bottom-3 right-3">
          <FakeQR seed="karte-0412" size={82} bg="#f1ece1" />
        </div>
      </div>
      <p className="mt-5 text-[0.9375rem] leading-relaxed text-fg-2">
        Für alle ohne Smartphone oder ohne Lust auf eine App. Die Karte gibt es an jeder Theke, das Personal tippt sie ans Thekengerät oder scannt den
        aufgedruckten Code. Mit einem Konto verknüpfen geht später, muss aber nicht.
      </p>
    </div>
  );
}

function PapierPanel() {
  const { stamps } = useApp();
  return (
    <div className="px-5 pt-5">
      <PassCard stamps={stamps} />
      <p className="mt-5 text-[0.9375rem] leading-relaxed text-fg-2">
        Der Papierpass zählt für sich: fünf echte Stempel, dann gibt es den Pin. Wer später doch die App will, scannt den Code auf der Rückseite, und die
        Stempel ziehen mit um.
      </p>
      <p className="mt-3 text-[0.8125rem] leading-relaxed text-fg-3">
        Stufen und Punkte gibt es auf Papier nicht. Das ist der Preis für ganz ohne Technik.
      </p>
    </div>
  );
}

export function Code({ method: forced }: { method?: CheckinMethod }) {
  const app = useApp();
  const nav = useNav();
  const method = forced ?? app.method;
  const next: BarId = BARS.find((b) => !b.paused && !app.stamps.includes(b.id))?.id ?? "larifari";
  return (
    <Screen title="Dein Code" tabs="gast" active="code">
      <div className="mx-5 mt-2 grid grid-cols-4 gap-1 rounded-lg bg-surface p-1" role="tablist" aria-label="Wie du dich ausweist">
        {METHODS.map((m) => (
          <button
            key={m.id}
            role="tab"
            type="button"
            aria-selected={method === m.id}
            onClick={() => (forced ? nav.go(`gast/code/${m.id}`) : app.setMethod(m.id))}
            className={cx("h-9 rounded-md text-[0.8125rem] font-semibold", method === m.id ? "bg-surface-2 text-fg" : "text-fg-3 hover:text-fg-2")}
          >
            {m.label}
          </button>
        ))}
      </div>
      {method === "qr" && <QrPanel />}
      {method === "nfc" && <NfcPanel />}
      {method === "karte" && <KartePanel />}
      {method === "papier" && <PapierPanel />}
      <div className="px-5 pb-8 pt-6">
        <Button
          tone="quiet"
          className="w-full"
          icon={Stamp}
          onClick={() => {
            app.stamp(next);
            nav.go("gast/gestempelt");
          }}
        >
          Vorführen: {BAR[next].name} stempelt
        </Button>
      </div>
    </Screen>
  );
}

/** Der Moment nach dem Scan. Die eine große Bewegung im Prototyp. */
export function Gestempelt() {
  const app = useApp();
  const nav = useNav();
  const [replay, setReplay] = useState(0);
  const bar: BarId = app.lastStamp?.bar ?? "larifari";
  const first = app.lastStamp ? app.lastStamp.first : true;
  const stamps = app.stamps.includes(bar) ? app.stamps : [...app.stamps, bar];
  const left = 5 - stamps.length;
  return (
    <Screen title="" back tabs="gast" active="code">
      <div className="relative flex flex-col items-center px-5 pt-4 text-center">
        <div key={replay} className="relative grid h-[240px] w-[240px] place-items-center">
          <span className="abdruck absolute inset-6 rounded-full border-4 border-lit" aria-hidden />
          <BarMark id={bar} variant="stamp" size={220} className="stempel-landet" style={{ ["--neigung" as string]: "-8deg" }} />
        </div>
        <h1 className="display mt-2 text-[2.25rem] font-semibold leading-tight" style={{ fontVariationSettings: '"opsz" 60' }}>
          Gestempelt
        </h1>
        <p className="mt-1 text-[1.0625rem] text-fg-2">
          {BAR[bar].name}, {hhmm(app.now)}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Sticker tone="lit" rotate={-3}>
            Besuch +10
          </Sticker>
          {first && (
            <Sticker tone="action" rotate={4}>
              neue Bar +15
            </Sticker>
          )}
        </div>
      </div>
      <div className="px-5 pt-7">
        <PassCard stamps={stamps} compact />
        <p className="mt-3 text-center text-[0.9375rem] text-fg-2">
          {left > 0 ? (
            <>
              Noch <span className="font-semibold text-fg">{left === 1 ? "eine Bar" : `${left} Bars`}</span> bis zum Pin.
            </>
          ) : (
            "Pass voll. Der Pin liegt an jeder Theke."
          )}
        </p>
      </div>
      <div className="flex gap-2 px-5 pb-8 pt-6">
        <Button tone="lit" className="flex-1" onClick={() => nav.go("gast/pass")}>
          Zum Pass
        </Button>
        <Button icon={ArrowClockwise} onClick={() => setReplay((r) => r + 1)} aria-label="Nochmal ansehen">
          Nochmal
        </Button>
      </div>
    </Screen>
  );
}

export function Einloesen() {
  const app = useApp();
  const t = useTick();
  const [bar, setBar] = useState<BarId>("hirsch");
  const [done, setDone] = useState(false);
  const d = new Date(t);
  return (
    <Screen title="Einlösen" back tabs="gast" active="pass">
      <div className="px-5 pt-2">
        <p className="text-[0.9375rem] text-fg-2">Wo löst du ein?</p>
        <div className="reihe mt-2 flex gap-1.5 overflow-x-auto">
          {BARS.map((b) => (
            <button
              key={b.id}
              type="button"
              aria-pressed={bar === b.id}
              onClick={() => setBar(b.id)}
              className={cx("flex h-10 shrink-0 items-center gap-2 rounded-full pl-1 pr-3 text-[0.875rem] font-semibold", bar === b.id ? "bg-fg text-ground" : "border border-line text-fg-2")}
            >
              <BarMark id={b.id} size={30} /> {b.name}
            </button>
          ))}
        </div>
      </div>
      <div className="mx-5 mt-6 overflow-hidden rounded-2xl text-[#1c1c1c]" style={{ background: "#faf7f2", boxShadow: "0 18px 40px rgb(0 0 0 / 0.45)" }}>
        <div className={cx("laufband h-3", done && "opacity-30")} aria-hidden />
        <div className="p-5">
          <Gift size={32} className="text-[#6e5a30]" />
          <p className="display mt-2 text-[1.75rem] font-semibold leading-tight">Alkoholfreies aufs Haus</p>
          <p className="mt-1 text-[0.9375rem] text-[#555]">
            {GUEST.name} · {BAR[bar].name}
          </p>
          <p className="nums display mt-4 text-[3rem] font-semibold leading-none">{hhmm(d) + ":" + String(d.getSeconds()).padStart(2, "0")}</p>
          <p className="mt-1 text-[0.8125rem] text-[#625e56]">Die Uhr läuft mit. Ein Bildschirmfoto bleibt stehen, das sieht das Personal.</p>
        </div>
        <div className={cx("laufband h-3", done && "opacity-30")} aria-hidden />
      </div>
      <div className="px-5 pb-8 pt-6">
        {done ? (
          <p className="rounded-xl bg-surface p-4 text-[0.9375rem] leading-relaxed text-fg-2">
            <span className="font-semibold text-fg">Eingelöst um {hhmm(app.now)} in der {BAR[bar].name}.</span> Das nächste Mal ab 1. Januar. Die Bar trägt die
            Kosten selbst, es gibt keine gemeinsame Kasse.
          </p>
        ) : (
          <Button tone="quiet" className="w-full" onClick={() => setDone(true)}>
            Vorführen: Personal bestätigt
          </Button>
        )}
      </div>
    </Screen>
  );
}
