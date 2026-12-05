import {
  ArrowsClockwise,
  CalendarDots,
  CalendarPlus,
  Camera,
  CaretRight,
  ChartBar,
  Clock,
  Copy,
  DeviceMobile,
  FilePdf,
  Gift,
  InstagramLogo,
  Key,
  ShareFat,
  SignOut,
  Stamp,
  Storefront,
  Tag,
  UserCircle,
  Users,
  type Icon,
} from "@phosphor-icons/react";
import { useState } from "react";
import { BAR, EVENT_KIND } from "@/data/demo";
import { useNav } from "@/lib/nav";
import { useApp } from "@/lib/store";
import { MATERIAL } from "@/material";
import { dateLong, hhmm, nightOf } from "@/lib/zeit";
import { BarMark, Button, FakeQR, Row, SectionHead, cx, nBars } from "@/ui/kit";
import { Chip, Note, WirtScreen, inputCls, useSnack } from "./parts";

/* ---------- Team und Geräte ---------- */

export function Team() {
  const { myBar } = useApp();
  const bar = BAR[myBar];
  const [devices, setDevices] = useState([
    { id: "vorne", name: "Theke vorne", what: "Android, zuletzt vor 2 Min." },
    { id: "kasse", name: "Kasse hinten", what: "Android, zuletzt gestern" },
  ]);
  const [code, setCode] = useState(`${bar.name.replace(/\s/g, "").slice(0, 6).toUpperCase()}-7Q4K`);
  const [pairing, setPairing] = useState(false);
  const snack = useSnack();

  return (
    <WirtScreen title="Team und Geräte" active="mehr">
      <Note className="pt-4">
        Aushilfen wechseln oft. Statt jede einzeln einzuladen, meldet ihr ein Gerät an. Wer daran steht, kann stempeln und Signale setzen, aber keine
        Zeiten, Deals oder Zahlen ändern.
      </Note>

      <SectionHead>Inhaber</SectionHead>
      <div className="mx-4 overflow-hidden rounded-xl border border-line bg-surface">
        <Row left={<UserCircle size={36} weight="fill" className="text-fg-3" />} title={`${bar.owner}, ${bar.name}`} sub="Darf alles, auch Zahlen sehen" />
        <p className="border-t border-line px-4 py-3 text-[0.8125rem] leading-snug text-fg-3">
          Anmeldung kommt mit dem eigenen Server: über Google, Apple oder einen Link per Mail. Kein Passwort.
        </p>
      </div>

      <SectionHead>Thekengeräte</SectionHead>
      <ul className="mx-4 overflow-hidden rounded-xl border border-line bg-surface">
        {devices.map((d, i) => (
          <li key={d.id} className={cx("flex items-center gap-3 px-4 py-3", i > 0 && "border-t border-line")}>
            <DeviceMobile size={26} className="shrink-0 text-lit-fg" />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{d.name}</span>
              <span className="block text-[0.8125rem] text-fg-3">{d.what}</span>
            </span>
            <Button
              tone="ghost"
              size="sm"
              icon={SignOut}
              onClick={() => {
                setDevices((x) => x.filter((y) => y.id !== d.id));
                snack.show(`${d.name} abgemeldet`, () => setDevices((x) => [...x.slice(0, i), d, ...x.slice(i)]));
              }}
            >
              Abmelden
            </Button>
          </li>
        ))}
        {devices.length === 0 && <li className="px-4 py-4 text-[0.9375rem] text-fg-3">Kein Gerät angemeldet.</li>}
      </ul>

      <div className="mx-4 mt-3 rounded-xl border border-line bg-surface p-4">
        <p className="text-[0.875rem] font-semibold text-fg-2">Thekencode</p>
        <p className="display nums mt-1 text-[2rem] font-semibold tracking-wide">{code}</p>
        <p className="mt-1 text-[0.8125rem] leading-snug text-fg-3">Für ein neues Gerät, wenn die Kamera streikt. Hängt nicht an der Wand.</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Button tone="lit" icon={DeviceMobile} onClick={() => setPairing((p) => !p)}>
            Gerät koppeln
          </Button>
          <Button
            tone="quiet"
            icon={ArrowsClockwise}
            onClick={() => {
              const old = code;
              setCode(`${code.split("-")[0]}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`);
              snack.show("Neuer Code, der alte gilt nicht mehr", () => setCode(old));
            }}
          >
            Neuer Code
          </Button>
        </div>
        {pairing && (
          <div className="mt-4 flex items-center gap-4 rounded-lg bg-surface-2 p-3">
            <FakeQR seed={code} size={104} />
            <p className="text-[0.875rem] leading-snug text-fg-2">
              Am neuen Gerät die Wirt-App öffnen und diesen Code scannen. Gilt zehn Minuten.
            </p>
          </div>
        )}
      </div>
      <div className="h-6" />
      {snack.el}
    </WirtScreen>
  );
}

