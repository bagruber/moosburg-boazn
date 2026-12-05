import { ArrowRight, ArrowsLeftRight } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { BARS, LEVELS, NAMES } from "@/data/demo";
import { GAST_SCREENS } from "@/gast";
import { WIRT_SCREENS } from "@/wirt";
import { MATERIAL } from "@/material";
import { AppProvider, useApp, type Initial, type ThemeId } from "@/lib/store";
import { NavCtx } from "@/lib/nav";
import { BarMark, Phone, Stripe, Wordmark, cx } from "@/ui/kit";
import { Controls, THEMES } from "./Controls";
import type { MaterialItem, ScreenGroup } from "./registry";
import { RouteView } from "./RouteView";

const SCALE = 0.5;

const openNav = {
  go: (to: string) => {
    location.hash = `#/${to}`;
  },
  back: () => {},
  inBoard: true,
};

/** Ein Screen auf dem Board. Ein Tipp öffnet ihn im klickbaren Prototyp. */
function BoardPhone({ route, title, note, theme, scale = SCALE }: { route: string; title?: string; note?: string; theme?: ThemeId; scale?: number }) {
  return (
    <figure className="shrink-0" style={{ width: 414 * scale }}>
      <a href={`#/${route}`} className="group relative block rounded-[30px]" aria-label={`${title ?? route} klickbar öffnen`}>
        <div className="pointer-events-none" inert>
          <Phone scale={scale} theme={theme}>
            <RouteView route={route} />
          </Phone>
        </div>
        <span className="absolute inset-0 rounded-[30px] ring-0 ring-[#b8964e] transition-[box-shadow] duration-150 group-hover:ring-2 group-focus-visible:ring-2" />
      </a>
      {(title || note) && (
        <figcaption className="mt-3 pr-2">
          {title && <span className="block text-[0.9375rem] font-semibold text-[#faf7f2]">{title}</span>}
          {note && <span className="mt-1 block text-[0.8125rem] leading-snug text-[#a39c90]">{note}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/** Ein Telefon mit eigenem Zustand, etwa für eine feste Uhrzeit im Abendverlauf. */
function IsolatedPhone({ initial, route, scale, children }: { initial: Initial; route: string; scale?: number; children?: ReactNode }) {
  const outer = useApp();
  return (
    <AppProvider initial={initial} sync={{ theme: outer.theme, nameId: outer.nameId, adult: outer.adult }}>
      <BoardPhone route={route} scale={scale} />
      {children}
    </AppProvider>
  );
}

function Section({ id, title, lead, children }: { id: string; title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-[#2a2825] pb-6 pt-14">
      <h2 className="display text-[3rem] font-semibold leading-[1.05] text-[#faf7f2]" style={{ fontVariationSettings: '"opsz" 60' }}>
        {title}
      </h2>
      {lead && <div className="mt-4 max-w-[68ch] text-[1.0625rem] leading-relaxed text-[#cfc8bb]">{lead}</div>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Group({ g }: { g: ScreenGroup }) {
  return (
    <div className="mb-14">
      <h3 className="display text-[1.5rem] font-semibold text-[#faf7f2]">{g.title}</h3>
      {g.text && <p className="mt-2 max-w-[70ch] text-[0.9375rem] leading-relaxed text-[#a39c90]">{g.text}</p>}
      <div className="mt-6 flex flex-wrap gap-x-7 gap-y-10">
        {g.items.map((i) => (
          <BoardPhone key={i.route} route={i.route} title={i.title} note={i.note} />
        ))}
      </div>
    </div>
  );
}

function MaterialThumb({ item, box }: { item: MaterialItem; box: number }) {
  const scale = Math.min(box / item.w, box / item.h);
  return (
    <figure style={{ width: Math.max(item.w * scale, 200) }} className="shrink-0">
      <a href={`#/material/${item.id}`} className="group block" aria-label={`${item.title} groß ansehen`}>
        <div
          className="overflow-hidden rounded-md ring-[#b8964e] transition-[box-shadow] duration-150 group-hover:ring-2 group-focus-visible:ring-2"
          style={{ width: item.w * scale, height: item.h * scale }}
        >
          <div className="pointer-events-none origin-top-left" style={{ width: item.w, height: item.h, transform: `scale(${scale})` }} inert>
            {item.render()}
          </div>
        </div>
      </a>
      <figcaption className="mt-3 max-w-[300px]">
        <span className="block text-[0.9375rem] font-semibold text-[#faf7f2]">{item.title}</span>
        {item.note && <span className="mt-1 block text-[0.8125rem] leading-snug text-[#a39c90]">{item.note}</span>}
      </figcaption>
    </figure>
  );
}

const EVENING: { time: string; who: "Wirt" | "Gast"; text: string; route: string; initial: Initial }[] = [
  { time: "18:30", who: "Wirt", text: "Im Corner House ist vom Tagesgericht etwas übrig. Restposten in drei Taps, läuft mit der Küche ab.", route: "wirt/deal-neu", initial: { preset: "fr-frueh", myBar: "corner" } },
  { time: "18:31", who: "Gast", text: "Steht sofort bei allen, die reinschauen. Drei Bars haben schon offen.", route: "gast/heute/deckel", initial: { preset: "fr-frueh" } },
  { time: "22:40", who: "Gast", text: "Beim Zahlen im LariFari den Code zeigen.", route: "gast/code/qr", initial: { preset: "fr-abend" } },
  { time: "22:40", who: "Wirt", text: "Das Personal scannt. Kein Netz? Der Scan wartet und geht später raus.", route: "wirt/scan", initial: { preset: "fr-abend", myBar: "larifari" } },
  { time: "22:40", who: "Gast", text: "Gestempelt. Neue Bar, also 25 statt 10 Punkte.", route: "gast/gestempelt", initial: { preset: "fr-abend", lastStamp: { bar: "larifari", at: 0, first: true } } },
  { time: "01:15", who: "Wirt", text: "Im LariFari: „Letzte Runde“, ein Tap.", route: "wirt/theke", initial: { preset: "sa-nacht", myBar: "larifari" } },
  { time: "01:20", who: "Gast", text: "Sieht es auf der Nachtachse, dazu den Heimweg.", route: "gast/heute/achse", initial: { preset: "sa-nacht" } },
];

/* ---------- Kontrast, gemessen statt behauptet ---------- */

function lum(hex: string) {
  const c = hex.replace("#", "");
  const ch = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

const ROLES: { name: string; fg: string; bg: string; use: string; text: boolean }[] = [
  { name: "Creme auf Tinte", fg: "#faf7f2", bg: "#1c1c1c", use: "Schrift", text: true },
  { name: "fg-2 auf Fläche", fg: "#cfc8bb", bg: "#262422", use: "Zweitschrift", text: true },
  { name: "fg-3 auf Fläche", fg: "#a39c90", bg: "#262422", use: "Leise Schrift", text: true },
  { name: "Gold-500 auf Tinte", fg: "#b8964e", bg: "#1c1c1c", use: "Licht: offen, aktiv", text: true },
  { name: "Gold-200 auf Tinte", fg: "#e8d5a3", bg: "#1c1c1c", use: "Licht als Text", text: true },
  { name: "Creme auf Rot-500", fg: "#faf7f2", bg: "#c8102e", use: "Aktion, Letzte Runde", text: true },
  { name: "Rot-500 auf Tinte", fg: "#c8102e", bg: "#1c1c1c", use: "nicht freigegeben", text: false },
  { name: "Creme auf Tiefrot", fg: "#faf7f2", bg: "#6d0818", use: "Band: gemeinsame Feste", text: true },
];

function Swatch({ r }: { r: (typeof ROLES)[number] }) {
  const v = ratio(r.fg, r.bg);
  const ok = v >= 4.5;
  return (
    <div className="rounded-lg border border-[#2a2825] p-3">
      <div className="flex h-16 items-center rounded-md px-3" style={{ background: r.bg, color: r.fg }}>
        <span className="display text-[1.5rem] font-semibold">Offen bis 03:00</span>
      </div>
      <p className="mt-2 text-[0.875rem] font-semibold text-[#faf7f2]">{r.name}</p>
      <p className="nums text-[0.8125rem] text-[#a39c90]">
        {v.toFixed(1).replace(".", ",")}:1 · {r.use}
        {!ok && <span className="ml-1 font-semibold text-[#e8d5a3]">unter 4,5:1</span>}
      </p>
    </div>
  );
}

const NAV = [
  ["zusammenspiel", "Zusammenspiel"],
  ["gast", "Gast-App"],
  ["checkin", "Check-in"],
  ["wirt", "Wirt-Bereich"],
  ["material", "Material"],
  ["merch", "Merch"],
  ["gestaltung", "Gestaltung"],
  ["namen", "Namen"],
] as const;

export function Board() {
  const material = MATERIAL.filter((m) => m.group !== "merch");
  const merch = MATERIAL.filter((m) => m.group === "merch");
  const level = LEVELS;
  return (
    <NavCtx.Provider value={openNav}>
      <div className="min-h-dvh bg-[#121211] text-[#faf7f2]" data-theme="tinte" data-board>
        <Stripe />
        <nav className="sticky top-0 z-30 border-b border-[#2a2825] bg-[#121211]/95 backdrop-blur-sm" aria-label="Abschnitte">
          <div className="mx-auto flex max-w-[1440px] items-center gap-6 overflow-x-auto px-10 py-3">
            <Wordmark size={20} />
            {NAV.map(([id, l]) => (
              <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); }} className="shrink-0 text-[0.875rem] font-semibold text-[#a39c90] hover:text-[#faf7f2]">
                {l}
              </a>
            ))}
            <a href="#/gast/heute" className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#b8964e] px-3 py-1.5 text-[0.875rem] font-semibold text-[#1c1c1c]">
              Prototyp öffnen <ArrowRight size={15} weight="bold" />
            </a>
          </div>
        </nav>

        <div className="mx-auto max-w-[1440px] px-10">
          <header className="grid gap-12 pb-14 pt-16 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="flex items-end gap-5">
                <Wordmark size={96} />
                <span className="mb-3 flex -space-x-3">
                  {BARS.map((b, i) => (
                    <BarMark key={b.id} id={b.id} variant="stamp" size={58} rotate={[-12, 8, -4, 14, -8][i]} />
                  ))}
                </span>
              </div>
              <p className="display mt-6 max-w-[30ch] text-[1.75rem] leading-snug text-[#faf7f2]" style={{ fontVariationSettings: '"opsz" 36' }}>
                Die Nachtgastro von Moosburg als eine Plattform: wer offen hat, was läuft, und ein Pass, der mit jeder Bar voller wird.
              </p>
              <p className="mt-5 max-w-[62ch] text-[1rem] leading-relaxed text-[#cfc8bb]">
                Maximalprototyp für die Gespräche mit den Wirten, zum Entschlacken gedacht. Jeder Screen hier ist echt gebaut und öffnet sich mit einem Tipp
                klickbar. Echt sind die Bars, ihre Adressen und Öffnungszeiten, dazu Küche und Happy Hour im Corner House. Beschreibungen, Ausstattung, Events und
                die übrigen Deals sind erfunden.
              </p>
            </div>
            <div className="rounded-xl border border-[#2a2825] bg-[#1a1918] p-6">
              <p className="mb-4 text-[0.9375rem] leading-relaxed text-[#cfc8bb]">Stellschrauben. Sie wirken auf alles auf dieser Seite und im klickbaren Prototyp.</p>
              <Controls />
            </div>
          </header>

          <Section
            id="zusammenspiel"
            title="Zusammenspiel"
            lead={
              <>
                Links die Theke im Jazz Club Hirsch, rechts die Gast-App mit demselben Zustand. Ein Tipp auf „Letzte Runde“ oder „Heute länger“ links, und rechts
                ändert sich der Deckel. So wenig muss ein Wirt tun, damit die Plattform stimmt.
              </>
            }
          >
            <div className="flex flex-wrap items-center gap-8">
              <div className="w-[300px]">
                <Phone scale={0.72}>
                  <RouteView route="wirt/theke" />
                </Phone>
                <p className="mt-3 text-[0.9375rem] font-semibold">Wirt: Theke</p>
              </div>
              <ArrowsLeftRight size={40} className="text-[#b8964e]" aria-hidden />
              <div className="w-[300px]">
                <Phone scale={0.72}>
                  <RouteView route="gast/heute" />
                </Phone>
                <p className="mt-3 text-[0.9375rem] font-semibold">Gast: Heute</p>
              </div>
              <p className="max-w-[300px] text-[0.9375rem] leading-relaxed text-[#a39c90]">
                Diese beiden Telefone sind bedienbar. Die Demo-Zeit oben stellt den Abend vor oder zurück; um 01:20 steht im LariFari schon die letzte
                Runde.
              </p>
            </div>

            <h3 className="display mt-16 text-[1.5rem] font-semibold">Ein Abend</h3>
            <p className="mt-2 max-w-[70ch] text-[0.9375rem] leading-relaxed text-[#a39c90]">Wirt und Gast im Wechsel, jedes Telefon zu seiner Uhrzeit.</p>
            <ol className="mt-6 flex gap-5 overflow-x-auto pb-4">
              {EVENING.map((s, i) => (
                <li key={i} className="w-[174px] shrink-0">
                  <p className="nums mb-2 flex items-baseline gap-2">
                    <span className="display text-[1.75rem] font-semibold leading-none">{s.time}</span>
                    <span className={cx("text-[0.8125rem] font-bold", s.who === "Wirt" ? "text-[#e8d5a3]" : "text-[#cfc8bb]")}>{s.who}</span>
                  </p>
                  <IsolatedPhone initial={s.initial} route={s.route} scale={0.42} />
                  <p className="mt-3 text-[0.8125rem] leading-snug text-[#a39c90]">{s.text}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="gast" title="Gast-App" lead="Fünf Tabs: Heute, Events, Code in der Mitte, Pass, Mehr. Der Code sitzt mittig, weil er an der Theke mit einer Hand gefunden werden muss.">
            {GAST_SCREENS.filter((g) => g.id !== "checkin").map((g) => (
              <Group key={g.id} g={g} />
            ))}
          </Section>

          <Section
            id="checkin"
            title="Check-in"
            lead="Vier Wege, ein Prinzip: Das Personal löst den Stempel aus. Welche Wege es am Ende gibt, ist eine Frage an die Wirte; sie schließen sich nicht aus."
          >
            <Group g={GAST_SCREENS.find((g) => g.id === "checkin")!} />
            <CheckinMatrix />
            <div className="mt-10 flex flex-wrap gap-8">
              {["nfc-stempel", "karte", "papierpass"].map((id) => {
                const m = MATERIAL.find((x) => x.id === id);
                return m ? <MaterialThumb key={id} item={m} box={300} /> : null;
              })}
            </div>
          </Section>

          <Section
            id="wirt"
            title="Wirt-Bereich"
            lead="Für das Handy hinter der Theke. Jede Aktion unter 30 Sekunden, gepflegt wird nur, was heute anders ist. Und jede Eingabe gibt etwas zurück: Material für Instagram, Aushang und WhatsApp."
          >
            {WIRT_SCREENS.length ? WIRT_SCREENS.map((g) => <Group key={g.id} g={g} />) : <p className="text-[#a39c90]">Folgt.</p>}
          </Section>

          <Section id="material" title="Material" lead="Was aus einem einmal eingetragenen Event entsteht. Gedrucktes läuft auf Creme, wie der Kanon bei Tag; Social in der Nachtvariante.">
            <div className="flex flex-wrap items-start gap-x-8 gap-y-12">
              {material.map((m) => (
                <MaterialThumb key={m.id} item={m} box={m.group === "druck" ? 360 : 330} />
              ))}
            </div>
          </Section>

          <Section id="merch" title="Merch und Analoges" lead="Gegenstände zum Anfassen: Belohnungen, Verbreitung, und alles, was den Pass ohne Handy möglich macht.">
            <div className="flex flex-wrap items-start gap-x-8 gap-y-12">
              {merch.map((m) => (
                <MaterialThumb key={m.id} item={m} box={380} />
              ))}
            </div>
          </Section>

          <Section
            id="gestaltung"
            title="Kanon bei Nacht"
            lead={
              <>
                Dieselben Tokens wie auf moosburg.eu, nur mit ausgeschaltetem Licht. Benutzt wird die App nachts in dunklen Räumen, deshalb Tinte als
                Grund statt Creme. Drei Varianten zum Vergleich; „Tag“ ist der Kanon, wie er heute auf moosburg.eu steht.
              </>
            }
          >
            <div className="flex flex-wrap gap-x-7 gap-y-10">
              {THEMES.map((t) => (
                <BoardPhone key={t.id} route="gast/heute/deckel" theme={t.id} title={t.label} note={t.title} />
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-10">
              {THEMES.map((t) => (
                <BoardPhone key={`p-${t.id}`} route="gast/pass" theme={t.id} title={`${t.label}: Pass`} />
              ))}
            </div>
            <h3 className="display mt-16 text-[1.5rem] font-semibold">Farbrollen, gemessen</h3>
            <p className="mt-2 max-w-[70ch] text-[0.9375rem] leading-relaxed text-[#a39c90]">
              Auf dunklem Grund drehen sich die Verhältnisse um: Gold-500 ist auf Creme als Text verboten und trägt hier das Licht; Rot-500 fällt auf Tinte
              unter jede Schwelle und steht deshalb nur als Fläche mit Creme darauf. Die Werte rechnet diese Seite selbst aus.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ROLES.map((r) => (
                <Swatch key={r.name} r={r} />
              ))}
            </div>
            <h3 className="display mt-16 text-[1.5rem] font-semibold">Regeln</h3>
            <ul className="mt-4 grid max-w-[1100px] gap-x-10 gap-y-4 text-[0.9375rem] leading-relaxed text-[#cfc8bb] md:grid-cols-2">
              {[
                ["Gold ist Licht.", "Offen, aktiv, die Hauptaktion. Nichts Dekoratives in Gold."],
                ["Rot ist eine Fläche.", "Aktion und „Letzte Runde“, immer mit Creme darauf, nie als Schrift oder Linie."],
                ["Tiefrot heißt Feste.", "Gemeinsame Abende als Band über die volle Breite, wie Kanon K1 es für Feste vorsieht."],
                ["Die Bars bringen ihre Farbe.", "Jede Bar hat eine eigene Farbe und eine Stempelmarke. Die Plattform bleibt Bühne."],
                ["Unruhe aus Gegenständen.", "Stempel, Bierdeckel, schief geklebte Zettel. Keine Verläufe, kein Neon, kein Glas."],
                ["Ein Moment Bewegung.", "Der Stempel, der beim Check-in landet. Sonst nur Zustandswechsel."],
                ["Gedrucktes läuft auf Creme.", "Aushang, Pass, Bierdeckel: der Kanon bei Tag."],
                ["Der Stripe bleibt, wie er ist.", "Neun Segmente in fester Folge. Auf Tinte verschwindet das neunte (#1a1a1a) im Grund, der Streifen wirkt rechts kürzer. Offene Frage an den Kanon, hier nicht eigenmächtig geändert."],
                ["Versalziffern für Zeiten.", "Tabellarisch, damit „02:00“ und „03:00“ untereinander stehen. Atkinson zeichnet die Null mit Strich, das ist Absicht der Schrift."],
              ].map(([t, s]) => (
                <li key={t}>
                  <span className="font-semibold text-[#faf7f2]">{t}</span> {s}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="namen" title="Namen" lead="Arbeitsname bleibt „Boazn“, bis ihr entschieden habt. Oben in den Stellschrauben lässt sich jeder Kandidat in der ganzen App ansehen.">
            <div className="grid gap-5 md:grid-cols-3">
              {NAMES.map((n) => (
                <div key={n.id} className="overflow-hidden rounded-xl border border-[#2a2825] bg-[#1c1c1c]">
                  <Stripe />
                  <div className="px-6 pb-6 pt-8">
                    <Wordmark nameId={n.id} size={44} />
                    <p className="mt-4 text-[0.9375rem] leading-snug text-[#cfc8bb]">{n.note}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 grid max-w-[1100px] gap-10 text-[0.9375rem] leading-relaxed text-[#cfc8bb] md:grid-cols-2">
              <div>
                <h3 className="display text-[1.5rem] font-semibold text-[#faf7f2]">„Boazn App“, „Centre“, „Hub“</h3>
                <p className="mt-2">
                  Mein Vorschlag: der Zusatz fällt weg. „Hub“ und „Centre“ klingen nach Software, „App“ steht ohnehin auf dem Home-Bildschirm. Wenn ein
                  Zusatz, dann einer für ein Ding: „Boazn-Pass“ für das Programm.
                </p>
              </div>
              <div>
                <h3 className="display text-[1.5rem] font-semibold text-[#faf7f2]">Stufen</h3>
                <p className="mt-2">Arbeitstitel, einzeln durchzusehen. Zwei andere Reihen zum Vergleich:</p>
                <table className="mt-3 w-full text-left text-[0.875rem]">
                  <tbody>
                    <tr className="border-b border-[#2a2825]">
                      <th className="py-2 pr-4 font-semibold text-[#a39c90]">jetzt</th>
                      {level.map((l) => (
                        <td key={l.id} className="py-2 pr-3">
                          {l.name}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-[#2a2825]">
                      <th className="py-2 pr-4 font-semibold text-[#a39c90]">bairisch</th>
                      {["Zuagroasta", "Bekannt", "Stammgast", "Inventar"].map((x) => (
                        <td key={x} className="py-2 pr-3">
                          {x}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="py-2 pr-4 font-semibold text-[#a39c90]">Nacht</th>
                      {["Dämmerung", "Abendgast", "Nachtschwärmer", "Sperrstunde"].map((x) => (
                        <td key={x} className="py-2 pr-3">
                          {x}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Section>

          <footer className="border-t border-[#2a2825] py-10 text-[0.8125rem] leading-relaxed text-[#a39c90]">
            Prototyp, Stand 4. Dezember 2026. Echte Bars und Zeiten, alles Weitere erfunden. Kein Auftritt der Bars, nicht indexiert.
          </footer>
        </div>
      </div>
    </NavCtx.Provider>
  );
}

function CheckinMatrix() {
  const rows = [
    {
      w: "QR am Handy",
      gast: "die App",
      theke: "irgendein Handy mit Kamera",
      schutz: "Code wechselt alle 30 Sekunden und ist signiert; ein Screenshot verfällt.",
      haken: "Bildschirmhelligkeit, Akku, zwei Sekunden Zielen.",
    },
    {
      w: "NFC-Stempel",
      gast: "ein Handy mit NFC, das haben fast alle",
      theke: "nur den Stempel, kein Gerät, kein WLAN",
      schutz: "Der Chip erzeugt bei jeder Berührung einen einmaligen, signierten Link mit Zähler. Kopieren bringt nichts.",
      haken: "Das iPhone öffnet den Link im Browser, nicht in der installierten App; dort muss man angemeldet sein. Und ohne Empfang beim Gast lädt der Link nicht.",
    },
    {
      w: "Gästekarte, Anhänger",
      gast: "nichts",
      theke: "ein Android-Gerät; Web NFC gibt es nur in Chrome auf Android. Sonst den aufgedruckten Code scannen.",
      schutz: "Chip mit Kopierschutz, Karte sperrbar.",
      haken: "Kosten je Karte, Karten gehen verloren.",
    },
    {
      w: "Papierpass",
      gast: "nichts",
      theke: "einen Gummistempel",
      schutz: "Der Stempel bleibt hinter der Theke.",
      haken: "Keine Punkte, keine Stufen, nichts auswertbar.",
    },
  ];
  return (
    <div className="mt-4">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-[0.875rem] leading-snug">
          <thead>
            <tr className="border-b border-[#2a2825] text-[0.8125rem] text-[#a39c90]">
              {["Weg", "Gast braucht", "Theke braucht", "Schutz gegen Tricks", "Haken"].map((h) => (
                <th key={h} className="py-2 pr-6 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-[#cfc8bb]">
            {rows.map((r) => (
              <tr key={r.w} className="border-b border-[#2a2825] align-top">
                <th className="py-3 pr-6 font-semibold text-[#faf7f2]">{r.w}</th>
                <td className="py-3 pr-6">{r.gast}</td>
                <td className="py-3 pr-6">{r.theke}</td>
                <td className="py-3 pr-6">{r.schutz}</td>
                <td className="py-3 pr-6">{r.haken}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="display mt-12 text-[1.5rem] font-semibold">Missbrauch steckt eher in der Dynamik als in der Technik</h3>
      <ul className="mt-4 grid max-w-[1100px] gap-x-10 gap-y-4 text-[0.9375rem] leading-relaxed text-[#cfc8bb] md:grid-cols-2">
        {[
          ["Status statt Währung.", "Stufen schalten Dinge frei, die nichts kosten, wenn sie jemand erschummelt: reservieren, Vorverkauf, Wunschlied. Punkte werden nicht ausgegeben, Horten lohnt nicht."],
          ["Kosten bleiben, wo sie entstehen.", "Jede Bar legt ihre Vorteile selbst fest und trägt sie. Sonst zahlt die Bar, in der viele einlösen, für die Stempel der anderen."],
          ["Eine Bar, ein Abend, ein Stempel.", "Wer mit vier Handys kommt, bekommt vier Stempel, aber nur einmal am Abend und nur, wenn das Personal mitspielt."],
          ["Personal stempelt sich nicht selbst.", "Das Thekengerät kennt seine Bar; Konten des eigenen Personals zählen dort nicht."],
          ["Auffälligkeiten melden, nicht sperren.", "Stempelt ein Gerät 40 Gäste in fünf Minuten, bekommt der Inhaber einen Hinweis. Die Entscheidung bleibt bei ihm."],
          ["Bonus erst beim echten Besuch.", "Freunde werben zählt beim ersten Stempel, nicht beim Anmelden, höchstens fünf im Jahr. Events über ein Bändchen mit Code statt fünf Scans."],
        ].map(([t, s]) => (
          <li key={t}>
            <span className="font-semibold text-[#faf7f2]">{t}</span> {s}
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-[80ch] text-[0.9375rem] leading-relaxed text-[#cfc8bb]">
        <span className="font-semibold text-[#faf7f2]">Für die analogen Bars</span> ist der NFC-Stempel die eleganteste Lösung: Die Bar braucht kein Gerät
        und kein WLAN, das Personal stempelt den Papierpass und hält denselben Stempel ans Handy. Wo der Gast keinen Empfang hat, bleibt der Papierpass.
      </p>
    </div>
  );
}
