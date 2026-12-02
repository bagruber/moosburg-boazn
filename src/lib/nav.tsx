// Hash-Routing ohne Bibliothek: #/gast/bar/laterne, #/wirt/theke, #/ ist das Board.
// Auf dem Board öffnet ein Tipp in einen Screen den klickbaren Prototyp an
// genau dieser Stelle; im Prototyp selbst wird einfach weiter navigiert.

import { createContext, useContext, useEffect, useState } from "react";

export interface Nav {
  go(to: string): void;
  back(): void;
  inBoard: boolean;
}

export const NavCtx = createContext<Nav>({
  go: (to) => {
    location.hash = `#/${to}`;
  },
  back: () => history.back(),
  inBoard: false,
});

export const useNav = () => useContext(NavCtx);

export function useHashRoute() {
  const read = () => location.hash.replace(/^#\/?/, "");
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const f = () => setRoute(read());
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  return route;
}
