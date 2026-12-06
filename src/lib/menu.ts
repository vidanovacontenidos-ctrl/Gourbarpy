/**
 * ============================================================
 *  CARTA DE GOURBAR (fuente: carta oficial actualizada, noviembre de 2026)
 *
 *  - `price` es OPCIONAL. Por pedido del restaurante la carta se publica
 *    sin precios: si un plato no tiene `price`, el sitio muestra
 *    "Consultá precio" y el pedido por WhatsApp sale sin totales.
 *    Para mostrar precios, agregá `price: 85000` (Guaraníes, sin puntos).
 *  - `image`: foto ambientada (referencial). `cutout`: versión sin fondo.
 * ============================================================
 */

export type CategoryId =
  | "hamburguesas"
  | "pizzas"
  | "picadas"
  | "paninis"
  | "calzones"
  | "saludable"
  | "papas"
  | "postres";

export interface Category {
  id: CategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price?: number;
  category: CategoryId;
  image?: string;
  cutout?: string;
  tags?: string[];
  featured?: boolean;
  serves?: string;
  onRequest?: boolean;
  /** Unidad del precio, ej. "c/u" */
  unit?: string;
  /** Agotado hoy (lo marca la planilla de precios) */
  soldOut?: boolean;
}

export const categories: Category[] = [
  { id: "hamburguesas", label: "Hamburguesas" },
  { id: "pizzas", label: "Pizzas" },
  { id: "picadas", label: "Picadas" },
  { id: "paninis", label: "Paninis" },
  { id: "calzones", label: "Calzones" },
  { id: "saludable", label: "Comida saludable" },
  { id: "papas", label: "Papas fritas" },
  { id: "postres", label: "Postres" },
];

