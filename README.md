# moosburg-boazn

Prototyp einer gemeinsamen Plattform der Moosburger Nachtgastro: wer offen hat und bis wann, Events, Deals und ein Status-Programm, das Besuche in mehreren Bars belohnt. Dazu ein schlanker Bereich für die Wirte.

Arbeitsname „Boazn“. Alle Bars, Zeiten, Events und Deals sind Platzhalter.

## Starten

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm test       # Öffnungslogik
pnpm build
```

## Aufbau

| Adresse | Inhalt |
|---|---|
| `#/` | Board: alle Screens, Zusammenspiel, Check-in-Abwägung, Material, Merch, Gestaltung, Namen |
| `#/gast/…` | Gast-App, klickbar. Am Rechner im Telefon-Rahmen, auf dem Handy bildschirmfüllend |
| `#/wirt/…` | Wirt-Bereich, klickbar |
| `#/material/<id>` | Ein Stück Material groß |

| Ordner | Rolle |
|---|---|
| `src/data/demo.ts` | Alle Platzhalter-Daten. Für die echten Bars wird nur diese Datei getauscht. |
| `src/lib/zeit.ts` | Öffnungslogik: über Mitternacht, Overrides, Sperrzeit, Ende des Abends. Tests daneben. |
| `src/lib/store.tsx` | Gemeinsamer Zustand von Gast und Wirt, nichts wird gespeichert. |
| `src/ui/kit.tsx` | Grundbausteine: Stempelmarke, Bildschirmgerüst, Tab-Leisten, Sticker. |
| `src/gast/`, `src/wirt/`, `src/material/` | Screens und Mockups. |
| `src/board/` | Board, klickbarer Rahmen, Stellschrauben. |

Entscheidungen und offene Punkte stehen in `NOTES.md`, die Produktbeschreibung in `PRODUCT.md`.

## Screenshots

```bash
node scripts/shot.mjs "http://localhost:5173/#/gast/heute" heute.png
node scripts/shots.mjs http://localhost:5173/ ./out "gast/pass|pass" "wirt/theke|theke"
```

Nutzt das installierte Edge, lädt keinen Browser herunter.
