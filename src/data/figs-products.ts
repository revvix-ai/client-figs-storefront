import chiffonMakri from "@/assets/chiffon-makri-concept.webp.asset.json";
import embroideryCraft from "@/assets/embroidery-craft-concept.webp.asset.json";
import figsHero from "@/assets/figs-editorial-hero.webp.asset.json";
import jacquardBanarsi from "@/assets/jacquard-banarsi-concept.webp.asset.json";
import khaddarCrossStitch from "@/assets/khaddar-cross-stitch-concept.webp.asset.json";
import linenGuddi from "@/assets/linen-guddi-concept.webp.asset.json";
import linenMahrani from "@/assets/linen-mahrani-concept.webp.asset.json";
import marinaShawl from "@/assets/marina-shawl-concept.webp.asset.json";

export type ProductCategory = "winter" | "chiffon" | "heritage" | "shawls";
export type ProductCategoryFilter = ProductCategory | "all";

export interface FigsProduct {
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  fabric: string;
  embroidery: string;
  pieces: 2 | 3 | null;
  price: number | null;
  image: string;
  imageAlt: string;
  isConceptImage: true;
}

export const PRODUCTS: FigsProduct[] = [
  {
    slug: "linen-guddi-tanka-3pc",
    name: "Linen Hand Embroidered Guddi Tanka",
    category: "heritage",
    categoryLabel: "Heritage embroidery",
    fabric: "Linen",
    embroidery: "Guddi Tanka",
    pieces: 3,
    price: 3200,
    image: linenGuddi.url,
    imageAlt: "Concept photo of an ivory embroidered linen suit",
    isConceptImage: true,
  },
  {
    slug: "soft-khaddar-cross-stitch-3pc",
    name: "Soft Khaddar Cross Stitch Winter Suit",
    category: "winter",
    categoryLabel: "Winter edit",
    fabric: "Soft Khaddar",
    embroidery: "Cross Stitch",
    pieces: 3,
    price: 3500,
    image: khaddarCrossStitch.url,
    imageAlt: "Concept photo of a charcoal winter embroidered suit",
    isConceptImage: true,
  },
  {
    slug: "jacquard-banarsi-pakka-tanka-3pc",
    name: "Jacquard Banarsi Pakka Tanka",
    category: "heritage",
    categoryLabel: "Heritage embroidery",
    fabric: "Jacquard Banarsi",
    embroidery: "Pakka Tanka",
    pieces: 3,
    price: 3650,
    image: jacquardBanarsi.url,
    imageAlt: "Concept photo of a dark jacquard suit with embroidery",
    isConceptImage: true,
  },
  {
    slug: "linen-mahrani-gala-pakka-tanka-3pc",
    name: "Linen Mahrani Gala Pakka Tanka",
    category: "heritage",
    categoryLabel: "Heritage embroidery",
    fabric: "Linen",
    embroidery: "Pakka Tanka",
    pieces: 3,
    price: 3200,
    image: linenMahrani.url,
    imageAlt: "Concept photo of a stone linen suit with an embroidered neckline",
    isConceptImage: true,
  },
  {
    slug: "chiffon-makri-tanka-2pc",
    name: "Chiffon Makri Tanka",
    category: "chiffon",
    categoryLabel: "Chiffon elegance",
    fabric: "Chiffon",
    embroidery: "Makri Tanka",
    pieces: 2,
    price: null,
    image: chiffonMakri.url,
    imageAlt: "Concept photo of a light chiffon embroidered ensemble",
    isConceptImage: true,
  },
  {
    slug: "marina-kalamkari-embroidered-shawl",
    name: "Marina Kalamkari Embroidered Shawl",
    category: "shawls",
    categoryLabel: "Shawls & dupattas",
    fabric: "Marina",
    embroidery: "Kalamkari",
    pieces: null,
    price: null,
    image: marinaShawl.url,
    imageAlt: "Concept photo of an ivory embroidered shawl",
    isConceptImage: true,
  },
];

export const CATEGORY_OPTIONS: Array<{ value: ProductCategoryFilter; label: string }> = [
  { value: "all", label: "All collections" },
  { value: "winter", label: "Winter edit" },
  { value: "chiffon", label: "Chiffon elegance" },
  { value: "heritage", label: "Heritage embroidery" },
  { value: "shawls", label: "Shawls & dupattas" },
];

export const HERO_IMAGE = figsHero.url;
export const CRAFT_IMAGE = embroideryCraft.url;
export const WHATSAPP_NUMBER = "923119600784";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function buildWhatsappEnquiryLink(productName?: string): string {
  const message = productName
    ? `Hello FIGS, I would like to enquire about ${productName}.`
    : "Hello FIGS, I would like to enquire about your collections.";
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export function getProductBySlug(slug: string): FigsProduct | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function formatPrice(price: number): string {
  return `PKR ${price.toLocaleString("en-PK")}`;
}

export interface CartLine {
  productSlug: string;
  quantity: number;
}

export function calculateCartSubtotal(lines: CartLine[], catalog = PRODUCTS): number {
  return lines.reduce((subtotal, line) => {
    const product = catalog.find((item) => item.slug === line.productSlug);
    if (!product || product.price === null) return subtotal;
    return subtotal + product.price * line.quantity;
  }, 0);
}