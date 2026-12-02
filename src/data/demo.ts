// Platzhalter-Daten für den Prototyp. Alle Namen, Zeiten, Events und Deals
// sind erfunden und werden ersetzt, sobald die echten Daten der fünf Bars da
// sind. Wer tauscht, tauscht nur diese Datei.

export type BarId = "amsel" | "krug" | "keller" | "laterne" | "eule";
export type BarIcon = "bird" | "stein" | "target" | "lamp" | "moon";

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
  /** Lage auf dem schematischen Plan, 0–100. */
  plan: { x: number; y: number };
  owner: string;
}

const week = (days: number[], opens: string, closes: string): Hours[] =>
  days.map((day) => ({ day, opens, closes }));

export const BARS: Bar[] = [
  {
    id: "amsel",
    name: "Amsel",
    kind: "Cocktailbar",
    line: "Klein, leise, gute Gläser",
    description:
      "Zwölf Plätze an der Theke, vier Tische am Fenster. Eigene Sirupe, eine Karte mit alkoholfreien Drinks, die nicht nach Verlegenheit schmecken.",
    address: "Stadtplatz",
    walk: "1 Min. vom Stadtplatz",
    color: { night: "#63b5a8", day: "#1f6b60" },
    icon: "bird",
    hours: [...week([3, 4], "19:00", "01:00"), ...week([5, 6], "19:00", "02:00")],
    features: ["karte", "barrierefrei", "hunde"],
    quietDay: 3,
    luisa: true,
    plan: { x: 46, y: 46 },
    owner: "Platzhalter",
  },
  {
    id: "krug",
    name: "Zum Krug",
    kind: "Wirtshaus",
    line: "Schafkopf, Brotzeit, Bundesliga",
    description:
      "Holzvertäfelt seit Generationen. Stammtisch am Fenster, am Dienstag wird Schafkopf gespielt, am Samstag läuft der FC Bayern.",
    address: "Herrnstraße",
    walk: "3 Min. vom Stadtplatz",
    color: { night: "#d8a35a", day: "#7f5317" },
    icon: "stein",
    hours: [...week([2, 3, 4, 7], "17:00", "00:00"), ...week([5, 6], "17:00", "01:00")],
    kitchen: week([2, 3, 4, 5, 6, 7], "17:30", "22:00"),
    features: ["karte", "essen", "sport", "nebenraum", "barrierefrei"],
    quietDay: 7,
    luisa: false,
    plan: { x: 30, y: 30 },
    owner: "Platzhalter",
  },
  {
    id: "keller",
    name: "Kellerstüberl",
    kind: "Kneipe",
    line: "Dart, Raucherraum, nur Bares",
    description:
      "Zwölf Stufen runter, dann Holz, Dartscheibe und eine Jukebox. Kein Kartenleser, kein WLAN, kein Empfang. Das ist Absicht.",
    address: "Leinbergerstraße",
    walk: "4 Min. vom Stadtplatz",
    color: { night: "#df7f5f", day: "#973b22" },
    icon: "target",
    hours: [...week([4], "20:00", "01:00"), ...week([5, 6], "20:00", "03:00")],
    features: ["bargeld", "raucher", "dart", "kicker"],
    quietDay: 4,
    luisa: false,
    plan: { x: 66, y: 64 },
    owner: "Platzhalter",
  },
  {
    id: "laterne",
    name: "Laterne",
    kind: "Musikbar",
    line: "Live, DJ, Quiz am Mittwoch",
    description:
      "Kleine Bühne in der Ecke, große Anlage. Mittwochs Quiz, freitags meistens live, samstags ein DJ. Wenn es voll wird, wird es eng.",
    address: "Bahnhofstraße",
    walk: "6 Min. vom Stadtplatz",
    color: { night: "#ad90da", day: "#5a3f8c" },
    icon: "lamp",
    hours: [...week([3, 4], "20:00", "01:00"), ...week([5, 6], "20:00", "02:00")],
    features: ["karte", "billard", "raucher"],
    quietDay: 3,
    luisa: true,
    plan: { x: 78, y: 26 },
    owner: "Platzhalter",
  },
  {
    id: "eule",
    name: "Nachteule",
    kind: "Spätbar",
    line: "Wenn sonst alles zu hat",
    description:
      "Macht auf, wenn die anderen ans Zusperren denken. Ab Mitternacht gibt es Suppe aus dem großen Topf.",
    address: "Münchener Straße",
    walk: "5 Min. vom Stadtplatz",
    color: { night: "#84a7e3", day: "#2d4f8e" },
    icon: "moon",
    hours: [...week([4], "21:00", "02:00"), ...week([5, 6], "22:00", "04:00")],
    features: ["karte", "essen", "kicker"],
    quietDay: 4,
    luisa: true,
    plan: { x: 22, y: 70 },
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
  { bar: "laterne", date: "2026-12-04", kind: "custom", opens: "20:00", closes: "03:00", note: "Heute länger: Isarblech spielt zwei Sets" },
  { bar: "amsel", date: "2026-12-10", kind: "closed", note: "Betriebsausflug" },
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
    bars: ["laterne"],
    kind: "live",
    title: "Isarblech",
    starts: "2026-12-04T21:00",
    ends: "2026-12-05T01:30",
    text: "Neun Leute, viel Blech, zwei Sets. Eintritt frei, Hut geht rum.",
    interest: 38,
  },
  {
    id: "platten",
    bars: ["amsel"],
    kind: "dj",
    title: "Plattenabend: Soul & Funk",
    starts: "2026-12-04T20:00",
    text: "Vinyl aus der eigenen Kiste, Wünsche auf Bierdeckel.",
    interest: 14,
  },
  {
    id: "bayern",
    bars: ["krug", "keller"],
    kind: "sport",
    title: "Bundesliga: FC Bayern",
    starts: "2026-12-05T18:30",
    text: "Spielplan kommt automatisch, die Wirte haken nur ab, ob sie zeigen.",
    interest: 51,
  },
  {
    id: "dart",
    bars: ["keller"],
    kind: "turnier",
    title: "Dart-Turnier 501",
    starts: "2026-12-05T20:00",
    text: "Doppel-K.o., Anmeldung bis 19:45 an der Theke. Startgeld geht in die Kasse fürs Kneipenfest.",
    interest: 22,
  },
  {
    id: "schafkopf",
    bars: ["krug"],
    kind: "schafkopf",
    title: "Schafkopfrennen",
    starts: "2026-12-08T19:30",
    text: "Drei Runden à 32 Spiele. Kurze Karte verboten, Wenz erlaubt.",
    interest: 17,
  },
  {
    id: "quiz4",
    bars: ["laterne"],
    kind: "quiz",
    title: "Quiz-Liga, Runde 4",
    starts: "2026-12-09T20:00",
    text: "Teams bis sechs Leute. Die Punkte zählen für die Saisontabelle, die nächste Runde ist in der Amsel.",
    interest: 29,
  },
  {
    id: "karaoke",
    bars: ["eule"],
    kind: "karaoke",
    title: "Karaoke ohne Gnade",
    starts: "2026-12-10T22:00",
    text: "Liste liegt an der Theke. Duette bevorzugt.",
    interest: 19,
  },
  {
    id: "kneipennacht",
    bars: ["amsel", "krug", "keller", "laterne", "eule"],
    joint: true,
    kind: "fest",
    title: "Kneipennacht im Advent",
    starts: "2026-12-12T19:00",
    ends: "2026-12-13T03:00",
    text: "Ein Bändchen für alle fünf, in jeder Bar ein eigener Act. Dazu die Rallye: fünf Aufgaben, keine davon mit Trinken.",
    interest: 146,
  },
  {
    id: "mira",
    bars: ["eule"],
    kind: "dj",
    title: "Nachtschicht: DJ Mira",
    starts: "2026-12-18T23:00",
    text: "House und Disco bis zur Sperrstunde.",
    adult: true,
    interest: 33,
  },
  {
    id: "stubnmusi",
    bars: ["laterne"],
    kind: "live",
    title: "Stubnmusi zum Advent",
    starts: "2026-12-19T20:00",
    text: "Zither, Hackbrett, Gitarre. Ausnahmsweise sitzen alle.",
    interest: 24,
  },
  {
    id: "silvester",
    bars: ["amsel", "krug", "keller", "laterne", "eule"],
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
    bars: ["amsel"],
    kind: "quiz",
    title: "Quiz-Liga, Runde 5",
    starts: "2027-01-13T20:00",
    text: "Auswärtsspiel in der Amsel.",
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
  /** Restposten: bis wann (ISO). Happy Hour: täglich von–bis. */
  until?: string;
  window?: { days: number[]; from: string; to: string };
  quantity?: number;
}

export const DEAL_TYPE: Record<DealType, string> = {
  standing: "Dauerhaft",
  happy_hour: "Happy Hour",
  restposten: "Restposten",
};

export const DEALS: Deal[] = [
  {
    id: "fass",
    bar: "keller",
    type: "restposten",
    title: "Angebrochenes Fass Weißbier",
    text: "Die Halbe einen Euro günstiger, bis das Fass leer ist.",
    alcoholic: true,
    until: "2026-12-06T23:59",
  },
  {
    id: "dampfnudeln",
    bar: "krug",
    type: "restposten",
    title: "Dampfnudeln vom Mittag",
    text: "Mit Vanillesoße, solange da.",
    alcoholic: false,
    until: "2026-12-04T22:00",
    quantity: 5,
  },
  {
    id: "suppe",
    bar: "eule",
    type: "happy_hour",
    title: "Mitternachtssuppe",
    text: "Gulaschsuppe aus dem großen Topf, ab Mitternacht.",
    alcoholic: false,
    window: { days: [4, 5, 6], from: "00:00", to: "03:00" },
  },
  {
    id: "spritz",
    bar: "laterne",
    type: "happy_hour",
    title: "Hausspritz zur ersten Stunde",
    text: "Von acht bis neun zum halben Preis.",
    alcoholic: true,
    window: { days: [3, 4, 5, 6], from: "20:00", to: "21:00" },
  },
  {
    id: "fahrer",
    bar: "amsel",
    type: "standing",
    title: "Wer fährt, trinkt umsonst",
    text: "Ein alkoholfreier Cocktail aufs Haus für die Person am Steuer. Autoschlüssel zeigen genügt.",
    alcoholic: false,
  },
  {
    id: "brotzeit",
    bar: "krug",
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
  { bar: "amsel", level: 2, text: "Thekenplatz reservieren" },
  { bar: "amsel", level: 3, text: "Einmal im Monat ein alkoholfreier Signature-Drink" },
  { bar: "krug", level: 3, text: "Stammtisch für deine Runde reservieren" },
  { bar: "krug", level: 4, text: "Dein Name auf der Stammtisch-Tafel" },
  { bar: "keller", level: 2, text: "Dartscheibe vorab buchen" },
  { bar: "keller", level: 3, text: "Ein Lied auf der Jukebox, das sonst keiner drücken darf" },
  { bar: "laterne", level: 2, text: "Wunschlied beim DJ" },
  { bar: "laterne", level: 3, text: "Konzert-Vorverkauf 48 Stunden früher" },
  { bar: "eule", level: 2, text: "Silvester-Vorverkauf einen Tag früher" },
  { bar: "eule", level: 3, text: "Einmal im Monat Suppe aufs Haus" },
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
  stamps: ["amsel", "krug", "laterne"] as BarId[],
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
  { id: "schal", bar: "keller" as BarId, what: "Schwarzer Wollschal", when: "Freitag", kept: "liegt hinter der Theke" },
  { id: "schluessel", bar: "laterne" as BarId, what: "Schlüsselbund mit Flaschenöffner", when: "Samstag", kept: "liegt in der Kasse" },
  { id: "brille", bar: "krug" as BarId, what: "Brille im roten Etui", when: "Dienstag", kept: "liegt beim Stammtisch" },
];

export const ARTISTS = [
  { name: "Isarblech", what: "Brass, 9 Leute", played: ["laterne"] as BarId[] },
  { name: "DJ Mira", what: "House, Disco", played: ["eule", "laterne"] as BarId[] },
  { name: "Die Hopfenbuam", what: "Coverband, laut", played: ["krug"] as BarId[] },
  { name: "Stubnmusi Moosburg", what: "Volksmusik, leise", played: ["laterne", "krug"] as BarId[] },
];

/** Demo-Zeitpunkte. Jeder zeigt einen anderen Zustand der Stadt. */
export const PRESETS = [
  { id: "fr-frueh", label: "Fr 18:30", iso: "2026-12-04T18:30", hint: "Eine hat offen, vier öffnen noch" },
  { id: "fr-abend", label: "Fr 22:40", iso: "2026-12-04T22:40", hint: "Alle offen, Küche im Krug zu" },
  { id: "sa-nacht", label: "Sa 01:20", iso: "2026-12-05T01:20", hint: "Letzte Runde, Heimweg" },
  { id: "di", label: "Di 20:15", iso: "2026-12-08T20:15", hint: "Ruhiger Tag, nur der Krug" },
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
  visitsByWeekday: [0, 0, 41, 37, 96, 118, 0],
  newShare: 0.31,
  elsewhereShare: 0.46,
  month: "November",
  visits: 292,
  guests: 141,
};
