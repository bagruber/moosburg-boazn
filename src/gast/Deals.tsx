import { BellRinging, Info } from "@phosphor-icons/react";
import { useState } from "react";
import { BARS, type BarId } from "@/data/demo";
import { useApp } from "@/lib/store";
import { BarMark, Screen, SectionHead, Toggle, cx } from "@/ui/kit";
import { DealCard, Foot, dealNow } from "./parts";

export function Deals() {
  const app = useApp();
  const [alarm, setAlarm] = useState<BarId[]>(["laterne"]);
  const [onlyRest, setOnlyRest] = useState(true);
  const visible = app.deals.filter((d) => app.adult || !d.alcoholic);
  const hidden = app.deals.length - visible.length;
  const now = visible.filter((d) => d.type !== "standing" && dealNow(d, app.now, app.dealLeft[d.id]).active);
  const regular = visible.filter((d) => d.type === "happy_hour" && !now.includes(d));
  const standing = visible.filter((d) => d.type === "standing");
  const gone = visible.filter((d) => d.type === "restposten" && !now.includes(d));

  return (
    <Screen title="Deals" back tabs="gast" active="heute">
      <p className="flex items-start gap-2 px-5 pt-2 text-[0.8125rem] leading-relaxed text-fg-3">
        <Info size={16} className="mt-0.5 shrink-0" />
        Jede Bar setzt ihre Angebote und Preise selbst. Hier stehen sie nur nebeneinander.
      </p>
      {hidden > 0 && (
        <p className="mx-5 mt-3 rounded-lg border border-dashed border-line px-3 py-2 text-[0.8125rem] text-fg-2">
          {hidden} {hidden === 1 ? "Angebot ist" : "Angebote sind"} nur ab 18 sichtbar. Das Alter gibst du selbst an, kontrolliert wird an der Theke.
        </p>
      )}

      <SectionHead>Gerade</SectionHead>
      <div className="space-y-3 px-5">
        {now.length ? now.map((d) => <DealCard key={d.id} d={d} />) : <p className="text-[0.9375rem] text-fg-3">Gerade läuft nichts. Schau später nochmal rein.</p>}
      </div>

      {regular.length > 0 && (
        <>
          <SectionHead>Zu festen Zeiten</SectionHead>
          <div className="space-y-3 px-5">
            {regular.map((d) => (
              <DealCard key={d.id} d={d} />
            ))}
          </div>
        </>
      )}

      <SectionHead>Dauerhaft</SectionHead>
      <div className="space-y-3 px-5">
        {standing.map((d) => (
          <DealCard key={d.id} d={d} />
        ))}
      </div>

      <SectionHead>Deal-Wecker</SectionHead>
      <div className="mx-5 rounded-xl bg-surface p-4">
        <p className="flex items-start gap-2.5 text-[0.9375rem] leading-snug text-fg-2">
          <BellRinging size={20} className="mt-0.5 shrink-0 text-lit-fg" />
          Eine Nachricht, wenn eine dieser Bars etwas einstellt. Nichts sonst.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {BARS.map((b) => {
            const on = alarm.includes(b.id);
            return (
              <button
                key={b.id}
                type="button"
                aria-pressed={on}
                onClick={() => setAlarm((x) => (on ? x.filter((y) => y !== b.id) : [...x, b.id]))}
                className={cx(
                  "flex h-10 items-center gap-2 rounded-full pl-1 pr-3 text-[0.875rem] font-semibold",
                  on ? "bg-fg text-ground" : "border border-line text-fg-2",
                )}
              >
                <BarMark id={b.id} size={30} />
                {b.name}
              </button>
            );
          })}
        </div>
        <label className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3 text-[0.9375rem]">
          Nur Restposten
          <Toggle on={onlyRest} onChange={setOnlyRest} label="Nur Restposten" />
        </label>
        <p className="mt-3 text-[0.75rem] leading-relaxed text-fg-3">
          Auf dem iPhone kommen Nachrichten nur an, wenn die App auf dem Home-Bildschirm liegt. Das ist eine Grenze von Web-Apps, keine Einstellung hier.
        </p>
      </div>

      {gone.length > 0 && (
        <>
          <SectionHead>Schon weg</SectionHead>
          <div className="space-y-3 px-5">
            {gone.map((d) => (
              <DealCard key={d.id} d={d} />
            ))}
          </div>
        </>
      )}
      <Foot />
    </Screen>
  );
}
