import { describe, expect, it } from "vitest";
import { BAR, DEALS, OVERRIDES } from "@/data/demo";
import { dealNow } from "@/gast/parts";
import { dayRanges, hhmm, kitchenOpen, nightOf, openState, relDay } from "./zeit";

const at = (iso: string) => new Date(iso);

describe("openState", () => {
  it("Donnerstag 18–03 gehört zu Donnerstag, auch um 01:20 am Freitag", () => {
    const s = openState(BAR.larifari, [], at("2026-12-04T01:20"));
    expect(s.kind).toBe("open");
    if (s.kind === "open") expect(hhmm(s.closes)).toBe("03:00");
  });

  it("nach Schluss in derselben Nacht: ended, nicht „öffnet heute noch“", () => {
    const s = openState(BAR.corner, [], at("2026-12-05T01:20"));
    expect(s.kind).toBe("ended");
  });

  it("vor der Öffnung: later", () => {
    const s = openState(BAR.larifari, [], at("2026-12-04T18:30"));
    expect(s.kind).toBe("later");
    if (s.kind === "later") expect(hhmm(s.opens)).toBe("20:00");
  });

  it("Ruhetag: closed", () => {
    expect(openState(BAR.larifari, [], at("2026-12-08T20:15")).kind).toBe("closed");
  });

  it("vorübergehend geschlossen: closed, egal wann", () => {
    expect(openState(BAR.moosi, [], at("2026-12-04T22:40"))).toEqual({ kind: "closed", paused: true });
  });

  it("Override länger schlägt die Wochenzeit", () => {
    const s = openState(BAR.hirsch, OVERRIDES, at("2026-12-05T03:30"));
    expect(s.kind).toBe("open");
  });

  it("Override zu schlägt die Wochenzeit und behält den Grund", () => {
    const s = openState(BAR.mog, OVERRIDES, at("2026-12-10T21:00"));
    expect(s).toEqual({ kind: "closed", note: "Geschlossene Gesellschaft" });
  });

  it("samstags 20–05 endet mit der Sperrzeit", () => {
    const s = openState(BAR.larifari, [], at("2026-12-06T04:50"));
    expect(s.kind).toBe("open");
    if (s.kind === "open") expect(hhmm(s.closes)).toBe("05:00");
  });

  it("Schließzeit wird auf die Sperrzeit gekappt", () => {
    const s = openState(BAR.larifari, [{ bar: "larifari", date: "2026-12-05", kind: "custom", opens: "20:00", closes: "05:45" }], at("2026-12-06T04:50"));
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
  it("um 22:40 ist die Küche im Corner House zu, um 18:30 offen", () => {
    expect(kitchenOpen(BAR.corner, at("2026-12-04T22:40")).open).toBe(false);
    expect(kitchenOpen(BAR.corner, at("2026-12-04T18:30")).open).toBe(true);
  });
});

describe("Happy Hour mit Zeiten je Wochentag", () => {
  const happy = DEALS.find((d) => d.id === "happy-corner")!;

  it("freitags 22–23, dienstags 21–22", () => {
    expect(dealNow(happy, at("2026-12-04T22:40")).active).toBe(true);
    expect(dealNow(happy, at("2026-12-04T21:30")).active).toBe(false);
    expect(dealNow(happy, at("2026-12-08T21:30")).active).toBe(true);
    expect(dealNow(happy, at("2026-12-08T22:30")).active).toBe(false);
  });

  it("montags zu, also keine", () => {
    expect(dealNow(happy, at("2026-12-07T21:30")).active).toBe(false);
  });

  it("außerhalb steht der ganze Plan da", () => {
    expect(dealNow(happy, at("2026-12-08T22:30")).when).toBe("Di–Do, So 21:00–22:00 · Fr, Sa 22:00–23:00");
  });
});

describe("dayRanges", () => {
  it("fasst ab drei Tagen zusammen", () => {
    expect(dayRanges([7, 2, 3, 4])).toBe("Di–Do, So");
    expect(dayRanges([5, 6])).toBe("Fr, Sa");
    expect(dayRanges([1, 2, 3, 4, 5, 6, 7])).toBe("Mo–So");
  });
});