/* ---------- Fundsachen ---------- */

const WHEN = ["Heute", "Gestern", "Vorgestern"];

export function Fundsachen() {
  const { myBar, lost, addLost } = useApp();
  const [what, setWhat] = useState("");
  const [when, setWhen] = useState("Heute");
  const [kept, setKept] = useState("liegt hinter der Theke");
  const [gone, setGone] = useState<string[]>([]);
  const snack = useSnack();
  const visible = lost.filter((l) => !gone.includes(l.id));
  const own = visible.filter((l) => l.bar === myBar);
  const others = visible.filter((l) => l.bar !== myBar);

  return (
    <WirtScreen title="Fundsachen" active="theke">
      <div className="mx-4 mt-4 rounded-xl border border-line bg-surface p-4">
        <div className="flex gap-3">
          <button
            type="button"
            className="grid h-[84px] w-[84px] shrink-0 place-items-center rounded-lg border border-dashed border-line text-fg-3 hover:border-lit hover:text-fg-2"
            aria-label="Foto machen"
          >
            <span className="flex flex-col items-center gap-1 text-[0.75rem] font-semibold">
              <Camera size={26} />
              Foto
            </span>
          </button>
          <div className="min-w-0 flex-1 space-y-2">
            <input className={inputCls} value={what} onChange={(e) => setWhat(e.target.value)} placeholder="Was ist es?" aria-label="Was ist es?" />
            <input className={inputCls} value={kept} onChange={(e) => setKept(e.target.value)} aria-label="Wo liegt es?" />
          </div>
        </div>
        <div className="mt-3 flex gap-1.5">
          {WHEN.map((w) => (
            <Chip key={w} on={when === w} onClick={() => setWhen(w)} className="h-9 flex-1 px-2 text-[0.875rem]">
              {w}
            </Chip>
          ))}
        </div>
        <Button
          tone="lit"
          className="mt-3 w-full"
          disabled={!what.trim()}
          onClick={() => {
            const id = `f${Date.now()}`;
            addLost({ id, bar: myBar, what: what.trim(), when, kept });
            setWhat("");
            snack.show("Steht in der App unter Fundsachen", () => setGone((g) => [...g, id]));
          }}
        >
          Eintragen
        </Button>
      </div>

      <SectionHead>Bei euch</SectionHead>
      {own.length === 0 ? (
        <p className="mx-4 rounded-xl border border-dashed border-line p-4 text-[0.9375rem] text-fg-3">Nichts liegen geblieben.</p>
      ) : (
        <ul className="mx-4 overflow-hidden rounded-xl border border-line bg-surface">
          {own.map((l, i) => (
            <li key={l.id} className={cx("flex items-center gap-3 px-4 py-3", i > 0 && "border-t border-line")}>
              <Key size={22} className="shrink-0 text-lit-fg" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{l.what}</span>
                <span className="block text-[0.8125rem] text-fg-3">
                  {l.when}, {l.kept}
                </span>
              </span>
              <Button
                tone="quiet"
                size="sm"
                onClick={() => {
                  setGone((g) => [...g, l.id]);
                  snack.show(`${l.what}: abgeholt`, () => setGone((g) => g.filter((x) => x !== l.id)));
                }}
              >
                Abgeholt
              </Button>
            </li>
          ))}
        </ul>
      )}

      <SectionHead>In den anderen Bars</SectionHead>
      <ul className="mx-4 overflow-hidden rounded-xl border border-line bg-surface">
        {others.map((l, i) => (
          <li key={l.id} className={cx("flex items-center gap-3 px-4 py-3", i > 0 && "border-t border-line")}>
            <BarMark id={l.bar} size={28} />
            <span className="min-w-0 flex-1">
              <span className="block text-[0.9375rem] font-semibold text-fg-2">{l.what}</span>
              <span className="block text-[0.8125rem] text-fg-3">
                {BAR[l.bar].name}, {l.when}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <Note>Wer etwas sucht, fragt oft in der falschen Bar. Deshalb sieht jede Bar die Liste aller.</Note>
      <div className="h-6" />
      {snack.el}
    </WirtScreen>
  );
}

/* ---------- Material ---------- */

const PREVIEWS = [
  { id: "story-event", label: "Story" },
  { id: "post-event", label: "Beitrag" },
  { id: "a4-event", label: "Aushang A4" },
  { id: "whatsapp", label: "WhatsApp" },
];

function Preview({ id, label, width }: { id: string; label: string; width: number }) {
  const item = MATERIAL.find((m) => m.id === id);
  if (!item)
    return (
      <figure>
        <div className="grid place-items-center rounded-lg border border-dashed border-line text-[0.8125rem] text-fg-3" style={{ width, height: width * 1.4 }}>
          kommt noch
        </div>
        <figcaption className="mt-1.5 text-[0.8125rem] font-semibold text-fg-2">{label}</figcaption>
      </figure>
    );
  const s = width / item.w;
  return (
    <figure>
      <div className="overflow-hidden rounded-lg shadow-[0_4px_16px_rgb(0_0_0/0.4)]" style={{ width, height: item.h * s }}>
        <div className="origin-top-left" style={{ width: item.w, height: item.h, transform: `scale(${s})` }}>
          {item.render()}
        </div>
      </div>
      <figcaption className="mt-1.5 text-[0.8125rem] font-semibold text-fg-2">{label}</figcaption>
    </figure>
  );
}

export function Material() {
  const { myBar, events, now } = useApp();
  const own = events.filter((e) => e.bars.includes(myBar) && new Date(e.starts) >= nightOf(now));
  const [sel, setSel] = useState(own[0]?.id);
  const ev = own.find((e) => e.id === sel) ?? own[0];
  const snack = useSnack();
  const text = ev
    ? `${dateLong(new Date(ev.starts))}, ${hhmm(new Date(ev.starts))} · ${ev.joint ? nBars(ev.bars.length) : BAR[myBar].name}\n${ev.title}\n${ev.text}\n\nWer hat noch offen: moosburg.eu/boazn`
    : "";

  return (
    <WirtScreen title="Material erzeugen" active="events">
      <p className="px-5 pt-4 text-[0.875rem] font-semibold text-fg-2">Für welches Event?</p>
      <div className="reihe flex gap-2 overflow-x-auto px-5 pt-2">
        {own.map((e) => (
          <Chip key={e.id} on={e.id === ev?.id} onClick={() => setSel(e.id)} className="h-auto shrink-0 flex-col items-start py-2 text-left">
            <span className="text-[0.875rem]">{e.title}</span>
            <span className={cx("text-[0.75rem] font-normal", e.id === ev?.id ? "" : "text-fg-3")}>
              {EVENT_KIND[e.kind]} · {new Date(e.starts).getDate()}.{new Date(e.starts).getMonth() + 1}.
            </span>
          </Chip>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-4 px-5 pt-5">
        {PREVIEWS.map((p) => (
          <Preview key={p.id} id={p.id} label={p.label} width={163} />
        ))}
      </div>
      <p className="px-5 pt-3 text-[0.8125rem] leading-snug text-fg-3">
        Die Vorschauen zeigen das Beispiel-Event. In der echten App füllen sie sich aus dem gewählten Eintrag, mit eurem Logo statt der Stempelmarke.
      </p>

      <SectionHead>Text für WhatsApp</SectionHead>
      <pre className="mx-4 whitespace-pre-wrap rounded-xl border border-line bg-surface p-4 font-sans text-[0.9375rem] leading-snug">{text}</pre>

      <div className="grid grid-cols-3 gap-2 px-4 pt-4">
        <Button tone="lit" icon={ShareFat} className="px-2" onClick={() => snack.show("Öffnet das Teilen-Menü des Handys")}>
          Teilen
        </Button>
        <Button tone="quiet" icon={FilePdf} className="px-2" onClick={() => snack.show("PDF für den Aushang erzeugt")}>
          PDF
        </Button>
        <Button
          tone="quiet"
          icon={Copy}
          className="px-2"
          onClick={() => {
            navigator.clipboard?.writeText(text).catch(() => {});
            snack.show("Text kopiert");
          }}
        >
          Text
        </Button>
      </div>
      <Note>Einmal eintragen, dreimal nutzen: App, Instagram, Aushang. Das ist der Teil, der euch Zeit spart.</Note>
      <div className="h-6" />
      {snack.el}
    </WirtScreen>
  );
}

/* ---------- Mehr ---------- */

const MENU: { title: string; items: [Icon, string, string, string][] }[] = [
  {
    title: "An der Theke",
    items: [
      [Clock, "Öffnungszeiten", "Die normale Woche, Küche, Betriebsferien", "wirt/zeiten"],
      [Tag, "Deal anlegen", "Restposten, Happy Hour, Dauerhaftes", "wirt/deal-neu"],
      [Key, "Fundsachen", "Eintragen und abhaken", "wirt/fundsachen"],
      [Gift, "Einlösung bestätigen", "Wenn ein Gast eine Belohnung zeigt", "wirt/einloesen"],
    ],
  },
  {
    title: "Planen",
    items: [
      [CalendarPlus, "Event anlegen", "Mit Kollisionshinweis", "wirt/event-neu"],
      [Copy, "Monat kopieren", "Dezember nach Januar", "wirt/kopieren"],
      [CalendarDots, "Wirte-Kalender", "Alle Bars, Entwürfe, Künstlerpool", "wirt/kalender"],
      [InstagramLogo, "Material erzeugen", "Story, Beitrag, Aushang, WhatsApp", "wirt/material"],
    ],
  },
  {
    title: "Programm",
    items: [
      [Stamp, "Was ein Level bringt", "Eure Vorteile, eure Kosten", "wirt/perks"],
      [ChartBar, "Zahlen", "Nur zusammengefasst", "wirt/zahlen"],
    ],
  },
  {
    title: "Zugang",
    items: [[Users, "Team und Geräte", "Thekengeräte statt Personalkonten", "wirt/team"]],
  },
];

export function Mehr() {
  const nav = useNav();
  return (
    <WirtScreen active="mehr">
      {MENU.map((g) => (
        <section key={g.title}>
          <SectionHead>{g.title}</SectionHead>
          <div className="mx-4 overflow-hidden rounded-xl border border-line bg-surface">
            {g.items.map(([I, t, s, to], i) => (
              <Row
                key={to}
                className={cx(i > 0 && "border-t border-line")}
                onClick={() => nav.go(to)}
                left={<I size={22} className="text-lit-fg" />}
                title={t}
                sub={s}
                right={<CaretRight size={18} className="text-fg-3" />}
              />
            ))}
          </div>
        </section>
      ))}
      <div className="mx-4 mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <Row
          onClick={() => nav.go("gast/heute")}
          left={<Storefront size={22} className="text-fg-2" />}
          title="Gast-Ansicht"
          sub="So sieht es auf dem Handy der Gäste aus"
          right={<CaretRight size={18} className="text-fg-3" />}
        />
      </div>
      <p className="px-5 pb-6 pt-4 text-[0.8125rem] text-fg-3">Prototyp mit Platzhalter-Daten. Nichts wird gespeichert.</p>
    </WirtScreen>
  );
}
