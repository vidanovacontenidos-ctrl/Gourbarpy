import { ArrowUpRight, Bike } from "lucide-react";
import { site } from "@/lib/site";

interface Props {
  variant?: "solid" | "outline" | "light";
  className?: string;
  label?: string;
}

/** Botón a la tienda oficial de GourBar en PedidosYa (se abre en la app o en el navegador). */
export function PedidosYaLink({ variant = "outline", className = "", label = "Pedir en PedidosYa" }: Props) {
  if (!site.pedidosYa) return null;
  const styles = {
    solid: "bg-[#EA004B] text-white hover:bg-[#c8003f]",
    outline: "border border-cream/25 text-cream hover:border-[#EA004B] hover:bg-[#EA004B]",
    light: "border-2 border-cream/80 text-cream hover:bg-cream hover:text-[#EA004B]",
  }[variant];
  return (
    <a
      href={site.pedidosYa}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${styles} ${className}`}
      aria-label={`${label} (se abre en otra pestaña)`}
    >
      <Bike className="h-4 w-4" aria-hidden />
      {label}
      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden />
    </a>
  );
}
