// Lokale Bausteine für Druck, Social und Merch. Gedrucktes läuft auf Creme
// (Kanon bei Tag), Social auf Tinte. Jedes Stück setzt sein Thema selbst,
// damit es unabhängig davon aussieht, wo das Board es zeigt.

import { useId, type CSSProperties, type ReactNode } from "react";
import { BAR, NAMES, type BarId } from "@/data/demo";
import { useApp } from "@/lib/store";
import { cx } from "@/ui/kit";

export const INK = "#1c1c1c";
export const CREAM = "#faf7f2";
export const GOLD_200 = "#e8d5a3";
export const GOLD_500 = "#b8964e";
export const GOLD_700 = "#6e5a30";
export const RED_500 = "#c8102e";
export const TIEFROT = "#6d0818";

export const day = (id: BarId) => BAR[id].color.day;
export const night = (id: BarId) => BAR[id].color.night;

export function useName() {
  const { nameId } = useApp();
  return NAMES.find((n) => n.id === nameId)!.name;
}

/** Feine Struktur für Papier, Pappe, Stoff. Kein Foto, nur Rauschen in Grau. */
export function Grain({
  opacity = 0.07,
  freq = 0.85,
  seed = 4,
  blend = "multiply",
}: {
  opacity?: number;
  freq?: number;
  seed?: number;
  blend?: CSSProperties["mixBlendMode"];
}) {
  const id = `g${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden style={{ mixBlendMode: blend, opacity }}>
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={2} seed={seed} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}

/** Ein Blatt Papier in echter Größe. */
export function Sheet({
  w,
  h,
  children,
  className,
  style,
}: {
  w: number;
  h: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      data-theme="tag"
      className={cx("druck relative overflow-hidden shadow-[0_18px_50px_rgb(0_0_0/0.45)]", className)}
      style={{ width: w, height: h, ...style }}
    >
      {children}
      <Grain opacity={0.05} />
    </div>
  );
}

/** Ein Bildschirm-Format für Social, auf Tinte. */
export function Night({ w, h, children, className }: { w: number; h: number; children: ReactNode; className?: string }) {
  return (
    <div data-theme="tinte" className={cx("relative overflow-hidden bg-ground text-fg", className)} style={{ width: w, height: h }}>
      {children}
    </div>
  );
}

/** Untergrund für Gegenstände: Tisch oder Tür. */
export function Table({ w, h, children, tone = "dark" }: { w: number; h: number; children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <div
      className="relative overflow-hidden"
      style={{ width: w, height: h, background: tone === "dark" ? "#2b2622" : "#e7e0d2" }}
    >
      <Grain opacity={tone === "dark" ? 0.22 : 0.12} freq={0.6} blend={tone === "dark" ? "soft-light" : "multiply"} seed={9} />
      {children}
    </div>
  );
}

export function Fine({ children = "Platzhalter-Daten · Prototyp", className, style }: { children?: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <p className={cx("text-[12px] font-semibold tracking-[0.01em]", className)} style={style}>
      {children}
    </p>
  );
}

/** Ein schräg aufgeklebtes Etikett, wie die Signale in der App, nur größer. */
export function Label({
  children,
  bg,
  fg,
  rotate = -4,
  size = 18,
  border,
  className,
  style,
}: {
  children: ReactNode;
  bg?: string;
  fg: string;
  rotate?: number;
  size?: number;
  border?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={cx("nums inline-flex items-center whitespace-nowrap font-bold leading-none", className)}
      style={{
        background: bg,
        color: fg,
        border: border ? `1.5px solid ${border}` : undefined,
        fontSize: size,
        fontFamily: "var(--font-sans)",
        padding: `${size * 0.32}px ${size * 0.45}px`,
        borderRadius: 3,
        transform: `rotate(${rotate}deg)`,
        boxShadow: bg ? "0 3px 8px rgb(0 0 0 / 0.28)" : undefined,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

/** Ein kurzer Stripe-Abschnitt mit fester Breite (Kanon: neun Segmente, nie Verlauf). */
export function StripeBit({ width, height = 4, className }: { width: number; height?: number; className?: string }) {
  const RB = ["#e91e8c", "#e5202e", "#f4830a", "#f5d400", "#0a9e4c", "#009ac7", "#3b3f9a", "#8b4a2a", "#1a1a1a"];
  return (
    <div className={cx("flex", className)} style={{ width, height }} aria-hidden>
      {RB.map((c) => (
        <span key={c} className="flex-1" style={{ background: c }} />
      ))}
    </div>
  );
}

/** „03:00“ wird „3“, „02:30“ wird „2:30“: so steht es auf einem Aushang. */
export const hour = (hhmm: string) => {
  const [h, m] = hhmm.split(":");
  return m === "00" ? String(Number(h)) : `${Number(h)}:${m}`;
};

export const ALL: BarId[] = ["hirsch", "larifari", "corner", "mog", "moosi"];
