/**
 * ============================================================
 *  SISTEMAS TIPOGRÁFICOS DE GOURBAR
 *  Cada opción define 3 roles:
 *   - display: titulares gigantes en mayúsculas (estilo cartel de parrilla)
 *   - serif:   acentos en itálica (el toque gourmet)
 *   - sans:    textos de lectura, precios y botones
 *  Las variables CSS de cada opción están en globals.css ([data-type="..."]).
 *  Para fijar una opción en producción: cambiá `defaultType` y poné
 *  `showTypePicker: false` en src/lib/site.ts.
 * ============================================================
 */

export type TypeId = "esencial" | "brasa" | "fogon" | "ahumado" | "sobremesa";

export interface TypeOption {
  id: TypeId;
  name: string;
  fonts: string;
  mood: string;
}

export const typeOptions: TypeOption[] = [
  {
    id: "esencial",
    name: "Esencial",
    fonts: "Inter Tight · Inter",
    mood: "Minimalista y directo, estilo cadena moderna: una sola familia sans, títulos apretados en minúscula, sin adornos.",
  },
  {
    id: "brasa",
    name: "Brasa",
    fonts: "Oswald · Playfair Display · Plus Jakarta Sans",
    mood: "Cartel de parrilla clásico con acento editorial. Equilibrado y muy legible.",
  },
  {
    id: "fogon",
    name: "Fogón",
    fonts: "Anton · Fraunces · Manrope",
    mood: "Impacto máximo: titulares pesados tipo póster y una serif cálida con curvas.",
  },
  {
    id: "ahumado",
    name: "Ahumado",
    fonts: "Big Shoulders Display · Instrument Serif · DM Sans",
    mood: "Industrial y urbano, de bodegón moderno. Elegante y con mucho aire.",
  },
  {
    id: "sobremesa",
    name: "Sobremesa",
    fonts: "Bricolage Grotesque · Cormorant Garamond · Outfit",
    mood: "Contemporáneo y artesanal, con personalidad. Más fine dining familiar.",
  },
];

export const TYPE_STORAGE_KEY = "gourbar-type";
export const TYPE_QUERY_PARAM = "tipo";
