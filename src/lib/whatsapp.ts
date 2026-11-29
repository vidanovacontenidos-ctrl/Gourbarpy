import { site } from "./site";

/** Construye un enlace wa.me con el mensaje pre-llenado y codificado. */
export function waLink(message: string, phone: string = site.whatsapp): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/** Abre WhatsApp en una pestaña nueva (o en la app, en celulares). */
export function openWhatsApp(message: string): void {
  if (typeof window === "undefined") return;
  window.open(waLink(message), "_blank", "noopener,noreferrer");
}

export const defaultGreeting =
  "¡Hola GourBar! Quisiera hacer una consulta.";
