export type Category = "coffee" | "matcha" | "bites";

export interface Product {
  id: string;
  name: string;
  category: Category;
  shortDescription: string;
  /** Artwork key rendered by <ProductArt>. Swap for `image` once photography exists. */
  art: "cup" | "matcha" | "fries";
  image: string | null;
  /** Only shown when set. Never fill in without a confirmed menu price. */
  price: number | null;
  currency: "PKR";
  ingredients: string[] | null;
  featured: boolean;
  /** true = publicly promoted by the brand. Unverified items never reach the menu. */
  verified: boolean;
  available: boolean;
}

export const categories: { id: Category; label: string; mood: string }[] = [
  { id: "coffee", label: "Coffee", mood: "Something bold?" },
  { id: "matcha", label: "Matcha", mood: "Something sweet?" },
  { id: "bites", label: "Bites", mood: "Something unexpected?" },
];

export const products: Product[] = [
  {
    id: "specialty-coffee",
    name: "Specialty Coffee",
    category: "coffee",
    shortDescription: "Hot or iced, made the way you like it.",
    art: "cup",
    image: null,
    price: null,
    currency: "PKR",
    ingredients: null,
    featured: true,
    verified: true,
    available: true,
  },
  {
    id: "strawberry-matcha",
    name: "Strawberry Matcha",
    category: "matcha",
    shortDescription: "Strawberry, milk and matcha, stacked over ice.",
    art: "matcha",
    image: null,
    price: null,
    currency: "PKR",
    ingredients: null,
    featured: true,
    verified: true,
    available: true,
  },
  {
    id: "zakis-baingan-fries",
    name: "Zaki's Baingan Fries",
    category: "bites",
    shortDescription: "Crispy, golden and very hard to share.",
    art: "fries",
    image: null,
    price: null,
    currency: "PKR",
    ingredients: null,
    featured: true,
    verified: true,
    available: true,
  },
  // CONCEPT PLACEHOLDER — demonstrates how extra items slot in. verified:false keeps it
  // out of the client-facing menu. Delete or replace with real items.
  {
    id: "concept-iced-latte",
    name: "Concept: Iced Latte",
    category: "coffee",
    shortDescription: "Concept placeholder, not a confirmed menu item.",
    art: "cup",
    image: null,
    price: null,
    currency: "PKR",
    ingredients: null,
    featured: false,
    verified: false,
    available: false,
  },
];

export const menuProducts = products.filter((p) => p.verified && p.available);
export const formatPrice = (p: Product) =>
  p.price == null ? null : `${p.currency} ${p.price.toLocaleString("en-PK")}`;
