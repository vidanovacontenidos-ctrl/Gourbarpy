"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useInView,
  useTransform,
  type AnimationPlaybackControls,
} from "framer-motion";
import { Plus } from "lucide-react";
import { getItem } from "@/lib/menu";
import { site } from "@/lib/site";
import { Embers } from "./Embers";
import { useApp } from "./providers/AppProvider";

/* ============================================================
 *  PRODUCTOS DE LA PORTADA
 *  Cada producto gira suave, acelera hasta un giro rápido y en el
 *  punto de máxima velocidad aparece el siguiente, que frena hasta
 *  quedar quieto. Las fotos son recortes sin fondo (PNG/WebP).
 * ============================================================ */
interface HeroProduct {
  itemId: string;
  image: string;
  kicker: string;
}

const products: HeroProduct[] = [
  { itemId: "hamburguesa-gourbar", image: "/images/prod-burger.webp", kicker: "La de la casa" },
  { itemId: "empanadas-caseras", image: "/images/prod-empanadas.webp", kicker: "Recién fritas" },
  { itemId: "papas-cheddar", image: "/images/prod-papas.webp", kicker: "Para picar" },
  { itemId: "panini-pollo", image: "/images/dish-panini-pollo.webp", kicker: "Paninis" },
  { itemId: "paraguayita", image: "/images/prod-picada.webp", kicker: "Para compartir" },
  { itemId: "pizza-pepperoni", image: "/images/pizza-pepperoni.webp", kicker: "Recién horneada" },
];

const SHOW_MS = 5200; // tiempo que cada producto queda en escena (sin contar el giro)
const ease = [0.22, 1, 0.36, 1] as const;

