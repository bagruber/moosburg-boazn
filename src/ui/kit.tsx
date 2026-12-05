// Grundbausteine aller Screens. Farben nur über die Rollen aus index.css
// (ground, surface, fg, lit, action …), damit jedes Thema greift.

import {
  BatteryHigh,
  CalendarDots,
  CaretLeft,
  CellSignalHigh,
  ChartBar,
  Confetti,
  House,
  List,
  MoonStars,
  MusicNotes,
  Plant,
  QrCode,
  Scan,
  Stamp,
  Storefront,
  WifiHigh,
  Wind,
  type Icon,
} from "@phosphor-icons/react";
import { createContext, useContext, useId, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import { BAR, NAMES, type Bar, type BarIcon, type BarId, type NameId } from "@/data/demo";
import { useApp, type ThemeId } from "@/lib/store";
import { useNav } from "@/lib/nav";
import { hhmm } from "@/lib/zeit";

/* ---------- Thema ---------- */

export const ThemeCtx = createContext<ThemeId | null>(null);
/** true innerhalb eines gezeichneten Telefons: dann gibt es eine Statusleiste. */
export const FrameCtx = createContext(false);
export function useTheme(): ThemeId {
  const local = useContext(ThemeCtx);
  const { theme } = useApp();
  return local ?? theme;
}

export function useBarColor(id: BarId) {
  const t = useTheme();
  return t === "tag" ? BAR[id].color.day : BAR[id].color.night;
}

export const BAR_ICON: Record<BarIcon, Icon> = {
  notes: MusicNotes,
  confetti: Confetti,
  house: House,
  smoke: Wind,
  sprout: Plant,
};

/** „das LariFari“, „der Jazz Club Hirsch“ */
export const theBar = (id: BarId) => `${BAR[id].article} ${BAR[id].name}`;
/** „im LariFari“ */
export const inBar = (id: BarId) => `${BAR[id].article === "die" ? "in der" : "im"} ${BAR[id].name}`;
/** „vier Bars“ für gemeinsame Abende: Wer pausiert, ist nicht dabei. */
export const nBars = (n: number) => `${["keine", "eine", "zwei", "drei", "vier", "fünf"][n]} Bars`;

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/* ---------- Kanon-Zeichen ---------- */

const RB = ["#e91e8c", "#e5202e", "#f4830a", "#f5d400", "#0a9e4c", "#009ac7", "#3b3f9a", "#8b4a2a", "#1a1a1a"];

/** Rainbow-Stripe: neun feste Segmente, 4 px, nie als Verlauf. */
export function Stripe({ className }: { className?: string }) {
  return (
    <div className={cx("flex h-1 w-full shrink-0", className)} aria-hidden>
      {RB.map((c) => (
        <span key={c} className="flex-1" style={{ background: c }} />
      ))}
    </div>
  );
}

export function Wordmark({ size = 22, className, nameId: forced }: { size?: number; className?: string; nameId?: NameId }) {
  const { nameId } = useApp();
  const name = NAMES.find((n) => n.id === (forced ?? nameId))!.name;
  return (
    <span
      className={cx("display font-semibold leading-none text-fg", className)}
      style={{ fontSize: size, fontVariationSettings: '"opsz" 40' }}
    >
      {name}
    </span>
  );
}

/** Tintenkante für Stempel: einmal im Dokument, alle Stempel verweisen darauf. */
export function InkDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <filter id="ink" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" result="d" />
        <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="1" seed="3" result="m" />
        <feColorMatrix in="m" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.55" result="mask" />
        <feComposite in="d" in2="mask" operator="in" />
      </filter>
      {/* Ab etwa 150 px: Die Filterwerte gelten in viewBox-Einheiten und würden
          groß gerendert zu Fell. Hier gröber und flacher, wie Stempelfarbe. */}
      <filter id="ink-gross" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="0.7" result="d" />
        <feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="2" seed="3" result="m" />
        <feColorMatrix in="m" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.25 1.5" result="mask" />
        <feComposite in="d" in2="mask" operator="in" />
      </filter>
    </svg>
  );
}

/**
 * Die Marke einer Bar als runder Gummistempel. Platzhalter: Jede echte Bar
 * bringt ihr eigenes Zeichen mit, der Rahmen (Ring, Name, Moosburg) bleibt.
 */
