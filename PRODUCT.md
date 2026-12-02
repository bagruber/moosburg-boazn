# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript + Tailwind v4, Tokens aus `moosburg-design` (wie `innenstadt`), Versionen nach `hausbasis/baseline.json`. Backend später in PHP auf dem eigenen Server (moosburg.eu), mit Konto-System und OAuth; noch nicht gebaut. Auslieferung als PWA, kein Store.

## Users

- **Gäste** der Nachtgastro in Moosburg a. d. Isar: abends unterwegs, Handy in der Hand, oft schon in einer Bar und auf dem Sprung zur nächsten. Fragen: Wer hat noch offen, wo ist heute was los, lohnt sich ein Abstecher, wie komme ich heim.
- **Wirte und Personal** der rund fünf Bars in Laufnähe: pflegen Zeiten, Events und Deals mobil, zwischen Zapfhahn und Kasse. Jede Änderung muss in unter 30 Sekunden gehen. Personal scannt beim Check-in und bestätigt Einlösungen.

## Product Purpose

Eine gemeinsame Plattform für praktisch die gesamte Nachtgastro der Stadt, die Synergie statt Konkurrenz schafft: Offen-Status, Events, Deals und ein Status-Programm, das Besuche in mehreren Bars belohnt. Erfolg heißt: Gäste schauen vor und während des Abends hinein, die Wirte pflegen es, weil es ihnen Arbeit abnimmt (Material für Instagram und Aushang) statt welche zu machen.

## Positioning

Kein Verzeichnis und keine Gutschein-App eines Betreibers, sondern das gemeinsame Werkzeug aller Bars einer Kleinstadt. Das Status-Programm belohnt Streuung über die Bars und Anwesenheit, nie Umsatz oder Trinkmenge.

## Operating Context

- Gast: nachts, in dunklen Räumen und auf der Straße, schlechter Empfang in Kellerbars, eine Hand frei. Verbreitung vor allem über WhatsApp und Bierdeckel/Aushang mit QR.
- Wirt: hinter der Theke, wechselnde Aushilfen, Events werden etwa monatlich gepflegt; sie wiederholen sich nicht streng regelmäßig, deshalb Kopieren statt fester Rhythmus.
- Einige Bars haben einen bewusst analogen Charakter; der Check-in muss dort ohne viel Technik gehen.

## Capabilities and Constraints

Bestätigt (Briefing und Gespräch vom 2. Dezember 2026):
- Offen-Status mit Logik über Mitternacht, Overrides schlagen reguläre Zeiten, Sperrzeit als Konfiguration.
- Schnellaktionen des Wirts, auch negative Signale: „Letzte Runde“, „Küche zu“, „Heute zu“, „Heute länger“, „Heute später auf“.
- Events mit Kopieren einzelner Events und ganzer Monate; gemeinsame Events hervorgehoben.
- Deals: dauerhaft, Happy Hour, Restposten (mit Stückzahl). Alkoholische Deals nur 18+ (Selbstauskunft).
- Status-Programm: max. 1 Check-in pro Bar und Tag, Check-in nur durch Personal, Streaks monatlich, Abstieg nach Monaten Inaktivität. Belohnungen: Merch, Vorverkauf, Reservierung, Alkoholfreies aufs Haus.
- Kein Feature, das Trinkwettbewerbe oder Mengenanreize abbildet. Jede Bar setzt Deals und Preise selbst (Kartellrecht).
- DSGVO: Datensparsamkeit, EU-Hosting, kein Standort-Tracking, Wirte sehen Besuchsdaten nur aggregiert.
- UI auf Deutsch, Code auf Englisch.

Verworfen: Stimmung/Auslastung, Biergarten als Schalter, feste Wiederholungsregeln für Events.

Offen:
- Name (Arbeitsname mit „Boazn“, Kandidaten: Boazn, Nachtmoos, „Wo was Moos?“), Level-Namen.
- Check-in-Mechanik (QR, NFC, analog) und Missbrauchsschutz, technisch wie in der Vorteils-Dynamik.
- Domain bzw. eigener Namespace; vorerst Unterordner auf moosburg.eu ohne Indexierung.
- Wer Merch bezahlt, wenn es keiner einzelnen Bar gehört.

## Brand Commitments

- Familienähnlichkeit mit dem Moosburg-Kanon (`moosburg-design`): Tokens, Source Serif 4 und Atkinson Hyperlegible Next, Rainbow-Stripe nach seinen Regeln. Die App soll den Kanon ergänzen und nicht fremd wirken; bei Nachtleben, Events und Gamification ist mehr Unruhe erlaubt (Benedict, 2. Dezember 2026).
- Die Bars bringen eigene Identitäten mit; die Plattform ist eher Bühne als Marke.

## Evidence on Hand

Keine echten Bar-Daten bisher. Namen, Zeiten, Events und Deals im Prototyp sind Platzhalter und müssen als solche erkennbar sein; Benedict liefert die echten Daten der fünf Bars. Keine Nutzerzahlen, keine Zitate von Wirten.

## Product Principles

- Pflege, die sich lohnt: Jede Eingabe des Wirts muss ihm etwas zurückgeben.
- Streuung vor Treue: Vorteile wachsen mit der Zahl verschiedener Bars, nicht mit der Menge.
- Ehrlicher Status: lieber ein klares „Letzte Runde“ als ein geschöntes „gut was los“.
- Analog darf mitspielen: Jede Mechanik muss auch in einer Bar ohne Technik-Lust funktionieren.

## Accessibility & Inclusion

WCAG 2.1 AA wie im Kanon. Nachts und in dunklen Räumen benutzt: kein blendender Grund, große Zeiten, gut treffbare Bedienelemente. Gäste ohne Smartphone oder ohne App sollen am Status-Programm teilnehmen können (Karte oder Papierpass).
