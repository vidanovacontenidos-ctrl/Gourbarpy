"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useApp } from "./providers/AppProvider";
import { formatGs } from "@/lib/format";

/** Botón "Pedido" del encabezado de la carta (QR de mesa). */
export function CartaOrderButton() {
  const { count, openCart } = useApp();
  return (
    <button
      type="button"
      onClick={openCart}
      className="relative inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-xs font-semibold text-cream transition hover:bg-cream hover:text-charcoal"
      aria-label={`Ver pedido (${count} productos)`}
    >
      <ShoppingBag className="h-4 w-4" aria-hidden />
      Pedido
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="grid h-5 min-w-5 place-items-center rounded-full bg-terracota px-1 text-[10px] font-bold text-cream"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

/** Barra fija abajo cuando hay productos en el pedido. */
export function CartaOrderBar() {
  const { count, total, openCart } = useApp();
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
        >
          <button
            type="button"
            onClick={openCart}
            className="mx-auto flex w-full max-w-md items-center justify-between gap-3 rounded-full bg-terracota px-5 py-3.5 text-cream shadow-2xl shadow-black/50"
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[#0f0d0c]/30 px-1 text-xs">{count}</span>
              Ver pedido
            </span>
            {total > 0 && <span className="display text-base">{formatGs(total)}</span>}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
