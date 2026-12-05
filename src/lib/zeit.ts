// Öffnungslogik für den Prototyp. Rechnet in der lokalen Zeit des Browsers;
// die echte App rechnet ausdrücklich in Europe/Berlin (Temporal oder
// date-fns-tz), damit ein Handy in anderer Zeitzone nicht falsch anzeigt.

import { CONFIG, type Bar, type Hours, type Override } from "@/data/demo";

export const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Montag = 1 … Sonntag = 7 */
export const weekday = (d: Date) => ((d.getDay() + 6) % 7) + 1;

const atMinutes = (day: Date, min: number) => {
  const d = new Date(day);
  d.setHours(0, 0, 0, 0);
  d.setMinutes(min);
  return d;
};

export const isoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Der Abend, zu dem ein Zeitpunkt gehört. 01:20 am Samstag gehört zum Freitag. */
export const nightOf = (now: Date) => {
  const d = new Date(now.getTime() - toMin(CONFIG.nightEnds) * 60_000);
  d.setHours(0, 0, 0, 0);
  return d;
};

export interface Session {
  start: Date;
  end: Date;
  note?: string;
}

/** Die Öffnung eines Abends, Overrides schlagen die Wochenzeit. Die
 *  Schließzeit wird auf die Sperrzeit gekappt. */
export function sessionFor(hours: Hours[], overrides: Override[], night: Date): Session | null | "closed" {
  const date = isoDate(night);
  const ov = overrides.find((o) => o.date === date);
  if (ov?.kind === "closed") return "closed";
  const reg = hours.find((h) => h.day === weekday(night));
  const opens = ov?.opens ?? reg?.opens;
  const closes = ov?.closes ?? reg?.closes;
  if (!opens || !closes) return null;
  const start = atMinutes(night, toMin(opens));
  let endMin = toMin(closes);
  if (endMin <= toMin(opens)) endMin += 24 * 60;
  endMin = Math.min(endMin, 24 * 60 + toMin(CONFIG.latestClose));
  return { start, end: atMinutes(night, endMin), note: ov?.note };
}

export type OpenState =
  | { kind: "open"; closes: Date; opened: Date; note?: string }
  | { kind: "later"; opens: Date; closes: Date; note?: string }
  | { kind: "ended"; closed: Date }
  | { kind: "closed"; note?: string; paused?: boolean };

export function openState(bar: Bar, overrides: Override[], now: Date): OpenState {
  if (bar.paused) return { kind: "closed", paused: true };
  const night = nightOf(now);
  const s = sessionFor(bar.hours, overrides.filter((o) => o.bar === bar.id), night);
  if (s === "closed") {
    const note = overrides.find((o) => o.bar === bar.id && o.date === isoDate(night))?.note;
    return { kind: "closed", note };
  }
  if (!s) return { kind: "closed" };
  if (now < s.start) return { kind: "later", opens: s.start, closes: s.end, note: s.note };
  if (now < s.end) return { kind: "open", closes: s.end, opened: s.start, note: s.note };
  return { kind: "ended", closed: s.end };
}

export function kitchenOpen(bar: Bar, now: Date): { open: boolean; until?: Date } {
  if (!bar.kitchen) return { open: false };
  const s = sessionFor(bar.kitchen, [], nightOf(now));
  if (!s || s === "closed") return { open: false };
  return { open: now >= s.start && now < s.end, until: s.end };
}

const pad = (n: number) => String(n).padStart(2, "0");
export const hhmm = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

/** „noch 3 Std. 20“ oder „noch 40 Min.“ */
export function remaining(from: Date, to: Date) {
  const min = Math.max(0, Math.round((to.getTime() - from.getTime()) / 60_000));
  if (min < 60) return `noch ${min} Min.`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m === 0 ? `noch ${h} Std.` : `noch ${h} Std. ${m}`;
}

export function inMinutes(from: Date, to: Date) {
  const min = Math.max(0, Math.round((to.getTime() - from.getTime()) / 60_000));
  if (min < 60) return `in ${min} Min.`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m === 0 ? `in ${h} Std.` : `in ${h} Std. ${m}`;
}

const DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const DAYS_SHORT = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const MONTHS = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];

export const dayName = (d: Date) => DAYS[weekday(d) - 1];
export const dayShort = (n: number) => DAYS_SHORT[n - 1];
export const dayLong = (n: number) => DAYS[n - 1];
/** [2, 3, 4, 7] → „Di–Do, So“. Ab drei Tagen am Stück ein Bereich. */
export function dayRanges(days: number[]) {
  const s = [...days].sort((a, b) => a - b);
  const out: string[] = [];
  for (let i = 0; i < s.length; ) {
    let j = i;
    while (j + 1 < s.length && s[j + 1] === s[j] + 1) j++;
    out.push(j - i >= 2 ? `${dayShort(s[i])}–${dayShort(s[j])}` : s.slice(i, j + 1).map(dayShort).join(", "));
    i = j + 1;
  }
  return out.join(", ");
}
export const monthName = (d: Date) => MONTHS[d.getMonth()];
/** „Freitag, 4. Dezember“ (Monate ausgeschrieben, Kanon-Regel) */
export const dateLong = (d: Date) => `${dayName(d)}, ${d.getDate()}. ${monthName(d)}`;
export const dateShort = (d: Date) => `${DAYS_SHORT[weekday(d) - 1]} ${d.getDate()}. ${monthName(d)}`;

/** „Heute“, „Morgen“ oder das Datum, gemessen am Abend, nicht an Mitternacht. */
export function relDay(now: Date, d: Date) {
  const a = nightOf(now).getTime();
  const b = nightOf(d).getTime();
  const diff = Math.round((b - a) / 86_400_000);
  if (diff === 0) return "Heute";
  if (diff === 1) return "Morgen";
  return dateShort(d);
}

export const parse = (iso: string) => new Date(iso);
