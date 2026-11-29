"use client";

import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { defaultGreeting, waLink } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { PedidosYaLink } from "./PedidosYaLink";

export function Location() {
  const { address } = site;

  return (
    <section id="ubicacion" className="section relative bg-[#0f0d0c]" aria-labelledby="ubicacion-title">
      <div className="container grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <Reveal>
          <h2 id="ubicacion-title">
            <span className="eyebrow">Visitanos</span>
            <span className="display mt-5 block text-6xl text-cream md:text-7xl">Te esperamos</span>
            <span className="accent block text-4xl text-terracota-light md:text-5xl">con la mesa lista.</span>
          </h2>

          <div className="mt-10 space-y-6">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-terracota-light" aria-hidden />
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-cream/50">Dirección</h3>
                <p className="mt-1 text-lg">{address.street || address.city}</p>
                <p className="text-cream/50">
                  {address.street ? `${address.city}, ` : ""}
                  {address.region}, {address.countryName}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-terracota-light" aria-hidden />
              <div className="w-full">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-cream/50">Horarios</h3>
                <dl className="mt-2 divide-y divide-cream/10">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex flex-wrap justify-between gap-x-4 py-2 text-sm">
                      <dt className="font-medium">{h.days}</dt>
                      <dd className={h.time === "Cerrado" ? "text-cream/50" : ""}>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-terracota-light" aria-hidden />
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-cream/50">Contacto</h3>
                <a href={`tel:${site.phone}`} className="mt-1 block text-lg hover:text-terracota-light">
                  {site.whatsappDisplay}
                </a>
                <a href={`mailto:${site.email}`} className="text-cream/50 hover:text-terracota-light">
                  {site.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col flex-wrap gap-3 sm:flex-row">
            <a
              href={waLink(defaultGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-[#25D366] text-white hover:bg-[#1ebe5a]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Escribinos por WhatsApp
            </a>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
              <Navigation className="h-4 w-4" aria-hidden />
              Cómo llegar
            </a>
            <PedidosYaLink />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative h-full min-h-[380px] overflow-hidden rounded-[2rem] border border-cream/10">
            <iframe
              title={`Mapa de ubicación de ${site.name}`}
              src={site.mapsEmbed}
              className="absolute inset-0 h-full w-full grayscale invert-[0.9] hue-rotate-180 contrast-[0.9]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
