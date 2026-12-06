"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getItem, menuWithPrices, type MenuItem } from "@/lib/menu";
import { usePathname } from "next/navigation";
import { applyLive, fetchLivePrices, readCachedLive, type LiveMap } from "@/lib/livePrices";
import { site } from "@/lib/site";

export interface CartLine {
  id: string;
  qty: number;
}

export interface CartEntry extends CartLine {
  item: MenuItem;
  subtotal: number;
}

interface AppContextValue {
  lines: CartLine[];
  entries: CartEntry[];
  count: number;
  total: number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  reservationOpen: boolean;
  openReservation: () => void;
  closeReservation: () => void;
  lastAdded: string | null;
  /** Carta con precios y disponibilidad en vivo (planilla de Google Sheets). */
  menuLive: MenuItem[];
}

const AppContext = createContext<AppContextValue | null>(null);
const STORAGE_KEY = "gourbar-cart-v2";
/** El pedido guardado vence a las 3 horas: así no aparecen cantidades de otra visita. */
const MAX_AGE_MS = 3 * 60 * 60 * 1000;

function readStorage(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const saved = JSON.parse(raw) as { at?: number; lines?: CartLine[] };
    if (!saved.at || Date.now() - saved.at > MAX_AGE_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return [];
    }
    const parsed = saved.lines;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((l) => typeof l.id === "string" && l.qty > 0 && getItem(l.id));
  } catch {
    return [];
  }
}

function writeStorage(lines: CartLine[]): void {
  try {
    if (lines.length === 0) window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ at: Date.now(), lines }));
  } catch {
    /* almacenamiento no disponible: el carrito funciona igual en memoria */
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  useEffect(() => {
    setLines(readStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeStorage(lines);
  }, [lines, hydrated]);

  // Bloquea el scroll del body cuando hay un panel abierto
  useEffect(() => {
    const locked = cartOpen || reservationOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, reservationOpen]);

  // Cerrar con tecla Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setReservationOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!lastAdded) return;
    const t = window.setTimeout(() => setLastAdded(null), 1800);
    return () => window.clearTimeout(t);
  }, [lastAdded]);

  const add = useCallback((id: string, qty = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.id === id);
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l));
      return [...prev, { id, qty }];
    });
    setLastAdded(id);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty } : l)),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const pathname = usePathname();
  const withPrices = (pathname ?? "").includes("/carta");

  // Precios en vivo: primero lo guardado, después la planilla actualizada.
  const [live, setLive] = useState<LiveMap>({});
  useEffect(() => {
    if (!site.pricesSheetCsv) return;
    setLive(readCachedLive());
    const load = () =>
      fetchLivePrices(site.pricesSheetCsv)
        .then((m) => {
          if (Object.keys(m).length) setLive(m);
        })
        .catch(() => {});
    load();
    // Vuelve a leer la planilla al volver a la pestaña y cada 2 minutos,
    // así los cambios aparecen sin tener que recargar la página.
    const onVisible = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", onVisible);
    const timer = window.setInterval(load, 120_000);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.clearInterval(timer);
    };
  }, []);
  const menuLive = useMemo(() => applyLive(menuWithPrices, live), [live]);

  const entries = useMemo<CartEntry[]>(
    () =>
      lines.flatMap((l) => {
        const item = withPrices ? menuLive.find((m) => m.id === l.id) : getItem(l.id);
        return item ? [{ ...l, item, subtotal: (item.price ?? 0) * l.qty }] : [];
      }),
    [lines, withPrices, menuLive],
  );

  const count = useMemo(() => entries.reduce((acc, e) => acc + e.qty, 0), [entries]);
  const total = useMemo(() => entries.reduce((acc, e) => acc + e.subtotal, 0), [entries]);

  const value: AppContextValue = {
    lines,
    entries,
    count,
    total,
    add,
    setQty,
    remove,
    clear,
    cartOpen,
    openCart: () => {
      setReservationOpen(false);
      setCartOpen(true);
    },
    closeCart: () => setCartOpen(false),
    reservationOpen,
    openReservation: () => {
      setCartOpen(false);
      setReservationOpen(true);
    },
    closeReservation: () => setReservationOpen(false),
    lastAdded,
    menuLive,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp debe usarse dentro de <AppProvider>");
  return ctx;
}
