"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { sections } from "@/lib/sections";
import { useActiveSection } from "@/lib/useActiveSection";

const ids = sections.map((s) => s.id);

/** Barra de progreso superior + navegación lateral por puntos (escritorio). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const active = useActiveSection(ids);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-terracota via-terracota-light to-[#f5c27a]"
        aria-hidden
      />

      <nav
        aria-label="Capítulos del recorrido"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
      >
        <ul className="flex flex-col gap-3">
          {sections.map((s, i) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="group flex items-center justify-end gap-3"
                  aria-current={isActive ? "true" : undefined}
                >
                  <span
                    className={`whitespace-nowrap rounded-full bg-charcoal/80 px-3 py-1 font-display text-[11px] uppercase tracking-[0.2em] backdrop-blur transition-all duration-300 ${
                      isActive ? "text-terracota-light" : "text-cream/70"
                    } translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${""
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")} · {s.label}
                  </span>
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? "h-7 w-1.5 bg-terracota-light shadow-[0_0_12px_rgba(255,138,31,0.9)]"
                        : "h-1.5 w-1.5 bg-cream/35 group-hover:bg-cream"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
