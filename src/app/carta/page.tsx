import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { Logo } from "@/components/Logo";
import { MenuSection } from "@/components/MenuSection";
import { CartDrawer } from "@/components/CartDrawer";
import { CartaOrderButton, CartaOrderBar } from "@/components/CartaOrderButton";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: `Carta | ${site.name}`,
  description: `La carta de ${site.name} en Villa Elisa: hamburguesas, pizzas, picadas, paninis y más.`,
  alternates: { canonical: "/carta/" },
};

/** Carta para mesas: es la página que abre el QR del local. Liviana y directa al menú. */
export default function CartaPage() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-cream/10 bg-[#0f0d0c]/90 backdrop-blur-md">
        <div className="container flex h-full items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xs text-cream/60 hover:text-cream" aria-label="Ir al sitio completo">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            <Logo height={34} priority />
          </Link>
          <div className="flex items-center gap-2">
            <a
              href={waLink("Hola GourBar! Tengo una consulta sobre la carta.")}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-9 w-9 place-items-center rounded-full bg-terracota text-cream"
              aria-label="Consultar por WhatsApp"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
            </a>
            <CartaOrderButton />
          </div>
        </div>
      </header>
      <main className="pt-16">
        <MenuSection showPrices />
      </main>
      <Footer />
      <CartaOrderBar />
      <CartDrawer />
    </>
  );
}
