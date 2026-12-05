import type { ScreenGroup } from "@/board/registry";
import { BAR, type BarId } from "@/data/demo";
import type { CheckinMethod, StartVariant } from "@/lib/store";
import { BarDetail, Bars, Plan } from "./Bars";
import { Code, Einloesen, Gestempelt } from "./Code";
import { Deals } from "./Deals";
import { EventDetail, Events, QuizLiga } from "./Events";
import { Heute } from "./Heute";
import { Awareness, Fundsachen, Heimweg, Mehr, Profil, Rueckblick, Werben, Willkommen } from "./Mehr";
import { Pass } from "./Pass";

export function GastApp({ path }: { path: string[] }) {
  const [screen, param] = path;
  switch (screen) {
    case "heute":
      return <Heute variant={param as StartVariant | undefined} />;
    case "bars":
      return <Bars />;
    case "plan":
      return <Plan />;
    case "bar":
      return <BarDetail id={(param in BAR ? param : "hirsch") as BarId} />;
    case "events":
      return <Events />;
    case "event":
      return <EventDetail id={param} />;
    case "quizliga":
      return <QuizLiga />;
    case "deals":
      return <Deals />;
    case "pass":
      return <Pass />;
    case "code":
      return <Code method={param as CheckinMethod | undefined} />;
    case "gestempelt":
      return <Gestempelt />;
    case "einloesen":
      return <Einloesen />;
    case "mehr":
      return <Mehr />;
    case "heimweg":
      return <Heimweg />;
    case "awareness":
      return <Awareness />;
    case "fundsachen":
      return <Fundsachen />;
    case "profil":
      return <Profil />;
    case "willkommen":
      return <Willkommen step={Number(param ?? 1)} />;
    case "werben":
      return <Werben />;
    case "rueckblick":
      return <Rueckblick />;
    default:
      return <Heute />;
  }
}

