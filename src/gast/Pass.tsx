import { CalendarCheck, Gift, Handshake, Moon, Question, SealCheck, Stack, Stamp, Users } from "@phosphor-icons/react";
import { BADGES, BAR, BARS, GOAL, GUEST, LEVELS, PERKS, POINTS, type BarId } from "@/data/demo";
import { useApp } from "@/lib/store";
import { useNav } from "@/lib/nav";
import { BarMark, Button, Screen, SectionHead, cx } from "@/ui/kit";
import { Foot } from "./parts";

const BADGE_ICON = { erste: Stamp, drei: Stack, alle: SealCheck, mittwoch: Moon, quiz: Question, serie: CalendarCheck } as const;
const ROT = [-7, 5, -3, 9, -10];

/** Der Pass als Gegenstand: ein Stück Karton auf dem dunklen Grund. Sieht aus wie der Papierpass an der Theke. */
export function PassCard({ stamps, compact }: { stamps: BarId[]; compact?: boolean }) {
  return (
    <div
      className="relative rounded-[10px] px-4 pb-4 pt-3.5 text-[#1c1c1c]"
      style={{ background: "#f1ece1", boxShadow: "0 14px 30px rgb(0 0 0 / 0.4), inset 0 0 0 1px #d6cfc0" }}
    >
      <div className="flex items-baseline justify-between">
        <span className="display text-[1.125rem] font-semibold">Winterpass</span>
        <span className="nums text-[0.75rem] font-semibold text-[#625e56]">Dezember bis Februar</span>
      </div>
      <div className={cx("mt-3 grid grid-cols-5 gap-1", compact && "mt-2")}>
        {BARS.map((b, i) => {
          const has = stamps.includes(b.id);
          return (
            <div key={b.id} className="flex flex-col items-center">
              <span className="grid aspect-square w-full place-items-center rounded-full border border-dashed border-[#c9c1b0]">
                {has ? (
                  <BarMark id={b.id} variant="stamp" size={compact ? 50 : 58} rotate={ROT[i]} color={b.color.day} />
                ) : (
                  <BarMark id={b.id} variant="slot" size={compact ? 38 : 44} color="#a9a193" />
                )}
              </span>
              {!compact && <span className="mt-1 truncate text-[0.625rem] font-semibold text-[#625e56]">{b.name}</span>}
            </div>
          );
        })}
      </div>
      {!compact && (
        <p className="mt-3 border-t border-dashed border-[#c9c1b0] pt-2.5 text-[0.8125rem] leading-snug text-[#555]">
          Alle fünf voll: ein Emaille-Pin, an jeder Theke. Gezählt wird ein Stempel pro Bar und Abend.
        </p>
      )}
    </div>
  );
}

