import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProductStage } from "@/components/ProductStage";
import { Signature } from "@/components/Signature";
import { MenuTeaser } from "@/components/MenuTeaser";
import { Experience } from "@/components/Experience";
import { InstagramFeed } from "@/components/InstagramFeed";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ReservationModal } from "@/components/ReservationModal";
import { FloatingActions } from "@/components/FloatingActions";
import { TypePicker } from "@/components/TypePicker";

export default function HomePage() {
  return (
    <>
      <a
        href="/carta/"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-charcoal"
      >
        Ir a la carta
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="contenido">
        <Hero />
        <Marquee />
        <ProductStage />
        <Signature />
        <MenuTeaser />
        <Experience />
        <InstagramFeed />
        <Location />
      </main>
      <Footer />
      <CartDrawer />
      <ReservationModal />
      <FloatingActions />
      <TypePicker />
    </>
  );
}
