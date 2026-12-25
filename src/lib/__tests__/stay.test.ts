import { describe, expect, it } from "vitest";
import { en } from "@/data/en";
import { es } from "@/data/es";
import { site } from "@/lib/site";
import {
  availabilityMessage,
  corporateQuoteMessage,
  describeStay,
  emptyRange,
  isComplete,
  selectDay,
  stayTotalLabel,
} from "@/lib/stay";

const arrival = { checkIn: "2027-01-15", checkOut: null };
const complete = { checkIn: "2027-01-15", checkOut: "2027-01-18" };

describe("selectDay", () => {
  it("el primer toque elige la llegada", () => {
    expect(selectDay(emptyRange, "2027-01-15")).toEqual(arrival);
  });

  it("el segundo toque elige la salida", () => {
    expect(selectDay(arrival, "2027-01-18")).toEqual(complete);
  });

  it("un día igual o anterior a la llegada empieza de nuevo", () => {
    expect(selectDay(arrival, "2027-01-15")).toEqual(arrival);
    expect(selectDay(arrival, "2027-01-10")).toEqual({
      checkIn: "2027-01-10",
      checkOut: null,
    });
  });

  it("con las dos fechas elegidas, el siguiente toque empieza de nuevo", () => {
    expect(selectDay(complete, "2027-02-01")).toEqual({
      checkIn: "2027-02-01",
      checkOut: null,
    });
  });
});

describe("mensajes", () => {
  it("solo está completo con las dos fechas", () => {
    expect(isComplete(arrival)).toBe(false);
    expect(isComplete(complete)).toBe(true);
  });

  it("usa singular y plural", () => {
    expect(describeStay(es, complete, 2)).toBe(
      "del 15 de enero al 18 de enero, 3 noches, 2 personas",
    );
    expect(
      describeStay(es, { checkIn: "2027-01-15", checkOut: "2027-01-16" }, 1),
    ).toBe("del 15 de enero al 16 de enero, 1 noche, 1 persona");
  });

  it("calcula el total de la estadía", () => {
    expect(stayTotalLabel(es.stayCopy, complete, 180)).toMatch(
      /^3 noches: S\/\s540$/,
    );
  });

  it("arma el mensaje con lo que se haya elegido", () => {
    const greeting = `Hola, quisiera consultar disponibilidad en ${site.name}`;
    const stay = "del 15 de enero al 18 de enero, 3 noches, 2 personas";

    expect(availabilityMessage(es, emptyRange, 2)).toBe(`${greeting}.`);
    expect(availabilityMessage(es, complete, 2)).toBe(`${greeting}: ${stay}.`);
    expect(availabilityMessage(es, emptyRange, 2, "Suite Premium")).toBe(
      `${greeting}: Suite Premium.`,
    );
    expect(availabilityMessage(es, complete, 2, "Suite Premium")).toBe(
      `${greeting}: Suite Premium, ${stay}.`,
    );
  });

  it("arma el pedido de cotización para empresas", () => {
    expect(corporateQuoteMessage(es, emptyRange, 2)).toMatch(
      /Razón social:\nRUC:\n[\s\S]*Fechas y personas:$/,
    );
    expect(corporateQuoteMessage(es, complete, 2)).toMatch(
      /Fechas y personas: del 15 de enero al 18 de enero, 3 noches, 2 personas$/,
    );
  });

  it("arma los mensajes en inglés", () => {
    expect(availabilityMessage(en, complete, 1, "Premium Suite")).toBe(
      `Hello, I would like to check availability at ${site.name}: Premium Suite, from January 15 to January 18, 3 nights, 1 guest.`,
    );
  });
});
