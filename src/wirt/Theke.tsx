import { BellRinging, CaretRight, Check, ClockClockwise, Door, ForkKnife, InstagramLogo, Key, Moon, Scan, Tag, type Icon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { BAR, CONFIG } from "@/data/demo";
import { useNav } from "@/lib/nav";
import { useApp, useBarNow, type Signals } from "@/lib/store";
import { hhmm, inMinutes, nightOf, remaining, sessionFor, toMin } from "@/lib/zeit";
import { BarMark, Row, SectionHead, Sticker, cx } from "@/ui/kit";
import { Chip, Note, WirtScreen, useSnack } from "./parts";

/** Wie die Gast-App die eigene Bar gerade zeigt: dieselbe Quelle, dieselbe Logik. */
function GuestPreview() {
  const { myBar, now } = useApp();
  const { state, flags } = useBarNow(myBar);
  const bar = BAR[myBar];
  let big: ReactNode;
  let small: ReactNode;
  if (state.kind === "open") {
    big = (
      <>
        offen bis <span className="nums">{hhmm(state.closes)}</span>
      </>
    );
    small = remaining(now, state.closes);
  } else if (state.kind === "later") {
    big = (
      <>
        öffnet <span className="nums">{hhmm(state.opens)}</span>
      </>
    );
    small = inMinutes(now, state.opens);
  } else if (state.kind === "ended") {
    big = (
      <>
        seit <span className="nums">{hhmm(state.closed)}</span> zu
      </>
    );
    small = "für heute fertig";
  } else {
    big = "heute zu";
    small = state.note ?? "Ruhetag";
  }
  return (
    <div className="mx-4 mt-4 rounded-2xl border border-line bg-surface p-4">
      <div className="flex items-center gap-4">
        <BarMark id={myBar} variant="stamp" size={74} rotate={-7} />
        <div className="min-w-0 flex-1">
          <p className="display text-[1.125rem] font-semibold leading-tight">{bar.name}</p>
          <p
            className={cx("display mt-0.5 text-[1.5rem] font-semibold leading-tight", state.kind === "open" ? "text-lit-fg" : "text-fg-2")}
            style={{ fontVariationSettings: '"opsz" 40' }}
          >
            {big}
          </p>
          <p className="nums text-[0.875rem] text-fg-3">{small}</p>
          <p className="mt-1 text-[0.75rem] text-fg-3">So sehen euch Gäste gerade</p>
        </div>
      </div>
      {flags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2 pl-1">
          {flags.map((f, i) => (
            <Sticker key={f.text} tone={f.tone} rotate={i % 2 ? 2 : -3}>
              {f.text}
            </Sticker>
          ))}
        </div>
      )}
    </div>
  );
}

function SignalTile({
  icon: I,
  title,
  sub,
  on,
  tone,
  disabled,
  onClick,
  wide,
}: {
  icon: Icon;
  title: string;
  sub: ReactNode;
  on: boolean;
  tone: "action" | "lit";
  disabled?: boolean;
  onClick(): void;
  wide?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={disabled}
      onClick={onClick}
      className={cx(
        "relative flex min-h-[104px] flex-col items-start justify-between rounded-xl p-4 text-left transition-[background,transform] duration-150 active:scale-[0.98] disabled:opacity-45",
        wide && "col-span-2",
        on
          ? tone === "action"
            ? "bg-action text-on-action shadow-[0_6px_18px_rgb(0_0_0/0.35)]"
            : "bg-lit text-on-lit"
          : "border border-line bg-surface text-fg hover:bg-surface-2",
      )}
    >
      <span className="flex w-full items-center justify-between">
        <I size={26} weight={on ? "fill" : "regular"} />
        <span
          className={cx(
            "grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[0.6875rem] font-bold",
            on ? "bg-black/20" : "border border-line text-fg-3",
          )}
        >
          {on ? <Check size={14} weight="bold" /> : "aus"}
        </span>
      </span>
      <span>
        <span className="block text-[1.0625rem] font-bold leading-tight">{title}</span>
        <span className={cx("mt-0.5 block text-[0.8125rem] leading-snug", on ? "opacity-85" : "text-fg-3")}>{sub}</span>
      </span>
    </button>
  );
}

