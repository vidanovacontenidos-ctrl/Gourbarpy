/**
 * ============================================================
 *  CARTA DE GOURBAR (fuente: carta oficial, publicada en febrero de 2024)
 *
 *  - `price` es OPCIONAL. Por pedido del restaurante la carta se publica
 *    sin precios: si un plato no tiene `price`, el sitio muestra
 *    "Consultá precio" y el pedido por WhatsApp sale sin totales.
 *    Para mostrar precios, agregá `price: 85000` (Guaraníes, sin puntos).
 *  - `image`: foto ambientada (referencial). `cutout`: versión sin fondo.
 *  - `onRequest`: platos vistos en redes, sujetos a disponibilidad.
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
  | "postres"
  | "redes";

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
  { id: "redes", label: "Vistos en redes" },
];

export const menu: MenuItem[] = [
  // ---------- HAMBURGUESAS ----------
  {
    id: "hamburguesa-gourbar",
    name: "Hamburguesa GourBar",
    description:
      "Doble piso de carne de entrecostilla y lomo, cebolla morada, bacon, salsa barbacoa, cheddar y pan brioche.",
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
      "Carne de entrecostilla y lomo, bacon, barbacoa, tomate, lechuga, huevo, cheddar y pan brioche.",
    category: "hamburguesas",
    image: "/images/burger-completa.webp",
    cutout: "/images/cut-burger-completa.webp",
    tags: ["Con huevo"],
    featured: true,
  },
  {
    id: "hamburguesa-simple",
    name: "Hamburguesa simple",
    description: "Carne de entrecostilla y lomo, lechuga, tomate, jamón y mozzarella.",
    category: "hamburguesas",
  },
  {
    id: "lomito-completo",
    name: "Sándwich de lomito completo",
    description: "El clásico paraguayo, completo como corresponde.",
    category: "hamburguesas",
    image: "/images/lomito-completo.webp",
    cutout: "/images/cut-lomito-completo.webp",
    tags: ["Clásico local"],
    featured: true,
  },

  // ---------- PIZZAS ----------
  {
    id: "pizza-margherita",
    name: "Margherita",
    description: "Salsa de tomate, mozzarella, albahaca fresca y aceite de oliva.",
    category: "pizzas",
  },
  {
    id: "pizza-jamon-cocido",
    name: "Jamón cocido",
    description: "Salsa de tomate, mozzarella, jamón cocido, albahaca fresca y aceite de oliva.",
    category: "pizzas",
  },
  {
    id: "pizza-pepperoni",
    name: "Pepperoni",
    description: "Salsa de tomate, mozzarella, pepperoni, albahaca fresca y aceite de oliva.",
    category: "pizzas",
  },
  {
    id: "pizza-4-quesos",
    name: "4 quesos",
    description: "Salsa de tomate, mozzarella, queso azul, sardo, catupiry y aceite de oliva.",
    category: "pizzas",
  },
  {
    id: "pizza-vegetariana",
    name: "Vegetariana",
    description:
      "Salsa de tomate, mozzarella, champiñones, aceitunas negras, cebollas, albahaca fresca y aceite de oliva.",
    category: "pizzas",
    tags: ["Veggie"],
  },
  {
    id: "pizza-panceta-cebolla",
    name: "Panceta y cebolla",
    description: "Salsa de tomate, mozzarella, panceta, cebolla, albahaca fresca y aceite de oliva.",
    category: "pizzas",
  },
  {
    id: "pizza-jamon-crudo-rucula",
    name: "Jamón crudo y rúcula",
    description: "Salsa de tomate, mozzarella, jamón crudo, rúcula, parmesano y aceite de oliva.",
    category: "pizzas",
  },
  {
    id: "pizza-pollo-catupiry",
    name: "Pollo y catupiry",
    description: "Salsa de tomate, mozzarella, pollo, catupiry, albahaca fresca y aceite de oliva.",
    category: "pizzas",
  },
  {
    id: "pizza-champinones",
    name: "Champiñones",
    description: "Salsa de tomate, mozzarella, champiñones, albahaca fresca y aceite de oliva.",
    category: "pizzas",
    tags: ["Veggie"],
  },
  {
    id: "pizza-palmitos",
    name: "Palmitos",
    description: "Salsa de tomate, mozzarella y palmitos.",
    category: "pizzas",
    tags: ["Veggie"],
  },

  // ---------- PICADAS ----------
  {
    id: "empanadas-caseras",
    name: "Empanadas caseras",
    category: "picadas",
    tags: ["Caseras"],
  },
  {
    id: "desmechado",
    name: "Empanada desmechado",
    description: "Empanada de carne desmechada con queso cheddar, bien jugosa.",
    category: "picadas",
    image: "/images/empanadas-mesa.webp",
    cutout: "/images/prod-empanadas.webp",
    tags: ["Favorita"],
  },
  {
    id: "tortillas-espanolas",
    name: "Tortillas españolas",
    category: "picadas",
  },
  {
    id: "picada-milanesitas",
    name: "Picada de milanesitas",
    description: "Milanesas de pollo y carne, salsa de la casa.",
    category: "picadas",
  },
  {
    id: "picana-al-ajo",
    name: "Picaña al ajo",
    description: "Picaña, papas rústicas y salsa de la casa.",
    category: "picadas",
    serves: "2 personas",
  },
  {
    id: "paraguayita",
    name: "Paraguayita",
    description:
      "Vacío al horno, chorizo de Viena, sopa paraguaya, matambrito de cerdo, chorizo sanjuanino y papas rústicas.",
    category: "picadas",
    image: "/images/picada-gourbar-mesa.webp",
    cutout: "/images/prod-picada.webp",
    tags: ["Sabor local"],
    featured: true,
  },
  {
    id: "picada-gourbar",
    name: "Picada GourBar",
    description:
      "Picaña al ajo, croquetitas de carne, sopa paraguaya, bastones de queso, milanesitas de pollo, aceitunas y papas rústicas.",
    category: "picadas",
    tags: ["La de la casa"],
  },

  // ---------- PANINIS ----------
  {
    id: "panini-pollo",
    name: "Panini de pollo",
    description: "Pan lactal, pollo, bacon, mozzarella, tomate y salsa lactonesa.",
    category: "paninis",
    image: "/images/panini-pollo.webp",
    cutout: "/images/cut-panini-pollo.webp",
  },
  {
    id: "panini-jamon-crudo",
    name: "Panini de jamón crudo",
    description: "Pan lactal, jamón crudo, mozzarella, tomate, albahaca fresca y pesto de albahaca.",
    category: "paninis",
  },
  {
    id: "panini-vacio",
    name: "Panini desmenuzado de vacío",
    description: "Pan lactal, desmenuzado de vacío y mozzarella.",
    category: "paninis",
    image: "/images/ciabatta-carne.webp",
    cutout: "/images/cut-ciabatta-carne.webp",
    featured: true,
  },

  // ---------- CALZONES ----------
  {
    id: "calzone-jamon",
    name: "Calzone de jamón",
    description: "Salsa de tomate, mozzarella, albahaca fresca, jamón cocido y aceite de oliva.",
    category: "calzones",
  },
  {
    id: "calzone-pollo",
    name: "Calzone de pollo",
    description: "Pollo, salsa de tomate, mozzarella, albahaca fresca y aceite de oliva.",
    category: "calzones",
  },
  {
    id: "calzone-pepperoni",
    name: "Calzone de pepperoni",
    description: "Pepperoni, salsa de tomate, mozzarella, tomate, aceitunas y albahaca.",
    category: "calzones",
  },

  // ---------- COMIDA SALUDABLE ----------
  {
    id: "ensalada-caprese",
    name: "Ensalada caprese",
    description: "Tomate, mozzarella, albahaca y aceite de oliva.",
    category: "saludable",
    tags: ["Veggie"],
  },
  {
    id: "wrap-pollo",
    name: "Wrap de pollo",
    description: "Pollo, tomate, albahaca, aceitunas, salsa de la casa y mozzarella.",
    category: "saludable",
  },
  {
    id: "ensalada-caesar",
    name: "Ensalada Caesar",
    description: "Mix de lechugas, bacon, crotones, queso, pollo y salsa de la casa.",
    category: "saludable",
    image: "/images/ensalada-cesar.webp",
    cutout: "/images/cut-ensalada-cesar.webp",
  },

  // ---------- PAPAS FRITAS ----------
  {
    id: "papas-rusticas",
    name: "Papas rústicas",
    category: "papas",
  },
  {
    id: "papas-cheddar",
    name: "Papas con salsa cheddar",
    category: "papas",
    image: "/images/papas-rusticas.webp",
    cutout: "/images/prod-papas.webp",
    tags: ["Para picar"],
    featured: true,
  },
  {
    id: "papas-bravas",
    name: "Papas bravas",
    description: "Con salsa picante de la casa y alioli.",
    category: "papas",
    tags: ["Picante"],
  },

  // ---------- POSTRES ----------
  {
    id: "helado",
    name: "Helado de granizado o vainilla",
    category: "postres",
  },
  {
    id: "bombon-helado",
    name: "Bombón helado",
    category: "postres",
  },

  // ---------- VISTOS EN REDES (consultá disponibilidad) ----------

  {
    id: "pizza-mitad",
    name: "Pizza mitad y mitad",
    description: "Consultá las combinaciones disponibles.",
    category: "redes",
    image: "/images/pizza-mitad-mesa.webp",
    cutout: "/images/prod-pizza.webp",
    tags: ["Para compartir"],
    onRequest: true,
  },
];

export const featuredItems = menu.filter((i) => i.featured);

export const hasPrices = menu.some((i) => typeof i.price === "number");

export function getItem(id: string): MenuItem | undefined {
  return menu.find((i) => i.id === id);
}

export function countByCategory(id: CategoryId): number {
  return menu.filter((i) => i.category === id).length;
}
