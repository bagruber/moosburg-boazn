---
name: Kanon bei Nacht
description: Drittes Anwendungsprofil des Moosburg-Kanons, für die Nachtgastro. Projekt-lokale Erweiterung von moosburg-design.
colors:
  ground: "#1c1c1c"
  surface: "#262422"
  surface-2: "#312e2a"
  line: "#45413b"
  fg: "#faf7f2"
  fg-2: "#cfc8bb"
  fg-3: "#a39c90"
  lit: "#b8964e"
  lit-fg: "#e8d5a3"
  on-lit: "#1c1c1c"
  action: "#c8102e"
  on-action: "#faf7f2"
  band: "#6d0818"
  on-band: "#faf7f2"
  on-band-2: "#e8d5a3"
  coaster-card: "#f1ece1"
  coaster-ink-soft: "#555555"
  print-ground: "#faf7f2"
  print-ink: "#1c1c1c"
  stage: "#121211"
typography:
  display:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, ui-serif, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.01em"
    fontVariation: "\"opsz\" 60"
  headline:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, ui-serif, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01em"
    fontVariation: "\"opsz\" 36"
  title:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, ui-serif, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
    fontVariation: "\"opsz\" 32"
  body:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.375
  body-strong:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.375
  meta:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.375
  label:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "\"lnum\" 1, \"tnum\" 1"
rounded:
  sticker: "3px"
  lg: "6px"
  xl: "8px"
  2xl: "14px"
  full: "9999px"
spacing:
  gutter: "20px"
  row-y: "12px"
  card: "16px"
  section-top: "28px"
components:
  button-action:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "44px"
  button-lit:
    backgroundColor: "{colors.lit}"
    textColor: "{colors.on-lit}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "44px"
  button-quiet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.surface-2}"
  button-ghost:
    textColor: "{colors.fg-2}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "44px"
  sticker-action:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.label}"
    rounded: "{rounded.sticker}"
    padding: "3px 6px"
  sticker-lit:
    backgroundColor: "{colors.lit}"
    textColor: "{colors.on-lit}"
    typography: "{typography.label}"
    rounded: "{rounded.sticker}"
    padding: "3px 6px"
  sticker-plain:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.fg}"
    typography: "{typography.label}"
    rounded: "{rounded.sticker}"
    padding: "3px 6px"
  coaster:
    backgroundColor: "{colors.coaster-card}"
    textColor: "{colors.print-ink}"
    rounded: "{rounded.full}"
    size: "168px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    rounded: "{rounded.xl}"
    padding: "16px"
  tab-code:
    backgroundColor: "{colors.lit}"
    textColor: "{colors.on-lit}"
    rounded: "{rounded.full}"
    size: "60px"
  band-joint:
    backgroundColor: "{colors.band}"
    textColor: "{colors.on-band}"
    padding: "20px"
---

# Design System: Kanon bei Nacht

## Overview

**Creative North Star: "Der Kanon mit ausgeschaltetem Licht"**

Drittes Anwendungsprofil des Moosburg-Kanons neben „Auftritt“ und „Werkzeug“, als projekt-lokale Erweiterung von `moosburg-design`. Die Grund-Tokens (Rot, Gold, Creme, Tinte, Rainbow-Stripe, Schriften, Radien) werden unverändert importiert (`src/index.css`, `@import "moosburg-design/css/theme.css"`); dieses Projekt fügt nur Rollen für dunklen Grund hinzu, drei Flächenstufen auf Tinte und zwei Kontrast-Umkehrungen. Alle Screens sprechen ausschließlich die Rollen an; welches Thema gilt, setzt `data-theme` an einem Vorfahren.

Fünf Bars stehen als Gleiche auf einer gemeinsamen Nachttafel. Unruhe kommt aus Material, nicht aus Licht: Gummistempel mit Tintenkante, runde Bierdeckel aus Karton, schräg aufgeklebte Zettel. Kein Neon, kein Glow, keine Verläufe. Gedrucktes und Merch laufen auf Creme, also Kanon bei Tag.

