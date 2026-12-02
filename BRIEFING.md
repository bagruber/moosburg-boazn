# Briefing: Nachtgastro-Plattform Moosburg

Arbeitsname: `moosbar` (noch nicht final, Name/Domain prüfen)
Ergänzt die globale CLAUDE.md. Entscheidungen und Fortschritt in `NOTES.md` festhalten.

## Worum es geht

Moosburg a.d. Isar hat ca. 5 Bars/Kneipen in Laufnähe – praktisch die gesamte Nachtgastro. Ziel: eine gemeinsame Plattform, die Synergien schafft statt Konkurrenz. Kleines Budget, kein großer Betreiber dahinter.

Eine App für Gäste mit:
1. **Offen-Status** – wer hat gerade offen, bis wann
2. **Events** – eigene Events der Bars + gemeinsame Aktionen (Kneipennacht, Bar-Rennen)
3. **Deals** – Sonderangebote der Bars, inkl. Restposten (Waren kurz vor Ablauf, angebrochenes Fass)
4. **Status-Programm** – Level für regelmäßige Besuche über alle Bars hinweg

Plus ein schlanker **Wirt-Bereich** zum Pflegen.

## Grundentscheidungen

- **PWA statt Store-App.** Keine Installationshürde, ein Link/QR genügt. Wallet-Pass evtl. später.
- **Gemeinsames Programm, das Streuung belohnt.** Mehr Vorteil, wenn man mehrere Bars besucht, als nur eine.
- **Pflegeaufwand für Wirte ist das größte Risiko.** Jede Änderung muss mobil in < 30 s gehen. Reguläre Zeiten sind Standard, gepflegt werden nur Abweichungen.
- **UI auf Deutsch**, Code/Identifier auf Englisch.

## Leitplanken (nicht verhandelbar)

Status-Programm:
- Level basieren auf **Besuchen, Vielfalt und Events – nie auf Umsatz oder Trinkmenge.**
- Max. **1 Check-in pro Bar und Tag.**
- Check-in nur per **Scan durch das Personal** (Gast zeigt Code). Kein Selbst-Scan eines Wand-QR.
- Streaks **monatlich**, nicht täglich. Inaktivität über Monate → Level-Abstieg.
- Belohnungen: Merch, Event-Vorverkauf, Reservierung, Alkoholfreies aufs Haus. Keine eskalierenden Freigetränke.
- Bonuspunkte möglich für: neue Bar, Event-Besuch, schwacher Wochentag.

Recht/Ethik:
- Keine Features, die Trinkwettbewerbe oder Mengenanreize abbilden (GastG, kommunale Verbote, Image).
- **Jede Bar setzt ihre Deals und Preise selbst.** Keine gemeinsamen Preise oder Rabattabsprachen in der Logik (Kartellrecht).
- Alkohol-Deals nur 18+ anzeigen (Selbstauskunft); Alterskontrolle findet an der Bar statt.
- DSGVO: Datensparsamkeit, EU-Hosting, kein Standort-Tracking. Wirte sehen Besuchsdaten nur aggregiert.

## Phasen

### Phase 1 – Info (MVP)
Gast:
- Startseite: **Jetzt offen** (sortiert nach „offen bis“), darunter „öffnet heute noch“ und „heute zu“
- Bar-Detail: Zeiten, Adresse, Beschreibung, kommende Events
- Eventliste chronologisch; gemeinsame Events hervorgehoben
- Installierbar, letzte Daten offline verfügbar

Wirt:
- Login per Magic Link, Rollen `owner`/`staff` pro Bar
- Reguläre Wochenzeiten pflegen
- Schnellaktionen: „Heute zu“, „Heute länger bis …“, „Heute später auf“
- Event anlegen/bearbeiten

Zeitlogik (eigene, getestete Funktion):
- Zeitzone `Europe/Berlin`
- Öffnungszeiten über Mitternacht (Fr 20:00–02:00 gehört zu Freitag)
- Overrides schlagen reguläre Zeiten
- Bayern: allgemeine Sperrzeit 05:00–06:00 → späteste Schließzeit als **Konfiguration**, nicht hart codiert (Gemeinde kann abweichen)

Seed: 5 Platzhalter-Bars mit realistischen Zeiten.

### Phase 2 – Deals
- Deal-Typen: `standing` (dauerhaft, z.B. bestehende Sonderdeals), `happy_hour` (wiederkehrend), `restposten` (zeitlich begrenzt, optional Stückzahl)
- Anlegen in 2–3 Taps, Ablauf automatisch
- Flag `alcoholic` → nur 18+ sichtbar

### Phase 3 – Status-Programm
- Gast-Code (QR) in der App, Personal scannt im Wirt-Bereich
- Punkte/Level nach obigen Leitplanken, Level-Schwellen als Konfiguration
- Belohnungen + Einlösung (Personal bestätigt)
- Abrechnung zwischen den Bars bewusst einfach: Wer einlöst, trägt die Kosten

## Datenmodell (Skizze)

```
bars              id, slug, name, address, lat, lng, description, image
opening_hours     bar_id, weekday, opens, closes            -- closes darf < opens sein (über Mitternacht)
opening_overrides bar_id, date, kind(closed|custom), opens, closes, note
events            id, bar_id?, is_joint, title, starts_at, ends_at, description, ticket_url
deals             id, bar_id, type, title, description, alcoholic, valid_from, valid_until, quantity?
profiles          id, display_name, is_adult, created_at
bar_staff         user_id, bar_id, role(owner|staff)
visits            id, user_id, bar_id, visit_date, scanned_by   -- UNIQUE(user_id, bar_id, visit_date)
rewards / redemptions   (Phase 3)
```

## Stack (Vorschlag – in Session 1 kurz prüfen und entscheiden)

- Frontend: React + Vite + `vite-plugin-pwa`
- Backend: Supabase (Region Frankfurt) für Postgres, Auth (Magic Link), RLS für Wirt-Rollen
  - Alternative: PocketBase auf kleinem VPS, falls Self-Hosting/Kosten wichtiger sind
- Zeitlogik: `date-fns` + `date-fns-tz` oder Temporal-Polyfill
- Tests: Vitest, Fokus auf Zeitlogik und Check-in-Regeln

## Erste Schritte

1. Stack bestätigen (Libraries kurz recherchieren), Entscheidung in NOTES.md
2. Repo-Scaffold, Datenmodell als Migration, Seed-Daten
3. Öffnungslogik als reine Funktion + Tests (Mitternacht, Overrides, Sperrzeit)
4. Gast-UI Phase 1
5. Wirt-UI Phase 1

## Offene Fragen (an Bene)

- Echte Namen/Daten der 5 Bars – welche Wirte sind schon an Bord?
- Wer betreibt und hostet langfristig (Wirte, Verein, Stadt)?
- Finaler Name + Domain
- Branding: eigene CI oder neutral, bis die Wirte mitentscheiden?
