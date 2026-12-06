"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bike, CalendarDays, MapPin, MessageCircle, ShoppingBag, UtensilsCrossed } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { site } from "@/lib/site";
import { useActiveSection } from "@/lib/useActiveSection";
import { defaultGreeting, waLink } from "@/lib/whatsapp";
import { useApp } from "./providers/AppProvider";

const watched = ["inicio", "ritual", "firma", "menu", "experiencia", "instagram", "ubicacion"];

interface DockItem {
  key: string;
  label: string;
  Icon: LucideIcon;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  section?: string;
}

/**
 * Dock flotante que acompaña todo el recorrido (celular y escritorio):
 * Carta · Reservar · [Pedido] · PedidosYa · Ubicación.
 * El pedido va al centro, destacado; la sección visible se marca con una pastilla.
 */
export function FloatingActions() {
  const { count, openCart, openReservation, lastAdded } = useApp();
  const reduce = useReducedMotion();
  const active = useActiveSection(watched);

  const left: DockItem[] = [
    { key: "carta", label: "Carta", Icon: UtensilsCrossed, href: "/carta/", section: "menu" },
    { key: "reservar", label: "Reservar", Icon: CalendarDays, onClick: openReservation },
  ];
  const right: DockItem[] = [
    ...(site.pedidosYa
      ? [{ key: "pedidosya", label: "PedidosYa", Icon: Bike, href: site.pedidosYa, external: true }]
      : []),
    { key: "ubicacion", label: "Ubicación", Icon: MapPin, href: "#ubicacion", section: "ubicacion" },
  ];

  const renderItem = (it: DockItem) => {
    const isActive = it.section !== undefined && active === it.section;
    const inner = (
      <>
        {isActive && (
          <motion.span
            layoutId="dock-active"
            className="absolute inset-0 rounded-2xl bg-terracota/20 ring-1 ring-terracota-light/40"
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          />
        )}
        <it.Icon
          className={`relative h-5 w-5 transition ${isActive ? "text-terracota-light" : "text-cream/80 group-hover:text-cream"}`}
          aria-hidden
        />
        <span
          className={`relative mt-1 text-[10px] font-semibold tracking-wide transition ${
            isActive ? "text-terracota-light" : "text-cream/60 group-hover:text-cream"
          }`}
        >
          {it.label}
        </span>
      </>
    );
    const cls =
      "group relative flex h-14 w-[64px] flex-col items-center justify-center rounded-2xl transition hover:bg-cream/5 sm:w-[76px]";
    return it.href ? (
      <a
        key={it.key}
        href={it.href}
        className={cls}
        aria-current={isActive ? "true" : undefined}
        {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    ) : (
      <button key={it.key} type="button" onClick={it.onClick} className={cls}>
        {inner}
      </button>
    );
  };

  return (
    <>
      {/* ---------- Dock ---------- */}
      <motion.nav
        aria-label="Acciones rápidas"
        initial={{ y: reduce ? 0 : 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: reduce ? 0 : 0.9, type: "spring", stiffness: 200, damping: 24 }}
        className="fixed inset-x-0 bottom-0 z-30 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:pb-5"
      >
        <div className="relative flex items-center gap-0.5 rounded-[1.75rem] border border-cream/10 bg-[#141110]/85 px-2 py-1.5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl">
          {left.map(renderItem)}

          {/* Pedido: círculo central que sobresale */}
          <div className="relative mx-1 w-[68px] self-stretch sm:mx-2">
            <div className="absolute left-1/2 top-0 h-[68px] w-[68px] -translate-x-1/2 -translate-y-[38%]">
            <motion.button
              type="button"
              onClick={openCart}
              whileTap={{ scale: 0.92 }}
              animate={lastAdded && !reduce ? { scale: [1, 1.15, 1] } : { scale: 1 }}
              transition={{ duration: 0.4 }}
              className="relative grid h-full w-full place-items-center rounded-full border-4 border-[#141110] bg-terracota text-cream shadow-[0_12px_30px_-6px_rgba(226,105,10,0.85)] transition-colors hover:bg-[#F07A12]"
              aria-label={count > 0 ? `Ver mi pedido (${count} platos)` : "Hacer pedido"}
            >
              <ShoppingBag className="h-6 w-6" aria-hidden />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-0.5 -top-0.5 grid h-6 min-w-6 place-items-center rounded-full bg-cream px-1 text-[11px] font-bold text-[#141110]"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
            </div>
            <span className="absolute inset-x-0 bottom-1 text-center text-[10px] font-semibold tracking-wide text-cream">
              Pedido
            </span>
          </div>

          {right.map(renderItem)}
        </div>
      </motion.nav>

      {/* Aviso de producto agregado */}
      <AnimatePresence>
        {lastAdded && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-4 top-20 z-30 mx-auto max-w-sm rounded-2xl bg-olive px-4 py-3 text-center text-sm font-semibold text-cream shadow-lift"
            role="status"
          >
            Agregado a tu pedido ✓
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp (escritorio) */}
      <motion.a
        href={waLink(defaultGreeting)}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.08 }}
        className="fixed bottom-6 right-6 z-30 hidden h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift md:grid"
        aria-label="Escribir a GourBar por WhatsApp"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" aria-hidden />
        <MessageCircle className="relative h-6 w-6" />
      </motion.a>
    </>
  );
}
