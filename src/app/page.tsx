import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProductStage } from "@/components/ProductStage";
import { Signature } from "@/components/Signature";
import { MenuSection } from "@/components/MenuSection";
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
        href="#menu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-charcoal"
      >
        Saltar al menú
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="contenido">
        <Hero />
        <Marquee />
        <ProductStage />
        <Signature />
        <MenuSection />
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
