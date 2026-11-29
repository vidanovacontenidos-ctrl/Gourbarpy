"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { CalendarDays, Facebook, Instagram, MessageCircle } from "lucide-react";
import { sections } from "@/lib/sections";
import { addressLine, site } from "@/lib/site";
import { defaultGreeting, waLink } from "@/lib/whatsapp";
import { Embers } from "./Embers";
import { Float, Steam } from "./MotionImage";
import { Logo } from "./Logo";
import { PedidosYaLink } from "./PedidosYaLink";
import { useApp } from "./providers/AppProvider";

export function Footer() {
  const { openReservation } = useApp();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.85, 1]);
  const plateY = useTransform(scrollYProgress, [0, 1], ["30%", "0%"]);
  const plateRotate = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -20, 0]);
  const year = new Date().getFullYear();

  return (
    <footer ref={ref} className="slate relative overflow-hidden pb-32 pt-24 text-cream">
      <Embers density={7} />
      <div className="grain pointer-events-none absolute inset-0" />

      {/* Cierre grande */}
      <div className="container relative">
        <div className="relative grid items-center gap-6 md:grid-cols-[1.4fr_1fr]">
          <motion.div style={{ scale }} className="origin-left">
            <p className="eyebrow">Gracias por llegar hasta acá</p>
            <p className="display mt-4 text-[19vw] text-fire md:text-[10rem]">¿Nos vemos</p>
            <p className="display text-[19vw] text-cream md:text-[10rem]">en la mesa?</p>
            <button type="button" onClick={openReservation} className="btn-primary mt-8 !py-4">
              <CalendarDays className="h-4 w-4" aria-hidden />
              Reservar ahora
            </button>
          </motion.div>
          <motion.div
            style={{ y: plateY, rotate: plateRotate }}
            className="relative mx-auto aspect-square w-[70vw] max-w-[420px]"
          >
            <div className="absolute inset-[15%] animate-glow rounded-full bg-terracota/40 blur-[70px]" aria-hidden />
            <Steam className="absolute left-[30%] top-[-4%] z-10 h-[28%] w-[36%]" />
            <Float className="absolute inset-0" duration={7}>
            <Image
              src="/images/prod-picada.webp"
              alt="Paraguayita, picada para compartir"
              fill
              sizes="(max-width: 768px) 70vw, 420px"
              className="object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,0.7)]"
            />
            </Float>
          </motion.div>
        </div>

        <div className="mt-20 grid gap-10 border-y border-cream/10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo height={84} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/55">
              {site.tagline}. Hamburguesas, pizzas y picadas para compartir en una mesa donde
              siempre hay lugar para uno más.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { href: site.instagram.url, label: "Instagram de GourBar", Icon: Instagram },
                { href: site.facebook, label: "Facebook de GourBar", Icon: Facebook },
                { href: waLink(defaultGreeting), label: "WhatsApp de GourBar", Icon: MessageCircle },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 transition hover:border-terracota-light hover:bg-terracota"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <PedidosYaLink className="mt-5 !px-5 !py-2.5" />
          </div>

          <nav aria-label="Navegación del pie">
            <h2 className="font-display text-xs uppercase tracking-[0.3em] text-terracota-light">Recorrido</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-cream/65 md:grid-cols-1">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="transition hover:text-cream">
                    <span className="mr-2 text-cream/30">{String(i + 1).padStart(2, "0")}</span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-xs uppercase tracking-[0.3em] text-terracota-light">Visitanos</h2>
            <address className="mt-4 space-y-2 text-sm not-italic text-cream/65">
              <p>{addressLine}</p>
              <p>
                <a href={`tel:${site.phone}`} className="hover:text-cream">{site.whatsappDisplay}</a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="hover:text-cream">{site.email}</a>
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-cream/40 md:flex-row">
          <p>
            © {year} {site.name} Paraguay. Imágenes gastronómicas referenciales. Consultá al personal por
            disponibilidad, ingredientes, alérgenos y precios.
          </p>
          <p className="font-sans uppercase tracking-[0.3em] text-cream/55">{site.credit}</p>
        </div>
      </div>
    </footer>
  );
}
