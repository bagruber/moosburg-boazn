import type { ScreenGroup } from "@/board/registry";
import { DealNeu } from "./Deal";
import { EventNeu, Events, Kalender, Kopieren } from "./Events";
import { Einloesen, Scan } from "./Scan";
import { Fundsachen, Material, Mehr, Team } from "./Team";
import { Theke } from "./Theke";
import { Perks, Zahlen } from "./Zahlen";
import { Zeiten } from "./Zeiten";

export function WirtApp({ path }: { path: string[] }) {
  switch (path[0]) {
    case "zeiten":
      return <Zeiten />;
    case "events":
      return <Events />;
    case "kopieren":
      return <Kopieren />;
    case "event-neu":
      return <EventNeu />;
    case "deal-neu":
      return <DealNeu />;
    case "scan":
      return <Scan />;
    case "einloesen":
      return <Einloesen />;
    case "zahlen":
      return <Zahlen />;
    case "perks":
      return <Perks />;
    case "team":
      return <Team />;
    case "fundsachen":
      return <Fundsachen />;
    case "kalender":
      return <Kalender />;
    case "material":
      return <Material />;
    case "mehr":
      return <Mehr />;
    default:
      return <Theke />;
  }
}

export const WIRT_SCREENS: ScreenGroup[] = [
  {
    id: "theke",
    title: "An der Theke",
    text: "Gepflegt wird nur, was heute anders ist, jedes Signal mit einem Tap. Neu gegenüber dem Briefing: die negativen Signale „Letzte Runde“ und „Küche zu“, weil ein ehrliches Nein mehr hilft als ein geschöntes Ja.",
    items: [
      { route: "wirt/theke", title: "Theke", note: "Oben, was Gäste gerade sehen, darunter die Signale. Jede Aktion zeigt sechs Sekunden lang ein Rückgängig." },
      { route: "wirt/zeiten", title: "Öffnungszeiten", note: "Die normale Woche, Küche, Betriebsferien. Wird fast nie angefasst; Schließzeiten nach 05:00 kappt die Sperrzeit." },
      { route: "wirt/deal-neu", title: "Deal in drei Taps", note: "Art, Vorschlag antippen, veröffentlichen. Restposten laufen von selbst ab, Alkoholisches sehen nur Gäste ab 18." },
      { route: "wirt/fundsachen", title: "Fundsachen", note: "Foto, ein Wort, fertig. Jede Bar sieht die Liste aller, weil man oft in der falschen Bar fragt." },
    ],
  },
  {
    id: "planen",
    title: "Events planen",
    text: "Events wiederholen sich nicht streng, also keine Regeln wie „jeden zweiten Mittwoch“, sondern Kopieren: ein Event oder den ganzen Monat. Zu klären: Reicht ein Monat Vorlauf?",
    items: [
      { route: "wirt/events", title: "Eigene Events", note: "Nach Monat, jedes mit „+1 Woche“. Gemeinsame Abende und Sport sind nicht kopierbar." },
      { route: "wirt/kopieren", title: "Monat kopieren", note: "Gleicher Wochentag, gleiche Woche im Monat. Kollisionen mit anderen Bars und Feiertage stehen gleich dabei." },
      { route: "wirt/event-neu", title: "Event anlegen", note: "Altes Event als Vorlage, Hinweis, wenn eine andere Bar am selben Abend etwas hat, danach gleich das Material." },
      { route: "wirt/material", title: "Material erzeugen", note: "Einmal eintragen, dreimal nutzen: Story, Beitrag, Aushang, WhatsApp-Text. Das Argument gegen den Pflegeaufwand." },
      { route: "wirt/kalender", title: "Wirte-Kalender", note: "Was die anderen vorhaben, auch Entwürfe, dazu der Künstlerpool. Sehen nur Wirte." },
    ],
  },
  {
    id: "checkin",
    title: "Check-in und Einlösen",
    text: "Das Personal löst den Stempel aus, nie der Gast allein. Ein Stempel pro Bar und Abend, der Code wechselt jede Minute. Zu klären: welche Wege jede Bar anbietet.",
    items: [
      { route: "wirt/scan", title: "Thekengerät", note: "QR mit der Kamera oder Karte und Handy per NFC. Ohne Netz sammelt das Gerät und schickt später." },
      { route: "wirt/einloesen", title: "Einlösung bestätigen", note: "Laufende Uhr statt Bildschirmfoto. Wer einlöst, trägt die Kosten." },
    ],
  },
  {
    id: "programm",
    title: "Programm und Zahlen",
    text: "Das Level gilt überall, was es bringt, bestimmt jede Bar selbst. Zahlen nur als Summen, unter fünf Personen gar nicht.",
    items: [
      { route: "wirt/zahlen", title: "Zahlen", note: "Die wichtigste Zahl zuerst: wie viele eurer Gäste auch woanders waren. Dann Wochentage und Interesse an Events." },
      { route: "wirt/perks", title: "Was ein Level bringt", note: "Je Level ein Feld, Vorschläge zum Antippen. Keine gemeinsame Kasse, keine Freigetränke mit Alkohol." },
    ],
  },
  {
    id: "zugang",
    title: "Zugang",
    text: "Aushilfen wechseln, deshalb Thekengeräte statt Personalkonten. Nur der Inhaber hat ein echtes Konto.",
    items: [
      { route: "wirt/team", title: "Team und Geräte", note: "Gerät koppeln per Code, abmelden mit einem Tap. Anmeldung des Inhabers später über Google, Apple oder Mail-Link." },
      { route: "wirt/mehr", title: "Mehr", note: "Alles, was nicht in die Tab-Leiste passt, und der Sprung in die Gast-Ansicht." },
    ],
  },
];
