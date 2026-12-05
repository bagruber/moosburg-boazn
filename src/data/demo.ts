// Daten für den Prototyp. Echt (von Benedict, 4. Dezember 2026): Namen,
// Adressen, Öffnungszeiten, Küche und Happy Hour im Corner House, MOOSI
// vorübergehend geschlossen. Erfunden und mit den Bars abzugleichen:
// Beschreibung, Ausstattung, Luisa, ruhiger Tag, Vorteile, Events, alle
// übrigen Deals, Fundsachen, Kennzahlen. Lage auf dem Plan und Fußwege aus
// OpenStreetMap.

export type BarId = "hirsch" | "larifari" | "corner" | "mog" | "moosi";
export type BarIcon = "notes" | "confetti" | "house" | "smoke" | "sprout";

/** Wochentag 1 = Montag … 7 = Sonntag. Schließzeit kleiner als Öffnung heißt: nach Mitternacht. */
export interface Hours {
  day: number;
  opens: string;
  closes: string;
}

export type Feature =
  | "karte"
  | "bargeld"
  | "raucher"
  | "dart"
  | "kicker"
  | "billard"
  | "barrierefrei"
  | "hunde"
  | "nebenraum"
  | "essen"
  | "sport";

export interface Bar {
  id: BarId;
  name: string;
  /** Für Sätze: „der Jazz Club Hirsch hat offen“, „im LariFari“. */
  article: "der" | "die" | "das";
  kind: string;
  line: string;
  description: string;
  address: string;
  walk: string;
  color: { night: string; day: string };
  icon: BarIcon;
  hours: Hours[];
  kitchen?: Hours[];
  features: Feature[];
  quietDay?: number;
  luisa: boolean;
  /** Vorübergehend geschlossen: kein Status, keine Events, der Platz im Pass bleibt. */
  paused?: boolean;
  /** Lage auf dem schematischen Plan, 0–100. */
  plan: { x: number; y: number };
  owner: string;
}

const week = (days: number[], opens: string, closes: string): Hours[] =>
  days.map((day) => ({ day, opens, closes }));

export const BARS: Bar[] = [
  {
    id: "hirsch",
    name: "Jazz Club Hirsch",
    article: "der",
    kind: "Jazzclub",
    line: "Jeden Abend, donnerstags bis samstags bis drei",
    description: "Text folgt. Hier beschreibt sich die Bar selbst, in zwei, drei Sätzen.",
    address: "Auf dem Gries 8",
    walk: "3 Min. vom Stadtplatz",
    color: { night: "#ad90da", day: "#5a3f8c" },
    icon: "notes",
    hours: [...week([1, 2, 3, 7], "18:00", "01:00"), ...week([4, 5, 6], "18:00", "03:00")],
    features: ["karte", "billard", "raucher"],
    quietDay: 1,
    luisa: true,
    plan: { x: 72, y: 44 },
    owner: "Platzhalter",
  },
  {
    id: "larifari",
    name: "LariFari",
    article: "das",
    kind: "Bar",
    line: "Mittwoch bis Samstag, samstags bis fünf",
    description: "Text folgt. Hier beschreibt sich die Bar selbst, in zwei, drei Sätzen.",
    address: "Auf dem Gries 4",
    walk: "3 Min. vom Stadtplatz",
    color: { night: "#df7f5f", day: "#973b22" },
    icon: "confetti",
    hours: [
      ...week([3], "18:00", "01:00"),
      ...week([4], "18:00", "03:00"),
      ...week([5], "20:00", "03:00"),
      ...week([6], "20:00", "05:00"),
    ],
    features: ["bargeld", "raucher", "dart", "kicker"],
    quietDay: 3,
    luisa: true,
    plan: { x: 70, y: 24 },
    owner: "Platzhalter",
  },
  {
    id: "corner",
    name: "Corner House",
    article: "das",
    kind: "Bar mit Küche",
    line: "Küche bis halb zehn, Happy Hour",
    description: "Text folgt. Hier beschreibt sich die Bar selbst, in zwei, drei Sätzen.",
    address: "Landshuter Straße 5",
    walk: "5 Min. vom Stadtplatz",
    color: { night: "#d8a35a", day: "#7f5317" },
    icon: "house",
    hours: [...week([2, 3, 4, 7], "17:30", "23:00"), ...week([5, 6], "17:30", "00:00")],
    kitchen: week([2, 3, 4, 5, 6, 7], "17:30", "21:30"),
    features: ["karte", "essen", "sport", "nebenraum", "barrierefrei"],
    quietDay: 2,
    luisa: false,
    plan: { x: 74, y: 80 },
    owner: "Platzhalter",
  },
  {
    id: "mog",
    name: "MOG’ 68",
    article: "das",
    kind: "Shisha-Bar",
    line: "Ab fünf, montags zu",
    description: "Text folgt. Hier beschreibt sich die Bar selbst, in zwei, drei Sätzen.",
    address: "Herrnstraße 18",
    walk: "2 Min. vom Stadtplatz",
    color: { night: "#84a7e3", day: "#2d4f8e" },
    icon: "smoke",
    hours: [...week([2, 3, 4, 5, 6], "17:00", "01:00"), ...week([7], "17:00", "00:00")],
    features: ["karte", "sport", "barrierefrei"],
    quietDay: 2,
    luisa: false,
    plan: { x: 38, y: 23 },
    owner: "Platzhalter",
  },
  {
    id: "moosi",
    name: "MOOSI",
    article: "das",
    kind: "Bar",
    line: "Gerade Pause",
    description: "Sobald wieder offen ist, steht es hier und auf der Startseite.",
    address: "Auf dem Gries 23",
    walk: "4 Min. vom Stadtplatz",
    color: { night: "#63b5a8", day: "#1f6b60" },
    icon: "sprout",
    hours: [],
    features: [],
    luisa: false,
    paused: true,
    plan: { x: 70, y: 62 },
    owner: "Platzhalter",
  },
];

