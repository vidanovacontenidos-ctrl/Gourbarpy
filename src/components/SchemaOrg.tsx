import { site } from "@/lib/site";
import { categories, menu } from "@/lib/menu";

/** Datos estructurados Schema.org tipo Restaurant (con menú y horarios). */
export function SchemaOrg() {
  const dayMap: Record<string, string> = {
    Mo: "https://schema.org/Monday",
    Tu: "https://schema.org/Tuesday",
    We: "https://schema.org/Wednesday",
    Th: "https://schema.org/Thursday",
    Fr: "https://schema.org/Friday",
    Sa: "https://schema.org/Saturday",
    Su: "https://schema.org/Sunday",
  };

  const openingHoursSpecification = site.hours
    .filter((h) => h.schema.length > 0)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schema.map((d) => dayMap[d]),
      opens: h.opens,
      closes: h.closes,
    }));

  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${site.url}/#restaurant`,
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    image: [`${site.url}/og-image.jpg`, `${site.url}/images/terraza.webp`, `${site.url}/images/burger-doble-mesa.webp`],
    logo: `${site.url}/images/logo-gourbar.png`,
    telephone: site.phone,
    email: site.email,
    servesCuisine: site.cuisine,
    currenciesAccepted: "PYG",
    paymentAccepted: "Efectivo, Tarjeta de débito, Tarjeta de crédito, Transferencia",
    acceptsReservations: true,
    hasDeliveryMethod: "https://schema.org/OnSitePickup",
    address: {
      "@type": "PostalAddress",
      ...(site.address.street ? { streetAddress: site.address.street } : {}),
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    openingHoursSpecification,
    sameAs: [site.instagram.url, site.facebook, site.pedidosYa],
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `https://wa.me/${site.whatsapp}`,
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
      result: { "@type": "FoodEstablishmentReservation", name: "Reserva de mesa" },
    },
    hasMenu: {
      "@type": "Menu",
      name: `Carta ${site.name}`,
      inLanguage: "es",
      hasMenuSection: categories.map((c) => ({
        "@type": "MenuSection",
        name: c.label,
        hasMenuItem: menu
          .filter((i) => i.category === c.id)
          .map((i) => ({
            "@type": "MenuItem",
            name: i.name,
            ...(i.description ? { description: i.description } : {}),
            ...(i.image ? { image: `${site.url}${i.image}` } : {}),
            ...(typeof i.price === "number"
              ? { offers: { "@type": "Offer", price: i.price, priceCurrency: "PYG" } }
              : {}),
          })),
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
