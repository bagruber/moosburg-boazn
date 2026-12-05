import { CaretRight, CheckCircle, CloudCheck, CloudSlash, ContactlessPayment, Gift, QrCode, Warning, XCircle } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { BAR, GUEST, LEVELS, PERKS } from "@/data/demo";
import { useNav } from "@/lib/nav";
import { useApp } from "@/lib/store";
import { hhmm } from "@/lib/zeit";
import { BarMark, Button, FakeQR, Row, cx } from "@/ui/kit";
import { Note, WirtScreen } from "./parts";

type Result = { kind: "ok"; first: boolean; key: number } | { kind: "already" } | { kind: "expired" } | null;

const levelOf = (points: number) => [...LEVELS].reverse().find((l) => points >= l.from) ?? LEVELS[0];

function Viewfinder({ mode }: { mode: "qr" | "nfc" }) {
  if (mode === "nfc")
    return (
      <div className="relative mx-4 grid h-[260px] place-items-center overflow-hidden rounded-2xl border border-line bg-surface">
        {[220, 160, 100].map((s) => (
          <span key={s} className="absolute rounded-full border border-line" style={{ width: s, height: s }} aria-hidden />
        ))}
        <span className="relative grid h-16 w-16 place-items-center rounded-full bg-lit text-on-lit">
          <ContactlessPayment size={34} weight="bold" />
        </span>
        <p className="absolute bottom-4 left-0 right-0 px-6 text-center text-[0.9375rem] font-semibold">
          Karte oder Handy an die Rückseite halten
        </p>
      </div>
    );
  const corner = "absolute h-8 w-8 border-lit";
  return (
    // Kamerabild: das einzige echte Schwarz im Prototyp.
    <div className="relative mx-4 grid h-[260px] place-items-center overflow-hidden rounded-2xl bg-[#0b0b0a]">
      <span className={cx(corner, "left-8 top-6 rounded-tl-lg border-l-[3px] border-t-[3px]")} aria-hidden />
      <span className={cx(corner, "right-8 top-6 rounded-tr-lg border-r-[3px] border-t-[3px]")} aria-hidden />
      <span className={cx(corner, "bottom-6 left-8 rounded-bl-lg border-b-[3px] border-l-[3px]")} aria-hidden />
      <span className={cx(corner, "bottom-6 right-8 rounded-br-lg border-b-[3px] border-r-[3px]")} aria-hidden />
      <div className="rotate-[-8deg] rounded-[22px] border-[5px] border-[#33302c] bg-[#faf7f2] p-2.5 shadow-[0_10px_30px_rgb(0_0_0/0.6)]">
        <FakeQR seed="vroni-2240" size={132} />
      </div>
    </div>
  );
}