export const BAR = Object.fromEntries(BARS.map((b) => [b.id, b])) as Record<BarId, Bar>;

/** Späteste Schließzeit: in Bayern beginnt die allgemeine Sperrzeit um 05:00.
 *  Die Gemeinde kann abweichen, deshalb Konfiguration und keine Konstante im Code. */
export const CONFIG = {
  latestClose: "05:00",
  /** Ein Abend endet nicht um Mitternacht, sondern mit der Sperrzeit. */
  nightEnds: "06:00",
};

export interface Override {
  bar: BarId;
  /** Geschäftstag (der Abend, zu dem die Nacht gehört), JJJJ-MM-TT. */
  date: string;
  kind: "closed" | "custom";
  opens?: string;
  closes?: string;
  note?: string;
}

export const OVERRIDES: Override[] = [
  { bar: "hirsch", date: "2026-12-04", kind: "custom", opens: "18:00", closes: "04:00", note: "Heute länger: Isarblech spielt zwei Sets" },
  { bar: "mog", date: "2026-12-10", kind: "closed", note: "Geschlossene Gesellschaft" },
];

export type EventKind = "live" | "dj" | "quiz" | "sport" | "schafkopf" | "turnier" | "karaoke" | "fest";

export interface BarEvent {
  id: string;
  bars: BarId[];
  joint?: boolean;
  kind: EventKind;
  title: string;
  starts: string; // ISO, lokale Zeit
  ends?: string;
  text: string;
  adult?: boolean;
  ticket?: string;
  interest: number;
}

export const EVENT_KIND: Record<EventKind, string> = {
  live: "Live-Musik",
  dj: "DJ",
  quiz: "Quiz",
  sport: "Sport",
  schafkopf: "Schafkopf",
  turnier: "Turnier",
  karaoke: "Karaoke",
  fest: "Gemeinsam",
};

