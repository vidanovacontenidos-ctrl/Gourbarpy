"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bike, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { categories, menu as baseMenu, menuWithPrices, type CategoryId, type MenuItem } from "@/lib/menu";
import { priceLabel } from "@/lib/format";
import { site } from "@/lib/site";
import { Embers } from "./Embers";
import { Reveal } from "./Reveal";
import { useApp } from "./providers/AppProvider";
import { PedidosYaLink } from "./PedidosYaLink";
import { DishCompact } from "./DishCompact";

type Filter = CategoryId | "todos";

/* ---------- Control de cantidad compartido ---------- */
export function AddControl({ item, compact = false }: { item: MenuItem; compact?: boolean }) {
  const { lines, add, setQty, lastAdded } = useApp();
  const qty = lines.find((l) => l.id === item.id)?.qty ?? 0;

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => add(item.id)}
        className={`inline-flex items-center gap-1.5 rounded-full border border-cream/20 font-semibold text-cream transition hover:border-terracota hover:bg-terracota ${
          compact ? "px-3.5 py-2 text-xs" : "px-5 py-2.5 text-sm"
        }`}
        aria-label={`Agregar ${item.name} al pedido`}
      >
        <Plus className="h-4 w-4" aria-hidden />
        Agregar
      </button>
    );
  }
  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-terracota p-1 text-cream">
      <button
        type="button"
        onClick={() => setQty(item.id, qty - 1)}
        className="grid h-8 w-8 place-items-center rounded-full hover:bg-black/15"
        aria-label={`Quitar una unidad de ${item.name}`}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="flex min-w-8 items-center justify-center gap-1 text-sm font-semibold" aria-live="polite">
        {lastAdded === item.id && <Check className="h-3.5 w-3.5" aria-hidden />}
        {qty}
      </span>
      <button
        type="button"
        onClick={() => add(item.id)}
        className="grid h-8 w-8 place-items-center rounded-full hover:bg-black/15"
        aria-label={`Agregar una unidad de ${item.name}`}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

