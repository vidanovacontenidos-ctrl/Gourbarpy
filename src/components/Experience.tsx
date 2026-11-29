"use client";

import { useRef } from "react";
import { ParallaxImage } from "./MotionImage";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Cake, CalendarDays, Users } from "lucide-react";
import { Reveal } from "./Reveal";
import { useApp } from "./providers/AppProvider";

const occasions = [
  {
    icon: Users,
    title: "Almuerzo de domingo",
    text: "Picadas al centro, pizzas para compartir y sobremesa sin reloj.",
  },
  {
    icon: Cake,
    title: "Cumpleaños y aniversarios",
    text: "Reservá y contanos qué celebrás: te guardamos la mesa.",
  },
  {
    icon: Briefcase,
    title: "Encuentros de trabajo",
    text: "Cenas de equipo y after office. Consultanos para grupos.",
  },
];

export function Experience() {
  const { openReservation } = useApp();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["10%", reduce ? "10%" : "-10%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["25%", reduce ? "25%" : "-25%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["40%", reduce ? "40%" : "-30%"]);

  return (
    <section ref={ref} id="experiencia" className="section relative overflow-hidden bg-[#120f0e]">
      <div className="container grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <h2>
              <span className="eyebrow">La experiencia</span>
              <span className="display mt-5 block text-6xl text-cream md:text-8xl">Un lugar</span>
              <span className="display block text-6xl text-cream md:text-8xl">para celebrar</span>
              <span className="accent block text-4xl text-terracota-light md:text-5xl">lo que importa.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/65">
              Luz cálida, mesas para compartir y una cocina que se escucha. Reservá por
              WhatsApp y contanos qué celebrás.
            </p>
          </Reveal>

          <ul className="mt-10 divide-y divide-cream/10 border-y border-cream/10">
            {occasions.map((o, i) => (
              <Reveal key={o.title} delay={0.08 * i}>
                <li className="group flex gap-5 py-5">
                  <span className="display w-10 shrink-0 text-2xl text-terracota-light">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <h3 className="flex items-center gap-2 font-sans text-lg font-semibold text-cream">
                      <o.icon className="h-4 w-4 text-terracota-light" aria-hidden />
                      {o.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-cream/55">{o.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <button type="button" onClick={openReservation} className="btn-primary mt-8 !py-4">
              <CalendarDays className="h-4 w-4" aria-hidden />
              Reservar para una ocasión especial
            </button>
          </Reveal>
        </div>

        {/* Collage con parallax a distintas velocidades */}
        <div className="relative h-[520px] md:h-[640px]">
          <motion.div style={{ y: y1 }} className="absolute left-0 top-0 h-[70%] w-[62%] overflow-hidden rounded-[2rem]">
            <ParallaxImage src="/images/terraza.webp" alt="Terraza de GourBar al atardecer, con luces cálidas" sizes="(max-width: 1024px) 62vw, 380px" kenBurns strength={4} className="absolute inset-0" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute right-0 top-[12%] h-[48%] w-[44%] overflow-hidden rounded-[1.5rem] border-4 border-[#120f0e]">
            <ParallaxImage src="/images/ensalada-cesar.webp" alt="Ensalada Caesar con pollo" sizes="(max-width: 1024px) 44vw, 280px" kenBurns strength={4} className="absolute inset-0" />
          </motion.div>
          <motion.div style={{ y: y3 }} className="absolute bottom-0 right-[8%] h-[44%] w-[50%] overflow-hidden rounded-[1.5rem] border-4 border-[#120f0e]">
            <ParallaxImage src="/images/ciabatta-carne.webp" alt="Panini desmenuzado de vacío con mozzarella" sizes="(max-width: 1024px) 50vw, 300px" kenBurns strength={4} className="absolute inset-0" />
          </motion.div>
          <div className="absolute bottom-[6%] left-[4%] max-w-[46%] -rotate-2 bg-terracota px-5 py-4 shadow-2xl">
            <p className="accent text-xl leading-snug text-cream md:text-2xl">
              “Acá la mesa se comparte, como en casa.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
