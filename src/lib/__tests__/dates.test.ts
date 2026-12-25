import { describe, expect, it } from "vitest";
import {
  addMonths,
  daysOfMonth,
  formatMonth,
  leadingBlanks,
  nightsBetween,
  todayInLima,
} from "@/lib/dates";

describe("dates", () => {
  it("usa el día de Lima aunque en UTC ya sea mañana", () => {
    expect(todayInLima(new Date("2027-01-16T03:00:00Z"))).toBe("2027-01-15");
  });

  it("pasa de diciembre a enero", () => {
    expect(addMonths("2026-12-31", 1)).toBe("2027-01-01");
  });

  it("conoce los días de febrero, también en año bisiesto", () => {
    expect(daysOfMonth("2027-02-10")).toHaveLength(28);
    expect(daysOfMonth("2028-02-10").at(-1)).toBe("2028-02-29");
  });

  it("empieza la semana en lunes", () => {
    expect(leadingBlanks("2027-01-15")).toBe(4); // 1 de enero de 2027: viernes
    expect(leadingBlanks("2027-02-01")).toBe(0); // lunes
  });

  it("cuenta noches entre meses", () => {
    expect(nightsBetween("2027-01-30", "2027-02-02")).toBe(3);
  });

  it("escribe el mes con mayúscula inicial", () => {
    expect(formatMonth("2027-01-15", "es")).toBe("Enero 2027");
    expect(formatMonth("2027-01-15", "en")).toBe("January 2027");
  });
});
