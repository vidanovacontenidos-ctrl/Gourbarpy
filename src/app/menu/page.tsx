import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { CartaMenu } from "@/components/CartaMenu";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Menú | ${site.name}`,
  description: `El menú de ${site.name} con precios.`,
  alternates: { canonical: "/carta/" },
  robots: { index: false, follow: true },
};

/**
 * Menú del salón (QR de mesa): solo para ver, sin botones de pedido.
 * Los precios y "Agotado hoy" se actualizan solos desde la planilla.
 */
export default function MenuSalonPage() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-cream/10 bg-[#0f0d0c]/90 backdrop-blur-md">
        <div className="container flex h-full items-center justify-center">
          <Logo height={36} priority />
        </div>
      </header>
      <main className="pt-16">
        <CartaMenu viewOnly />
      </main>
      <footer className="border-t border-cream/10 py-8 text-center text-xs text-cream/40">
        <p>{site.name} · {site.address.city}, Paraguay</p>
        <p className="mt-2">{site.credit}</p>
      </footer>
    </>
  );
}
