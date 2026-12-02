import type { ReactNode } from "react";

/** Eine Gruppe von Screens auf dem Board. Jede Route öffnet sich auch klickbar. */
export interface ScreenGroup {
  id: string;
  title: string;
  /** Ein, zwei Sätze, warum es das gibt und was daran zu entscheiden ist. */
  text?: string;
  items: { route: string; title: string; note?: string }[];
}

/** Ein Stück Material (Druck, Social, Merch), in echten Pixelmaßen gerendert. */
export interface MaterialItem {
  id: string;
  group: "druck" | "social" | "merch";
  title: string;
  note?: string;
  /** Größe in CSS-Pixeln, das Board skaliert herunter. */
  w: number;
  h: number;
  render: () => ReactNode;
}
