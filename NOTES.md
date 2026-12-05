# Notizen

Entscheidungen und Stand. Das Briefing steht in `BRIEFING.md`, die Produktbeschreibung in `PRODUCT.md`.

## Entscheidungen

**2. Dezember 2026**

- **Vorgehen:** Maximalprototyp mit allen Ideen aus dem Brainstorming, HiFi und klickbar. Benedict klärt mit den Wirten, was gewünscht ist; danach wird entschlackt.
- **Stack Frontend:** Vite, React, TypeScript, Tailwind v4, Tokens aus `moosburg-design`, Versionen nach `hausbasis/baseline.json` (wie `innenstadt`). Hash-Routing und `base: "./"`: derselbe Build läuft in jedem Ordner und später auf einer eigenen Domain.
- **Stack Backend:** später PHP auf dem eigenen Server (moosburg.eu) mit Konto-System und OAuth. Supabase aus dem Briefing ist damit vom Tisch.
- **Bar-Daten:** echte Bars, Benedict liefert Namen und Zeiten. Bis dahin fünf erfundene Platzhalter in `src/data/demo.ts`, nur diese Datei wird getauscht.
- **Verworfen:** Stimmung/Auslastung; Biergarten als eigener Schalter; feste Wiederholungsregeln für Events (sie sind nicht regelmäßig genug).
- **Dafür:** negative Signale mit einem Tap („Letzte Runde“, „Küche zu“); Events einzeln oder als ganzen Monat kopieren.
- **Fahrer-Deal:** bleibt als ein Beispiel drin, Benedict ist noch unentschieden.
- **Gestaltung:** „Kanon bei Nacht“ als Hauptvariante (Tinte), dazu Tiefrot und Tag zum Vergleich. Gedrucktes läuft auf Creme.
- **Sortierung „Jetzt offen“:** am längsten offen zuerst. Meine Setzung, nicht abgestimmt.
- **Ende eines Abends:** 06:00 (Ende der Sperrzeit), nicht Mitternacht. 01:20 am Samstag gehört zum Freitag. Späteste Schließzeit 05:00 als Konfiguration (`CONFIG` in `demo.ts`).

**4. Dezember 2026**

- **Echte Bars:** Jazz Club Hirsch, LariFari, Corner House, MOG’ 68, MOOSI mit Adressen und Öffnungszeiten von Benedict, beim Corner House auch Küche und Happy Hour. Weiter erfunden: Beschreibungen, Ausstattung, Luisa, ruhige Tage, Vorteile, Events, die übrigen Deals, Fundsachen, Kennzahlen.
- **MOOSI vorübergehend geschlossen:** eigener Zustand (`paused`), keine Wochenzeiten, der Platz im Pass bleibt. Gemeinsame Abende zählen nur, wer mitmacht („vier Bars“).
- **Happy Hour:** mehrere Zeitfenster je Wochentag (Corner House freitags und samstags eine Stunde später).
- **Plan:** Straßenzüge und Fußwege nach OpenStreetMap, schematisch gestreckt. Alle fünf liegen auf rund 300 Metern.

## Offen

- Startscreen: Bierdeckel, Nachtachse oder Fenster (alle drei im Prototyp umschaltbar).
- Name (Boazn, Nachtmoos, „Wo was Moos?“) und Stufen-Namen, einzeln durchzusehen.
- Check-in: welche der vier Wege (QR, NFC-Stempel, Gästekarte, Papierpass). Abwägung auf dem Board im Abschnitt „Check-in“.
- Wer Merch bezahlt, das keiner Bar allein gehört.
- Küche und Happy Hour bei den anderen Bars („individueller“): feste Zeiten je Wochentag (kann das Modell) oder von Abend zu Abend neu (dann ein „Happy Hour jetzt“ und „Küche heute bis …“ an der Theke)?
- Pin bei pausierter Bar: Solange das MOOSI zu ist, sind fünf Stempel nicht zu schaffen.
- Kanon-Frage: Auf Tinte verschwindet das neunte Stripe-Segment (`rb-9`, #1a1a1a) im Grund. Bleibt so, bis im Repo `moosburg-design` entschieden ist, ob dunkle Gründe eine Regel bekommen.
- Domain bzw. eigener Namespace. Vor dem Status-Programm mit echten Gästen entscheiden: Installation, lokaler Speicher und Push hängen am Origin und ziehen nicht mit um.

## Deployment auf moosburg.eu/boazn/

Live seit 2. Dezember 2026: https://moosburg.eu/boazn/ (Board) und `#/gast/heute` (Prototyp). Push auf `main` deployt, Workflow `.github/workflows/moosburg-eu.yml` nach dem Muster von `innenstadt`.

- FTP-Konto `boazn` in hPanel, Verzeichnis `public_html/boazn`. Secrets `FTP_HOST` (`srv1973.hstgr.io`), `FTP_USER` (der volle Kontoname mit Punkt vor `boazn`), `FTP_PASSWORD`. „FTP-Zugang prüfen“ testet die Anmeldung, ohne hochzuladen; ein falscher Kontoname zeigt sich dort als `530`.
- `boazn/**` steht in der `exclude`-Liste von `moosburg-eu.yml` (moosburg-eu `ca3a5cd`).
- Erster Upload: zweimal `ECONNRESET (data socket)` beim ersten Ordner, wie im Klimaportal. Durchgegangen ist ein manueller Lauf mit ausführlichem Log (Schalter `ausfuehrlich` beim Start über *Actions → Run workflow*). Seitdem liegt die Statusdatei auf dem Server.
- Nicht in Portal, `sitemap.xml` oder `llms.txt` aufnehmen.

Nicht auffindbar heißt hier: `noindex` per Meta-Tag und `X-Robots-Tag` (`public/.htaccess`), kein Link. Es heißt nicht geschützt: Wer den Link hat, kommt rein.

## Technische Merkposten

- **Kamera fürs Thekengerät:** Die serverweite `.htaccess` setzt `Permissions-Policy: camera=()`. Ein echter QR-Scan braucht im Ordner `Header always set Permissions-Policy` mit `camera=(self)`. Im Prototyp wird nur simuliert.
- **Web NFC** gibt es nur in Chrome auf Android. Ein Thekengerät, das Karten liest, ist deshalb ein Android-Gerät. Der NFC-Stempel braucht kein Gerät, dort liest das Handy des Gastes.
- **iPhone und NFC-Stempel:** Der Link öffnet im Browser, nicht in der installierten Web-App, und beide haben getrennten Speicher. Mit Konto-Anmeldung lösbar, ohne Konto nicht.
- **QR-Codes** im Prototyp sind Attrappen (`FakeQR`). Für Druck und Bierdeckel eine echte Bibliothek.
- **Vorschaubilder für WhatsApp** (OG-Bilder) müssen serverseitig entstehen, WhatsApp führt kein JavaScript aus.
- **Zeitzone:** Der Prototyp rechnet in Browserzeit. Die echte App rechnet ausdrücklich in `Europe/Berlin`.
- **Offline:** noch kein Service Worker, das Manifest ist da.
- **Zählung:** `/assets/zaehler.js` ist eingebunden, Routenwechsel werden gemeldet. Im Dev-Server liefert das einen harmlosen 404.
