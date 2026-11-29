/**
 * ============================================================
 *  CONFIGURACIÓN CENTRAL DE GOURBAR
 *  Editá este archivo para cambiar teléfono, dirección, horarios,
 *  redes y dominio. Todo el sitio toma los datos desde acá.
 * ============================================================
 */

export const site = {
  name: "GourBar",
  tagline: "Cocina de fuego lento con alma de familia",
  description:
    "GourBar, gastrobar en Paraguay: hamburguesas de entrecostilla y lomo, pizzas, picadas para compartir, paninis, calzones y más. Cocina de fuego lento con alma de familia. Reservas y pedidos por WhatsApp.",
  // Dominio final (sin barra al final). Se usa en SEO, sitemap y OpenGraph.
  url: "https://gourbar.com.py",
  locale: "es_PY",

  // WhatsApp Business: formato internacional SIN "+", espacios ni guiones.
  // Ej.: Paraguay (595) + 981 123 456 => "595981123456"
  whatsapp: "595983574477",
  whatsappDisplay: "+595 983 574 477",
  phone: "+595983574477",
  email: "hola@gourbar.com.py",

  // Tienda oficial en PedidosYa
  pedidosYa: "https://www.pedidosya.com.py/restaurantes/villa-elisa/gourbar---villa-elisa-menu",

  instagram: {
    handle: "gourbarparaguay",
    url: "https://www.instagram.com/gourbarparaguay/",
  },
  facebook: "https://www.facebook.com/gourbarparaguay", // verificar

  address: {
    street: "", // completar con la dirección exacta
    city: "Villa Elisa",
    region: "Departamento Central",
    postalCode: "",
    country: "PY",
    countryName: "Paraguay",
  },
  geo: { lat: -25.3676, lng: -57.5927 }, // aprox. Villa Elisa: ajustar
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=GourBar+Villa+Elisa+Paraguay",
  mapsEmbed: "https://www.google.com/maps?q=GourBar+Villa+Elisa+Paraguay&output=embed",

  hours: [
    { days: "Martes a Jueves", time: "18:30 – 23:30", schema: ["Tu", "We", "Th"], opens: "18:30", closes: "23:30" },
    { days: "Viernes y Sábado", time: "18:30 – 01:00", schema: ["Fr", "Sa"], opens: "18:30", closes: "01:00" },
    { days: "Domingo", time: "11:30 – 15:30 · 19:00 – 23:00", schema: ["Su"], opens: "11:30", closes: "23:00" },
    { days: "Lunes", time: "Cerrado", schema: [], opens: "", closes: "" },
  ],

  // Texto de delivery que se muestra en la carta y en el pedido.
  deliveryNote: "Delivery o retiro en el local. Consultá zonas y costo de envío por WhatsApp.",

  cuisine: ["Gastrobar", "Hamburguesas", "Pizzas", "Picadas", "Paraguaya"],

  // Tipografía: "esencial" | "brasa" | "fogon" | "ahumado" | "sobremesa" (ver src/lib/typography.ts)
  defaultType: "esencial",
  // Muestra el selector "Aa" para comparar tipografías. Poné false al publicar.
  showTypePicker: false,

  credit: "Sitio creado por VDNconsulting by Cesar Notario · v1.0",
} as const;

export type Site = typeof site;

/** Dirección en una línea (omite la calle si todavía no está cargada). */
export const addressLine = [site.address.street, site.address.city, site.address.countryName]
  .filter(Boolean)
  .join(", ");
