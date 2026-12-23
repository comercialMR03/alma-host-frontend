import { describe, expect, it } from "vitest";
import {
  availabilityMessage,
  describeStay,
  emptyRange,
  isComplete,
  selectDay,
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
    expect(describeStay(complete, 2)).toBe(
      "del 15 de enero al 18 de enero, 3 noches, 2 personas",
    );
    expect(
      describeStay({ checkIn: "2027-01-15", checkOut: "2027-01-16" }, 1),
    ).toBe("del 15 de enero al 16 de enero, 1 noche, 1 persona");
  });

  it("incluye fechas y huéspedes en el mensaje de WhatsApp", () => {
    expect(availabilityMessage(complete, 2)).toBe(
      "Hola, quisiera consultar disponibilidad en Alma Host del 15 de enero al 18 de enero, 3 noches, 2 personas.",
    );
  });
});
