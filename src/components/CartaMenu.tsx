"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { categories, type CategoryId } from "@/lib/menu";
import { useApp } from "./providers/AppProvider";
import { DishCompact } from "./DishCompact";

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/**
 * Carta para el QR de mesa: una sola lista con todas las categorías,
 * pestañas fijas que siguen el scroll y buscador. Pensada primero para el celular.
 */
export function CartaMenu({ viewOnly = false }: { viewOnly?: boolean } = {}) {
  const { menuLive: menuWithPrices } = useApp();
  const [active, setActive] = useState<CategoryId>(categories[0].id);
  const [query, setQuery] = useState("");
  const chipsRef = useRef<HTMLDivElement>(null);
  const lock = useRef(false);

  const q = norm(query.trim());
  const results = useMemo(
    () =>
      q
        ? menuWithPrices.filter((i) => norm(`${i.name} ${i.description ?? ""}`).includes(q))
        : [],
    [q, menuWithPrices],
  );

  // Llegando desde la página principal con #cat-… : ir directo a esa sección
  useEffect(() => {
    const id = window.location.hash.replace("#cat-", "");
    if (id && categories.some((c) => c.id === id)) {
      window.setTimeout(() => goTo(id as CategoryId), 250);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pestaña activa según la sección visible
  useEffect(() => {
    if (q) return;
    const els = categories
      .map((c) => document.getElementById(`cat-${c.id}`))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        if (lock.current) return;
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id.replace("cat-", "") as CategoryId);
      },
      { rootMargin: "-140px 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [q]);

  // Centrar la pestaña activa en la barra
  useEffect(() => {
    const bar = chipsRef.current;
    const chip = bar?.querySelector<HTMLElement>(`[data-cat="${active}"]`);
    if (bar && chip) bar.scrollTo({ left: chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const goTo = (id: CategoryId) => {
    setQuery("");
    setActive(id);
    lock.current = true;
    requestAnimationFrame(() => {
      document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => (lock.current = false), 900);
    });
  };

  return (
    <section aria-labelledby="carta-title" className="relative pb-32">
      <div className="container pt-6">
        <h1 id="carta-title" className="display text-4xl text-cream sm:text-5xl">
          La carta
        </h1>
        <p className="mt-1 text-sm text-cream/55">{viewOnly ? "Precios en Guaraníes · Para pedir, llamá a tu mozo/a" : "Precios en Guaraníes · Imágenes referenciales"}</p>

        <label className="relative mt-5 block">
          <span className="sr-only">Buscar un plato</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/40" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar: pizza, papas, pollo…"
            className="w-full rounded-full border border-cream/15 bg-cream/[0.04] py-3 pl-11 pr-11 text-base text-cream placeholder:text-cream/35 focus:border-terracota focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-cream/60 hover:text-cream"
              aria-label="Borrar búsqueda"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      {/* Pestañas fijas */}
      {!q && (
        <nav
          aria-label="Categorías"
          className="sticky top-16 z-30 mt-5 border-b border-cream/10 bg-[#0f0d0c]/95 backdrop-blur-md"
        >
          <div ref={chipsRef} className="no-scrollbar container flex gap-2 overflow-x-auto py-3">
            {categories.map((c) => {
              const on = active === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  data-cat={c.id}
                  onClick={() => goTo(c.id)}
                  aria-current={on ? "true" : undefined}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    on ? "bg-terracota text-cream" : "bg-cream/[0.06] text-cream/70 hover:text-cream"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      <div className="container mt-6">
        {q ? (
          <div>
            <p className="mb-4 text-sm text-cream/55" aria-live="polite">
              {results.length === 0
                ? `No encontramos "${query}". Probá con otra palabra.`
                : `${results.length} ${results.length === 1 ? "resultado" : "resultados"}`}
            </p>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {results.map((item) => (
                <DishCompact key={item.id} item={item} viewOnly={viewOnly} />
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            {categories.map((c) => {
              const items = menuWithPrices.filter((i) => i.category === c.id);
              if (!items.length) return null;
              return (
                <section key={c.id} id={`cat-${c.id}`} className="scroll-mt-[136px]" aria-labelledby={`h-${c.id}`}>
                  <h2 id={`h-${c.id}`} className="mb-4 flex items-baseline gap-3">
                    <span className="display text-2xl text-cream sm:text-3xl">{c.label}</span>
                    <span className="text-xs text-cream/40">{items.length}</span>
                  </h2>
                  {(c.id === "pizzas" || c.id === "calzones") && (
                    <p className="-mt-2 mb-4 text-xs italic text-terracota-light">Con salsa de tomate y queso mozzarella.</p>
                  )}
                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {items.map((item) => (
                      <DishCompact key={item.id} item={item} viewOnly={viewOnly} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
