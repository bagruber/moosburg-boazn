import { useEffect } from "react";
import { AppProvider } from "@/lib/store";
import { useHashRoute } from "@/lib/nav";
import { InkDefs } from "@/ui/kit";
import { Board } from "@/board/Board";
import { Shell } from "@/board/Shell";
import { MaterialView } from "@/board/MaterialView";


function Routes() {
  const route = useHashRoute();
  useEffect(() => {
    // Zählung auf moosburg.eu: Routenwechsel einer Single-Page-App melden,
    // mit dem Pfad aus window.location (moosburg-eu/README.md, „Zählen“).
    (window as unknown as { zaehl?: (p: string) => void }).zaehl?.(location.pathname + location.hash);
  }, [route]);
  const [app] = route.split("/");
  if (app === "gast" || app === "wirt") return <Shell route={route} />;
  if (app === "material") return <MaterialView id={route.split("/")[1]} />;
  return <Board />;
}

export default function App() {
  return (
    <AppProvider>
      <InkDefs />
      <Routes />
    </AppProvider>
  );
}