export function BarMark({
  id,
  size = 44,
  variant = "badge",
  rotate = 0,
  color,
  className,
  style,
}: {
  id: BarId;
  size?: number;
  variant?: "badge" | "stamp" | "slot";
  rotate?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const bar = BAR[id];
  const themed = useBarColor(id);
  const c = color ?? themed;
  const uid = useId().replace(/:/g, "");
  const I = BAR_ICON[bar.icon];
  if (variant === "badge") {
    return (
      <span
        className={cx("inline-grid shrink-0 place-items-center rounded-full", className)}
        style={{ width: size, height: size, background: c, color: "#1c1c1c", transform: `rotate(${rotate}deg)`, ...style }}
        aria-hidden
      >
        <I size={size * 0.52} weight="fill" />
      </span>
    );
  }
  const slot = variant === "slot";
  const ring = `${bar.name} · Moosburg · `;
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={{ transform: `rotate(${rotate}deg)`, overflow: "visible", ...style }}
      aria-hidden
    >
      <defs>
        <path id={`r${uid}`} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
      </defs>
      <g filter={slot ? undefined : size >= 150 ? "url(#ink-gross)" : "url(#ink)"} style={{ color: c }} opacity={slot ? 0.5 : 1}>
        <circle
          cx="50"
          cy="50"
          r="47"
          fill="none"
          stroke="currentColor"
          strokeWidth={slot ? 1.4 : 3.2}
          strokeDasharray={slot ? "3 4" : undefined}
        />
        {!slot && <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1.4" />}
        {!slot && (
          <text fill="currentColor" style={{ fontFamily: "var(--font-sans)", fontSize: 9.6, fontWeight: 700, letterSpacing: 0.6 }}>
            <textPath href={`#r${uid}`} textLength={2 * Math.PI * 37 - 4} lengthAdjust="spacing">
              {ring}
            </textPath>
          </text>
        )}
        <I x={slot ? 30 : 32} y={slot ? 30 : 32} size={slot ? 40 : 36} weight={slot ? "regular" : "fill"} />
      </g>
    </svg>
  );
}

/* ---------- Bedienelemente ---------- */

type Tone = "action" | "lit" | "quiet" | "ghost";

export function Button({
  tone = "quiet",
  size = "md",
  className,
  children,
  icon: Ic,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone; size?: "sm" | "md" | "lg"; icon?: Icon }) {
  return (
    <button
      type="button"
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-[background,transform,opacity] duration-150 active:scale-[0.98] disabled:opacity-45",
        size === "sm" && "h-9 px-3 text-[0.875rem]",
        size === "md" && "h-11 px-4 text-[0.9375rem]",
        size === "lg" && "h-14 px-5 text-[1.0625rem]",
        tone === "action" && "bg-action text-on-action hover:brightness-110",
        tone === "lit" && "bg-lit text-on-lit hover:brightness-110",
        tone === "quiet" && "border border-line bg-surface text-fg hover:bg-surface-2",
        tone === "ghost" && "text-fg-2 hover:bg-surface hover:text-fg",
        className,
      )}
      {...rest}
    >
      {Ic && <Ic size={size === "lg" ? 22 : 18} weight="bold" />}
      {children}
    </button>
  );
}

/** Aufgeklebtes Signal: leicht schief, wie ein Zettel an der Tür. */
export function Sticker({
  children,
  tone = "plain",
  rotate = -3,
  className,
}: {
  children: ReactNode;
  tone?: "action" | "plain" | "lit";
  rotate?: number;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "nums inline-flex items-center whitespace-nowrap rounded-[3px] px-1.5 py-[3px] text-[0.75rem] font-bold leading-none",
        tone === "action" && "bg-action text-on-action shadow-[0_2px_6px_rgb(0_0_0/0.35)]",
        tone === "plain" && "bg-surface-2 text-fg shadow-[0_2px_6px_rgb(0_0_0/0.35)] ring-1 ring-line",
        tone === "lit" && "bg-lit text-on-lit shadow-[0_2px_6px_rgb(0_0_0/0.35)]",
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange(v: boolean): void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cx(
        "relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200",
        on ? "bg-lit" : "bg-surface-2 ring-1 ring-line",
      )}
    >
      <span
        className={cx(
          "absolute top-1 h-5 w-5 rounded-full transition-[left] duration-200",
          on ? "left-6 bg-on-lit" : "left-1 bg-fg-3",
        )}
      />
    </button>
  );
}

export function SectionHead({ children, action, onAction }: { children: ReactNode; action?: string; onAction?(): void }) {
  return (
    <div className="flex items-baseline justify-between gap-3 px-5 pb-2.5 pt-7">
      <h2 className="display text-[1.3125rem] font-semibold leading-tight text-fg" style={{ fontVariationSettings: '"opsz" 32' }}>
        {children}
      </h2>
      {action && (
        <button type="button" onClick={onAction} className="text-[0.875rem] font-semibold text-lit-fg hover:underline">
          {action}
        </button>
      )}
    </div>
  );
}