export function ProductStage() {
  const { add, lastAdded } = useApp();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);
  const idle = useRef<AnimationPlaybackControls | null>(null);
  const startX = useRef<number | null>(null);
  const inView = useInView(ref, { amount: 0.5 });

  // Valores del giro
  const rot = useMotionValue(0);
  const tilt = useMotionValue(0);
  const blur = useMotionValue(0);
  const scale = useMotionValue(1);
  const glow = useMotionValue(0.55);
  const filter = useMotionTemplate`blur(${blur}px)`;
  const shadowScale = useTransform(scale, [0.8, 1], [0.55, 1]);

  const product = products[index];
  const item = getItem(product.itemId);
  const nextProduct = products[(index + 1) % products.length];

  /** Balanceo lento mientras el producto está en escena ("de poco"). */
  const startIdle = useCallback(() => {
    if (reduce) return;
    idle.current?.stop();
    idle.current = animate(rot, [0, 16, -12, 0], { duration: 6, ease: "easeInOut", repeat: Infinity });
    animate(tilt, [0, -2, 1.5, 0], { duration: 6, ease: "easeInOut", repeat: Infinity });
  }, [reduce, rot, tilt]);

  /** Giro que acelera ("a mucho"), cambio de producto de canto y frenado. */
  const swapTo = useCallback(
    async (target: number) => {
      if (busy.current) return;
      const next = (target + products.length) % products.length;
      if (next === index) return;
      busy.current = true;

      if (reduce) {
        setIndex(next);
        busy.current = false;
        return;
      }

      idle.current?.stop();
      setSpinning(true);
      // 1) Acelera: más de dos vueltas, termina de canto (810° = 90°)
      await Promise.all([
        animate(rot, 810, { duration: 1.15, ease: [0.6, 0, 1, 0.5] }),
        animate(blur, [0, 0.5, 7], { duration: 1.15, times: [0, 0.45, 1] }),
        animate(scale, 0.86, { duration: 1.15, ease: "easeIn" }),
        animate(glow, 1, { duration: 1.15 }),
      ]);
      // 2) Cambia el producto mientras está de canto (invisible)
      setIndex(next);
      rot.set(-450);
      // 3) Frena hasta quedar de frente
      await Promise.all([
        animate(rot, 0, { duration: 1.35, ease: [0, 0.55, 0.35, 1] }),
        animate(blur, 0, { duration: 0.9, ease: "easeOut" }),
        animate(scale, 1, { duration: 1.35, ease }),
        animate(glow, 0.55, { duration: 1.6 }),
      ]);
      setSpinning(false);
      busy.current = false;
      startIdle();
    },
    [index, reduce, rot, blur, scale, glow, startIdle],
  );

  useEffect(() => {
    startIdle();
    return () => idle.current?.stop();
  }, [startIdle]);

  // Avance automático
  useEffect(() => {
    if (paused || spinning || !inView) return;
    const t = window.setTimeout(() => swapTo(index + 1), SHOW_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, spinning, swapTo]);

  // Pausa con pestaña oculta; el video respeta "reducir movimiento"
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduce) v.pause();
    else v.play().catch(() => undefined);
  }, [reduce]);

  // Flechas del teclado mientras la portada está en pantalla
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r || r.top > window.innerHeight * 0.4 || r.bottom < window.innerHeight * 0.6) return;
      if (e.key === "ArrowRight") swapTo(index + 1);
      if (e.key === "ArrowLeft") swapTo(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, swapTo]);

  // Deslizar con el dedo
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") startX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) swapTo(dx < 0 ? index + 1 : index - 1);
  };

  // Parallax al salir de la portada
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const m = reduce ? 0 : 1;
  const bgY = useTransform(scrollYProgress, [0, 1], [`${-10 * m}%`, `${10 * m}%`]);
  const stageY = useTransform(scrollYProgress, [0, 1], [`${8 * m}%`, `${-8 * m}%`]);
  const fade = 1;

  return (
    <section
      ref={ref}
      id="ritual"
      aria-roledescription="carrusel"
      aria-label="La cocina: productos destacados de GourBar"
      className="relative isolate h-[100svh] min-h-[660px] overflow-hidden bg-[#070605]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      {/* ---------- Fondo: humo, brasas y piso ---------- */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-20">
        <video
          ref={videoRef}
          className="h-full w-full object-cover object-[30%_center] md:object-center"
          src="/images/hero-bg.mp4"
          poster="/images/hero-bg.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0f0d0c] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0f0d0c] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070605]/70 via-transparent to-transparent max-lg:hidden" />
      </motion.div>
      <Embers density={6} className="-z-10" />

      {/* ---------- Texto del producto ---------- */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute inset-x-0 top-0 z-10 px-5 pt-20 md:px-12 lg:bottom-0 lg:flex lg:max-w-[48%] lg:items-center lg:pt-0 lg:pl-20 lg:pr-6"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={product.itemId}
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: reduce ? 0 : 0.08, delayChildren: reduce ? 0 : 0.15 } },
              exit: { opacity: 0, y: reduce ? 0 : -14, transition: { duration: 0.3 } },
            }}
          >
            <motion.p variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="eyebrow">
              <span className="h-px w-8 bg-terracota-light" /> {product.kicker}
            </motion.p>
            <h2 className="mt-3" aria-live="polite">
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  variants={{ hidden: { y: reduce ? 0 : "105%" }, show: { y: "0%", transition: { duration: 0.8, ease } } }}
                  className="display block text-[12vw] text-cream sm:text-[9vw] lg:text-[clamp(3.5rem,5.2vw,6rem)]"
                >
                  {item?.name}
                </motion.span>
              </span>
            </h2>
            {item?.description && (
              <motion.p
                variants={{ hidden: { opacity: 0, y: reduce ? 0 : 10 }, show: { opacity: 1, y: 0 } }}
                className="mt-3 line-clamp-2 max-w-md text-sm leading-relaxed text-cream/70 md:text-base lg:line-clamp-none"
              >
                {item.description}
              </motion.p>
            )}
            <motion.div
              variants={{ hidden: { opacity: 0, y: reduce ? 0 : 10 }, show: { opacity: 1, y: 0 } }}
              className="mt-5 flex flex-wrap gap-3 lg:mt-8"
            >
              {item && (
                <button type="button" onClick={() => add(item.id)} className="btn-primary !py-3">
                  <Plus className="h-4 w-4" aria-hidden />
                  {lastAdded === item.id ? "¡Agregado!" : "Agregar al pedido"}
                </button>
              )}
              <a href="/carta/" className="btn-ghost-light !py-3">
                Ver la carta
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* ---------- Escenario: el producto apoyado en el piso ---------- */}
      <motion.div
        style={{ y: stageY }}
        className="pointer-events-none absolute inset-x-0 bottom-[17%] mx-auto aspect-[4/3] w-[92vw] max-w-[520px] sm:w-[70vw] lg:bottom-[15%] lg:left-auto lg:right-[3vw] lg:mx-0 lg:w-[46vw] lg:max-w-[760px]"
      >
        {/* Luz cálida detrás */}
        <motion.div
          style={{ opacity: glow }}
          className="absolute inset-x-[8%] bottom-[2%] top-[10%] rounded-full bg-terracota/45 blur-[80px]"
          aria-hidden
        />
        {/* Sombra en el piso */}
        <motion.div
          style={{ scaleX: shadowScale }}
          className="absolute inset-x-[14%] -bottom-[3%] h-[12%] rounded-[50%] bg-black/80 blur-xl"
          aria-hidden
        />
        <div className="absolute inset-0" style={{ perspective: 1400 }}>
          <motion.div
            style={{ rotateY: rot, rotateZ: tilt, scale, filter }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              key={product.image}
              src={product.image}
              alt={item?.name ?? ""}
              fill
              
              sizes="(max-width: 1024px) 92vw, 780px"
              className="object-contain object-bottom drop-shadow-[0_30px_30px_rgba(0,0,0,0.6)]"
            />
          </motion.div>
        </div>
        {/* Precarga del siguiente producto */}
        <Image src={nextProduct.image} alt="" width={4} height={3} className="absolute h-px w-px opacity-0" aria-hidden />
      </motion.div>

      {/* ---------- Selector de productos ---------- */}
      <div className="absolute bottom-[calc(6.5rem+env(safe-area-inset-bottom))] left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 lg:bottom-10 lg:left-20 lg:translate-x-0">
        {products.map((p, i) => {
          const it = getItem(p.itemId);
          const isActive = i === index;
          return (
            <button
              key={p.itemId}
              type="button"
              onClick={() => swapTo(i)}
              className={`relative grid h-11 w-11 place-items-center overflow-hidden rounded-full border transition md:h-14 md:w-14 ${
                isActive ? "border-terracota-light bg-terracota/25" : "border-cream/15 bg-black/40 hover:border-cream/50"
              }`}
              aria-label={`Ver ${it?.name ?? "producto"}`}
              aria-current={isActive ? "true" : undefined}
            >
              <Image src={p.image} alt="" width={56} height={42} className="h-[78%] w-[78%] object-contain" />
              {isActive && !paused && !spinning && !reduce && inView && (
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 40 40" aria-hidden>
                  <motion.circle
                    key={`${p.itemId}-${index}`}
                    cx="20"
                    cy="20"
                    r="19"
                    fill="none"
                    stroke="#FF8A1F"
                    strokeWidth="1.5"
                    strokeDasharray="119.4"
                    initial={{ strokeDashoffset: 119.4 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: SHOW_MS / 1000, ease: "linear" }}
                  />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      <p className="absolute right-8 top-1/2 hidden -translate-y-1/2 rotate-90 font-display text-sm uppercase tracking-[0.4em] text-cream/40 xl:block" aria-hidden>
        {String(index + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")} · {site.address.city}
      </p>
    </section>
  );
}
