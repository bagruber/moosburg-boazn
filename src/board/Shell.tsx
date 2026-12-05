import { ArrowLeft } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { GAST_SCREENS } from "@/gast";
import { WIRT_SCREENS } from "@/wirt";
import { useApp } from "@/lib/store";
import { NavCtx } from "@/lib/nav";
import { Phone, ThemeCtx, Wordmark, cx } from "@/ui/kit";
import { Controls } from "./Controls";
import { RouteView } from "./RouteView";

const nav = {
  go: (to: string) => {
    location.hash = `#/${to}`;
  },
  back: () => history.back(),
  inBoard: false,
};

function useViewport() {
  const [v, set] = useState({ w: innerWidth, h: innerHeight });
  useEffect(() => {
    const f = () => set({ w: innerWidth, h: innerHeight });
    addEventListener("resize", f);
    return () => removeEventListener("resize", f);
  }, []);
  return v;
}

/** Der klickbare Prototyp. Auf dem Handy der Screen allein, am Rechner im Telefon mit Seitenleiste. */
export function Shell({ route }: { route: string }) {
  const { theme } = useApp();
  const vp = useViewport();
  const groups = route.startsWith("wirt") ? WIRT_SCREENS : GAST_SCREENS;
  const current = [...GAST_SCREENS, ...WIRT_SCREENS].flatMap((g) => g.items).find((i) => i.route === route);

  if (vp.w < 720) {
    return (
      <NavCtx.Provider value={nav}>
        <ThemeCtx.Provider value={theme}>
          <div data-theme={theme} className="h-dvh bg-ground">
            <RouteView route={route} />
          </div>
        </ThemeCtx.Provider>
      </NavCtx.Provider>
    );
  }

  const scale = Math.min(1, (vp.h - 40) / 868);
  return (
    <NavCtx.Provider value={nav}>
      <div className="flex min-h-dvh bg-[#121211] text-[#faf7f2]">
        <aside className="flex w-[320px] shrink-0 flex-col gap-6 overflow-y-auto border-r border-[#2a2825] p-6" style={{ maxHeight: "100dvh" }}>
          <a href="#/" className="inline-flex items-center gap-2 text-[0.875rem] font-semibold text-[#cfc8bb] hover:text-[#faf7f2]">
            <ArrowLeft size={16} weight="bold" /> Zum Board
          </a>
          <div data-theme="tinte">
            <Wordmark size={30} />
            <p className="mt-2 text-[0.875rem] leading-snug text-[#a39c90]">
              Klickbarer Prototyp. {route.startsWith("wirt") ? "Wirt-Bereich" : "Gast-App"}. Bars und Zeiten echt, Events und Deals erfunden.
            </p>
          </div>
          <div className="flex gap-1 rounded-lg bg-[#1c1c1c] p-1">
            {[
              ["gast/heute", "Gast"],
              ["wirt/theke", "Wirt"],
            ].map(([to, l]) => (
              <a
                key={to}
                href={`#/${to}`}
                className={cx(
                  "flex-1 rounded-md py-1.5 text-center text-[0.875rem] font-semibold",
                  route.split("/")[0] === to.split("/")[0] ? "bg-[#312e2a] text-[#faf7f2]" : "text-[#a39c90] hover:text-[#faf7f2]",
                )}
              >
                {l}
              </a>
            ))}
          </div>
          <Controls compact />
          <nav aria-label="Alle Screens" className="space-y-4">
            {groups.map((g) => (
              <div key={g.id}>
                <p className="mb-1 text-[0.75rem] font-semibold text-[#a39c90]">{g.title}</p>
                <ul>
                  {g.items.map((i) => (
                    <li key={i.route}>
                      <a
                        href={`#/${i.route}`}
                        aria-current={i.route === route ? "page" : undefined}
                        className={cx(
                          "block rounded-md px-2 py-1 text-[0.875rem]",
                          i.route === route ? "bg-[#312e2a] font-semibold text-[#faf7f2]" : "text-[#cfc8bb] hover:bg-[#1c1c1c]",
                        )}
                      >
                        {i.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>
        <div className="flex flex-1 items-center justify-center gap-10 p-5">
          <Phone scale={scale}>
            <RouteView route={route} />
          </Phone>
          {current?.note && (
            <p className="hidden max-w-[300px] text-[0.9375rem] leading-relaxed text-[#cfc8bb] xl:block">{current.note}</p>
          )}
        </div>
      </div>
    </NavCtx.Provider>
  );
}
