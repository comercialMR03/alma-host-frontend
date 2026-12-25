import { describe, expect, it } from "vitest";
import { en } from "@/data/en";
import { es } from "@/data/es";
import { formatTime } from "@/lib/format";
import { fill, localizedPath, preferredLang } from "@/lib/i18n";

describe("idioma del visitante", () => {
  it("respeta lo que eligió antes que lo que diga el navegador", () => {
    expect(preferredLang("es", "en-US,en;q=0.9")).toBe("es");
    expect(preferredLang("en", "es-PE")).toBe("en");
  });

  it("usa el primer idioma del navegador que tengamos", () => {
    expect(preferredLang(undefined, "es-PE,es;q=0.9,en;q=0.8")).toBe("es");
    expect(preferredLang(undefined, "fr-FR,fr;q=0.9,en;q=0.8")).toBe("en");
    expect(preferredLang(undefined, "en;q=0.4, es;q=0.8")).toBe("es");
  });

  it("sin datos o con un idioma que no tenemos, español", () => {
    expect(preferredLang(undefined, null)).toBe("es");
    expect(preferredLang("xx", "ja")).toBe("es");
  });
});

describe("textos y rutas", () => {
  it("solo el inglés lleva prefijo", () => {
    expect(localizedPath("es", "/politicas")).toBe("/politicas");
    expect(localizedPath("en", "/politicas")).toBe("/en/politicas");
    expect(localizedPath("en", "/")).toBe("/en");
  });

  it("completa los espacios entre llaves", () => {
    expect(fill("{name}, foto {n}", { name: "Suite", n: 2 })).toBe(
      "Suite, foto 2",
    );
  });

  it("escribe la hora como en cada idioma", () => {
    expect(formatTime("21:00", "es")).toMatch(/^9:00\sp\.\sm\.$/);
    expect(formatTime("12:00", "en")).toMatch(/^12:00\sPM$/);
  });
});

/** Forma de un objeto: sus claves y cuántos elementos tiene cada lista. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, inner]) => [key, shape(inner)]),
    );
  }
  return typeof value;
}

describe("diccionarios", () => {
  // TypeScript no nota si a una lista le falta un elemento; esto sí
  it("el inglés tiene las mismas preguntas, políticas y listas", () => {
    expect(shape(en)).toEqual(shape(es));
  });

  it("usan las mismas llaves en los textos que se completan", () => {
    const placeholders = (copy: object) =>
      Object.values(copy)
        .filter((text) => typeof text === "string")
        .map((text) => (text.match(/\{\w+\}/g) ?? []).sort());

    expect(placeholders(en.roomCopy)).toEqual(placeholders(es.roomCopy));
    expect(placeholders(en.stayCopy)).toEqual(placeholders(es.stayCopy));
  });
});
