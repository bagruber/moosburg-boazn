import { NAMES, PRESETS } from "@/data/demo";
import { useApp, type StartVariant, type ThemeId } from "@/lib/store";
import { cx } from "@/ui/kit";

function Seg<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string; title?: string }[];
  onChange(v: T): void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-[0.75rem] font-semibold text-[#a39c90]">{label}</legend>
      <div className="flex flex-wrap gap-1">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            title={o.title}
            onClick={() => onChange(o.id)}
            aria-pressed={value === o.id}
            className={cx(
              "nums h-8 rounded-md px-2.5 text-[0.8125rem] font-semibold transition-colors duration-150",
              value === o.id ? "bg-[#b8964e] text-[#1c1c1c]" : "bg-[#262422] text-[#cfc8bb] hover:bg-[#312e2a] hover:text-[#faf7f2]",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export const THEMES: { id: ThemeId; label: string; title: string }[] = [
  { id: "tinte", label: "Tinte", title: "Kanon bei Nacht, Hauptvariante" },
  { id: "tiefrot", label: "Tiefrot", title: "Festlicher, Grund red-950" },
  { id: "tag", label: "Tag", title: "Der Kanon, wie er auf moosburg.eu steht" },
];

export const VARIANTS: { id: StartVariant; label: string; title: string }[] = [
  { id: "deckel", label: "Bierdeckel", title: "Runde Deckel, sortiert nach offen bis" },
  { id: "achse", label: "Nachtachse", title: "Der Abend als Zeitstrahl" },
  { id: "fenster", label: "Fenster", title: "Eine Fassade, offene Bars leuchten" },
];

/** Stellschrauben des Prototyps. Wirken auf Board und klickbaren Prototyp gleich. */
export function Controls({ compact }: { compact?: boolean }) {
  const app = useApp();
  return (
    <div className={cx("grid gap-x-6 gap-y-3", compact ? "grid-cols-1" : "grid-cols-[repeat(auto-fit,minmax(220px,max-content))]")}>
      <Seg
        label="Demo-Zeit"
        value={app.preset}
        options={PRESETS.map((p) => ({ id: p.id, label: p.label, title: p.hint }))}
        onChange={app.setPreset}
      />
      <Seg label="Variante" value={app.theme} options={THEMES} onChange={app.setTheme} />
      <Seg label="Startscreen" value={app.variant} options={VARIANTS} onChange={app.setVariant} />
      <Seg label="Name" value={app.nameId} options={NAMES.map((n) => ({ id: n.id, label: n.name, title: n.note }))} onChange={app.setName} />
      <Seg
        label="Gast ist volljährig"
        value={app.adult ? "ja" : "nein"}
        options={[
          { id: "ja", label: "18+" },
          { id: "nein", label: "unter 18" },
        ]}
        onChange={(v) => app.setAdult(v === "ja")}
      />
    </div>
  );
}
