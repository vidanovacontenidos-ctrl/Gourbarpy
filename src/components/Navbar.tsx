"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarDays, Facebook, Instagram, MessageCircle, ShoppingBag, X } from "lucide-react";
import { Logo } from "./Logo";
import { PedidosYaLink } from "./PedidosYaLink";
import { useApp } from "./providers/AppProvider";
import { sections } from "@/lib/sections";
import { addressLine, site } from "@/lib/site";
import { useActiveSection } from "@/lib/useActiveSection";
import { defaultGreeting, waLink } from "@/lib/whatsapp";

const ids = sections.map((s) => s.id);

/** Ícono de hamburguesa animado (3 líneas → X). */
function Burger({ open }: { open: boolean }) {
  const line = "absolute left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-cream transition-all duration-300";
  return (
    <span className="relative block h-5 w-5" aria-hidden>
      <span className={`${line} ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-[4px]"}`} />
      <span className={`${line} top-1/2 -translate-y-1/2 ${open ? "opacity-0" : "opacity-100"}`} />
      <span className={`${line} ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-[4px]"}`} />
    </span>
  );
}

export function Navbar() {
  const { count, openCart, openReservation } = useApp();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menú lateral: bloquear scroll, cerrar con Escape y enfocar el botón de cierre
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open]);

  const go = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled ? "border-b border-cream/5 bg-[#0f0d0c]/85 py-2.5 backdrop-blur-md" : "bg-transparent py-4"
        }`}
      >
        <div className="flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-3 md:gap-5">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-12 w-12 place-items-center rounded-full bg-terracota shadow-[0_8px_30px_-6px_rgba(226,105,10,0.8)] transition hover:scale-105 hover:bg-[#F07A12]"
              aria-label="Abrir menú"
              aria-expanded={open}
              aria-controls="menu-lateral"
            >
              <Burger open={false} />
            </button>
            <a href="#inicio" aria-label="GourBar, ir al inicio">
              <Logo height={46} priority />
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openReservation}
              className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex"
            >
              <CalendarDays className="h-4 w-4" aria-hidden />
              Reservar mesa
            </button>
            <button
              type="button"
              onClick={openCart}
              className="relative grid h-12 w-12 place-items-center rounded-full border border-cream/20 bg-[#0f0d0c]/40 text-cream backdrop-blur transition hover:bg-cream hover:text-charcoal"
              aria-label={`Ver pedido (${count} productos)`}
            >
              <ShoppingBag className="h-5 w-5" aria-hidden />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-terracota px-1 text-[10px] font-bold text-cream"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* ---------- Menú lateral ---------- */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={go}
              className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px]"
              aria-hidden
            />
            <motion.nav
              key="panel"
              id="menu-lateral"
              aria-label="Menú principal"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 32 }}
              className="fixed inset-y-0 left-0 z-50 flex w-[min(92vw,460px)] flex-col overflow-y-auto bg-gradient-to-b from-[#F07A12] via-[#C9560A] to-[#6E2905] px-7 pb-8 pt-6 text-cream shadow-2xl"
            >
              <div className="grain pointer-events-none absolute inset-0 opacity-70" aria-hidden />
              <div className="relative flex items-center justify-between">
                <span className="rounded-2xl bg-[#0f0d0c]/85 px-4 py-2.5 shadow-lg">
                  <Logo height={52} />
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={go}
                  className="grid h-12 w-12 place-items-center rounded-full border-2 border-cream/80 transition hover:rotate-90 hover:bg-cream hover:text-terracota-dark"
                  aria-label="Cerrar menú"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="relative mt-[10vh] space-y-1">
                {sections.map((s, i) => {
                  const isActive = active === s.id;
                  return (
                    <motion.li
                      key={s.id}
                      initial={{ opacity: 0, x: reduce ? 0 : -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduce ? 0 : 0.12 + i * 0.05, duration: 0.4 }}
                    >
                      <a
                        href={s.id === "menu" ? "/carta/" : `#${s.id}`}
                        onClick={go}
                        aria-current={isActive ? "true" : undefined}
                        className="group flex items-baseline gap-4 py-1.5"
                      >
                        <span className="w-6 font-sans text-xs font-semibold text-cream/50">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`display text-[2.6rem] leading-none transition duration-300 group-hover:translate-x-2 ${
                            isActive ? "text-[#0f0d0c]" : "text-cream"
                          }`}
                        >
                          {s.label}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="relative mt-10 grid gap-3">
                <button
                  type="button"
                  onClick={() => {
                    go();
                    openReservation();
                  }}
                  className="btn bg-[#0f0d0c] !py-4 text-cream hover:bg-black"
                >
                  <CalendarDays className="h-4 w-4" aria-hidden />
                  Reservar mesa
                </button>
                <button
                  type="button"
                  onClick={() => {
                    go();
                    openCart();
                  }}
                  className="btn border-2 border-cream/80 !py-4 text-cream hover:bg-cream hover:text-terracota-dark"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden />
                  Pedir por WhatsApp
                </button>
                <PedidosYaLink variant="light" className="!py-4" />
              </div>

              <div className="relative mt-auto pt-10">
                <div className="flex gap-3">
                  {[
                    { href: site.instagram.url, label: "Instagram", Icon: Instagram },
                    { href: site.facebook, label: "Facebook", Icon: Facebook },
                    { href: waLink(defaultGreeting), label: "WhatsApp", Icon: MessageCircle },
                  ].map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} de GourBar`}
                      className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 transition hover:bg-cream hover:text-terracota-dark"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
                <p className="mt-5 text-xs leading-relaxed text-cream/70">
                  {addressLine}
                  <br />
                  {site.hours
                    .filter((h) => h.time !== "Cerrado")
                    .map((h) => `${h.days}: ${h.time}`)
                    .join(" · ")}
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