export function Placeholder({ children = "Platzhalter" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-[3px] border border-dashed border-fg-3 px-1.5 py-0.5 text-[0.6875rem] font-semibold text-fg-3">
      {children}
    </span>
  );
}

/* ---------- QR-Attrappe ---------- */

function rng(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

/** Sieht aus wie ein QR-Code, ist keiner. Für den echten Code kommt eine Bibliothek. */
export function FakeQR({ seed, size = 180, fg = "#1c1c1c", bg = "#faf7f2", className }: { seed: string; size?: number; fg?: string; bg?: string; className?: string }) {
  const n = 29;
  const r = rng(seed);
  const finder = (x: number, y: number) => {
    const inF = (fx: number, fy: number) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7;
    for (const [fx, fy] of [
      [0, 0],
      [n - 7, 0],
      [0, n - 7],
    ]) {
      if (inF(fx, fy)) {
        const dx = x - fx;
        const dy = y - fy;
        const ring = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
        return ring === 3 || ring <= 1 ? 1 : 0;
      }
      if (x >= fx - 1 && x <= fx + 7 && y >= fy - 1 && y <= fy + 7) return 0;
    }
    return -1;
  };
  let d = "";
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const f = finder(x, y);
      const on = f === -1 ? (y === 6 || x === 6 ? (x + y) % 2 === 0 : r() > 0.52) : f === 1;
      if (on) d += `M${x} ${y}h1v1h-1z`;
    }
  return (
    <svg viewBox={`-2 -2 ${n + 4} ${n + 4}`} width={size} height={size} className={className} shapeRendering="crispEdges" role="img" aria-label="QR-Code (Attrappe)">
      <rect x="-2" y="-2" width={n + 4} height={n + 4} fill={bg} rx="1.5" />
      <path d={d} fill={fg} />
    </svg>
  );
}

/* ---------- Bildschirmgerüst ---------- */

function StatusBar() {
  const { now } = useApp();
  const framed = useContext(FrameCtx);
  if (!framed) return <div className="h-[env(safe-area-inset-top)] shrink-0" />;
  return (
    <div className="nums relative flex h-[47px] shrink-0 items-center justify-between px-7 pt-1 text-[0.9375rem] font-semibold text-fg">
      <span>{hhmm(now)}</span>
      <span className="absolute left-1/2 top-[11px] h-[30px] w-[118px] -translate-x-1/2 rounded-full bg-black" aria-hidden />
      <span className="flex items-center gap-1.5" aria-hidden>
        <CellSignalHigh size={17} weight="fill" />
        <WifiHigh size={17} weight="bold" />
        <BatteryHigh size={24} weight="fill" />
      </span>
    </div>
  );
}

export type Tabs = "gast" | "wirt";

const GAST_TABS: { id: string; label: string; icon: Icon; to: string }[] = [
  { id: "heute", label: "Heute", icon: MoonStars, to: "gast/heute" },
  { id: "events", label: "Events", icon: CalendarDots, to: "gast/events" },
  { id: "code", label: "Code", icon: QrCode, to: "gast/code" },
  { id: "pass", label: "Pass", icon: Stamp, to: "gast/pass" },
  { id: "mehr", label: "Mehr", icon: List, to: "gast/mehr" },
];

const WIRT_TABS: typeof GAST_TABS = [
  { id: "theke", label: "Theke", icon: Storefront, to: "wirt/theke" },
  { id: "events", label: "Events", icon: CalendarDots, to: "wirt/events" },
  { id: "scan", label: "Scannen", icon: Scan, to: "wirt/scan" },
  { id: "zahlen", label: "Zahlen", icon: ChartBar, to: "wirt/zahlen" },
  { id: "mehr", label: "Mehr", icon: List, to: "wirt/mehr" },
];

