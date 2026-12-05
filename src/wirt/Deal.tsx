import { CheckCircle, Clock, Hourglass, Info, Minus, Plus, Tag, type Icon } from "@phosphor-icons/react";
import { useState } from "react";
import { BAR, DEAL_TYPE, type Deal, type DealType } from "@/data/demo";
import { useNav } from "@/lib/nav";
import { useApp, useBarNow } from "@/lib/store";
import { dateShort, dayShort, hhmm, weekday } from "@/lib/zeit";
import { BarMark, Button, Sticker, Toggle, cx } from "@/ui/kit";
import { Chip, Note, WirtScreen, addDays, inputCls, isoLocal } from "./parts";

const TYPES: { id: DealType; icon: Icon; title: string; sub: string }[] = [
  { id: "restposten", icon: Hourglass, title: "Restposten", sub: "Etwas muss weg: Fass, Küche, Kuchen. Läuft von selbst ab." },
  { id: "happy_hour", icon: Clock, title: "Happy Hour", sub: "Kommt wieder, zu einer festen Uhrzeit." },
  { id: "standing", icon: Tag, title: "Dauerhaft", sub: "Gilt, bis ihr es abschaltet." },
];

const IDEAS: Record<DealType, { title: string; text: string; alcoholic: boolean }[]> = {
  restposten: [
    { title: "Angebrochenes Fass", text: "Die Halbe günstiger, bis das Fass leer ist.", alcoholic: true },
    { title: "Tagesgericht von heute", text: "Solange da, zum halben Preis.", alcoholic: false },
    { title: "Kuchen vom Nachmittag", text: "Das letzte Blech.", alcoholic: false },
  ],
  happy_hour: [
    { title: "Erste Stunde", text: "Die erste Stunde nach Öffnung günstiger.", alcoholic: true },
    { title: "Alkoholfreie Cocktails", text: "Die ganze Karte ohne Alkohol günstiger.", alcoholic: false },
    { title: "Suppe ab Mitternacht", text: "Aus dem großen Topf.", alcoholic: false },
  ],
  standing: [
    { title: "Wer fährt, trinkt umsonst", text: "Ein alkoholfreies Getränk aufs Haus für die Person am Steuer.", alcoholic: false },
    { title: "Brotzeit zum Kartenspiel", text: "Für jeden Tisch, an dem gespielt wird.", alcoholic: false },
    { title: "Leitungswasser ohne Fragen", text: "Immer, kostenlos, ohne dass man fragen muss.", alcoholic: false },
  ],
};

type Until = "close" | "2h" | "sunday";

