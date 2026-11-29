import Link from "next/link";
import { UtensilsCrossed } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-charcoal px-6 text-center text-cream">
      <div>
        <UtensilsCrossed className="mx-auto mb-6 h-10 w-10 text-terracota-light" aria-hidden />
        <p className="eyebrow justify-center text-terracota-light">Error 404</p>
        <h1 className="mt-4 text-4xl md:text-6xl">Este plato no está en la carta</h1>
        <p className="mx-auto mt-4 max-w-md text-cream/70">
          La página que buscás no existe o cambió de lugar. Volvé al inicio y seguí explorando.
        </p>
        <Link href="/" className="btn-primary mt-8">
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
