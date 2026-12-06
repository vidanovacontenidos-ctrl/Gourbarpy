"use client";

import { useEffect, useRef, useState } from "react";
import { ParallaxImage } from "./MotionImage";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Plus, Users } from "lucide-react";
import { featuredItems } from "@/lib/menu";
import { priceLabel } from "@/lib/format";
import { useMediaQuery } from "@/lib/useActiveSection";
import { useApp } from "./providers/AppProvider";

/**
 * Platos firma en recorrido horizontal:
 * - Escritorio: el scroll vertical desplaza la cinta horizontalmente (sección fijada).
 * - Móvil: carrusel nativo con deslizamiento y "snap".
 */
export function Signature() {
  const { add, lastAdded } = useApp();
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const pinned = isDesktop && !reduce;

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState(0);

  useEffect(() => {
    if (!pinned) return;
    const measure = () => {
      const track = trackRef.current;
      if (track) setRange(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -range]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const intro = (
    <div className="flex w-[82vw] shrink-0 snap-start flex-col justify-center pr-6 sm:w-[60vw] lg:w-[34vw] lg:pr-12">
      <p className="eyebrow">Firma de la casa</p>
      <h2 className="mt-5">
        <span className="display block text-6xl text-cream md:text-7xl xl:text-8xl">Los que</span>
        <span className="display block text-6xl text-cream md:text-7xl xl:text-8xl">piden</span>
        <span className="accent block text-5xl text-terracota-light md:text-6xl">una y otra vez.</span>
      </h2>
      <p className="mt-6 max-w-sm text-cream/65">
        {pinned ? "Seguí bajando para recorrerlos." : "Deslizá para recorrerlos."} Tocá “Agregar” y
        armá tu pedido en el camino.
      </p>
    </div>
  );

  const cards = featuredItems.map((item, i) => (
    <article
      key={item.id}
      className="group relative h-[64svh] max-h-[620px] w-[78vw] shrink-0 snap-start overflow-hidden rounded-[2rem] bg-[#1b1715] sm:w-[52vw] lg:h-[72vh] lg:w-[30vw]"
    >
      <ParallaxImage
        src={item.image ?? ""}
        alt={item.name}
        sizes="(max-width: 1024px) 78vw, 30vw"
        kenBurns
        strength={6}
        className="absolute inset-0"
        imgClassName="transition duration-[1.2s] group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0d0c] via-[#0f0d0c]/30 to-transparent" />
      <span className="display text-outline absolute right-5 top-3 text-7xl" aria-hidden>
        {String(i + 1).padStart(2, "0")}
      </span>
      {item.tags?.[0] && (
        <span className="absolute left-5 top-5 rounded-full bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal">
          {item.tags[0]}
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
        <h3 className="display text-4xl text-cream md:text-5xl">{item.name}</h3>
        {item.serves && (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-cream/60">
            <Users className="h-3.5 w-3.5" aria-hidden /> {item.serves}
          </p>
        )}
        <p className="mt-3 line-clamp-2 text-sm text-cream/70">{item.description}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className={`display text-fire ${typeof item.price === "number" ? "text-3xl" : "text-xl"}`}>{priceLabel(item.price)}</span>
          <button
            type="button"
            onClick={() => add(item.id)}
            className="inline-flex items-center gap-1.5 rounded-full bg-terracota px-4 py-2.5 text-xs font-semibold text-cream transition hover:bg-[#F07A12]"
            aria-label={`Agregar ${item.name} al pedido`}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden />
            {lastAdded === item.id ? "¡Agregado!" : "Agregar"}
          </button>
        </div>
      </div>
    </article>
  ));

  const outro = (
    <a
      href="/carta/"
      className="group flex h-[64svh] max-h-[620px] w-[70vw] shrink-0 snap-start flex-col items-center justify-center rounded-[2rem] border border-dashed border-cream/20 text-center transition hover:border-terracota-light sm:w-[40vw] lg:h-[72vh] lg:w-[24vw]"
    >
      <span className="grid h-20 w-20 place-items-center rounded-full bg-terracota transition group-hover:scale-110">
        <ArrowRight className="h-8 w-8" aria-hidden />
      </span>
      <span className="display mt-6 text-5xl">Ver toda</span>
      <span className="accent text-4xl text-terracota-light">la carta</span>
    </a>
  );

  if (!pinned) {
    return (
      <section id="firma" className="section overflow-hidden bg-[#120f0e]" aria-label="Platos firma">
        <div className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 md:scroll-px-8 md:px-8">
          {intro}
          {cards}
          {outro}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="firma"
      aria-label="Platos firma"
      className="relative bg-[#120f0e]"
      style={{ height: `calc(100vh + ${range}px)` }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={trackRef} style={{ x }} className="flex items-center gap-6 pl-[max(2rem,calc((100vw-1280px)/2+2rem))] pr-24">
          {intro}
          {cards}
          {outro}
        </motion.div>
        <div className="absolute bottom-10 left-[max(2rem,calc((100vw-1280px)/2+2rem))] right-24 h-px bg-cream/10">
          <motion.div style={{ width: bar }} className="h-full bg-terracota-light" />
        </div>
      </div>
    </section>
  );
}