export const EVENTS: BarEvent[] = [
  {
    id: "isarblech",
    bars: ["hirsch"],
    kind: "live",
    title: "Isarblech",
    starts: "2026-12-04T21:00",
    ends: "2026-12-05T01:30",
    text: "Neun Leute, viel Blech, zwei Sets. Eintritt frei, Hut geht rum.",
    interest: 38,
  },
  {
    id: "platten",
    bars: ["corner"],
    kind: "dj",
    title: "Plattenabend: Soul & Funk",
    starts: "2026-12-04T20:00",
    text: "Vinyl aus der eigenen Kiste, Wünsche auf Bierdeckel.",
    interest: 14,
  },
  {
    id: "bayern",
    bars: ["corner", "mog"],
    kind: "sport",
    title: "Bundesliga: FC Bayern",
    starts: "2026-12-05T18:30",
    text: "Spielplan kommt automatisch, die Wirte haken nur ab, ob sie zeigen.",
    interest: 51,
  },
  {
    id: "dart",
    bars: ["larifari"],
    kind: "turnier",
    title: "Dart-Turnier 501",
    starts: "2026-12-05T20:30",
    text: "Doppel-K.o., Anmeldung bis 20:15 an der Theke. Startgeld geht in die Kasse fürs Kneipenfest.",
    interest: 22,
  },
  {
    id: "schafkopf",
    bars: ["corner"],
    kind: "schafkopf",
    title: "Schafkopfrennen",
    starts: "2026-12-08T19:30",
    text: "Drei Runden à 32 Spiele. Kurze Karte verboten, Wenz erlaubt.",
    interest: 17,
  },
  {
    id: "quiz4",
    bars: ["hirsch"],
    kind: "quiz",
    title: "Quiz-Liga, Runde 4",
    starts: "2026-12-09T20:00",
    text: "Teams bis sechs Leute. Die Punkte zählen für die Saisontabelle, die nächste ist im Corner House.",
    interest: 29,
  },
  {
    id: "karaoke",
    bars: ["larifari"],
    kind: "karaoke",
    title: "Karaoke ohne Gnade",
    starts: "2026-12-10T22:00",
    text: "Liste liegt an der Theke. Duette bevorzugt.",
    interest: 19,
  },
  {
    id: "kneipennacht",
    bars: ["hirsch", "larifari", "corner", "mog"],
    joint: true,
    kind: "fest",
    title: "Kneipennacht im Advent",
    starts: "2026-12-12T19:00",
    ends: "2026-12-13T03:00",
    text: "Ein Bändchen für alle vier, in jeder Bar ein eigener Act. Dazu die Rallye: vier Aufgaben, keine davon mit Trinken.",
    interest: 146,
  },
  {
    id: "mira",
    bars: ["larifari"],
    kind: "dj",
    title: "Nachtschicht: DJ Mira",
    starts: "2026-12-18T23:00",
    text: "House und Disco bis zum Schluss.",
    adult: true,
    interest: 33,
  },
  {
    id: "stubnmusi",
    bars: ["hirsch"],
    kind: "live",
    title: "Stubnmusi zum Advent",
    starts: "2026-12-19T20:00",
    text: "Zither, Hackbrett, Gitarre. Ausnahmsweise sitzen alle.",
    interest: 24,
  },
  {
    id: "silvester",
    bars: ["hirsch", "larifari", "corner", "mog"],
    joint: true,
    kind: "fest",
    title: "Silvester in der Altstadt",
    starts: "2026-12-31T20:00",
    ends: "2027-01-01T04:00",
    text: "Jede Bar macht ihr eigenes Programm. Um Mitternacht treffen sich alle am Stadtplatz.",
    interest: 98,
  },
  {
    id: "quiz5",
    bars: ["corner"],
    kind: "quiz",
    title: "Quiz-Liga, Runde 5",
    starts: "2027-01-13T20:00",
    text: "Auswärtsspiel im Corner House.",
    interest: 12,
  },
];

export type DealType = "standing" | "happy_hour" | "restposten";

export interface Deal {
  id: string;
  bar: BarId;
  type: DealType;
  title: string;
  text: string;
  alcoholic: boolean;
  /** Restposten: bis wann (ISO). */
  until?: string;
  /** Happy Hour: Zeitfenster, je Wochentag verschieden möglich (Corner House: freitags und samstags eine Stunde später). */
  windows?: { days: number[]; from: string; to: string }[];
  quantity?: number;
}

