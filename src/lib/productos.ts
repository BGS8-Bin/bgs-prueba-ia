// Datos y reglas de la «Tienda de prueba». Todo es ficticio.

export type Producto = {
  id: number;
  nombre: string;
  precio: number; // en pesos, sin IVA
  existencias: number;
};

export const IVA = 0.16;

export const PRODUCTOS: Producto[] = [
  { id: 1, nombre: "Taza de prueba", precio: 120, existencias: 15 },
  { id: 2, nombre: "Libreta de prueba", precio: 85.5, existencias: 0 },
  { id: 3, nombre: "Pluma de prueba", precio: 25, existencias: 200 },
];

/** Precio con IVA, redondeado a 2 decimales. */
export function precioConIva(precio: number): number {
  return Math.round(precio * (1 + IVA) * 100) / 100;
}

/** Busca productos por nombre, sin importar mayúsculas ni espacios de más. */
export function buscar(texto: string, lista: Producto[] = PRODUCTOS): Producto[] {
  const t = texto.trim().toLowerCase();
  if (!t) return lista;
  return lista.filter((p) => p.nombre.toLowerCase().includes(t));
}

/** Solo los que tienen existencias. */
export function disponibles(lista: Producto[] = PRODUCTOS): Producto[] {
  return lista.filter((p) => p.existencias > 0);
}