export const GAST_SCREENS: ScreenGroup[] = [
  {
    id: "heute",
    title: "Startscreen, drei Varianten",
    text:
      "Dieselben Daten, drei Anordnungen. Oben steht immer ein Satz, der die Lage zusammenfasst. Sortiert wird nach „offen bis“, am längsten offen zuerst. Eine Variante wählen.",
    items: [
      { route: "gast/heute/deckel", title: "Bierdeckel", note: "Jede offene Bar ein Deckel, die Schließzeit groß. Wischen statt scrollen. Signale wie „Letzte Runde“ kleben am Rand." },
      { route: "gast/heute/achse", title: "Nachtachse", note: "Der Abend als Zeitstrahl von 18 bis 5 Uhr. Zeigt in einem Bild, wer wann auf- und zumacht, wo Events liegen und wann die Küche schließt." },
      { route: "gast/heute/fenster", title: "Fenster", note: "Eine Häuserzeile, offene Bars haben Licht. Am schnellsten zu erfassen, am wenigsten genau." },
    ],
  },
  {
    id: "bars",
    title: "Bars",
    text: "Ausstattung als Filter, weil Kartenzahlung oder Raucherraum oft die eigentliche Frage ist. Der Plan ist schematisch und kennt keinen Standort.",
    items: [
      { route: "gast/bars", title: "Alle Bars", note: "Liste mit Status und aufgeklebten Signalen." },
      { route: "gast/plan", title: "Plan", note: "Schematische Altstadt ohne Ortung. „Route“ übergibt an die Karten-App." },
      { route: "gast/bar/hirsch", title: "Bar: Jazz Club Hirsch", note: "Heute länger durch einen Override, Lieblingsbar mit Deal-Wecker, Stand im Pass, Vorteile der Bar." },
      { route: "gast/bar/corner", title: "Bar: Corner House", note: "Küche und Happy Hour mit eigenen Zeiten je Wochentag." },
      { route: "gast/bar/moosi", title: "Bar: MOOSI", note: "Vorübergehend geschlossen: kein Status, keine Events, der Platz im Pass bleibt." },
    ],
  },
  {
    id: "events",
    title: "Events",
    text: "Gemeinsame Abende als durchgehendes tiefrotes Band (Kanon: Tiefrot heißt Feste). „Ich komm“ ist anonym, die Bar sieht nur die Zahl.",
    items: [
      { route: "gast/events", title: "Eventliste", note: "Nach Abend gruppiert, Filter nach Art, gemeinsame Abende immer sichtbar." },
      { route: "gast/event/isarblech", title: "Event", note: "Plakat aus Typografie und Stempel statt Foto, „Ich komm“, Kalender, Teilen." },
      { route: "gast/event/kneipennacht", title: "Kneipennacht", note: "Programm je Bar, Rallye mit Aufgaben ohne Trinken, Bändchen mit Code statt fünf Scans." },
      { route: "gast/quizliga", title: "Quiz-Liga", note: "Saison über alle Bars. Die Tabelle zählt Teams, keine einzelnen Gäste." },
    ],
  },
  {
    id: "deals",
    title: "Deals",
    text: "Jede Bar setzt Angebote und Preise selbst. Alkohol-Deals nur ab 18 (Selbstauskunft), ausgeblendete werden gezählt statt verschwiegen.",
    items: [{ route: "gast/deals", title: "Deals", note: "Restposten mit Stückzahl, Happy Hour nach Uhrzeit, Dauerhaftes, Deal-Wecker pro Bar." }],
  },
  {
    id: "pass",
    title: "Pass und Status",
    text: "Streuung vor Treue: Eine neue Bar bringt mehr als der fünfte Besuch in derselben. Serien zählen Monate, nicht Tage. Kein Ranking einzelner Gäste, dafür ein gemeinsames Ziel.",
    items: [
      { route: "gast/pass", title: "Pass", note: "Der Pass sieht aus wie der Papierpass. Stufen-Namen sind Arbeitstitel." },
      { route: "gast/einloesen", title: "Einlösen", note: "Laufband und Sekundenuhr: Ein Bildschirmfoto steht still, das sieht das Personal." },
      { route: "gast/werben", title: "Freunde werben", note: "Bonus erst beim ersten echten Stempel, nicht beim Anmelden." },
      { route: "gast/rueckblick", title: "Jahresrückblick", note: "Teilbar, nur Orte und Häufigkeit, nichts über Getränke." },
    ],
  },
  {
    id: "checkin",
    title: "Check-in, vier Wege",
    text:
      "Alle vier erfüllen die Leitplanke: Das Personal löst den Stempel aus, nie der Gast allein. Welche Wege es gibt, entscheiden die Bars; sie schließen sich nicht aus.",
    items: [
      { route: "gast/code/qr", title: "QR am Handy", note: "Wechselt alle 30 Sekunden. Das Thekengerät scannt mit der Kamera." },
      { route: "gast/code/nfc", title: "NFC-Stempel", note: "Ein Holzstempel mit Chip. Der Gast hält sein Handy dran, das liest den Chip selbst, auch auf dem iPhone." },
      { route: "gast/code/karte", title: "Gästekarte", note: "Für Gäste ohne Smartphone. Karte mit Chip und Code, das Thekengerät liest sie." },
      { route: "gast/code/papier", title: "Papierpass", note: "Ganz ohne Technik. Später in die App übertragbar." },
      { route: "gast/gestempelt", title: "Gestempelt", note: "Der Moment nach dem Scan, die eine große Bewegung im Prototyp." },
    ],
  },
  {
    id: "heim",
    title: "Heimweg und Hilfe",
    text: "Was eine Stadt gern sieht und keiner Bar etwas kostet.",
    items: [
      { route: "gast/heimweg", title: "Heimweg", note: "Abfahrtstafel mit den letzten Zügen in beide Richtungen, Taxi, Ruftaxi. Ab 22 Uhr auch auf der Startseite." },
      { route: "gast/awareness", title: "Hilfe", note: "„Ist Luisa hier?“, Notruf, ein Satz ohne Belehrung." },
      { route: "gast/fundsachen", title: "Fundsachen", note: "Klein, aber jede Bar hat so eine Kiste." },
    ],
  },
  {
    id: "konto",
    title: "Einstieg und Konto",
    text: "Drei Bildschirme bis zur Startseite. Konto per Google oder Apple kommt mit dem PHP-Backend.",
    items: [
      { route: "gast/willkommen/1", title: "Willkommen", note: "Was es ist, in einem Satz und fünf Stempeln." },
      { route: "gast/willkommen/2", title: "Alter", note: "Selbstauskunft, Kontrolle an der Theke." },
      { route: "gast/willkommen/3", title: "Installieren", note: "Warum der Home-Bildschirm wichtig ist: Offline-Stand und Push auf dem iPhone." },
      { route: "gast/profil", title: "Profil und Daten", note: "Was gespeichert wird und was nie." },
      { route: "gast/mehr", title: "Mehr", note: "Alles, was nicht in die Tab-Leiste passt." },
    ],
  },
];
