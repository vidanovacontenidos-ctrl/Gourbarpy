/**
 * Precios en vivo desde Google Sheets.
 *
 * El local edita la planilla "GourBar — Precios" (columnas: ID, Categoría, Plato,
 * Precio, Disponible) y la publica como CSV (Archivo › Compartir › Publicar en la web).
 * La carta lee ese CSV al abrirse. Si falla, usa los precios de `menu.ts`.
 */
import type { MenuItem } from "./menu";

export interface LiveEntry {
  price?: number;
  available: boolean;
}
export type LiveMap = Record<string, LiveEntry>;

const CACHE_KEY = "gourbar-live-prices-v1";

/** CSV simple con soporte de comillas. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();

export function parseLivePrices(csv: string): LiveMap {
  const rows = parseCsv(csv).filter((r) => r.some((c) => c.trim()));
  if (rows.length < 2) return {};
  const head = rows[0].map(norm);
  const iId = head.findIndex((h) => h.startsWith("id"));
  const iPrice = head.findIndex((h) => h.startsWith("precio"));
  const iAvail = head.findIndex((h) => h.startsWith("disponible"));
  if (iId < 0) return {};
  const out: LiveMap = {};
  for (const r of rows.slice(1)) {
    const id = (r[iId] ?? "").trim();
    if (!id) continue;
    const digits = iPrice >= 0 ? (r[iPrice] ?? "").replace(/[^\d]/g, "") : "";
    const price = digits ? Number(digits) : undefined;
    const a = iAvail >= 0 ? norm(r[iAvail] ?? "") : "si";
    const available = !["no", "agotado", "0", "false", "x"].includes(a);
    out[id] = { price: price && price > 0 ? price : undefined, available };
  }
  return out;
}

export function readCachedLive(): LiveMap {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as LiveMap) : {};
  } catch {
    return {};
  }
}

export async function fetchLivePrices(url: string): Promise<LiveMap> {
  const ctrl = new AbortController();
  const t = window.setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(`${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`, {
      signal: ctrl.signal,
      cache: "no-store",
    });
    if (!res.ok) throw new Error(String(res.status));
    const map = parseLivePrices(await res.text());
    if (Object.keys(map).length) {
      try {
        window.localStorage.setItem(CACHE_KEY, JSON.stringify(map));
      } catch {
        /* sin almacenamiento: no pasa nada */
      }
    }
    return map;
  } finally {
    window.clearTimeout(t);
  }
}

/** Aplica los datos de la planilla sobre la carta base. */
export function applyLive(items: MenuItem[], live: LiveMap): MenuItem[] {
  return items.map((i) => {
    const l = live[i.id];
    if (!l) return i;
    return { ...i, price: l.price ?? i.price, soldOut: !l.available };
  });
}
