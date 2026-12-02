import { describe, expect, it } from "vitest";
import { BAR, OVERRIDES } from "@/data/demo";
import { hhmm, kitchenOpen, nightOf, openState, relDay } from "./zeit";

const at = (iso: string) => new Date(iso);

describe("openState", () => {
  it("Freitag 20–02 gehört zu Freitag, auch um 01:20 am Samstag", () => {
    const s = openState(BAR.amsel, [], at("2026-12-05T01:20"));
    expect(s.kind).toBe("open");
    if (s.kind === "open") expect(hhmm(s.closes)).toBe("02:00");
  });

  it("nach Schluss in derselben Nacht: ended, nicht „öffnet heute noch“", () => {
    const s = openState(BAR.krug, [], at("2026-12-05T01:20"));
    expect(s.kind).toBe("ended");
  });

  it("vor der Öffnung: later", () => {
    const s = openState(BAR.eule, [], at("2026-12-04T18:30"));
    expect(s.kind).toBe("later");
    if (s.kind === "later") expect(hhmm(s.opens)).toBe("22:00");
  });

  it("Ruhetag: closed", () => {
    expect(openState(BAR.keller, [], at("2026-12-08T20:15")).kind).toBe("closed");
  });

  it("Override länger schlägt die Wochenzeit", () => {
    const s = openState(BAR.laterne, OVERRIDES, at("2026-12-05T02:30"));
    expect(s.kind).toBe("open");
  });

  it("Override zu schlägt die Wochenzeit und behält den Grund", () => {
    const s = openState(BAR.amsel, OVERRIDES, at("2026-12-10T21:00"));
    expect(s).toEqual({ kind: "closed", note: "Betriebsausflug" });
  });

  it("Schließzeit wird auf die Sperrzeit gekappt", () => {
    const s = openState(BAR.eule, [{ bar: "eule", date: "2026-12-04", kind: "custom", opens: "22:00", closes: "05:45" }], at("2026-12-05T04:50"));
    expect(s.kind).toBe("open");
    if (s.kind === "open") expect(hhmm(s.closes)).toBe("05:00");
  });
});

describe("Abendgrenze", () => {
  it("01:20 am Samstag ist noch Freitagabend", () => {
    expect(nightOf(at("2026-12-05T01:20")).getDate()).toBe(4);
    expect(relDay(at("2026-12-05T01:20"), at("2026-12-04T21:00"))).toBe("Heute");
  });
});

describe("Küche", () => {
  it("um 22:40 ist die Küche im Krug zu", () => {
    expect(kitchenOpen(BAR.krug, at("2026-12-04T22:40")).open).toBe(false);
    expect(kitchenOpen(BAR.krug, at("2026-12-04T18:30")).open).toBe(true);
  });
});
