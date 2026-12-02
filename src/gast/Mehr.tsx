import {
  ArrowRight,
  CaretRight,
  Copy,
  DeviceMobile,
  Export,
  Handshake,
  Info,
  Lifebuoy,
  MapTrifold,
  Package,
  Phone,
  ShieldCheck,
  Sparkle,
  Tag,
  Taxi,
  Train,
  User,
  Users,
  type Icon,
} from "@phosphor-icons/react";
import { useState } from "react";
import { BAR, BARS, GUEST, HOMEWARD } from "@/data/demo";
import { MATERIAL } from "@/material";
import { useApp } from "@/lib/store";
import { useNav } from "@/lib/nav";
import { hhmm, inMinutes } from "@/lib/zeit";
import { BarMark, Button, Row, Screen, SectionHead, Toggle, Wordmark, cx } from "@/ui/kit";
import { Foot } from "./parts";

export function Mehr() {
  const nav = useNav();
  const items: [Icon, string, string, string][] = [
    [MapTrifold, "Alle Bars und Plan", "Zeiten, Ausstattung, Lage", "gast/bars"],
    [Tag, "Deals", "Restposten, Happy Hour, Deal-Wecker", "gast/deals"],
    [Train, "Heimweg", "Letzte Züge, Taxi, Ruftaxi", "gast/heimweg"],
    [Lifebuoy, "Hilfe und Awareness", "„Ist Luisa hier?“, Notruf", "gast/awareness"],
    [Package, "Fundsachen", "Was in den Bars liegen geblieben ist", "gast/fundsachen"],
    [Handshake, "Freunde werben", "Bonus für euch beide", "gast/werben"],
    [Sparkle, "Dein Jahr", "Der Rückblick zum Teilen", "gast/rueckblick"],
    [User, "Profil und Daten", "Alter, Nachrichten, was gespeichert wird", "gast/profil"],
    [Info, "Wie es anfängt", "Die ersten drei Bildschirme", "gast/willkommen/1"],
  ];
  return (
    <Screen title="Mehr" tabs="gast" active="mehr">
      <ul className="divide-y divide-line pt-1">
        {items.map(([I, t, s, to]) => (
          <li key={to}>
            <Row
              onClick={() => nav.go(to)}
              left={<I size={24} className="shrink-0 text-fg-2" />}
              title={t}
              sub={s}
              right={<CaretRight size={18} className="text-fg-3" />}
            />
          </li>
        ))}
      </ul>
      <div className="mx-5 mt-6 rounded-xl border border-line p-4 text-[0.875rem] leading-relaxed text-fg-2">
        <Wordmark size={20} />
        <p className="mt-2">
          Ein gemeinsames Projekt der Moosburger Bars. Keine Werbung von außen, kein Standort-Tracking, keine Daten an Dritte. Die Bars sehen Besuche nur
          zusammengefasst.
        </p>
      </div>
      <Foot />
    </Screen>
  );
}

