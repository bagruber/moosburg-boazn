// Gemeinsamer Zustand des Prototyps. Gast- und Wirt-Ansicht lesen denselben
// Stand: Setzt der Wirt „Letzte Runde“, sieht der Gast es sofort. Nichts wird
// gespeichert; ein Neuladen setzt alles zurück.

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import {
  BAR,
  BARS,
  DEALS,
  EVENTS,
  GUEST,
  LOST,
  OVERRIDES,
  PRESETS,
  type BarEvent,
  type BarId,
  type Deal,
  type NameId,
  type Override,
  type PresetId,
} from "@/data/demo";
import { isoDate, kitchenOpen, nightOf, openState, type OpenState } from "./zeit";

export type ThemeId = "tinte" | "tiefrot" | "tag";
export type StartVariant = "deckel" | "achse" | "fenster";
export type CheckinMethod = "qr" | "nfc" | "karte" | "papier";

export interface Signals {
  lastRound: boolean;
  kitchenClosed: boolean;
  closedToday: boolean;
  extendedUntil?: string;
  laterOpen?: string;
}

const noSignals = (): Record<BarId, Signals> =>
  Object.fromEntries(BARS.map((b) => [b.id, { lastRound: false, kitchenClosed: false, closedToday: false }])) as Record<
    BarId,
    Signals
  >;

const presetSignals = (p: PresetId) => {
  const s = noSignals();
  if (p === "sa-nacht") {
    s.larifari.lastRound = true;
  }
  return s;
};

export interface LostItem {
  id: string;
  bar: BarId;
  what: string;
  when: string;
  kept: string;
}

interface AppState {
  preset: PresetId;
  now: Date;
  theme: ThemeId;
  nameId: NameId;
  variant: StartVariant;
  adult: boolean;
  signals: Record<BarId, Signals>;
  going: string[];
  stamps: BarId[];
  points: number;
  dealLeft: Record<string, number>;
  extraDeals: Deal[];
  extraEvents: BarEvent[];
  lost: LostItem[];
  myBar: BarId;
  method: CheckinMethod;
  lastStamp: { bar: BarId; at: number; first: boolean } | null;
}

interface Actions {
  setPreset(p: PresetId): void;
  setTheme(t: ThemeId): void;
  setName(n: NameId): void;
  setVariant(v: StartVariant): void;
  setAdult(a: boolean): void;
  setSignal(bar: BarId, patch: Partial<Signals>): void;
  toggleGoing(eventId: string): void;
  stamp(bar: BarId): { ok: boolean; first: boolean };
  takeDeal(id: string): void;
  addDeal(d: Deal): void;
  removeDeal(id: string): void;
  addEvents(e: BarEvent[]): void;
  addLost(l: LostItem): void;
  setMyBar(b: BarId): void;
  setMethod(m: CheckinMethod): void;
}

type Store = AppState & Actions & { overrides: Override[]; events: BarEvent[]; deals: Deal[] };

const Ctx = createContext<Store | null>(null);

const initialDealLeft = () =>
  Object.fromEntries(DEALS.filter((d) => d.quantity != null).map((d) => [d.id, d.quantity!])) as Record<string, number>;

/** Startwerte für ein eigenes Telefon auf dem Board (etwa „Ein Abend“ mit fester Uhrzeit). */
export type Initial = Partial<Pick<AppState, "myBar" | "variant" | "method" | "lastStamp">> & {
  preset?: PresetId;
  lastRound?: BarId[];
};

/** Werte, die ein eingebettetes Telefon von den Stellschrauben des Boards übernimmt. */
export type Sync = Pick<AppState, "theme" | "nameId" | "adult">;

