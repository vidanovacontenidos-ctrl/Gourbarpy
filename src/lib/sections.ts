/** Secciones navegables del recorrido (orden = orden en la página). */
export const sections = [
  { id: "inicio", label: "Inicio" },
  { id: "ritual", label: "La cocina" },
  { id: "firma", label: "Firma" },
  { id: "menu", label: "La carta" },
  { id: "experiencia", label: "Experiencia" },
  { id: "instagram", label: "Instagram" },
  { id: "ubicacion", label: "Ubicación" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
