import { disponibles, precioConIva } from "@/lib/productos";

export default function Home() {
  return (
    <main>
      <h1>Tienda de prueba</h1>
      <p>Sistema ficticio para probar «Resolver con IA» de BGS. No hay datos reales.</p>
      <ul>
        {disponibles().map((p) => (
          <li key={p.id}>
            {p.nombre}: ${precioConIva(p.precio).toFixed(2)} con IVA          </li>
        ))}
      </ul>
    </main>
  );
}
