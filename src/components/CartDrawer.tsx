"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Bike, Minus, Plus, Send, ShoppingBag, Store, Trash2, UtensilsCrossed, X } from "lucide-react";
import { formatGs } from "@/lib/format";
import { hasPrices } from "@/lib/menu";
import { site } from "@/lib/site";
import { openWhatsApp } from "@/lib/whatsapp";
import { useApp } from "./providers/AppProvider";
import { PedidosYaLink } from "./PedidosYaLink";

type Mode = "delivery" | "retiro";
type Payment = "Efectivo" | "Transferencia" | "Tarjeta (POS)";

export function CartDrawer() {
  const { cartOpen, closeCart, entries, total, count, add, setQty, remove, clear } = useApp();
  const [mode, setMode] = useState<Mode>("delivery");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [reference, setReference] = useState("");
  const [payment, setPayment] = useState<Payment>("Efectivo");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  // Totales solo si todos los platos del pedido tienen precio publicado.
  const allPriced = entries.length > 0 && entries.every((e) => typeof e.item.price === "number");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (entries.length === 0) return setError("Agregá al menos un plato a tu pedido.");
    if (!name.trim()) return setError("Contanos tu nombre.");
    if (mode === "delivery" && !address.trim()) return setError("Necesitamos la dirección de entrega.");
    setError("");

    const lines = entries.map((e) =>
      typeof e.item.price === "number"
        ? `• ${e.qty} x ${e.item.name} — ${formatGs(e.subtotal)}`
        : `• ${e.qty} x ${e.item.name}`,
    );
    const message = [
      `¡Hola ${site.name}! 🧡 Quiero hacer un pedido:`,
      "",
      ...lines,
      "",
      allPriced ? `*Subtotal estimado: ${formatGs(total)}*` : null,
      mode === "delivery" ? "🛵 Modalidad: Delivery" : "🏠 Modalidad: Retiro en el local",
      "",
      `👤 Nombre: ${name.trim()}`,
      mode === "delivery" ? `📍 Dirección: ${address.trim()}` : "🏠 Paso a retirar por el local",
      mode === "delivery" && reference.trim() ? `🔎 Referencia: ${reference.trim()}` : null,
      `💳 Pago: ${payment}`,
      notes.trim() ? `📝 Notas: ${notes.trim()}` : null,
      "",
      mode === "delivery"
        ? "¿Me confirman el total y el costo de envío? ¡Gracias!"
        : "¿Me confirman el total y el horario de retiro? ¡Gracias!",
    ]
      .filter((l): l is string => l !== null)
      .join("\n");

    openWhatsApp(message);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-sm"
            aria-hidden
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cream text-charcoal shadow-lift"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
          >
            <header className="flex items-center justify-between border-b border-charcoal/10 px-6 py-5">
              <div>
                <h2 id="cart-title" className="font-serif text-2xl font-semibold">Tu pedido</h2>
                <p className="text-xs text-charcoal-500">
                  {count === 0 ? "Todavía está vacío" : `${count} ${count === 1 ? "producto" : "productos"}`}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="grid h-10 w-10 place-items-center rounded-full hover:bg-cream-200"
                aria-label="Cerrar pedido"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <form onSubmit={submit} className="flex flex-1 flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto px-6 py-5">
                {entries.length === 0 ? (
                  <div className="flex flex-col items-center py-14 text-center">
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-cream-200">
                      <ShoppingBag className="h-7 w-7 text-terracota" aria-hidden />
                    </span>
                    <p className="mt-4 font-serif text-xl">Tu mesa está esperando</p>
                    <p className="mt-1 max-w-xs text-sm text-charcoal-500">
                      Recorré el menú y agregá tus platos favoritos. Te armamos el mensaje para
                      WhatsApp.
                    </p>
                    <a href="#menu" onClick={closeCart} className="btn-dark mt-6">
                      Ver el menú
                    </a>
                  </div>
                ) : (
                  <>
                    <ul className="space-y-4">
                      {entries.map((e) => (
                        <li key={e.id} className="flex gap-3">
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-cream-200">
                            {e.item.cutout ?? e.item.image ? (
                              <Image src={(e.item.cutout ?? e.item.image) as string} alt="" fill sizes="64px" className={e.item.cutout ? "object-contain p-1" : "object-cover"} />
                            ) : (
                              <UtensilsCrossed className="absolute inset-0 m-auto h-6 w-6 text-terracota/60" aria-hidden />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex justify-between gap-2">
                              <p className="truncate text-sm font-semibold">{e.item.name}</p>
                              <button
                                type="button"
                                onClick={() => remove(e.id)}
                                className="text-charcoal-500 hover:text-terracota"
                                aria-label={`Eliminar ${e.item.name}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <div className="flex items-center gap-1 rounded-full border border-charcoal/15">
                                <button type="button" onClick={() => setQty(e.id, e.qty - 1)} className="grid h-8 w-8 place-items-center" aria-label="Restar">
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-5 text-center text-sm font-semibold">{e.qty}</span>
                                <button type="button" onClick={() => add(e.id)} className="grid h-8 w-8 place-items-center" aria-label="Sumar">
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              {typeof e.item.price === "number" && (
                                <span className="text-sm font-semibold text-terracota">{formatGs(e.subtotal)}</span>
                              )}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <button type="button" onClick={clear} className="mt-4 text-xs font-medium text-charcoal-500 underline-offset-4 hover:underline">
                      Vaciar pedido
                    </button>

                    {/* Modalidad */}
                    <fieldset className="mt-8">
                      <legend className="label">¿Cómo lo querés?</legend>
                      <div className="grid grid-cols-2 gap-2">
                        {([
                          { id: "delivery", label: "Delivery", icon: Bike },
                          { id: "retiro", label: "Retiro en local", icon: Store },
                        ] as const).map((o) => (
                          <button
                            key={o.id}
                            type="button"
                            onClick={() => setMode(o.id)}
                            aria-pressed={mode === o.id}
                            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                              mode === o.id
                                ? "border-charcoal bg-charcoal text-cream"
                                : "border-charcoal/15 bg-white hover:border-charcoal/40"
                            }`}
                          >
                            <o.icon className="h-4 w-4" aria-hidden />
                            {o.label}
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    <div className="mt-5 space-y-4">
                      <div>
                        <label htmlFor="c-name" className="label">Nombre</label>
                        <input id="c-name" className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Ej.: María Benítez" />
                      </div>
                      {mode === "delivery" && (
                        <>
                          <div>
                            <label htmlFor="c-address" className="label">Dirección de entrega</label>
                            <input id="c-address" className="field" value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" placeholder="Calle, número y barrio" />
                          </div>
                          <div>
                            <label htmlFor="c-ref" className="label">Referencia (opcional)</label>
                            <input id="c-ref" className="field" value={reference} onChange={(e) => setReference(e.target.value)} placeholder="Portón negro, frente a la plaza…" />
                          </div>
                        </>
                      )}
                      <div>
                        <label htmlFor="c-pay" className="label">Forma de pago</label>
                        <select id="c-pay" className="field" value={payment} onChange={(e) => setPayment(e.target.value as Payment)}>
                          <option>Efectivo</option>
                          <option>Transferencia</option>
                          <option>Tarjeta (POS)</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="c-notes" className="label">Notas (opcional)</label>
                        <textarea id="c-notes" rows={2} className="field resize-none" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Sin cebolla, punto de la carne, horario…" />
                      </div>
                    </div>
                  </>
                )}
              </div>

              {entries.length > 0 && (
                <footer className="border-t border-charcoal/10 bg-white px-6 py-5">
                  {allPriced && hasPrices ? (
                    <div className="flex justify-between font-serif text-xl font-semibold">
                      <span>Subtotal estimado</span>
                      <span className="text-terracota">{formatGs(total)}</span>
                    </div>
                  ) : (
                    <p className="rounded-xl bg-cream-100 px-4 py-3 text-sm text-charcoal-700">
                      <strong className="font-semibold">{count} {count === 1 ? "plato" : "platos"}</strong> en tu
                      pedido. Te confirmamos el precio total{mode === "delivery" ? " y el costo de envío" : ""} por
                      WhatsApp.
                    </p>
                  )}
                  {error && (
                    <p className="mt-3 rounded-lg bg-terracota/10 px-3 py-2 text-xs font-medium text-terracota-dark" role="alert">
                      {error}
                    </p>
                  )}
                  <button type="submit" className="btn mt-4 w-full bg-[#25D366] !py-4 text-white hover:bg-[#1ebe5a]">
                    <Send className="h-4 w-4" aria-hidden />
                    Enviar pedido por WhatsApp
                  </button>
                  <p className="mt-2 text-center text-[11px] text-charcoal-500">
                    {site.deliveryNote}
                  </p>
                  <div className="mt-4 border-t border-charcoal/10 pt-4 text-center">
                    <p className="text-xs text-charcoal-500">¿Preferís pagar en la app?</p>
                    <PedidosYaLink variant="solid" className="mt-2 w-full !py-3" />
                  </div>
                </footer>
              )}
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