/* ---------- Plato con foto recortada (estilo vidriera) ---------- */
function DishShowcase({ item, index }: { item: MenuItem; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: reduce ? 0 : 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, delay: reduce ? 0 : (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col items-center text-center"
    >
      <div className="relative aspect-[5/4] w-full">
        {/* Halo de luz bajo el plato */}
        <div
          className="absolute inset-x-[12%] bottom-[6%] top-[25%] rounded-full bg-terracota/0 blur-3xl transition-colors duration-700 group-hover:bg-terracota/35"
          aria-hidden
        />
        <div className="absolute inset-x-[18%] bottom-[2%] h-[10%] rounded-[50%] bg-black/60 blur-xl" aria-hidden />
        <motion.div
          className="absolute inset-0"
          whileHover={reduce ? undefined : { y: -12, rotate: -3, scale: 1.05 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <Image
            src={item.cutout ?? item.image ?? ""}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 340px"
            className="object-contain drop-shadow-[0_30px_35px_rgba(0,0,0,0.65)]"
          />
        </motion.div>
        {item.tags?.[0] && (
          <span className="absolute left-1 top-1 rounded-full bg-cream px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-charcoal">
            {item.tags[0]}
          </span>
        )}
      </div>

      <h3 className="display mt-4 text-3xl text-cream md:text-[2rem]">{item.name}</h3>
      {item.description && (
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-cream/55">{item.description}</p>
      )}
      {item.serves && <p className="mt-1.5 text-xs font-semibold text-olive-light">Para {item.serves}</p>}
      {item.onRequest && (
        <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracota-light">
          Sujeto a disponibilidad
        </p>
      )}
      <div className="mt-4 flex items-center gap-3">
        {typeof item.price === "number" && (
          <span className="display text-xl text-terracota-light">{priceLabel(item.price)}{item.unit ? ` ${item.unit}` : ""}</span>
        )}
        <AddControl item={item} />
      </div>
    </motion.article>
  );
}

/* ---------- Plato sin foto: renglón de pizarra ---------- */
function DishRow({ item }: { item: MenuItem }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex items-start justify-between gap-4 border-b border-dashed border-cream/10 py-4"
    >
      <div className="min-w-0">
        <h4 className="display text-xl text-cream">
          {item.name}
          {item.tags?.[0] && (
            <span className="ml-2 align-middle font-sans text-[10px] font-semibold uppercase tracking-wider text-terracota-light">
              {item.tags[0]}
            </span>
          )}
        </h4>
        {item.description && <p className="mt-1 text-sm text-cream/50">{item.description}</p>}
        {item.serves && <p className="mt-1 text-xs text-olive-light">Para {item.serves}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-3">
        {typeof item.price === "number" && (
          <span className="display text-lg text-terracota-light">{priceLabel(item.price)}{item.unit ? ` ${item.unit}` : ""}</span>
        )}
        <AddControl item={item} compact />
      </div>
    </motion.li>
  );
}

function CategoryBlock({ items }: { items: MenuItem[] }) {
  const showcase = items.filter((i) => i.cutout ?? i.image);
  const rows = items.filter((i) => !(i.cutout ?? i.image));
  return (
    <>
      {/* Celular: tarjetas compactas, fáciles de recorrer */}
      <div className="grid gap-3 sm:hidden">
        {items.map((item) => (
          <DishCompact key={item.id} item={item} />
        ))}
      </div>
      <div className="hidden sm:block">
      {showcase.length > 0 && (
        <motion.div layout className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {showcase.map((item, i) => (
              <DishShowcase key={item.id} item={item} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
      {rows.length > 0 && (
        <ul className={`grid gap-x-12 md:grid-cols-2 ${showcase.length > 0 ? "mt-14" : ""}`}>
          <AnimatePresence mode="popLayout">
            {rows.map((item) => (
              <DishRow key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </ul>
      )}
      </div>
    </>
  );
}

export function MenuSection({ showPrices = false }: { showPrices?: boolean } = {}) {
  const menu = showPrices ? menuWithPrices : baseMenu;
  const [active, setActive] = useState<Filter>("hamburguesas");
  const { count, openCart } = useApp();

  const tabs: { id: Filter; label: string }[] = [...categories, { id: "todos", label: "Todos" }];

  const selectTab = (id: Filter) => {
    setActive(id);
    const el = document.getElementById("menu-grid");
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="menu" className="slate relative overflow-clip py-20 md:py-28" aria-labelledby="menu-title">
      <Embers density={3} />
      <div className="grain pointer-events-none absolute inset-0" />

      <div className="container relative">
        <Reveal className="text-center">
          <p className="eyebrow justify-center">La carta</p>
          <h2 id="menu-title" className="mt-4">
            <span className="display block text-6xl text-cream md:text-8xl">Toda la carta</span>
            <span className="accent block text-4xl text-terracota-light md:text-5xl">a un toque de tu mesa.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm text-cream/55">
            {site.deliveryNote}{showPrices ? " Precios en Guaraníes." : " Consultá al personal por ingredientes, alérgenos y precios."} Imágenes
            referenciales.
          </p>
        </Reveal>

        {/* Pestañas con subrayado (fijas al hacer scroll) */}
        <div
          id="menu-grid"
          className="sticky top-[64px] z-20 -mx-5 mt-12 scroll-mt-20 bg-[#161311]/90 backdrop-blur-md md:-mx-8"
        >
          <div
            role="tablist"
            aria-label="Categorías del menú"
            className="no-scrollbar flex gap-1 overflow-x-auto border-b border-cream/10 px-5 md:justify-center md:px-8"
          >
            {tabs.map((t) => {
              const selected = active === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => selectTab(t.id)}
                  className={`relative shrink-0 px-4 py-4 font-display text-sm uppercase tracking-[0.14em] transition md:px-5 ${
                    selected ? "text-terracota-light" : "text-cream/55 hover:text-cream"
                  }`}
                >
                  {t.label}
                  {selected && (
                    <motion.span
                      layoutId="menu-underline"
                      className="absolute inset-x-3 -bottom-px h-[3px] rounded-full bg-terracota-light"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 min-h-[40vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {active === "todos" ? (
                <div className="space-y-24">
                  {categories.map((c) => (
                    <div key={c.id}>
                      <h3 className="mb-10 flex items-center gap-4">
                        <span className="display text-4xl text-cream md:text-5xl">{c.label}</span>
                        <span className="h-px flex-1 bg-cream/10" aria-hidden />
                      </h3>
                      <CategoryBlock items={menu.filter((i) => i.category === c.id)} />
                    </div>
                  ))}
                </div>
              ) : (
                <CategoryBlock items={menu.filter((i) => i.category === active)} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Resumen del pedido */}
        <Reveal className="mt-20">
          <div className="relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-terracota to-terracota-dark p-8 md:flex-row md:p-10">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#0f0d0c]/30">
                <Bike className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <p className="display text-3xl md:text-4xl">
                  {count > 0 ? `Tu pedido: ${count} ${count === 1 ? "plato" : "platos"}` : "¿Delivery o retiro?"}
                </p>
                <p className="text-sm text-cream/80">
                  {count > 0
                    ? "Completá tus datos y lo enviamos por WhatsApp. Te confirmamos precio y envío."
                    : "Agregá platos y te armamos el mensaje listo para enviar por WhatsApp."}
                </p>
              </div>
            </div>
            <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
              <button type="button" onClick={openCart} className="btn-light !py-4">
                <ShoppingBag className="h-4 w-4" aria-hidden />
                {count > 0 ? "Enviar por WhatsApp" : "Pedir por WhatsApp"}
              </button>
              <PedidosYaLink variant="light" className="!py-4" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