export function Scan() {
  const nav = useNav();
  const { myBar, stamp, points } = useApp();
  const [mode, setMode] = useState<"qr" | "nfc">("qr");
  const [result, setResult] = useState<Result>(null);
  const offline = myBar === "larifari";

  const simulate = () => {
    const r = stamp(myBar);
    setResult(r.ok ? { kind: "ok", first: r.first, key: Date.now() } : { kind: "already" });
  };

  return (
    <WirtScreen active="scan">
      <div className="mx-4 mt-4 flex rounded-lg bg-surface p-1" role="tablist" aria-label="Art des Scans">
        {(
          [
            ["qr", "QR-Code", QrCode],
            ["nfc", "Karte / NFC", ContactlessPayment],
          ] as const
        ).map(([id, label, I]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={mode === id}
            onClick={() => {
              setMode(id);
              setResult(null);
            }}
            className={cx(
              "flex h-10 flex-1 items-center justify-center gap-2 rounded-md text-[0.9375rem] font-semibold",
              mode === id ? "bg-surface-2 text-fg" : "text-fg-3 hover:text-fg-2",
            )}
          >
            <I size={18} /> {label}
          </button>
        ))}
      </div>

      <div className="mt-3">
        <Viewfinder mode={mode} />
      </div>

      {result === null && (
        <div className="px-4 pt-3">
          <Button tone="lit" size="lg" className="w-full" onClick={simulate}>
            Scan simulieren
          </Button>
          <div className="mt-2.5 flex items-center gap-2 text-[0.8125rem]">
            <span className="text-fg-3">Andere Fälle:</span>
            <button type="button" onClick={() => setResult({ kind: "already" })} className="rounded-md border border-line px-2 py-1 font-semibold text-fg-2 hover:bg-surface hover:text-fg">
              schon gestempelt
            </button>
            <button type="button" onClick={() => setResult({ kind: "expired" })} className="rounded-md border border-line px-2 py-1 font-semibold text-fg-2 hover:bg-surface hover:text-fg">
              Code abgelaufen
            </button>
          </div>
        </div>
      )}

      {result?.kind === "ok" && (
        <div className="mx-4 mt-3 flex items-center gap-4 rounded-2xl border border-line bg-surface p-4" aria-live="polite">
          <div className="relative grid h-[88px] w-[88px] shrink-0 place-items-center">
            <BarMark key={result.key} id={myBar} variant="stamp" size={88} className="stempel-landet" style={{ ["--neigung" as string]: "-8deg" }} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="display text-[1.5rem] font-semibold leading-tight">Gestempelt</p>
            <p className="mt-0.5 text-[0.9375rem] text-fg-2">
              {GUEST.name} · {levelOf(points).name}
            </p>
            <p className="nums mt-1 text-[0.875rem] font-semibold text-lit-fg">
              {result.first ? `Erster Besuch bei euch · +25 Punkte` : `Wieder da · +10 Punkte`}
            </p>
          </div>
        </div>
      )}
      {result?.kind === "already" && (
        <div className="mx-4 mt-3 flex gap-3 rounded-2xl border border-line bg-surface p-4" aria-live="polite">
          <CheckCircle size={28} weight="fill" className="shrink-0 text-fg-3" />
          <div>
            <p className="text-[1.0625rem] font-bold">Heute schon gestempelt</p>
            <p className="mt-0.5 text-[0.875rem] leading-snug text-fg-3">Ein Stempel pro Bar und Abend. Nichts zu tun, einfach weitermachen.</p>
          </div>
        </div>
      )}
      {result?.kind === "expired" && (
        <div className="mx-4 mt-3 flex gap-3 rounded-2xl bg-action p-4 text-on-action" aria-live="polite">
          <Warning size={28} weight="fill" className="shrink-0" />
          <div>
            <p className="text-[1.0625rem] font-bold">Code abgelaufen</p>
            <p className="mt-0.5 text-[0.875rem] leading-snug">
              Der Code wechselt jede Minute. Bitte die App kurz neu öffnen lassen, ein Bildschirmfoto reicht nicht.
            </p>
          </div>
        </div>
      )}
      {result && (
        <div className="px-4 pt-2.5">
          <Button tone="quiet" className="w-full" onClick={() => setResult(null)}>
            Nächster Gast
          </Button>
        </div>
      )}

      {offline ? (
        <div className="mx-4 mt-3 flex gap-3 rounded-xl border border-line bg-surface-2 p-3.5">
          <CloudSlash size={22} className="mt-0.5 shrink-0 text-lit-fg" />
          <p className="text-[0.875rem] leading-snug">
            <b>Kein Netz.</b> 2 Scans warten und gehen raus, sobald das Gerät wieder Empfang hat. Es zählt die Uhrzeit des Scans, nicht die der Ankunft.
          </p>
        </div>
      ) : (
        <Note icon={<CloudCheck size={18} />}>
          Verbunden. Ohne Netz sammelt das Gerät Scans und schickt sie später, wichtig für Kellerbars.
        </Note>
      )}
      {mode === "nfc" && (
        <Note>
          Web NFC gibt es nur in Chrome auf Android. Das Thekengerät ist deshalb ein Android-Gerät; iPhones zeigen ihren QR-Code oder tippen an den NFC-Stempel.
        </Note>
      )}

      <div className="mx-4 mt-2 overflow-hidden rounded-xl border border-line bg-surface">
        <Row
          onClick={() => nav.go("wirt/einloesen")}
          left={<Gift size={22} className="text-lit-fg" />}
          title="Belohnung einlösen"
          sub="Wenn ein Gast eine Belohnung zeigt"
          right={<CaretRight size={18} className="text-fg-3" />}
        />
      </div>
      <div className="h-6" />
    </WirtScreen>
  );
}

