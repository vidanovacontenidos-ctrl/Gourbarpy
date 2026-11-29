/**
 * ============================================================
 *  FEED DE INSTAGRAM (curado manualmente) — @gourbarparaguay
 *  Reemplazá `href` por el enlace real de cada post destacado
 *  (ej.: https://www.instagram.com/p/XXXXXXXX/). Mientras tanto,
 *  todos apuntan al perfil oficial.
 * ============================================================
 */
import { site } from "./site";

export interface InstaPost {
  id: string;
  image: string;
  alt: string;
  caption: string;
  href: string;
}

export const instaPosts: InstaPost[] = [
  {
    id: "post-burger",
    image: "/images/burger-doble-mesa.webp",
    alt: "Hamburguesa GourBar de doble piso con cheddar y bacon",
    caption: "Hamburguesa GourBar: doble piso de entrecostilla y lomo. ¿Quién se anima?",
    href: site.instagram.url,
  },
  {
    id: "post-papas",
    image: "/images/papas-rusticas.webp",
    alt: "Papas con salsa cheddar",
    caption: "Papas con salsa cheddar para arrancar la previa.",
    href: site.instagram.url,
  },
  {
    id: "post-especial",
    image: "/images/burger-completa.webp",
    alt: "Hamburguesa especial con huevo, bacon y cheddar",
    caption: "La especial: con huevo, bacon y cheddar.",
    href: site.instagram.url,
  },
  {
    id: "post-lomito",
    image: "/images/lomito-completo.webp",
    alt: "Sándwich de lomito completo",
    caption: "Lomito completo, como corresponde.",
    href: site.instagram.url,
  },
  {
    id: "post-paraguayita",
    image: "/images/picada-gourbar-mesa.webp",
    alt: "Picada Paraguayita para compartir",
    caption: "Paraguayita para compartir. ¿Con quién venís?",
    href: site.instagram.url,
  },
  {
    id: "post-pizza",
    image: "/images/pizza-mitad-mesa.webp",
    alt: "Pizza mitad y mitad sobre tabla de madera",
    caption: "Mitad y mitad: para que nadie discuta.",
    href: site.instagram.url,
  },
  {
    id: "post-vacio",
    image: "/images/ciabatta-carne.webp",
    alt: "Panini desmenuzado de vacío con mozzarella",
    caption: "Panini desmenuzado de vacío.",
    href: site.instagram.url,
  },
  {
    id: "post-caesar",
    image: "/images/ensalada-cesar.webp",
    alt: "Ensalada Caesar con pollo",
    caption: "Ensalada Caesar, para los que piden algo liviano.",
    href: site.instagram.url,
  },
];
