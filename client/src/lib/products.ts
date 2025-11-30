import gloveImage from "@assets/generated_images/black_and_red_motorcycle_gloves.png";
import jacketImage from "@assets/generated_images/black_motorcycle_jacket.png";
import pantsImage from "@assets/generated_images/black_motorcycle_pants.png";

export interface Product {
  id: string;
  code: string;
  name: string;
  type: "Guante" | "Chaqueta" | "Pantalón";
  category: "gloves" | "jackets" | "pants"; // for easier filtering code
  sizes: string[];
  image: string;
  featured?: boolean;
  description?: string;
}

export const products: Product[] = [
  // Guantes
  {
    id: "1",
    code: "SE-9003-GLV",
    name: "Guante Racing Pro Carbon",
    type: "Guante",
    category: "gloves",
    sizes: ["S", "M", "L", "XL"],
    image: gloveImage,
    featured: true,
    description: "Guante de cuero bovino con protecciones de carbono en nudillos.",
  },
  {
    id: "2",
    code: "SE-9004-GLV",
    name: "Guante Touring Waterproof",
    type: "Guante",
    category: "gloves",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: gloveImage,
    description: "Membrana impermeable y térmica para viajes largos.",
  },
  {
    id: "3",
    code: "SE-9005-GLV",
    name: "Guante Urbano Mesh",
    type: "Guante",
    category: "gloves",
    sizes: ["S", "M", "L", "XL"],
    image: gloveImage,
    description: "Ventilado ideal para verano y uso en ciudad.",
  },
  
  // Chaquetas
  {
    id: "4",
    code: "SE-3001-LS1",
    name: "Chaqueta Adventure X",
    type: "Chaqueta",
    category: "jackets",
    sizes: ["M", "L", "XL", "XXL"],
    image: jacketImage,
    featured: true,
    description: "Chaqueta 3 capas con forro térmico desmontable y protecciones nivel 2.",
  },
  {
    id: "5",
    code: "SE-5050-JKT",
    name: "Chaqueta Sport Textile",
    type: "Chaqueta",
    category: "jackets",
    sizes: ["S", "M", "L", "XL"],
    image: jacketImage,
    description: "Corte deportivo ajustado, resistencia a la abrasión 600D.",
  },
  {
    id: "6",
    code: "SE-5051-JKT",
    name: "Chaqueta Urban Leather",
    type: "Chaqueta",
    category: "jackets",
    sizes: ["S", "M", "L", "XL"],
    image: jacketImage,
    description: "Cuero vintage con protecciones ocultas.",
  },

  // Pantalones
  {
    id: "7",
    code: "SE-8103-TRO",
    name: "Pantalón Touring Evo",
    type: "Pantalón",
    category: "pants",
    sizes: ["S", "M", "L", "XL"],
    image: pantsImage,
    featured: true,
    description: "Pantalón versátil con cremallera de conexión a chaqueta.",
  },
  {
    id: "8",
    code: "SE-8104-TRO",
    name: "Jeans Kevlar Reinforced",
    type: "Pantalón",
    category: "pants",
    sizes: ["30", "32", "34", "36", "38"],
    image: pantsImage,
    description: "Denim con refuerzos de aramida y protecciones de rodilla.",
  },
  {
    id: "9",
    code: "SE-8105-TRO",
    name: "Pantalón Racing Leather",
    type: "Pantalón",
    category: "pants",
    sizes: ["S", "M", "L", "XL"],
    image: pantsImage,
    description: "Cuero perforado con deslizaderas incluidas.",
  },
];