export function AppProvider({ children, initial, sync }: { children: ReactNode; initial?: Initial; sync?: Sync }) {
  const [s0, set] = useState<AppState>(() => {
    const preset = initial?.preset ?? "fr-abend";
    const signals = presetSignals(preset);
    for (const b of initial?.lastRound ?? []) signals[b].lastRound = true;
    return {
    preset,
    now: new Date(PRESETS.find((p) => p.id === preset)!.iso),
    theme: "tinte",
    nameId: "boazn",
    variant: initial?.variant ?? "deckel",
    adult: true,
    signals,
    going: ["kneipennacht"],
    stamps: [...GUEST.stamps],
    points: GUEST.points,
    dealLeft: initialDealLeft(),
    extraDeals: [],
    extraEvents: [],
    lost: [...LOST],
    myBar: initial?.myBar ?? "hirsch",
    method: initial?.method ?? "qr",
    lastStamp: initial?.lastStamp ?? null,
    };
  });
  const s = sync ? { ...s0, ...sync } : s0;

  const setPreset = useCallback((p: PresetId) => {
    const iso = PRESETS.find((x) => x.id === p)!.iso;
    set((s) => ({ ...s, preset: p, now: new Date(iso), signals: presetSignals(p) }));
  }, []);

  const store = useMemo<Store>(() => {
    const night = isoDate(nightOf(s.now));
    const derived: Override[] = [];
    for (const b of BARS) {
      const sig = s.signals[b.id];
      if (sig.closedToday) derived.push({ bar: b.id, date: night, kind: "closed", note: "Heute geschlossen" });
      else if (sig.extendedUntil || sig.laterOpen) {
        const reg = b.hours.find((h) => h.day === ((nightOf(s.now).getDay() + 6) % 7) + 1);
        const base = OVERRIDES.find((o) => o.bar === b.id && o.date === night);
        derived.push({
          bar: b.id,
          date: night,
          kind: "custom",
          opens: sig.laterOpen ?? base?.opens ?? reg?.opens ?? "20:00",
          closes: sig.extendedUntil ?? base?.closes ?? reg?.closes ?? "01:00",
          note: sig.extendedUntil ? `Heute länger bis ${sig.extendedUntil}` : `Heute erst ab ${sig.laterOpen}`,
        });
      }
    }
    // Abgeleitete Overrides des Abends gehen vor die festen.
    const overrides = [...derived, ...OVERRIDES.filter((o) => !derived.some((d) => d.bar === o.bar && d.date === o.date))];

    return {
      ...s,
      overrides,
      events: [...EVENTS, ...s.extraEvents].sort((a, b) => a.starts.localeCompare(b.starts)),
      deals: [...s.extraDeals, ...DEALS],
      setPreset,
      setTheme: (theme) => set((x) => ({ ...x, theme })),
      setName: (nameId) => set((x) => ({ ...x, nameId })),
      setVariant: (variant) => set((x) => ({ ...x, variant })),
      setAdult: (adult) => set((x) => ({ ...x, adult })),
      setSignal: (bar, patch) =>
        set((x) => ({ ...x, signals: { ...x.signals, [bar]: { ...x.signals[bar], ...patch } } })),
      toggleGoing: (id) =>
        set((x) => ({ ...x, going: x.going.includes(id) ? x.going.filter((g) => g !== id) : [...x.going, id] })),
      stamp: (bar) => {
        // Ein Check-in pro Bar und Abend. Im Prototyp heißt das: der Stempel,
        // der in dieser Sitzung schon gesetzt wurde, wird nicht doppelt gezählt.
        const already = s.lastStamp?.bar === bar;
        if (already) return { ok: false, first: false };
        const first = !s.stamps.includes(bar);
        set((x) => ({
          ...x,
          stamps: first ? [...x.stamps, bar] : x.stamps,
          points: x.points + 10 + (first ? 15 : 0),
          lastStamp: { bar, at: Date.now(), first },
        }));
        return { ok: true, first };
      },
      takeDeal: (id) =>
        set((x) => ({ ...x, dealLeft: { ...x.dealLeft, [id]: Math.max(0, (x.dealLeft[id] ?? 0) - 1) } })),
      addDeal: (d) =>
        set((x) => ({
          ...x,
          extraDeals: [d, ...x.extraDeals],
          dealLeft: d.quantity != null ? { ...x.dealLeft, [d.id]: d.quantity } : x.dealLeft,
        })),
      removeDeal: (id) => set((x) => ({ ...x, extraDeals: x.extraDeals.filter((d) => d.id !== id) })),
      addEvents: (e) => set((x) => ({ ...x, extraEvents: [...x.extraEvents, ...e] })),
      addLost: (l) => set((x) => ({ ...x, lost: [l, ...x.lost] })),
      setMyBar: (myBar) => set((x) => ({ ...x, myBar })),
      setMethod: (method) => set((x) => ({ ...x, method })),
    };
  }, [s, setPreset]);

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error("AppProvider fehlt");
  return v;
}

export interface BarNow {
  state: OpenState;
  kitchen: { open: boolean; until?: Date } | null;
  signals: Signals;
  /** Signal-Texte in der Reihenfolge, in der sie zählen. */
  flags: { text: string; tone: "action" | "plain" | "lit" }[];
}

export function useBarNow(id: BarId): BarNow {
  const { overrides, now, signals } = useApp();
  const bar = BAR[id];
  const state = openState(bar, overrides, now);
  const sig = signals[id];
  const k = bar.kitchen ? kitchenOpen(bar, now) : null;
  const kitchen = k && sig.kitchenClosed ? { open: false, until: k.until } : k;
  const flags: BarNow["flags"] = [];
  if (state.kind === "open") {
    if (sig.lastRound) flags.push({ text: "Letzte Runde", tone: "action" });
    if (bar.kitchen && kitchen && !kitchen.open) flags.push({ text: "Küche zu", tone: "plain" });
    if (state.note && !sig.lastRound) flags.push({ text: state.note.split(":")[0], tone: "lit" });
  }
  return { state, kitchen, signals: sig, flags };
}

export function sortByClosing(ids: BarId[], getState: (id: BarId) => OpenState) {
  const rank = (s: OpenState) =>
    s.kind === "open" ? 0 : s.kind === "later" ? 1 : s.kind === "ended" ? 2 : 3;
  const t = (s: OpenState) =>
    s.kind === "open" ? -s.closes.getTime() : s.kind === "later" ? s.opens.getTime() : 0;
  return [...ids].sort((a, b) => {
    const sa = getState(a);
    const sb = getState(b);
    return rank(sa) - rank(sb) || t(sa) - t(sb);
  });
}
