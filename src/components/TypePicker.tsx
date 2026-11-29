"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Link2, Type, X } from "lucide-react";
import { site } from "@/lib/site";
import {
  TYPE_QUERY_PARAM,
  TYPE_STORAGE_KEY,
  typeOptions,
  type TypeId,
} from "@/lib/typography";

/**
 * Selector flotante para comparar los 4 sistemas tipográficos en vivo.
 * Se oculta con `showTypePicker: false` en site.ts.
 */
export function TypePicker() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<TypeId>(site.defaultType as TypeId);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const attr = document.documentElement.getAttribute("data-type") as TypeId | null;
    if (attr) setCurrent(attr);
  }, []);

  if (!site.showTypePicker) return null;

  const choose = (id: TypeId) => {
    setCurrent(id);
    document.documentElement.setAttribute("data-type", id);
    try {
      window.localStorage.setItem(TYPE_STORAGE_KEY, id);
    } catch {
      /* sin almacenamiento: el cambio vale para esta visita */
    }
    const url = new URL(window.location.href);
    url.searchParams.set(TYPE_QUERY_PARAM, id);
    window.history.replaceState(null, "", url.toString());
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* portapapeles no disponible */
    }
  };

  return (
    <div className="fixed bottom-24 left-4 z-40 md:bottom-6 md:left-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="mb-3 w-[min(92vw,380px)] overflow-hidden rounded-3xl border border-cream/10 bg-[#120f0e]/95 shadow-2xl backdrop-blur-xl"
            role="dialog"
            aria-label="Elegir tipografía"
          >
            <div className="flex items-center justify-between border-b border-cream/10 px-5 py-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-terracota-light">
                  Vista previa
                </p>
                <p className="font-sans text-sm font-semibold text-cream">Sistema tipográfico</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full text-cream/70 hover:bg-cream/10"
                aria-label="Cerrar selector"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="max-h-[60vh] space-y-2 overflow-y-auto p-3">
              {typeOptions.map((opt) => {
                const selected = opt.id === current;
                return (
                  <li key={opt.id}>
                    <button
                      type="button"
                      onClick={() => choose(opt.id)}
                      data-type={opt.id}
                      aria-pressed={selected}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        selected
                          ? "border-terracota-light/70 bg-terracota/15"
                          : "border-cream/10 hover:border-cream/30 hover:bg-cream/5"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="display text-[2rem] text-cream">
                          {opt.name} <span className="accent text-terracota-light">gourmet</span>
                        </p>
                        {selected && (
                          <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-terracota-light text-charcoal">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>
                      <p className="mt-2 font-sans text-xs leading-relaxed text-cream/65">{opt.mood}</p>
                      <p className="mt-2 font-sans text-[10px] uppercase tracking-wider text-cream/40">
                        {opt.fonts}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-cream/10 p-3">
              <button
                type="button"
                onClick={copyLink}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-cream/5 py-2.5 font-sans text-xs font-semibold text-cream/80 transition hover:bg-cream/10"
              >
                {copied ? <Check className="h-4 w-4 text-olive-light" /> : <Link2 className="h-4 w-4" />}
                {copied ? "Enlace copiado" : "Copiar enlace con esta opción"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-cream/15 bg-[#120f0e]/90 py-2.5 pl-3 pr-4 text-cream shadow-2xl backdrop-blur-xl transition hover:border-terracota-light/60"
        aria-expanded={open}
        aria-label="Cambiar tipografía"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-terracota">
          <Type className="h-4 w-4" aria-hidden />
        </span>
        <span className="font-sans text-xs font-semibold">
          Tipografía: {typeOptions.find((o) => o.id === current)?.name}
        </span>
      </button>
    </div>
  );
}