export function DealNeu() {
  const nav = useNav();
  const { myBar, now, addDeal, removeDeal } = useApp();
  const { state } = useBarNow(myBar);
  const [step, setStep] = useState(1);
  const [type, setType] = useState<DealType>("restposten");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [withQty, setWithQty] = useState(false);
  const [qty, setQty] = useState(6);
  const [until, setUntil] = useState<Until>("close");
  const [from, setFrom] = useState("20:00");
  const [to, setTo] = useState("21:00");
  const [days, setDays] = useState<number[]>([5, 6]);
  const [alcoholic, setAlcoholic] = useState(false);
  const [done, setDone] = useState<Deal | null>(null);

  const closeAt = state.kind === "open" || state.kind === "later" ? state.closes : new Date(now.getTime() + 3 * 3_600_000);
  const untilDate = (u: Until) => {
    if (u === "close") return closeAt;
    if (u === "2h") return new Date(now.getTime() + 2 * 3_600_000);
    let d = new Date(now);
    while (weekday(d) !== 7) d = addDays(d, 1);
    d.setHours(23, 59, 0, 0);
    return d;
  };
  const untilText = (u: Until) => {
    const d = untilDate(u);
    return u === "sunday" ? `bis ${dateShort(d)}` : `bis ${hhmm(d)}`;
  };

  const pick = (idea: (typeof IDEAS)[DealType][number]) => {
    setTitle(idea.title);
    setText(idea.text);
    setAlcoholic(idea.alcoholic);
    setStep(3);
  };

  const publish = () => {
    const d: Deal = {
      id: `neu-${Date.now()}`,
      bar: myBar,
      type,
      title: title.trim(),
      text: text.trim(),
      alcoholic,
      until: type === "restposten" ? isoLocal(untilDate(until)) : undefined,
      windows: type === "happy_hour" ? [{ days, from, to }] : undefined,
      quantity: type === "restposten" && withQty ? qty : undefined,
    };
    addDeal(d);
    setDone(d);
  };

  if (done)
    return (
      <WirtScreen title="Deal anlegen" active="theke">
        <div className="px-5 pt-8 text-center">
          <CheckCircle size={56} weight="fill" className="mx-auto text-lit" />
          <h2 className="display mt-3 text-[1.625rem] font-semibold">Steht drin</h2>
          <p className="mt-1.5 text-[0.9375rem] text-fg-2">
            {done.type === "restposten"
              ? `Gäste sehen es sofort. Läuft ${untilText(until)} von selbst ab.`
              : done.type === "happy_hour"
                ? `Erscheint ab jetzt immer ${days.map(dayShort).join(", ")}, ${from} bis ${to}.`
                : "Gilt, bis ihr es abschaltet."}
          </p>
        </div>
        <div className="grid gap-2.5 px-4 pt-6">
          <Button tone="lit" size="lg" onClick={() => nav.go("wirt/theke")}>
            Zur Theke
          </Button>
          <Button
            tone="quiet"
            onClick={() => {
              removeDeal(done.id);
              setDone(null);
              setStep(1);
            }}
          >
            Rückgängig
          </Button>
        </div>
      </WirtScreen>
    );

  return (
    <WirtScreen title="Deal anlegen" active="theke">
      <div className="px-5 pt-4">
        <div className="flex gap-1.5" aria-hidden>
          {[1, 2, 3].map((s) => (
            <span key={s} className={cx("h-1.5 flex-1 rounded-full", s <= step ? "bg-lit" : "bg-surface-2")} />
          ))}
        </div>
        <p className="mt-2 flex items-center justify-between text-[0.8125rem] text-fg-3">
          <span>Schritt {step} von 3</span>
          {step > 1 && (
            <button type="button" onClick={() => setStep(step - 1)} className="font-semibold text-lit-fg hover:underline">
              Zurück
            </button>
          )}
        </p>
      </div>

      {step === 1 && (
        <>
          <h2 className="display px-5 pt-4 text-[1.5rem] font-semibold">Was für ein Deal?</h2>
          <div className="grid gap-2.5 px-4 pt-4">
            {TYPES.map((t) => {
              const I = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setType(t.id);
                    setTitle("");
                    setText("");
                    setStep(2);
                  }}
                  className="flex items-center gap-4 rounded-xl border border-line bg-surface p-4 text-left hover:bg-surface-2 active:scale-[0.99]"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-surface-2 text-lit-fg">
                    <I size={26} />
                  </span>
                  <span>
                    <span className="block text-[1.0625rem] font-bold">{t.title}</span>
                    <span className="mt-0.5 block text-[0.875rem] leading-snug text-fg-3">{t.sub}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h2 className="display px-5 pt-4 text-[1.5rem] font-semibold">Was gibt es?</h2>
          <div className="flex flex-wrap gap-2 px-5 pt-3">
            {IDEAS[type].map((i) => (
              <Chip key={i.title} onClick={() => pick(i)}>
                {i.title}
              </Chip>
            ))}
          </div>
          <p className="px-5 pt-4 text-[0.875rem] font-semibold text-fg-2">Oder selbst schreiben</p>
          <div className="space-y-2 px-5 pt-1.5">
            <input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Kurz: was ist es?" />
            <input className={inputCls} value={text} onChange={(e) => setText(e.target.value)} placeholder="Ein Satz dazu (optional)" />
          </div>
          {type === "restposten" && (
            <div className="mx-5 mt-4 rounded-xl border border-line bg-surface p-4">
              <div className="flex items-center gap-3">
                <span className="flex-1">
                  <span className="block font-semibold">Stückzahl angeben</span>
                  <span className="block text-[0.8125rem] text-fg-3">Gäste sehen „noch 6“, ihr zählt an der Theke runter</span>
                </span>
                <Toggle on={withQty} onChange={setWithQty} label="Stückzahl angeben" />
              </div>
              {withQty && (
                <div className="mt-3 flex items-center justify-center gap-5">
                  <button
                    type="button"
                    aria-label="Eins weniger"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="grid h-12 w-12 place-items-center rounded-full border border-line hover:bg-surface-2"
                  >
                    <Minus size={20} weight="bold" />
                  </button>
                  <span className="display nums w-14 text-center text-[2.25rem] font-semibold">{qty}</span>
                  <button
                    type="button"
                    aria-label="Eins mehr"
                    onClick={() => setQty((q) => q + 1)}
                    className="grid h-12 w-12 place-items-center rounded-full border border-line hover:bg-surface-2"
                  >
                    <Plus size={20} weight="bold" />
                  </button>
                </div>
              )}
            </div>
          )}
          <div className="px-4 pt-5">
            <Button tone="lit" size="lg" className="w-full" disabled={!title.trim()} onClick={() => setStep(3)}>
              Weiter
            </Button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h2 className="display px-5 pt-4 text-[1.5rem] font-semibold">
            {type === "restposten" ? "Bis wann?" : type === "happy_hour" ? "Wann?" : "Fast fertig"}
          </h2>
          {type === "restposten" && (
            <div className="grid grid-cols-3 gap-2 px-5 pt-3">
              {(["close", "2h", "sunday"] as Until[]).map((u) => (
                <Chip key={u} on={until === u} onClick={() => setUntil(u)} className="h-auto flex-col py-2.5">
                  <span>{u === "close" ? "Ladenschluss" : u === "2h" ? "2 Std." : "Sonntag"}</span>
                  <span className={cx("text-[0.75rem] font-normal", until === u ? "" : "text-fg-3")}>{untilText(u)}</span>
                </Chip>
              ))}
            </div>
          )}
          {type === "happy_hour" && (
            <div className="px-5 pt-3">
              <div className="flex items-center gap-2">
                <input type="time" value={from} onChange={(e) => setFrom(e.target.value)} className={cx(inputCls, "nums w-[110px] text-center")} aria-label="von" />
                <span className="text-fg-3">bis</span>
                <input type="time" value={to} onChange={(e) => setTo(e.target.value)} className={cx(inputCls, "nums w-[110px] text-center")} aria-label="bis" />
              </div>
              <div className="mt-3 flex gap-1.5">
                {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                  <Chip
                    key={d}
                    on={days.includes(d)}
                    onClick={() => setDays((x) => (x.includes(d) ? x.filter((y) => y !== d) : [...x, d].sort()))}
                    className="h-10 flex-1 px-0"
                  >
                    {dayShort(d)}
                  </Chip>
                ))}
              </div>
            </div>
          )}
          {type === "standing" && <p className="px-5 pt-2 text-[0.9375rem] text-fg-2">Gilt ab sofort, bis ihr es abschaltet.</p>}

          <div className="mx-5 mt-4 flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
            <span className="flex-1">
              <span className="block font-semibold">Alkoholisch</span>
              <span className="block text-[0.8125rem] text-fg-3">Dann sehen es nur Gäste, die 18+ angegeben haben</span>
            </span>
            <Toggle on={alcoholic} onChange={setAlcoholic} label="Alkoholisch" />
          </div>

          <p className="px-5 pb-2 pt-5 text-[0.875rem] font-semibold text-fg-2">So sehen es Gäste</p>
          <div className="mx-5 flex gap-3 rounded-xl border border-line bg-surface p-4">
            <BarMark id={myBar} size={40} />
            <div className="min-w-0 flex-1">
              <p className="text-[0.75rem] font-semibold text-fg-3">
                {BAR[myBar].name} · {DEAL_TYPE[type]}
              </p>
              <p className="mt-0.5 text-[1.0625rem] font-bold leading-snug">{title || "Ohne Titel"}</p>
              {text && <p className="mt-0.5 text-[0.875rem] leading-snug text-fg-2">{text}</p>}
              <div className="mt-2 flex flex-wrap gap-2">
                {type === "restposten" && withQty && (
                  <Sticker tone="lit" rotate={-2}>
                    noch {qty}
                  </Sticker>
                )}
                {type === "restposten" && (
                  <Sticker tone="plain" rotate={1}>
                    {untilText(until)}
                  </Sticker>
                )}
                {type === "happy_hour" && (
                  <Sticker tone="plain" rotate={1}>
                    {days.map(dayShort).join(" ")} · {from}–{to}
                  </Sticker>
                )}
                {alcoholic && (
                  <Sticker tone="plain" rotate={-1}>
                    18+
                  </Sticker>
                )}
              </div>
            </div>
          </div>
          <Note icon={<Info size={18} />}>Jede Bar setzt ihre Preise selbst. Gemeinsame Preise oder Absprachen gibt es hier nicht, auch nicht bei gemeinsamen Abenden.</Note>
          <div className="sticky bottom-0 border-t border-line bg-ground px-4 py-3">
            <Button tone="lit" size="lg" className="w-full" disabled={!title.trim() || (type === "happy_hour" && days.length === 0)} onClick={publish}>
              Veröffentlichen
            </Button>
          </div>
        </>
      )}
    </WirtScreen>
  );
}