export const menu: MenuItem[] = [
  // ---------- HAMBURGUESAS ----------
  {
    id: "hamburguesa-gourbar",
    name: "Hamburguesa GourBar",
    description:
      "Doble piso de carne de entrecostilla y lomo, cebolla morada, bacon, salsa barbacoa, queso cheddar y pan artesanal.",
    category: "hamburguesas",
    image: "/images/burger-doble-mesa.webp",
    cutout: "/images/prod-burger.webp",
    tags: ["La de la casa"],
    featured: true,
  },
  {
    id: "hamburguesa-especial",
    name: "Hamburguesa especial",
    description:
      "Carne de entrecostilla y lomo, bacon, barbacoa, tomate, lechuga, huevo, queso cheddar y pan artesanal.",
    category: "hamburguesas",
    image: "/images/burger-completa.webp",
    cutout: "/images/dish-burger-especial.webp",
    tags: ["Con huevo"],
    featured: true,
  },
  {
    id: "hamburguesa-simple",
    name: "Hamburguesa simple",
    description: "Carne de entrecostilla y lomo, lechuga, tomate, jamón y queso mozzarella.",
    category: "hamburguesas", cutout: "/images/dish-hamburguesa-simple.webp",
  },
  {
    id: "lomito-completo",
    name: "Sándwich de lomito completo",
    description: "Carne, lechuga, tomate, jamón y queso, huevo y panceta.",
    category: "hamburguesas",
    image: "/images/lomito-completo.webp",
    cutout: "/images/dish-lomito.webp",
    tags: ["Clásico local"],
    featured: true,
  },

  // ---------- PIZZAS ----------
  { id: "pizza-margherita", name: "Margherita", description: "Salsa de tomate, queso mozzarella, albahaca fresca y tomate.", category: "pizzas", cutout: "/images/pizza-margherita.webp" },
  { id: "pizza-jamon-cocido", name: "Jamón cocido", description: "Salsa de tomate, queso mozzarella, jamón cocido y albahaca fresca.", category: "pizzas", cutout: "/images/pizza-jamon-cocido.webp" },
  {
    id: "pizza-pepperoni",
    name: "Pepperoni",
    description: "Salsa de tomate, queso mozzarella, pepperoni y albahaca fresca.",
    category: "pizzas",
    cutout: "/images/pizza-pepperoni.webp",
  },
  { id: "pizza-4-quesos", name: "4 quesos", description: "Salsa de tomate, queso mozzarella, queso azul, sardo y catupiry.", category: "pizzas", cutout: "/images/pizza-4-quesos.webp" },
  {
    id: "pizza-vegetariana",
    name: "Vegetariana",
    description: "Salsa de tomate, queso mozzarella, champiñones, aceitunas negras, cebollas y albahaca fresca.",
    category: "pizzas", cutout: "/images/pizza-vegetariana.webp",
    tags: ["Veggie"],
  },
  { id: "pizza-panceta-cebolla", name: "Panceta y cebolla", description: "Salsa de tomate, queso mozzarella, panceta, cebollas y albahaca fresca.", category: "pizzas", cutout: "/images/pizza-panceta-cebolla.webp" },
  { id: "pizza-jamon-crudo-rucula", name: "Jamón crudo y rúcula", description: "Salsa de tomate, queso mozzarella, jamón crudo, rúcula y parmesano.", category: "pizzas", cutout: "/images/pizza-jamon-crudo-rucula.webp" },
  {
    id: "pizza-pollo-catupiry",
    name: "Pollo y catupiry",
    description: "Salsa de tomate, queso mozzarella, pollo, catupiry y albahaca fresca.",
    category: "pizzas",
    cutout: "/images/pizza-pollo-catupiry.webp",
  },
  { id: "pizza-champinones", name: "Champiñones", description: "Salsa de tomate, queso mozzarella, champiñones y albahaca fresca.", category: "pizzas", cutout: "/images/pizza-champinones.webp", tags: ["Veggie"] },
  { id: "pizza-palmitos", name: "Palmitos", description: "Salsa de tomate, queso mozzarella y palmitos.", category: "pizzas", cutout: "/images/pizza-palmitos.webp", tags: ["Veggie"] },

  // ---------- PICADAS ----------
  {
    id: "empanadas-caseras",
    name: "Empanadas caseras",
    description: "Hechas en casa.",
    unit: "c/u",
    category: "picadas",
    image: "/images/empanadas-mesa.webp",
    cutout: "/images/dish-empanadas-caseras.webp",
    tags: ["Caseras"],
  },
  { id: "empanada-desmechado", name: "Empanada de desmechado", description: "Carne desmechada con queso cheddar, bien jugosa.", category: "picadas", cutout: "/images/prod-empanadas.webp", unit: "c/u" },
  {
    id: "picada-milanesitas",
    name: "Picada de milanesitas",
    description: "Milanesas de pollo, carne, jamón y queso, aceitunas, sopa y salsa de la casa.",
    category: "picadas",
    cutout: "/images/dish-milanesitas.webp",
  },
  {
    id: "picada-milanesitas-especial",
    name: "Picada de milanesitas especial",
    description: "Milanesas de pollo, carne, jamón y queso, aceitunas, papas fritas y salsa de la casa.",
    category: "picadas", cutout: "/images/dish-picada-milanesitas-especial.webp",
  },
  {
    id: "picana-al-ajo",
    name: "Picaña al ajo",
    description: "Picaña, sopa paraguaya y salsa de la casa.",
    category: "picadas", cutout: "/images/dish-picana-al-ajo.webp",
    serves: "2 personas",
  },
  {
    id: "paraguayita",
    name: "Paraguayita",
    description: "Marineritas, chorizo de Viena, sopa paraguaya, matambrito de cerdo, pollo en trozos y mandioca.",
    category: "picadas",
    image: "/images/picada-gourbar-mesa.webp",
    cutout: "/images/prod-picada.webp",
    tags: ["Sabor local"],
    featured: true,
  },
  {
    id: "picada-gourbar",
    name: "Picada GourBar",
    description: "Picaña al ajo, sopa paraguaya, croquetitas, milanesitas de pollo, aceitunas y papas rústicas.",
    category: "picadas", cutout: "/images/dish-picada-gourbar.webp",
    tags: ["La de la casa"],
  },
  {
    id: "marineritas-mandioca",
    name: "Marineritas con mandioca",
    description: "Marineritas doradas con mandioca, limón y salsa de la casa.",
    category: "picadas",
    cutout: "/images/dish-marineritas-mandioca.webp",
    tags: ["Para picar"],
  },

  // ---------- PANINIS ----------
  {
    id: "panini-pollo",
    name: "Panini de pollo",
    description: "Pan ciabatta, pollo, bacon, queso mozzarella, tomate y salsa lactonesa.",
    category: "paninis",
    image: "/images/panini-pollo.webp",
    cutout: "/images/dish-panini-pollo.webp",
  },
  {
    id: "panini-jamon-crudo",
    name: "Panini de jamón crudo",
    description: "Pan ciabatta, jamón crudo, queso mozzarella, tomate, albahaca fresca y pesto de albahaca.",
    category: "paninis", cutout: "/images/dish-panini-jamon-crudo.webp",
  },
  {
    id: "panini-lomito",
    name: "Lomito en pan ciabatta",
    description: "Tomate, huevo, queso, cebolla caramelizada, panceta y salsa de la casa.",
    category: "paninis",
    image: "/images/ciabatta-carne.webp",
    cutout: "/images/dish-panini-lomito.webp",
    featured: true,
  },

  // ---------- CALZONES ----------
  { id: "calzone-jamon", name: "Calzone de jamón", description: "Salsa de tomate, queso mozzarella, albahaca fresca y jamón cocido.", category: "calzones", cutout: "/images/dish-calzone-jamon.webp" },
  { id: "calzone-pollo", name: "Calzone de pollo", description: "Pollo, salsa de tomate, queso mozzarella y albahaca fresca.", category: "calzones", cutout: "/images/dish-calzone-pollo.webp" },
  { id: "calzone-pepperoni", name: "Calzone pepperoni", description: "Pepperoni, salsa de tomate, queso mozzarella, tomate, aceitunas y albahaca.", category: "calzones", cutout: "/images/dish-calzone-pepperoni.webp" },

  // ---------- COMIDA SALUDABLE ----------
  {
    id: "wrap-pollo",
    name: "Wrap de pollo",
    description: "Pollo, tomate, albahaca, aceitunas, salsa de la casa y queso mozzarella.",
    category: "saludable", cutout: "/images/dish-wrap-pollo.webp",
  },
  {
    id: "ensalada-caesar",
    name: "Ensalada Caesar",
    description: "Mix de lechugas, bacon, crotones, queso, pollo y salsa de la casa.",
    category: "saludable",
    image: "/images/ensalada-cesar.webp",
    cutout: "/images/dish-ensalada-caesar.webp",
  },

  // ---------- PAPAS FRITAS ----------
  { id: "papas-normales", name: "Papas normales", category: "papas", cutout: "/images/dish-papas-normales.webp" },
  { id: "papas-rusticas", name: "Papas rústicas", category: "papas", cutout: "/images/dish-papas-rusticas.webp" },
  {
    id: "papas-cheddar",
    name: "Papas con salsa cheddar",
    category: "papas",
    image: "/images/papas-rusticas.webp",
    cutout: "/images/prod-papas.webp",
    tags: ["Para picar"],
    featured: true,
  },
  { id: "papas-bravas", name: "Papas bravas", description: "Con salsa picante de la casa y alioli.", category: "papas", cutout: "/images/dish-papas-bravas.webp", tags: ["Picante"] },

  // ---------- POSTRES ----------
  { id: "helado", name: "Helado", description: "Granizado, chocolate o vainilla.", category: "postres", cutout: "/images/dish-helado.webp" },
];