/** Heimweg als Abfahrtstafel: die eine Stelle, an der das Raster eines Bahnhofs passt. */
export function Heimweg() {
  const { now } = useApp();
  const at = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    const d = new Date(now);
    d.setHours(h, m, 0, 0);
    if (h < 6 && now.getHours() >= 6) d.setDate(d.getDate() + 1);
    return d;
  };
  return (
    <Screen title="Heimweg" back tabs="gast" active="mehr">
      <div className="mx-5 mt-2 overflow-hidden rounded-xl bg-[#0f0f0e] text-[#faf7f2] ring-1 ring-line">
        <div className="flex items-baseline justify-between border-b border-[#2c2a27] px-4 py-2.5">
          <span className="text-[0.8125rem] font-semibold text-[#cfc8bb]">Moosburg, Bahnhof</span>
          <span className="nums text-[0.8125rem] font-semibold text-[#e8d5a3]">{hhmm(now)}</span>
        </div>
        {HOMEWARD.trains.map((tr) => {
          const nexts = tr.times.map(at).filter((d) => d > now);
          return (
            <div key={tr.to} className="border-b border-[#2c2a27] px-4 py-3 last:border-0">
              <p className="text-[0.875rem] font-semibold text-[#cfc8bb]">Richtung {tr.to}</p>
              {nexts.length ? (
                <ul className="mt-1.5 space-y-1">
                  {nexts.map((d, i) => (
                    <li key={i} className="nums flex items-baseline gap-4">
                      <span className={cx("display font-semibold leading-none", i === 0 ? "text-[2.25rem] text-[#e8d5a3]" : "text-[1.25rem] text-[#faf7f2]")}>{hhmm(d)}</span>
                      <span className="text-[0.875rem] text-[#a39c90]">{inMinutes(now, d)}</span>
                      {i === nexts.length - 1 && <span className="ml-auto text-[0.75rem] font-bold text-[#e8d5a3]">letzter</span>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-[0.9375rem] text-[#a39c90]">Heute kein Zug mehr. Taxi oder Ruftaxi.</p>
              )}
            </div>
          );
        })}
      </div>
      <p className="px-5 pt-2 text-[0.75rem] leading-relaxed text-fg-3">
        Platzhalter-Zeiten. Der Fahrplan ändert sich am 13. Dezember; die echten Zeiten werden zu jedem Fahrplanwechsel eingetragen.
      </p>

      <SectionHead>Taxi</SectionHead>
      <ul className="divide-y divide-line">
        {HOMEWARD.taxis.map((t) => (
          <li key={t.name}>
            <Row
              left={<Taxi size={26} className="shrink-0 text-fg-2" />}
              title={t.name}
              sub={<span className="nums">{t.phone} · Platzhalter-Nummer</span>}
              right={
                <span className="grid h-11 w-11 place-items-center rounded-full bg-lit text-on-lit" aria-label={`${t.name} anrufen`}>
                  <Phone size={20} weight="fill" />
                </span>
              }
            />
          </li>
        ))}
      </ul>
      <p className="px-5 pt-3 text-[0.9375rem] leading-relaxed text-fg-2">{HOMEWARD.ruftaxi}.</p>

      <SectionHead>Zu Fuß zum Bahnhof</SectionHead>
      <ul className="nums grid grid-cols-2 gap-2 px-5 text-[0.875rem]">
        {BARS.map((b, i) => (
          <li key={b.id} className="flex items-center gap-2 rounded-lg bg-surface px-3 py-2">
            <BarMark id={b.id} size={22} />
            <span className="flex-1 truncate">{b.name}</span>
            <span className="font-semibold">{[7, 9, 10, 3, 12][i]} Min.</span>
          </li>
        ))}
      </ul>
      <Foot />
    </Screen>
  );
}

export function Awareness() {
  const nav = useNav();
  const luisa = BARS.filter((b) => b.luisa);
  return (
    <Screen title="Hilfe" back tabs="gast" active="mehr">
      <div className="mx-5 mt-2 rounded-xl bg-surface p-5">
        <h2 className="display text-[1.5rem] font-semibold leading-tight">Ist Luisa hier?</h2>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">
          Wer belästigt wird oder sich bedroht fühlt, fragt an der Theke nach Luisa. Das Personal weiß Bescheid, bringt dich an einen ruhigen Ort, ruft ein
          Taxi oder die Polizei. Ohne Erklärung, ohne Nachfrage.
        </p>
        <p className="mt-4 text-[0.8125rem] font-semibold text-fg-3">Hier machen mit</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {luisa.map((b) => (
            <li key={b.id}>
              <button type="button" onClick={() => nav.go(`gast/bar/${b.id}`)} className="flex h-10 items-center gap-2 rounded-full border border-line pl-1 pr-3 text-[0.875rem] font-semibold">
                <BarMark id={b.id} size={30} /> {b.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <SectionHead>Notruf</SectionHead>
      <div className="grid grid-cols-2 gap-2 px-5">
        {[
          ["110", "Polizei"],
          ["112", "Rettung, Feuerwehr"],
        ].map(([n, l]) => (
          <a key={n} href={`tel:${n}`} className="rounded-xl bg-action p-4 text-on-action">
            <span className="nums display block text-[2.25rem] font-semibold leading-none">{n}</span>
            <span className="mt-1 block text-[0.875rem] font-semibold">{l}</span>
          </a>
        ))}
      </div>
      <p className="px-5 pt-5 text-[0.9375rem] leading-relaxed text-fg-2">
        Dir geht es nicht gut, du hast zu viel erwischt oder findest deine Leute nicht? Sag es dem Personal. Dafür muss niemand einen Grund nennen.
      </p>
      <p className="px-5 pt-3 text-[0.75rem] leading-relaxed text-fg-3">
        „Ist Luisa hier?“ ist eine Kampagne des Frauen-Notrufs Münster. Teilnahme der Bars hier ist ein Platzhalter und muss mit jeder Bar geklärt werden.
      </p>
      <Foot />
    </Screen>
  );
}

export function Fundsachen() {
  const { lost } = useApp();
  return (
    <Screen title="Fundsachen" back tabs="gast" active="mehr">
      <p className="px-5 pt-2 text-[0.9375rem] leading-relaxed text-fg-2">Was in den letzten zwei Wochen liegen geblieben ist. Abholen an der Theke, Ausweis reicht.</p>
      <ul className="mt-3 divide-y divide-line">
        {lost.map((l) => (
          <li key={l.id}>
            <Row left={<BarMark id={l.bar} size={36} />} title={l.what} sub={`${BAR[l.bar].name} · ${l.when}, ${l.kept}`} />
          </li>
        ))}
      </ul>
      <Foot />
    </Screen>
  );
}

export function Profil() {
  const app = useApp();
  const [push, setPush] = useState({ fav: true, rest: true, joint: true });
  return (
    <Screen title="Profil und Daten" back tabs="gast" active="mehr">
      <div className="mx-5 mt-2 flex items-center gap-4 rounded-xl bg-surface p-4">
        <span className="display grid h-14 w-14 place-items-center rounded-full bg-lit text-[1.5rem] font-semibold text-on-lit">V</span>
        <span>
          <span className="display block text-[1.25rem] font-semibold">{GUEST.name}</span>
          <span className="block text-[0.875rem] text-fg-2">dabei seit {GUEST.since}</span>
        </span>
      </div>

      <SectionHead>Alter</SectionHead>
      <label className="mx-5 flex items-center justify-between gap-4 rounded-xl border border-line p-4">
        <span className="text-[0.9375rem] leading-snug">
          Ich bin 18 oder älter
          <span className="block text-[0.8125rem] text-fg-3">Selbstauskunft. Damit siehst du Angebote mit Alkohol. Kontrolliert wird an der Theke.</span>
        </span>
        <Toggle on={app.adult} onChange={app.setAdult} label="18 oder älter" />
      </label>

      <SectionHead>Nachrichten</SectionHead>
      <div className="mx-5 divide-y divide-line rounded-xl border border-line">
        {(
          [
            ["fav", "Neues von meinen Lieblingsbars"],
            ["rest", "Restposten"],
            ["joint", "Gemeinsame Abende"],
          ] as const
        ).map(([k, l]) => (
          <label key={k} className="flex items-center justify-between gap-4 p-4 text-[0.9375rem]">
            {l}
            <Toggle on={push[k]} onChange={(v) => setPush((p) => ({ ...p, [k]: v }))} label={l} />
          </label>
        ))}
      </div>
      <p className="px-5 pt-2 text-[0.75rem] leading-relaxed text-fg-3">Höchstens eine Nachricht am Tag. Auf dem iPhone nur, wenn die App auf dem Home-Bildschirm liegt.</p>

      <SectionHead>Was gespeichert wird</SectionHead>
      <ul className="space-y-2.5 px-5 text-[0.9375rem] leading-snug text-fg-2">
        {[
          ["Gespeichert", "Name, Stufe, Punkte. Pro Besuch: welche Bar, welcher Tag, welches Gerät gestempelt hat."],
          ["Nie gespeichert", "Was du trinkst, was du zahlst, wo du bist. Die App fragt nicht nach deinem Standort."],
          ["Die Bars sehen", "Nur Summen, und erst ab fünf Personen. Nie, wer du bist."],
          ["Server", "In Deutschland, auf dem Server von moosburg.eu."],
        ].map(([t, s]) => (
          <li key={t} className="flex gap-3">
            <ShieldCheck size={20} className="mt-0.5 shrink-0 text-lit-fg" />
            <span>
              <span className="font-semibold text-fg">{t}: </span>
              {s}
            </span>
          </li>
        ))}
      </ul>

      <SectionHead>Konto</SectionHead>
      <div className="space-y-2 px-5">
        <Button className="w-full">Mit Google oder Apple anmelden</Button>
        <p className="text-[0.75rem] leading-relaxed text-fg-3">Kommt später. Ohne Konto liegen die Stempel nur auf diesem Handy.</p>
        <div className="flex gap-2 pt-2">
          <Button icon={Export} className="flex-1" size="sm">
            Daten herunterladen
          </Button>
          <Button tone="ghost" className="flex-1" size="sm">
            Alles löschen
          </Button>
        </div>
      </div>
      <Foot />
    </Screen>
  );
}

export function Willkommen({ step }: { step: number }) {
  const app = useApp();
  const nav = useNav();
  const s = Math.min(3, Math.max(1, step));
  return (
    <Screen bare>
      <div className="flex h-full flex-col">
        <div className="flex gap-1.5 px-5 pt-3" aria-label={`Schritt ${s} von 3`}>
          {[1, 2, 3].map((i) => (
            <span key={i} className={cx("h-1 flex-1 rounded-full", i <= s ? "bg-lit" : "bg-surface-2")} />
          ))}
        </div>
        <div className="flex flex-1 flex-col px-6 pt-10">
          {s === 1 && (
            <>
              <div className="relative h-[220px]">
                {BARS.map((b, i) => (
                  <BarMark
                    key={b.id}
                    id={b.id}
                    variant="stamp"
                    size={104}
                    rotate={[-12, 8, -4, 14, -9][i]}
                    className="absolute"
                    style={{ left: `${[2, 40, 18, 56, 30][i]}%`, top: [0, 6, 92, 104, 150][i] - 20 }}
                  />
                ))}
              </div>
              <h1 className="display mt-6 text-[2.25rem] font-semibold leading-[1.06]" style={{ fontVariationSettings: '"opsz" 60' }}>
                Wer hat noch offen?
              </h1>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-fg-2">
                Die fünf Bars der Moosburger Altstadt an einem Ort: wer offen hat und bis wann, was heute läuft, und ein Pass, der mit jeder Bar voller wird.
              </p>
            </>
          )}
          {s === 2 && (
            <>
              <h1 className="display text-[2.25rem] font-semibold leading-[1.06]" style={{ fontVariationSettings: '"opsz" 60' }}>
                Bist du 18?
              </h1>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-fg-2">
                Manche Angebote haben mit Alkohol zu tun. Die zeigen wir erst ab 18. Deine Antwort bleibt auf dem Handy; kontrolliert wird an der Theke.
              </p>
              <div className="mt-8 space-y-2.5">
                <Button tone={app.adult ? "lit" : "quiet"} size="lg" className="w-full" onClick={() => app.setAdult(true)}>
                  Ja, 18 oder älter
                </Button>
                <Button tone={!app.adult ? "lit" : "quiet"} size="lg" className="w-full" onClick={() => app.setAdult(false)}>
                  Nein
                </Button>
              </div>
            </>
          )}
          {s === 3 && (
            <>
              <DeviceMobile size={56} className="text-lit-fg" />
              <h1 className="display mt-5 text-[2.25rem] font-semibold leading-[1.06]" style={{ fontVariationSettings: '"opsz" 60' }}>
                Auf den Home-Bildschirm
              </h1>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-fg-2">
                Dann öffnet sie wie eine App, zeigt den letzten Stand auch ohne Netz, und auf dem iPhone kommen nur so Nachrichten an.
              </p>
              <ol className="mt-6 space-y-3 text-[1rem] text-fg-2">
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface">
                    <Export size={20} className="text-fg" />
                  </span>
                  Unten auf „Teilen“ tippen
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface text-[1.25rem] font-semibold text-fg">+</span>
                  „Zum Home-Bildschirm“
                </li>
              </ol>
            </>
          )}
        </div>
        <div className="flex items-center gap-3 px-5 pb-10 pt-4">
          {s > 1 && (
            <Button tone="ghost" onClick={() => nav.go(`gast/willkommen/${s - 1}`)}>
              Zurück
            </Button>
          )}
          <Button tone="lit" size="lg" className="flex-1" onClick={() => nav.go(s < 3 ? `gast/willkommen/${s + 1}` : "gast/heute")}>
            {s < 3 ? "Weiter" : "Los geht's"} <ArrowRight size={18} weight="bold" />
          </Button>
        </div>
      </div>
    </Screen>
  );
}

export function Werben() {
  return (
    <Screen title="Freunde werben" back tabs="gast" active="pass">
      <div className="px-5 pt-3">
        <div className="flex items-center gap-3">
          <Users size={40} className="text-lit-fg" />
          <p className="display text-[1.5rem] font-semibold leading-tight">+20 Punkte für euch beide</p>
        </div>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">
          Sobald jemand mit deinem Link zum ersten Mal an einer Theke gestempelt wird. Nicht beim Anmelden, damit niemand Konten erfindet.
        </p>
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-line p-3">
          <span className="nums min-w-0 flex-1 truncate text-[0.9375rem] font-semibold">moosburg.eu/boazn/?von=vroni-k7q4</span>
          <Button size="sm" icon={Copy}>
            Kopieren
          </Button>
        </div>
        <Button tone="lit" size="lg" className="mt-3 w-full">
          Per WhatsApp schicken
        </Button>
        <p className="mt-5 text-[0.8125rem] leading-relaxed text-fg-3">Höchstens fünf geworbene Freunde zählen im Jahr.</p>
      </div>
      <Foot />
    </Screen>
  );
}

export function Rueckblick() {
  const item = MATERIAL.find((m) => m.id === "rueckblick");
  const scale = item ? Math.min(350 / item.w, 560 / item.h) : 1;
  return (
    <Screen title="Dein Jahr" back tabs="gast" active="pass">
      <div className="flex justify-center px-5 pt-2">
        {item ? (
          <div className="overflow-hidden rounded-xl" style={{ width: item.w * scale, height: item.h * scale }}>
            <div className="origin-top-left" style={{ width: item.w, height: item.h, transform: `scale(${scale})` }}>
              {item.render()}
            </div>
          </div>
        ) : (
          <div className="grid h-[480px] w-full place-items-center rounded-xl border border-dashed border-line text-fg-3">Rückblick folgt</div>
        )}
      </div>
      <div className="flex gap-2 px-5 pt-5">
        <Button tone="lit" className="flex-1" icon={Export}>
          Teilen
        </Button>
      </div>
      <p className="px-5 pt-3 text-[0.8125rem] leading-relaxed text-fg-3">Ab Januar für das Vorjahr. Steht nichts über Getränke drin, nur wo und wie oft.</p>
      <Foot />
    </Screen>
  );
}