export function Einloesen() {
  const nav = useNav();
  const { myBar, now, points } = useApp();
  const [secs, setSecs] = useState(12);
  const [state, setState] = useState<"open" | "ok" | "no">("open");
  useEffect(() => {
    if (state !== "open") return;
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [state]);
  const level = levelOf(points);
  const perk = PERKS.find((p) => p.bar === myBar && p.level <= level.id) ?? PERKS.find((p) => p.bar === myBar)!;
  const bar = BAR[myBar];

  if (state !== "open")
    return (
      <WirtScreen title="Einlösung" active="scan">
        <div className="px-5 pt-10 text-center">
          {state === "ok" ? (
            <CheckCircle size={56} weight="fill" className="mx-auto text-lit" />
          ) : (
            <XCircle size={56} weight="fill" className="mx-auto text-fg-3" />
          )}
          <h2 className="display mt-3 text-[1.625rem] font-semibold">{state === "ok" ? "Eingelöst" : "Abgelehnt"}</h2>
          <p className="nums mt-1.5 text-[0.9375rem] text-fg-2">
            {state === "ok" ? `${perk.text}, um ${hhmm(now)}.` : "Nichts verbucht. Der Gast behält seine Belohnung."}
          </p>
          {state === "ok" && (
            <p className="mx-auto mt-4 max-w-[300px] text-[0.875rem] leading-snug text-fg-3">
              Wer einlöst, trägt die Kosten. Hier seid das ihr, weil es euer Vorteil ist. Es gibt keine gemeinsame Kasse.
            </p>
          )}
        </div>
        <div className="px-4 pt-8">
          <Button tone="lit" size="lg" className="w-full" onClick={() => nav.go("wirt/theke")}>
            Fertig
          </Button>
        </div>
      </WirtScreen>
    );

  return (
    <WirtScreen title="Einlösung bestätigen" active="scan">
      <p className="px-5 pt-4 text-[0.875rem] leading-snug text-fg-3">Der Gast zeigt seine Belohnung. Prüft, ob die Uhr läuft: Ein Bildschirmfoto steht still.</p>
      <div className="mx-4 mt-4 rounded-2xl border border-line bg-surface p-5 text-center">
        <div className="relative mx-auto grid h-[104px] w-[104px] place-items-center">
          <span
            className="absolute inset-0 animate-spin rounded-full border-2 border-dashed border-lit"
            style={{ animationDuration: "9s" }}
            aria-hidden
          />
          <BarMark id={myBar} variant="stamp" size={84} rotate={-6} />
        </div>
        <p className="display mt-4 text-[1.5rem] font-semibold leading-tight">{perk.text}</p>
        <p className="mt-1.5 text-[0.9375rem] text-fg-2">
          {GUEST.name} · {level.name} · gilt bei {bar.name}
        </p>
        <p className="nums mt-4 inline-flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1.5 text-[0.9375rem] font-semibold">
          <span className="h-2 w-2 rounded-full bg-lit" aria-hidden />
          geöffnet vor {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
        </p>
      </div>
      <div className="grid gap-2.5 px-4 pt-5">
        <Button tone="lit" size="lg" onClick={() => setState("ok")}>
          Bestätigen
        </Button>
        <Button tone="ghost" onClick={() => setState("no")}>
          Ablehnen
        </Button>
      </div>
      <Note>Bestätigt wird einmal. Danach ist die Belohnung im Pass des Gastes als eingelöst markiert.</Note>
    </WirtScreen>
  );
}
