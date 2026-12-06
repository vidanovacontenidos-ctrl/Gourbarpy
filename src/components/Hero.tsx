"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Bike, CalendarDays, UtensilsCrossed } from "lucide-react";
import { site } from "@/lib/site";
import { useApp } from "./providers/AppProvider";

/* ============================================================
 *  BANNERS DE LA PORTADA
 *  Imágenes de marca 16:9 (el texto ya viene en la imagen).
 *  `align` ubica los botones donde no tapan nada del banner.
 * ============================================================ */
interface Slide {
  id: string;
  src: string;
  srcMobile: string;
  alt: string;
  align: "right" | "center";
  /** Punto que no se recorta en pantallas más angostas que el banner (escritorio). */
  focus: string;
  cta: "carta" | "reservar" | "pedidosya";
}

const slides: Slide[] = [
  {
    id: "caja",
    src: "/images/hero-caja.webp",
    srcMobile: "/images/hero-caja-m.webp",
    alt: "GourBar Gastrobar: hamburguesa doble con cheddar y cebolla caramelizada en su caja",
    align: "right",
    focus: "85% 50%",
    cta: "carta",
  },
  {
    id: "local",
    src: "/images/hero-local.webp",
    srcMobile: "/images/hero-local-m.webp",
    alt: "Conocé nuestro local: la terraza de GourBar al atardecer",
    align: "right",
    focus: "100% 50%",
    cta: "reservar",
  },
  {
    id: "pedidosya",
    src: "/images/hero-pedidosya.webp",
    srcMobile: "/images/hero-pedidosya-m.webp",
    alt: "Encontranos en PedidosYa: pedí GourBar desde la app",
    align: "center",
    focus: "50% 50%",
    cta: "pedidosya",
  },
];

const DURATION = 6500;
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { openReservation } = useApp();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const slide = slides[index];
  const autoplay = !reduce && !paused;

  const goTo = useCallback((i: number) => setIndex((i + slides.length) % slides.length), []);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(next, DURATION);
    return () => window.clearTimeout(t);
  }, [autoplay, next]);

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (window.scrollY > window.innerHeight * 0.5) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") startX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  };

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "16%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const ctaPrimary = {
    carta: (
      <a href="/carta/" className="btn-primary !py-3.5">
        <UtensilsCrossed className="h-4 w-4" aria-hidden /> Ver la carta
      </a>
    ),
    reservar: (
      <button type="button" onClick={openReservation} className="btn-primary !py-3.5">
        <CalendarDays className="h-4 w-4" aria-hidden /> Reservar mesa
      </button>
    ),
    pedidosya: (
      <a
        href={site.pedidosYa}
        target="_blank"
        rel="noopener noreferrer"
        className="btn bg-[#EA004B] !py-3.5 text-white hover:bg-[#c8003f]"
      >
        <Bike className="h-4 w-4" aria-hidden /> Pedir en PedidosYa
      </a>
    ),
  }[slide.cta];

  return (
    <section
      ref={ref}
      id="inicio"
      aria-roledescription="carrusel"
      aria-label="GourBar Gastrobar"
      className="relative isolate overflow-hidden bg-[#0f0d0c] pb-8 pt-20 md:h-[100svh] md:min-h-[600px] md:p-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <h1 className="sr-only">
        GourBar Gastrobar · {site.tagline} · {site.address.city}
      </h1>

      {/* Celular: fondo desenfocado del banner actual */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`blur-${slide.id}`}
          className="absolute inset-0 -z-20 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1 }}
          aria-hidden
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={slide.srcMobile} alt="" className="h-full w-full scale-150 object-cover opacity-40 blur-2xl" />
        </motion.div>
      </AnimatePresence>

      {/* ---------- Banner ---------- */}
      <motion.div
        style={{ y: bgY }}
        className="relative aspect-video w-full overflow-hidden md:absolute md:inset-0 md:-z-10 md:aspect-auto"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ transformOrigin: slide.focus }}
              initial={{ scale: reduce ? 1 : 1.06 }}
              animate={{ scale: 1 }}
              transition={{ duration: DURATION / 1000 + 1.5, ease: "linear" }}
            >
              <picture>
                <source media="(max-width: 767px)" srcSet={slide.srcMobile} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slide.src}
                  alt={slide.alt}
                  style={{ objectPosition: slide.focus }}
                  className="h-full w-full object-cover"
                  fetchPriority={slide.id === "caja" ? "high" : "auto"}
                />
              </picture>
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-x-0 top-0 hidden h-32 bg-gradient-to-b from-black/70 to-transparent md:block" />
        <div className="absolute inset-x-0 bottom-0 hidden h-[34%] bg-gradient-to-t from-[#0f0d0c] via-[#0f0d0c]/50 to-transparent md:block" />
      </motion.div>

      {/* ---------- Botones del banner ---------- */}
      <motion.div
        style={{ opacity: fade }}
        className={`relative z-10 mt-6 flex px-5 md:absolute md:inset-x-0 md:bottom-28 md:mt-0 md:px-12 ${
          slide.align === "right" ? "justify-center md:justify-end md:pr-[7vw]" : "justify-center"
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: reduce ? 0 : 0.5, ease } }}
            exit={{ opacity: 0, y: reduce ? 0 : -10, transition: { duration: 0.25 } }}
            className="flex flex-wrap justify-center gap-3"
          >
            {ctaPrimary}
            <a href="#ritual" className="btn-ghost-light bg-black/30 !py-3.5 backdrop-blur">
              Descubrí más <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* ---------- Progreso ---------- */}
      <div className="relative z-10 mx-auto mt-7 flex w-[min(60vw,260px)] gap-2 md:absolute md:bottom-[5.5rem] md:left-12 md:mt-0">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => goTo(i)}
            className="relative h-1 flex-1 overflow-hidden rounded-full bg-cream/20 before:absolute before:-inset-y-3 before:inset-x-0"
            aria-label={`Ver banner ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
          >
            {i < index && <span className="absolute inset-0 bg-cream/70" />}
            {i === index && (
              <motion.span
                key={`${s.id}-${autoplay}`}
                className="absolute inset-0 origin-left bg-terracota-light"
                initial={{ scaleX: autoplay ? 0 : 1 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: autoplay ? DURATION / 1000 : 0, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
