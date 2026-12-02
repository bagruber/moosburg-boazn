import { ArrowLeft } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { MATERIAL } from "@/material";

/** Ein Stück Material groß, zum genauen Hinsehen oder Abfotografieren. */
export function MaterialView({ id }: { id?: string }) {
  const item = MATERIAL.find((m) => m.id === id);
  const [vp, setVp] = useState({ w: innerWidth, h: innerHeight });
  useEffect(() => {
    const f = () => setVp({ w: innerWidth, h: innerHeight });
    addEventListener("resize", f);
    return () => removeEventListener("resize", f);
  }, []);
  if (!item) {
    return (
      <div className="grid min-h-dvh place-items-center bg-[#121211] text-[#cfc8bb]">
        <a href="#/" className="underline">
          Nicht gefunden, zurück zum Board
        </a>
      </div>
    );
  }
  const scale = Math.min(1, (vp.w - 48) / item.w, (vp.h - 120) / item.h);
  return (
    <div className="min-h-dvh bg-[#121211] p-6 text-[#faf7f2]">
      <div className="mb-5 flex items-baseline gap-4">
        <a href="#/" className="inline-flex items-center gap-2 text-[0.875rem] font-semibold text-[#cfc8bb] hover:text-[#faf7f2]">
          <ArrowLeft size={16} weight="bold" /> Board
        </a>
        <h1 className="display text-[1.5rem] font-semibold">{item.title}</h1>
        {item.note && <p className="text-[0.875rem] text-[#a39c90]">{item.note}</p>}
      </div>
      <div className="mx-auto" style={{ width: item.w * scale, height: item.h * scale }}>
        <div className="origin-top-left" style={{ width: item.w, height: item.h, transform: `scale(${scale})` }}>
          {item.render()}
        </div>
      </div>
    </div>
  );
}
