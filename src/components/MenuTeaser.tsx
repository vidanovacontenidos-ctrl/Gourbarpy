"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getItem, type MenuItem } from "@/lib/menu";
import { Embers } from "./Embers";
import { Reveal } from "./Reveal";
import { PedidosYaLink } from "./PedidosYaLink";

/** Los más pedidos: una muestra de la carta que lleva a la carta completa (/carta). */
const IDS = [
  "hamburguesa-gourbar",
  "pizza-pepperoni",
  "paraguayita",
  "lomito-completo",
  "picada-milanesitas",
  "papas-cheddar",
];

export function MenuTeaser() {
  const reduce = useReducedMotion();
  const items = IDS.map((id) => getItem(id)).filter(Boolean) as MenuItem[];

  return (
    <section id="menu" className="slate relative overflow-clip py-20 md:py-28" aria-labelledby="menu-title">
      <Embers density={3} />
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="container relative">
        <Reveal className="text-center">
          <p className="eyebrow justify-center">La carta</p>
          <h2 id="menu-title" className="mt-4">
            <span className="display block text-5xl text-cream md:text-7xl">Los más pedidos</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-cream/55">
            Una probadita de lo que sale de nuestra cocina. La carta completa, con precios, está a un toque.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-16 md:grid-cols-3 md:gap-x-8 md:gap-y-14">
          {items.map((item, i) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: reduce ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: reduce ? 0 : (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/carta/#cat-${item.category}`} className="group flex flex-col items-center text-center">
                <div className="relative aspect-square w-full">
                  <div className="absolute inset-x-[15%] bottom-[8%] top-[30%] rounded-full bg-terracota/0 blur-3xl transition-colors duration-700 group-hover:bg-terracota/35" aria-hidden />
                  <div className="absolute inset-x-[20%] bottom-[4%] h-[8%] rounded-[50%] bg-black/60 blur-xl" aria-hidden />
                  <Image
                    src={item.cutout ?? item.image ?? ""}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 45vw, 30vw"
                    className="object-contain drop-shadow-[0_24px_28px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105"
                  />
                </div>
                <h3 className="display mt-3 text-lg leading-tight text-cream md:text-2xl">{item.category === "pizzas" ? `Pizza ${item.name}` : item.name}</h3>
                {item.tags?.[0] && (
                  <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-terracota-light">
                    {item.tags[0]}
                  </span>
                )}
              </Link>
            </motion.li>
          ))}
        </ul>

        <Reveal className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/carta/" className="btn-primary w-full !py-4 sm:w-auto">
            Ver la carta completa
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <PedidosYaLink variant="light" className="w-full !py-4 sm:w-auto" />
        </Reveal>
      </div>
    </section>
  );
}