export function Theke() {
  const nav = useNav();
  const { myBar, now, signals, setSignal } = useApp();
  const { state } = useBarNow(myBar);
  const bar = BAR[myBar];
  const sig = signals[myBar];
  const snack = useSnack();

  const night = nightOf(now);
  const regular = sessionFor(bar.hours, [], night);
  const reg = regular && regular !== "closed" ? regular : null;
  const atNight = (t: string) => {
    const d = new Date(night);
    let m = toMin(t);
    if (m < 12 * 60) m += 24 * 60;
    d.setMinutes(m);
    return d;
  };

  const change = (patch: Partial<Signals>, text: string) => {
    const before: Partial<Signals> = {};
    for (const k of Object.keys(patch) as (keyof Signals)[]) (before as Record<string, unknown>)[k] = sig[k];
    setSignal(myBar, patch);
    snack.show(text, () => setSignal(myBar, before));
  };

  const closesText = state.kind === "open" ? hhmm(state.closes) : reg ? hhmm(reg.end) : null;

  return (
    <WirtScreen active="theke">
      <GuestPreview />

      <SectionHead>Ein Tap genügt</SectionHead>
      <div className="grid grid-cols-2 gap-2.5 px-4">
        <SignalTile
          wide
          icon={BellRinging}
          title="Letzte Runde"
          tone="action"
          on={sig.lastRound}
          disabled={state.kind !== "open" && !sig.lastRound}
          sub={
            state.kind === "open"
              ? `Gäste sehen es sofort. Verfällt um ${hhmm(state.closes)} von selbst.`
              : "Geht nur, solange offen ist."
          }
          onClick={() =>
            change({ lastRound: !sig.lastRound }, sig.lastRound ? "Letzte Runde zurückgenommen" : "Letzte Runde ist draußen")
          }
        />
        {bar.kitchen && (
          <SignalTile
            icon={ForkKnife}
            title="Küche zu"
            tone="lit"
            on={sig.kitchenClosed}
            sub="Früher als geplant. Ab morgen wieder nach Plan."
            onClick={() => change({ kitchenClosed: !sig.kitchenClosed }, sig.kitchenClosed ? "Küche wieder offen" : "Küche ist zu")}
          />
        )}
        <SignalTile
          icon={Door}
          title="Heute zu"
          tone="action"
          on={sig.closedToday}
          sub={reg ? "Für heute Abend, morgen gilt wieder die Woche." : "Heute ist ohnehin Ruhetag."}
          disabled={!reg && !sig.closedToday}
          onClick={() => change({ closedToday: !sig.closedToday }, sig.closedToday ? "Heute doch offen" : "Für heute auf zu gestellt")}
          wide={!bar.kitchen}
        />
      </div>

      <div className="mx-4 mt-2.5 rounded-xl border border-line bg-surface p-4">
        <div className="flex items-center gap-2.5">
          <Moon size={22} />
          <p className="flex-1 text-[1.0625rem] font-bold leading-tight">Heute länger bis …</p>
          {closesText && <span className="nums text-[0.8125rem] text-fg-3">jetzt bis {closesText}</span>}
        </div>
        <div className="mt-3 flex gap-2">
          {["02:00", "03:00", "04:00"].map((t) => {
            const on = sig.extendedUntil === t;
            const tooEarly = !reg || atNight(t) <= reg.end;
            return (
              <Chip
                key={t}
                on={on}
                disabled={tooEarly && !on}
                className="flex-1"
                onClick={() => change({ extendedUntil: on ? undefined : t }, on ? "Wieder reguläre Schließzeit" : `Heute offen bis ${t}`)}
              >
                {t}
              </Chip>
            );
          })}
        </div>
        <p className="mt-2 text-[0.8125rem] leading-snug text-fg-3">
          Später als <span className="nums">{CONFIG.latestClose}</span> geht nicht, dann beginnt die Sperrzeit.
        </p>
      </div>

      <div className="mx-4 mt-2.5 rounded-xl border border-line bg-surface p-4">
        <div className="flex items-center gap-2.5">
          <ClockClockwise size={22} />
          <p className="flex-1 text-[1.0625rem] font-bold leading-tight">Heute später auf …</p>
          {reg && <span className="nums text-[0.8125rem] text-fg-3">sonst ab {hhmm(reg.start)}</span>}
        </div>
        {state.kind === "open" && !sig.laterOpen && (
          <p className="mt-2 text-[0.8125rem] text-fg-3">Ihr habt schon offen. Das braucht ihr nur vor der Öffnung.</p>
        )}
        <div className="mt-3 flex gap-2">
          {["21:00", "22:00", "23:00"].map((t) => {
            const on = sig.laterOpen === t;
            const tooEarly = !reg || atNight(t) <= reg.start || state.kind === "open";
            return (
              <Chip
                key={t}
                on={on}
                disabled={tooEarly && !on}
                className="flex-1"
                onClick={() => change({ laterOpen: on ? undefined : t }, on ? "Wieder reguläre Öffnung" : `Heute erst ab ${t}`)}
              >
                {t}
              </Chip>
            );
          })}
        </div>
      </div>

      <SectionHead>Schnell eintragen</SectionHead>
      <div className="mx-4 overflow-hidden rounded-xl border border-line bg-surface">
        {(
          [
            [Tag, "Restposten anlegen", "Fass, Küche, Kuchen: in drei Taps", "wirt/deal-neu"],
            [Key, "Fundsache eintragen", "Foto, ein Wort, fertig", "wirt/fundsachen"],
            [Scan, "Gast scannen", "Stempel für den Pass", "wirt/scan"],
            [InstagramLogo, "Material für heute", "Story, Aushang, WhatsApp-Text", "wirt/material"],
          ] as [Icon, string, string, string][]
        ).map(([I, t, s, to], i) => (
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

      <Note>
        Gepflegt wird nur, was heute anders ist. Die normale Woche steht unter{" "}
        <button type="button" onClick={() => nav.go("wirt/zeiten")} className="font-semibold text-lit-fg underline-offset-2 hover:underline">
          Öffnungszeiten
        </button>
        .
      </Note>
      <div className="h-6" />
      {snack.el}
    </WirtScreen>
  );
}