Das System ist ausdrücklich **nicht entschieden**: drei Themen-Varianten und drei Startscreen-Kompositionen sind im Prototyp umschaltbar, bis Benedict wählt. „Tinte“ ist die Hauptvariante und steht deshalb in den Tokens oben.

**Key Characteristics:**
- Erbt den Kanon unverändert, ergänzt Nachtrollen in `src/index.css`.
- Gold-500 wird auf Tinte zum Licht (offen, aktiv), Rot-500 nur als Fläche.
- Materialsprache Stempel, Bierdeckel, Aufkleber; Tiefe nur an physischen Objekten.
- Barfarben sind Bühne, nicht Marke der Plattform.
- Eine einzige erzählende Bewegung: der Stempel, der landet.

## Colors

Warmes Fast-Schwarz mit Creme-Schrift, Gold als Licht und Rot als Signalfläche; dazu je Bar eine eigene Farbe in einer Tag- und einer Nachtstufe.

### Primary
- **Lampengold** (lit, gold-500): Licht auf Tinte. Offen-Zustand, Code-Knopf in der Tab-Leiste, aktiver Toggle, Fokusring, Textauswahl, Caret. Auf Tinte 6,1:1; Tinte darauf ebenfalls 6,1:1.
- **Goldschrift** (lit-fg, gold-200): goldene Schrift auf Tinte und Flächen (Abschnitts-Aktionen, „offen bis“), 10,7:1 auf surface.

### Secondary
- **Signalrot** (action, red-500): Fläche für Aktionen und „Letzte Runde“, immer mit Creme darauf (5,5:1).
- **Tiefrot-Band** (band, red-900): ganzbreites Band für gemeinsame Feste aller Bars (Heute, Events, Social-Material). Creme 11,6:1, Gold-200 als Zweitschrift 8,5:1.

### Neutral
- **Tinte** (ground, ink): Grund jedes Screens.
- **Fläche / Fläche 2** (surface, surface-2): tonale Stufen für Karten, Chips, Aufkleber „plain“. Projekt-eigene Werte, im Kanon gibt es keine Flächen auf Tinte.
- **Linie** (line): Trenner und Ränder.
- **Creme, Zweitschrift, Leise Schrift** (fg, fg-2, fg-3): fg-3 erreicht auf surface-2 noch 5,0:1.
- **Bierdeckel-Karton** (coaster-card, cream-dark) mit **Druckschwarz** (print-ink) und **Kartongrau** (coaster-ink-soft, ink-soft, 6,3:1): fest, unabhängig vom Thema; der Deckel ist ein Objekt aus Papier.
- **Bühne** (stage): Hintergrund des Boards und des `body` außerhalb der Telefone.

### Barfarben
Jede Bar bringt eine Farbe mit, je in zwei Stufen: hell für dunklen Grund (`color.night`, 6,3 bis 7,1:1 auf Tinte) und dunkel für Creme und Druck (`color.day`, 5,4 bis 6,0:1 auf cream-dark). Die Werte in `src/data/demo.ts` sind Platzhalter für erfundene Bars und werden mit den echten Bars getauscht; die Regel bleibt.

### Theme-Varianten (umschaltbar, nicht entschieden)
| Rolle | tinte | tiefrot | tag |
|---|---|---|---|
| ground | #1c1c1c | #52060f (red-950) | #faf7f2 |
| surface / surface-2 | #262422 / #312e2a | #67091a / #7a1426 | #f1ece1 / #e7e0d2 |
| line | #45413b | #962c3e | #d6cfc0 |
| fg / fg-2 / fg-3 | #faf7f2 / #cfc8bb / #a39c90 | #faf7f2 / #f1d8d0 / #ddb1a9 | #1c1c1c / #555555 / #625e56 |
| lit / lit-fg / on-lit | #b8964e / #e8d5a3 / #1c1c1c | #e8d5a3 / #e8d5a3 / #52060f | #6e5a30 / #6e5a30 / #faf7f2 |
| action / on-action | #c8102e / #faf7f2 | #faf7f2 / #6d0818 | #c8102e / #faf7f2 |
| band | #6d0818 | #1c1c1c | #6d0818 |

