import { GastApp } from "@/gast";
import { WirtApp } from "@/wirt";

/** Löst eine Route wie „gast/bar/laterne“ in den passenden Screen auf. */
export function RouteView({ route }: { route: string }) {
  const [app, ...path] = route.split("/");
  if (app === "wirt") return <WirtApp path={path} />;
  return <GastApp path={path} />;
}
