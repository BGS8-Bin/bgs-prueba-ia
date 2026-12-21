import { describe, expect, it } from "vitest";
import { buscar, disponibles, precioConIva, PRODUCTOS } from "../src/lib/productos";

describe("productos", () => {
  it("calcula el precio con IVA a 2 decimales", () => {
    expect(precioConIva(100)).toBe(116);
    expect(precioConIva(85.5)).toBe(99.18);
  });

  it("busca sin importar mayúsculas ni espacios", () => {
    expect(buscar("  TAZA ").map((p) => p.id)).toEqual([1]);
  });

  it("búsqueda vacía devuelve todo", () => {
    expect(buscar("")).toHaveLength(PRODUCTOS.length);
  });

  it("disponibles excluye los agotados", () => {
    expect(disponibles().map((p) => p.id)).toEqual([1, 3]);
  });
});