Tiefrot dreht die Aktion um (Creme-Fläche, tiefrote Schrift), weil Rot auf Rot verschwände, und das Band wird Tinte. Tag ist der Kanon wie auf moosburg.eu.

### Named Rules
**The Lamp Rule.** Gold-500 ist auf Creme als Text verboten (Kanon) und auf Tinte das Licht. Es bedeutet „offen“ oder „aktiv“, nie Dekoration.

**The Red-Is-Fill Rule.** Rot-500 erreicht auf Tinte nur 2,9:1. Auf dunklem Grund steht es ausschließlich als Fläche mit Creme darauf, nie als Text, Linie oder Icon-Farbe.

**The Stage-Not-Brand Rule.** Barfarben färben nur, was der Bar gehört: Stempelmarke, Druck auf dem Bierdeckel, Balken auf der Nachtachse, Fenster der Fassade. Rahmen, Navigation und Aktionen bleiben in den Plattformrollen, damit keine Bar die Plattform übernimmt.

**The Roles-Only Rule.** Screens nennen Rollen (`bg-surface`, `text-lit-fg`), keine Hexwerte. Ausnahmen sind physische Objekte mit fester Farbe: Bierdeckel, Druck und Merch, die Abfahrtstafel im Heimweg, QR-Attrappe.

## Typography

**Display Font:** Source Serif 4 Variable (mit ui-serif, Georgia), optische Größen über `font-variation-settings: "opsz"`
**Body Font:** Atkinson Hyperlegible Next Variable (mit ui-sans-serif, system-ui)

**Character:** Die Serife trägt Namen und große Zeiten wie auf einer Kreidetafel; Atkinson trägt alles, was bedient wird, und bleibt nachts mit müden Augen lesbar.

### Hierarchy
- **Display** (600, 2.25rem, 1.04–1.06, opsz 60): Titel von Vollbild-Momenten (gestempelt, Event-Detail, Pass-Stufe), große Zahlen. Die Schließzeit auf dem Bierdeckel nutzt dieselbe Zeichnung bei 1.875rem.
- **Headline** (500, 1.5rem, 1.2, opsz 36, `text-wrap: balance`): der Status-Satz oben auf „Heute“ („Drei haben offen. Am längsten …“).
- **Title** (600, 1.375rem, opsz 32): Screen-Titel im Kopf; Abschnittsköpfe bei 1.3125rem. Barnamen stehen immer in der Serife.
- **Body** (400, 0.9375rem): Fließtext und Bedienelemente; Zeilentitel 1rem/600, Unterzeile 0.875rem in fg-2.
- **Meta** (600, 0.8125rem): Zeiten, Gruppenbezeichner wie „Öffnet heute noch“, in fg-3.
- **Label** (700, 0.75rem, leading 1): Aufkleber. Tab-Beschriftung 0.6875rem/600.

### Named Rules
**The Lining Figures Rule.** Uhrzeiten, Kennzahlen, Telefonnummern tragen `lining-nums tabular-nums` (Klasse `nums`), wie im Kanon.

**The No Capitals Rule.** Keine Versalzeilen, kein Sperrsatz für Bezeichner; Rangfolge entsteht über Schnitt, Größe und Farbstufe.

## Layout

Mobil zuerst, gestaltet auf 390 × 844 im gezeichneten Telefon. Seitlicher Rand 20px für alle Inhalte, Zeilen mit 12px vertikal und 14px Abstand zwischen Marke und Text, Abschnittsköpfe mit 28px Luft darüber. Karten liegen mit demselben 20px-Rand im Fluss, Innenabstand 16px. Waagrechte Reihen (Bierdeckel, Deals) scrollen mit Snap und ohne sichtbare Leiste. Kopf: Statusleiste, Stripe, 56px Titelzeile. Fuß: Tab-Leiste mit fünf Zielen, die Hauptaktion (Gast: Code, Wirt: Scannen) mittig als 60px-Kreis, der 20px über die Leiste ragt. Gemeinsame Feste brechen als einziges Element aus dem Rand und laufen über die volle Breite.