export const DEAL_TYPE: Record<DealType, string> = {
  standing: "Dauerhaft",
  happy_hour: "Happy Hour",
  restposten: "Restposten",
};

export const DEALS: Deal[] = [
  {
    id: "happy-corner",
    bar: "corner",
    type: "happy_hour",
    title: "Eine Stunde, jeden Abend",
    text: "Welche Drinks dazugehören, sagt die Theke.",
    alcoholic: true,
    windows: [
      { days: [2, 3, 4, 7], from: "21:00", to: "22:00" },
      { days: [5, 6], from: "22:00", to: "23:00" },
    ],
  },
  {
    id: "fass",
    bar: "larifari",
    type: "restposten",
    title: "Angebrochenes Fass Weißbier",
    text: "Die Halbe einen Euro günstiger, bis das Fass leer ist.",
    alcoholic: true,
    until: "2026-12-05T23:59",
  },
  {
    id: "tagesgericht",
    bar: "corner",
    type: "restposten",
    title: "Tagesgericht, letzte Portionen",
    text: "Solange da, längstens bis die Küche zumacht.",
    alcoholic: false,
    until: "2026-12-04T21:30",
    quantity: 5,
  },
  {
    id: "fahrer",
    bar: "mog",
    type: "standing",
    title: "Wer fährt, trinkt umsonst",
    text: "Ein alkoholfreier Drink aufs Haus für die Person am Steuer. Autoschlüssel zeigen genügt.",
    alcoholic: false,
  },
  {
    id: "brotzeit",
    bar: "corner",
    type: "standing",
    title: "Schafkopf-Brotzeit",
    text: "Dienstags zum Kartenspiel: Brotzeitbrettl für den Tisch.",
    alcoholic: false,
  },
];

/** Level-Namen sind Arbeitstitel, Benedict schaut sie einzeln durch. */
export const LEVELS = [
  { id: 1, name: "Neu dabei", from: 0, note: "Arbeitstitel" },
  { id: 2, name: "Bekanntes Gesicht", from: 60, note: "Arbeitstitel" },
  { id: 3, name: "Stammgast", from: 150, note: "Arbeitstitel" },
  { id: 4, name: "Urgestein", from: 300, note: "Arbeitstitel" },
];

export const POINTS = {
  visit: 10,
  newBar: 15,
  event: 10,
  quietDay: 5,
};

/** Jede Bar legt selbst fest, was ein Level bei ihr bringt. Sie trägt die
 *  Kosten selbst, es gibt keine gemeinsame Kasse und keine Preisabsprache. */
export const PERKS: { bar: BarId; level: number; text: string }[] = [
  { bar: "hirsch", level: 2, text: "Tisch an der Bühne reservieren" },
  { bar: "hirsch", level: 3, text: "Konzert-Vorverkauf 48 Stunden früher" },
  { bar: "larifari", level: 2, text: "Dartscheibe vorab buchen" },
  { bar: "larifari", level: 3, text: "Silvester-Vorverkauf einen Tag früher" },
  { bar: "corner", level: 3, text: "Stammtisch für deine Runde reservieren" },
  { bar: "corner", level: 4, text: "Dein Name auf der Stammtisch-Tafel" },
  { bar: "mog", level: 2, text: "Tisch reservieren" },
  { bar: "mog", level: 3, text: "Einmal im Monat ein alkoholfreier Signature-Drink" },
];

export const BADGES = [
  { id: "erste", name: "Erste Runde", text: "Der erste Stempel", got: true },
  { id: "drei", name: "Drei Türen", text: "Drei verschiedene Bars", got: true },
  { id: "alle", name: "Alle fünf", text: "Jede Bar mindestens einmal", got: false },
  { id: "mittwoch", name: "Mittwochsheld", text: "Dreimal am ruhigen Tag", got: true },
  { id: "quiz", name: "Quiz-Stammgast", text: "Drei Runden Quiz-Liga", got: false },
  { id: "serie", name: "Vier Monate", text: "Jeden Monat mindestens ein Besuch", got: true },
] as const;

