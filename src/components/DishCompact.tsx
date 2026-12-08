"use client";

import Image from "next/image";
import type { MenuItem } from "@/lib/menu";
import { priceLabel } from "@/lib/format";
import { AddControl } from "./MenuSection";

/** Tarjeta compacta de plato (estilo app de delivery): texto a la izquierda, foto a la derecha. */
export function DishCompact({ item, showPrice = true, viewOnly = false }: { item: MenuItem; showPrice?: boolean; viewOnly?: boolean }) {
  const img = item.cutout ?? item.image;
  return (
    <article className={`flex gap-3 rounded-2xl border border-cream/10 bg-cream/[0.03] p-3 sm:p-4 ${item.soldOut ? "opacity-60" : ""}`}>
      <div className="flex min-w-0 flex-1 flex-col">
        {item.tags?.[0] && (
          <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-terracota-light">
            {item.tags[0]}
          </span>
        )}
        <h3 className="display text-[1.15rem] leading-tight text-cream sm:text-xl">{item.name}</h3>
        {item.description && (
          <p className={`mt-1 text-[13px] leading-snug text-cream/55 ${viewOnly ? "" : "line-clamp-2"}`}>{item.description}</p>
        )}
        {item.serves && <p className="mt-1 text-xs font-semibold text-olive-light">Para {item.serves}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          {showPrice && typeof item.price === "number" ? (
            <span className="display whitespace-nowrap text-base text-terracota-light sm:text-lg">
              {priceLabel(item.price)}
              {item.unit ? <span className="ml-1 font-sans text-xs text-cream/50">{item.unit}</span> : null}
            </span>
          ) : null}
          {item.soldOut ? (
            <span className="rounded-full border border-cream/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-cream/70">
              Agotado hoy
            </span>
          ) : viewOnly ? null : (
            <AddControl item={item} compact />
          )}
        </div>
      </div>
      {img && (
        <div className="relative h-[108px] w-[108px] shrink-0 self-center sm:h-[128px] sm:w-[128px]">
          <Image
            src={img}
            alt={item.name}
            fill
            sizes="128px"
            className={`object-contain drop-shadow-[0_12px_14px_rgba(0,0,0,0.6)] ${item.soldOut ? "grayscale" : ""}`}
          />
        </div>
      )}
    </article>
  );
}