### Startscreen-Kompositionen (umschaltbar, nicht entschieden)
- **Bierdeckel** (Standard): waagrechte Reihe runder Deckel, sortiert nach „offen bis“, darunter „Öffnet heute noch“ als Zeilen und „Heute zu“ als Fließtextzeile.
- **Nachtachse**: je Bar ein Zeitbalken auf einer Achse 18 bis 05 Uhr, mit Küchenlinie und Event-Punkten.
- **Fenster**: gezeichnete Häuserzeile, erleuchtete Fenster für offene Bars.

## Elevation & Depth

Flächen sind flach und tonal gestuft (ground → surface → surface-2). Schatten gibt es nur für Dinge, die physisch auf der Tafel liegen, und sie sind auf dunklem Grund kräftig, weil die Kanon-Schatten (`shadow-soft`, 7 %) auf Tinte nicht sichtbar wären.

### Shadow Vocabulary
- **Aufkleber** (`0 2px 6px rgb(0 0 0 / 0.35)`): Zettel an der Tür.
- **Bierdeckel** (`0 12px 26px rgb(0 0 0 / 0.45), inset 0 0 0 1px #d6cfc0, inset 0 -3px 0 #e4dccb`): Karton mit Kante, auf dem Tisch.
- **Code-Knopf** (`0 6px 18px rgb(0 0 0 / 0.45)` plus 4px Ring in ground): hebt die Hauptaktion aus der Tab-Leiste.
- **Merch-Objekt** (`0 14px 30px rgb(0 0 0 / 0.5)`): Gästekarte, Anhänger und Drucksachen in den Material-Mockups, auf dem Tisch liegend.

### Named Rules
**The Objects-Cast-Shadows Rule.** Nur Bierdeckel, Aufkleber, Code-Knopf und Merch-Objekte in den Mockups werfen Schatten. Karten, Zeilen und Bänder bleiben flach.

## Shapes

Knappe Kanon-Ecken für Bedienung (Buttons 6px, Karten 8px, große Blätter 14px), Kreis für alles, was ein Objekt der Bar ist: Bierdeckel, Stempelmarke, Code-Knopf, Chips, Toggle. Aufkleber haben 3px und eine Schräglage zwischen −6° und +8°. Stempel stehen um −6° bis −9° gedreht. Rechteckige Schräglage ist Aufklebern und Stempeln vorbehalten.

## Components

### Buttons
Satt und knapp, wie ein Schalter an der Kasse.
- **Shape:** sanft gesetzte Ecken (6px); Höhen 36 / 44 / 56px, Schrift 0.875 / 0.9375 / 1.0625rem, 600.
- **action:** Signalrot mit Creme. **lit:** Gold mit Tinte. Beide hellen beim Hover auf (`brightness 1.1`).
- **quiet:** surface mit Linie, Hover surface-2. **ghost:** fg-2 ohne Fläche, Hover surface.
- **Press / Disabled:** `scale(0.98)` in 150ms; deaktiviert 45 % Deckkraft. Fokus überall 2px Gold, 2px Abstand.

### Aufkleber (Sticker)
Ehrlicher Status als Zettel: „Letzte Runde“, „Küche zu“, „bis 03:00“. Tönung action, lit oder plain (surface-2 mit Linienring), 3px Ecke, 0.75rem/700 mit Versalziffern, schräg mit Aufkleberschatten. Auf dem Bierdeckel ragen bis zu zwei über den Rand.

### Stempelmarke (BarMark)
Die runde Marke einer Bar in drei Formen: **badge** (gefüllter Kreis in Barfarbe, Tinte-Icon, für Zeilen), **stamp** (Doppelring, Ringtext „Name · Moosburg ·“ in Atkinson 700, Icon gefüllt, durch Filter `#ink` bzw. ab 150px `#ink-gross` zur Gummistempelkante aufgeraut) und **slot** (gestrichelter Ring, 50 % Deckkraft, für noch fehlende Stempel im Pass). Das Icon ist Platzhalter; jede echte Bar bringt ihr Zeichen mit, der Rahmen bleibt.

### Bierdeckel (Coaster)
Runder Karton (168px) in cream-dark auf dem dunklen Grund, in Barfarbe (Tagstufe) bedruckt: Außenring 3px, gestrichelter Innenring, Stempelmarke, Name in Serife, Schließzeit groß in Serife opsz 60. Bleibt in allen Themen Karton. Nicht passende Bars beim Filtern auf 40 % Deckkraft.

