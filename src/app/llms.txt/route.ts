import { categories, menuWithPrices } from "@/lib/menu";
import { addressLine, site } from "@/lib/site";
import { formatGs } from "@/lib/format";

export const dynamic = "force-static";

/** /llms.txt: resumen en texto plano para asistentes de IA y buscadores. Se genera desde la carta. */
export function GET() {
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> Gastrobar en ${site.address.city}, Paraguay. ${site.tagline}.`,
    "",
    `- Dirección: ${addressLine}`,
    `- WhatsApp y pedidos: ${site.whatsappDisplay} (https://wa.me/${site.whatsapp})`,
    `- Delivery: también en PedidosYa (${site.pedidosYa})`,
    `- Instagram: ${site.instagram.url}`,
    `- Carta completa con precios: ${site.url}/carta/`,
    "",
    "## Carta (precios en guaraníes)",
  ];
  for (const c of categories) {
    const items = menuWithPrices.filter((i) => i.category === c.id);
    if (!items.length) continue;
    lines.push("", `### ${c.label}`);
    for (const i of items) {
      const price = typeof i.price === "number" ? ` — ${formatGs(i.price)}${i.unit ? ` ${i.unit}` : ""}` : "";
      lines.push(`- ${i.name}${price}${i.description ? `: ${i.description}` : ""}`);
    }
  }
  lines.push("", "## Cómo pedir", "", "- Por WhatsApp desde la web (delivery, retiro o en la mesa).", "- Por PedidosYa.", "- En el local, escaneando el QR de la mesa.", "");
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