function TabBar({ kind, active }: { kind: Tabs; active?: string }) {
  const nav = useNav();
  const framed = useContext(FrameCtx);
  const tabs = kind === "gast" ? GAST_TABS : WIRT_TABS;
  const center = kind === "gast" ? "code" : "scan";
  return (
    <nav className={cx("shrink-0 border-t border-line bg-ground pt-1.5", framed ? "pb-[26px]" : "pb-[max(10px,env(safe-area-inset-bottom))]")} aria-label="Hauptnavigation">
      <ul className="flex items-end justify-around px-2">
        {tabs.map((t) => {
          const I = t.icon;
          const on = active === t.id;
          if (t.id === center)
            return (
              <li key={t.id} className="-mt-5">
                <button
                  type="button"
                  onClick={() => nav.go(t.to)}
                  className="grid h-[60px] w-[60px] place-items-center rounded-full bg-lit text-on-lit shadow-[0_6px_18px_rgb(0_0_0/0.45)] ring-4 ring-ground transition-transform duration-150 active:scale-95"
                  aria-label={t.label}
                  aria-current={on ? "page" : undefined}
                >
                  <I size={28} weight="bold" />
                </button>
              </li>
            );
          return (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => nav.go(t.to)}
                aria-current={on ? "page" : undefined}
                className={cx(
                  "flex w-16 flex-col items-center gap-1 py-1 text-[0.6875rem] font-semibold",
                  on ? "text-fg" : "text-fg-3 hover:text-fg-2",
                )}
              >
                <I size={24} weight={on ? "fill" : "regular"} />
                {t.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function Screen({
  title,
  back,
  tabs,
  active,
  header,
  right,
  children,
  bare,
}: {
  title?: ReactNode;
  back?: boolean;
  tabs?: Tabs;
  active?: string;
  header?: ReactNode;
  right?: ReactNode;
  children: ReactNode;
  /** Kein Kopf, nur Statusleiste: für Vollbild-Momente wie den Code. */
  bare?: boolean;
}) {
  const nav = useNav();
  return (
    <div className="flex h-full flex-col bg-ground text-fg">
      <StatusBar />
      {!bare && (
        <header className="shrink-0">
          <Stripe />
          {header ?? (
            <div className="flex h-14 items-center gap-2 px-3">
              {back ? (
                <button
                  type="button"
                  onClick={() => nav.back()}
                  className="grid h-11 w-11 place-items-center rounded-full text-fg hover:bg-surface"
                  aria-label="Zurück"
                >
                  <CaretLeft size={22} weight="bold" />
                </button>
              ) : (
                <span className="w-2" />
              )}
              <div className="min-w-0 flex-1 truncate">
                {typeof title === "string" ? (
                  <h1 className="display truncate text-[1.375rem] font-semibold" style={{ fontVariationSettings: '"opsz" 32' }}>
                    {title}
                  </h1>
                ) : (
                  title
                )}
              </div>
              {right}
            </div>
          )}
        </header>
      )}
      <main className="relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden">{children}</main>
      {tabs && <TabBar kind={tabs} active={active} />}
    </div>
  );
}

/** Ein Telefon. Auf dem Board verkleinert, im klickbaren Prototyp in voller Größe. */
export function Phone({
  children,
  scale = 1,
  theme,
  className,
  label,
}: {
  children: ReactNode;
  scale?: number;
  theme?: ThemeId;
  className?: string;
  label?: string;
}) {
  const app = useApp();
  const t = theme ?? app.theme;
  const W = 390 + 24;
  const H = 844 + 24;
  return (
    <div className={className} style={{ width: W * scale, height: H * scale }} aria-label={label}>
      <div
        className="origin-top-left rounded-[58px] bg-[#0b0b0a] p-3 shadow-[0_24px_60px_rgb(0_0_0/0.55),inset_0_0_0_1.5px_#2c2a27]"
        style={{ width: W, height: H, transform: `scale(${scale})` }}
      >
        <ThemeCtx.Provider value={t}>
          <FrameCtx.Provider value={true}>
            <div data-theme={t} className="relative h-[844px] w-[390px] overflow-hidden rounded-[46px] bg-ground">
              {children}
            </div>
          </FrameCtx.Provider>
        </ThemeCtx.Provider>
      </div>
    </div>
  );
}

/* ---------- Kleine Bausteine ---------- */

export function BarName({ id, className }: { id: BarId; className?: string }) {
  return <span className={cx("display font-semibold", className)}>{BAR[id].name}</span>;
}

export function Row({
  left,
  title,
  sub,
  right,
  onClick,
  className,
}: {
  left?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  right?: ReactNode;
  onClick?(): void;
  className?: string;
}) {
  const inner = (
    <>
      {left}
      <span className="min-w-0 flex-1">
        <span className="block text-[1rem] font-semibold leading-snug text-fg">{title}</span>
        {sub && <span className="mt-0.5 block text-[0.875rem] leading-snug text-fg-2">{sub}</span>}
      </span>
      {right}
    </>
  );
  const cls = cx("flex w-full items-center gap-3.5 px-5 py-3 text-left", onClick && "hover:bg-surface", className);
  return onClick ? (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export function barOf(id: BarId): Bar {
  return BAR[id];
}