### Cards / Containers
- **Corner Style:** 8px. **Background:** surface, mitunter nur Linie ohne Fläche.
- **Shadow Strategy:** keine. **Internal Padding:** 16px.

### Navigation
Tab-Leiste auf ground mit Linie oben, fünf Ziele, Icons (Phosphor) 24px, aktiv gefüllt in fg, inaktiv regular in fg-3. Die Mitte ist der Code-Knopf. Kopfzeile mit Stripe, Zurück als 44px-Kreis.

### Toggle
48 × 28px, an: Gold mit Tinte-Knopf; aus: surface-2 mit Linienring, Knopf fg-3. Übergang 200ms.

### Band für gemeinsame Feste
Event, das mehrere Bars gemeinsam ausrichten: ganzbreite Fläche in band mit on-band, Zweitschrift on-band-2. Höchstens eine je Screen, angelehnt an die Kanon-Flächenfolge.

### Stempel-Landung (die eine Bewegung)
Beim Check-in (Gast-Code und Wirt-Scan) landet die Stempelmarke: aus `scale(1.9) rotate(-18deg)` mit Unschärfe auf die Schräglage `--neigung` (−8°), mit kurzem Nachfedern, 620ms `cubic-bezier(0.2, 0.9, 0.25, 1)`; dazu ein Abdruck-Ring, der sich in 900ms ausbreitet. Bei `prefers-reduced-motion` entfällt beides. Das Laufband auf dem Einlöse-Beleg (rot-cremige Schrägstreifen, 900ms) ist Fälschungsschutz, keine Dekoration: es bewegt sich nur, solange der Beleg echt ist.

## Do's and Don'ts

### Do:
- **Do** Farben nur über die Rollen ansprechen, damit alle drei Themen greifen.
- **Do** Gold-500 auf Tinte für „offen“ und „aktiv“ einsetzen, Rot-500 nur als Fläche mit Creme darauf.
- **Do** Barfarben in der Nachtstufe auf dunklem Grund, in der Tagstufe auf Karton und Druck.
- **Do** Status als Aufkleber zeigen, auch die negativen: „Letzte Runde“, „Küche zu“.
- **Do** Druck und Merch auf Creme setzen (Kanon bei Tag), mit Tinte und der Tagstufe der Barfarbe.
- **Do** den Rainbow-Stripe 4px im Kopf, neun Segmente, nie als Verlauf.

### Don't:
- **Don't** Neon, Glow oder weiche Farbverläufe auf Schwarz; Unruhe kommt aus Stempel, Karton und Zettel.
- **Don't** Listing-Karten mit Foto oben oder eine Gutscheinwand.
- **Don't** Rot-500 als Text, Linie oder Kontur auf Tinte (2,9:1).
- **Don't** eine Barfarbe auf Rahmen, Navigation oder Plattform-Aktionen.
- **Don't** eine zweite erzählende Bewegung neben der Stempel-Landung.
- **Don't** Schatten auf Karten oder Flächen; nur Objekte werfen welche.

## Offene Kanon-Fragen

- **Neuntes Stripe-Segment.** `rb-9` (#1a1a1a) steht auf Tinte bei 1,02:1 und verschwindet; der Stripe zeigt auf Nacht acht sichtbare Segmente. Bleibt so, bis `moosburg-design` eine Regel für dunkle Gründe hat.
- **K11 gegen den Produktzweck.** Der Kanon verbietet Betriebsnamen in Zeichnungen, damit keine Zeichnung für einen einzelnen Betrieb wirbt. Hier ist der Barname im Stempelring und auf dem Bierdeckel der Inhalt selbst. Ungeklärt, ob Stempelmarken als Zeichnung im Sinne von K11 gelten.
- **Drittes Profil.** „Kanon bei Nacht“ ist noch nicht als Profil in `moosburg-design` eingetragen; die Flächenstufen auf Tinte und die Umkehrungen von Gold und Rot sind bisher nur hier dokumentiert.