/**
 * PRECIOS (Guaraníes) — carta oficial, noviembre 2026.
 * Se muestran SOLO en la carta del local (/carta, la que abre el QR de mesa).
 * La web principal sigue sin precios. Para cambiar un precio, editá el número.
 */
export const prices: Record<string, number> = {
  "hamburguesa-gourbar": 45000,
  "hamburguesa-especial": 40000,
  "hamburguesa-simple": 30000,
  "lomito-completo": 38000,
  "pizza-margherita": 60000,
  "pizza-jamon-cocido": 60000,
  "pizza-pepperoni": 65000,
  "pizza-4-quesos": 70000,
  "pizza-vegetariana": 70000,
  "pizza-panceta-cebolla": 70000,
  "pizza-jamon-crudo-rucula": 70000,
  "pizza-pollo-catupiry": 60000,
  "pizza-champinones": 60000,
  "pizza-palmitos": 60000,
  "empanadas-caseras": 7500,
  "empanada-desmechado": 8000,
  "picada-milanesitas": 45000,
  "picada-milanesitas-especial": 60000,
  "picana-al-ajo": 65000,
  paraguayita: 100000,
  "picada-gourbar": 120000,
  "marineritas-mandioca": 60000,
  "panini-pollo": 35000,
  "panini-jamon-crudo": 35000,
  "panini-lomito": 55000,
  "calzone-jamon": 55000,
  "calzone-pollo": 60000,
  "calzone-pepperoni": 65000,
  "wrap-pollo": 35000,
  "ensalada-caesar": 35000,
  "papas-normales": 10000,
  "papas-rusticas": 10000,
  "papas-cheddar": 15000,
  "papas-bravas": 20000,
  helado: 10000,
};

/** La carta con precios (para /carta). */
export const menuWithPrices: MenuItem[] = menu.map((i) => ({ ...i, price: prices[i.id] }));

export const featuredItems = menu.filter((i) => i.featured);

export const hasPrices = menu.some((i) => typeof i.price === "number");

export function getItem(id: string): MenuItem | undefined {
  return menu.find((i) => i.id === id);
}

export function countByCategory(id: CategoryId): number {
  return menu.filter((i) => i.category === id).length;
}