/** Der Gast im Prototyp: 128 Punkte, drei von fünf Stempeln in dieser Saison. */
export const GUEST = {
  name: "Vroni",
  points: 128,
  stamps: ["hirsch", "corner", "mog"] as BarId[],
  monthsInRow: 4,
  visitsThisMonth: 6,
  since: "September 2026",
};

/** Gemeinschaftsziel: alle Gäste zusammen, nicht gegeneinander. */
export const GOAL = {
  month: "Dezember",
  target: 400,
  current: 312,
  reward: "Isarblech spielt umsonst beim Kneipenfest im Januar",
};

/** Heimweg. Zeiten sind Platzhalter und ändern sich mit jedem Fahrplanwechsel
 *  (der nächste ist am 13. Dezember 2026). Telefonnummern bewusst ungültig. */
export const HOMEWARD = {
  trains: [
    { to: "Freising · München", times: ["23:31", "00:24", "01:12"] },
    { to: "Landshut", times: ["23:47", "00:39"] },
  ],
  taxis: [
    { name: "Taxi am Bahnhof", phone: "08761 000000" },
    { name: "Funktaxi Isar", phone: "08761 000001" },
  ],
  ruftaxi: "Ruftaxi nach Langenbach und Wang, bis 60 Min. vorher anmelden",
};

export const LOST = [
  { id: "schal", bar: "larifari" as BarId, what: "Schwarzer Wollschal", when: "Freitag", kept: "liegt hinter der Theke" },
  { id: "schluessel", bar: "hirsch" as BarId, what: "Schlüsselbund mit Flaschenöffner", when: "Samstag", kept: "liegt in der Kasse" },
  { id: "brille", bar: "corner" as BarId, what: "Brille im roten Etui", when: "Dienstag", kept: "liegt beim Stammtisch" },
];

export const ARTISTS = [
  { name: "Isarblech", what: "Brass, 9 Leute", played: ["hirsch"] as BarId[] },
  { name: "DJ Mira", what: "House, Disco", played: ["larifari", "hirsch"] as BarId[] },
  { name: "Die Hopfenbuam", what: "Coverband, laut", played: ["corner"] as BarId[] },
  { name: "Stubnmusi Moosburg", what: "Volksmusik, leise", played: ["hirsch", "corner"] as BarId[] },
];

/** Demo-Zeitpunkte. Jeder zeigt einen anderen Zustand der Stadt. */
export const PRESETS = [
  { id: "fr-frueh", label: "Fr 18:30", iso: "2026-12-04T18:30", hint: "Drei offen, das LariFari öffnet noch" },
  { id: "fr-abend", label: "Fr 22:40", iso: "2026-12-04T22:40", hint: "Vier offen, Happy Hour im Corner House" },
  { id: "sa-nacht", label: "Sa 01:20", iso: "2026-12-05T01:20", hint: "Zwei offen, letzte Runde im LariFari, Heimweg" },
  { id: "di", label: "Di 20:15", iso: "2026-12-08T20:15", hint: "Ruhiger Tag im Corner House und im MOG’ 68" },
] as const;

export type PresetId = (typeof PRESETS)[number]["id"];

export const NAMES = [
  { id: "boazn", name: "Boazn", note: "bairisch für Kneipe, kurz, eigenständig" },
  { id: "nachtmoos", name: "Nachtmoos", note: "Familienname mit Moosburg, eher ruhig" },
  { id: "wowasmoos", name: "Wo was Moos?", note: "Wortspiel, als Frage schon die Funktion" },
] as const;

export type NameId = (typeof NAMES)[number]["id"];

/** Kennzahlen für die Wirt-Ansicht (nur zusammengefasst, Platzhalter). */
export const STATS = {
  visitsByWeekday: [22, 19, 41, 58, 96, 118, 30],
  newShare: 0.31,
  elsewhereShare: 0.46,
  month: "November",
  visits: 292,
  guests: 141,
};
