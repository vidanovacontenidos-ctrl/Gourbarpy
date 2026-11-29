"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const words = ["Picadas", "Burgers", "Lomitos", "Pizzas", "Empanadas", "Sobremesa"];

/** Dos cintas de texto gigante que se desplazan en sentidos opuestos con el scroll. */
export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-35%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], [reduce ? "-20%" : "-40%", "-5%"]);

  const row = (outline: boolean) =>
    [...words, ...words, ...words].map((w, i) => (
      <span key={`${w}-${i}`} className="flex items-center gap-6 md:gap-10">
        <span className={outline ? "text-outline" : "text-cream"}>{w}</span>
        <span className="text-terracota-light" aria-hidden>✦</span>
      </span>
    ));

  return (
    <div
      ref={ref}
      className="relative overflow-hidden border-y border-cream/10 bg-[#0f0d0c] py-6 md:py-10"
      aria-hidden
    >
      <motion.div style={{ x: x1 }} className="display flex gap-6 whitespace-nowrap text-6xl md:gap-10 md:text-8xl">
        {row(false)}
      </motion.div>
      <motion.div style={{ x: x2 }} className="display mt-2 flex gap-6 whitespace-nowrap text-6xl md:gap-10 md:text-8xl">
        {row(true)}
      </motion.div>
    </div>
  );
}
