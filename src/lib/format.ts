/**
 * Formatea un monto en Guaraníes con separador de miles paraguayo (punto).
 * formatGs(85000) => "Gs. 85.000"
 */
export function formatGs(value: number): string {
  const rounded = Math.round(value);
  const withDots = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Gs. ${withDots}`;
}

/** Precio formateado o "Consultá precio" si el plato no tiene precio publicado. */
export function priceLabel(value?: number): string {
  return typeof value === "number" ? formatGs(value) : "Consultá precio";
}

/** Devuelve la fecha de hoy en formato YYYY-MM-DD (hora local) para inputs type="date". */
export function todayISO(): string {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

/** Convierte "2026-12-24" a "jueves 24/12/2026". */
export function humanDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const weekday = date.toLocaleDateString("es-PY", { weekday: "long" });
  return `${weekday} ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
}