export function Pass() {
  const app = useApp();
  const nav = useNav();
  const level = [...LEVELS].reverse().find((l) => app.points >= l.from)!;
  const next = LEVELS.find((l) => l.from > app.points);
  const progress = next ? (app.points - level.from) / (next.from - level.from) : 1;
  const goal = GOAL.current / GOAL.target;
  const months = ["Sep", "Okt", "Nov", "Dez", "Jan", "Feb"];

  return (
    <Screen title="Dein Pass" tabs="gast" active="pass">
      <div className="px-5 pt-3">
        <PassCard stamps={app.stamps} />
        <p className="mt-3 text-center text-[0.875rem] text-fg-2">
          <span className="nums font-semibold text-fg">{app.stamps.length} von 5</span>
          {app.stamps.length < 5 ? ` · noch ${5 - app.stamps.length} bis zum Pin` : " · Pass voll, Pin abholen"}
        </p>
      </div>

      <SectionHead>Stufe</SectionHead>
      <div className="mx-5 rounded-xl bg-surface p-4">
        <div className="flex items-baseline justify-between gap-3">
          <span className="display text-[1.5rem] font-semibold leading-tight" style={{ fontVariationSettings: '"opsz" 40' }}>
            {level.name}
          </span>
          <span className="nums text-[0.875rem] font-semibold text-fg-2">{app.points} Punkte</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-valuenow={app.points} aria-valuemin={level.from} aria-valuemax={next?.from}>
          <div className="h-full rounded-full bg-lit" style={{ width: `${progress * 100}%` }} />
        </div>
        {next && (
          <p className="nums mt-2 text-[0.8125rem] text-fg-2">
            Noch {next.from - app.points} bis „{next.name}“
          </p>
        )}
        <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-line pt-3 text-[0.8125rem] text-fg-2">
          <li>Besuch <span className="nums font-semibold text-fg">+{POINTS.visit}</span></li>
          <li>Neue Bar <span className="nums font-semibold text-fg">+{POINTS.newBar}</span></li>
          <li>Event <span className="nums font-semibold text-fg">+{POINTS.event}</span></li>
          <li>Ruhiger Tag <span className="nums font-semibold text-fg">+{POINTS.quietDay}</span></li>
        </ul>
        <p className="mt-3 text-[0.75rem] leading-relaxed text-fg-3">
          Punkte gibt es für Kommen, nie für Getränke oder Umsatz. Stufennamen sind Arbeitstitel.
        </p>
      </div>

      <SectionHead>Monat für Monat</SectionHead>
      <div className="mx-5 flex items-center gap-2">
        {months.map((m, i) => {
          const done = i < GUEST.monthsInRow;
          const cur = i === 3;
          return (
            <span key={m} className="flex flex-1 flex-col items-center gap-1">
              <span
                className={cx(
                  "grid h-9 w-9 place-items-center rounded-full text-[0.75rem] font-bold",
                  done ? "bg-lit text-on-lit" : "border border-dashed border-line text-fg-3",
                  cur && "ring-2 ring-lit-fg ring-offset-2 ring-offset-ground",
                )}
              >
                {done ? <Stamp size={16} weight="fill" /> : ""}
              </span>
              <span className="text-[0.6875rem] font-semibold text-fg-3">{m}</span>
            </span>
          );
        })}
      </div>
      <p className="px-5 pt-3 text-[0.875rem] leading-relaxed text-fg-2">
        <span className="font-semibold text-fg">{GUEST.monthsInRow} Monate am Stück.</span> Ein Besuch im Monat hält die Serie. Nach drei Monaten ohne
        Besuch geht es eine Stufe zurück, nicht auf null.
      </p>

      <SectionHead>Alle zusammen</SectionHead>
      <div className="mx-5 rounded-xl border border-line p-4">
        <p className="text-[0.9375rem] leading-snug">
          Im {GOAL.month} schaffen alle Gäste zusammen <span className="nums font-semibold">{GOAL.target} Besuche</span>, dann:{" "}
          <span className="font-semibold text-lit-fg">{GOAL.reward}</span>.
        </p>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full rounded-full bg-lit" style={{ width: `${goal * 100}%` }} />
        </div>
        <p className="nums mt-2 flex items-center justify-between text-[0.8125rem] text-fg-2">
          <span>
            <Users size={15} className="mr-1 inline" />
            {GOAL.current} von {GOAL.target}
          </span>
          <span>noch 27 Tage</span>
        </p>
        <p className="mt-2 text-[0.75rem] text-fg-3">Keine Rangliste einzelner Gäste. Gezählt wird gemeinsam.</p>
      </div>

      <SectionHead>Abzeichen</SectionHead>
      <ul className="grid grid-cols-3 gap-3 px-5">
        {BADGES.map((b, i) => {
          const I = BADGE_ICON[b.id];
          return (
            <li key={b.id} className={cx("flex flex-col items-center text-center", !b.got && "opacity-45")}>
              <span
                className={cx("grid h-16 w-16 place-items-center rounded-full", b.got ? "border-2 border-lit text-lit-fg" : "border border-dashed border-fg-3 text-fg-3")}
                style={{ transform: `rotate(${b.got ? ROT[i % 5] / 2 : 0}deg)` }}
              >
                <I size={28} weight={b.got ? "fill" : "regular"} />
              </span>
              <span className="mt-1.5 text-[0.8125rem] font-semibold leading-tight">{b.name}</span>
              <span className="text-[0.6875rem] leading-tight text-fg-3">{b.text}</span>
            </li>
          );
        })}
      </ul>

      <SectionHead>Was deine Stufe bringt</SectionHead>
      <p className="px-5 pb-2 text-[0.8125rem] text-fg-3">Jede Bar legt selbst fest, was sie bietet.</p>
      <ul className="divide-y divide-line">
        {PERKS.filter((p) => p.level <= level.id + 1).map((p) => {
          const has = p.level <= level.id;
          return (
            <li key={p.bar + p.text} className={cx("flex items-center gap-3 px-5 py-2.5", !has && "text-fg-3")}>
              <BarMark id={p.bar} size={28} style={{ opacity: has ? 1 : 0.5 }} />
              <span className="flex-1 text-[0.9375rem] leading-snug">
                {p.text}
                <span className="block text-[0.75rem] text-fg-3">
                  {BAR[p.bar].name}
                  {!has && ` · ab „${LEVELS[p.level - 1].name}“`}
                </span>
              </span>
            </li>
          );
        })}
      </ul>

      <SectionHead>Einlösen</SectionHead>
      <div className="space-y-2 px-5">
        <button type="button" onClick={() => nav.go("gast/einloesen")} className="flex w-full items-center gap-3 rounded-xl bg-surface p-4 text-left hover:bg-surface-2">
          <Gift size={26} className="shrink-0 text-lit-fg" />
          <span className="flex-1">
            <span className="block text-[1rem] font-semibold">Alkoholfreies aufs Haus</span>
            <span className="block text-[0.8125rem] text-fg-2">Einmal im Monat, in einer Bar deiner Wahl</span>
          </span>
        </button>
        <div className="flex gap-2 pt-1">
          <Button icon={Handshake} className="flex-1" onClick={() => nav.go("gast/werben")}>
            Freunde werben
          </Button>
          <Button className="flex-1" onClick={() => nav.go("gast/rueckblick")}>
            Dein Jahr
          </Button>
        </div>
      </div>
      <Foot />
    </Screen>
  );
}
