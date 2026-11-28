import { PRODUCTS, type FigsProduct } from "@/data/figs-products";
export interface DiscoveryFilters {
  category: string;
  query: string;
  fabric: string;
  embroidery: string;
  pieces: string;
  price: string;
  sort: string;
}
export function discoverProducts(filters: DiscoveryFilters): FigsProduct[] {
  const result = PRODUCTS.filter(
    (p) =>
      (filters.category === "all" || p.category === filters.category) &&
      (!filters.query ||
        `${p.name} ${p.fabric} ${p.embroidery}`
          .toLowerCase()
          .includes(filters.query.toLowerCase())) &&
      (!filters.fabric || p.fabric === filters.fabric) &&
      (!filters.embroidery || p.embroidery === filters.embroidery) &&
      (!filters.pieces || String(p.pieces) === filters.pieces) &&
      (!filters.price ||
        (filters.price === "enquiry"
          ? p.price === null
          : p.price !== null && p.price <= Number(filters.price))),
  );
  if (filters.sort === "price-low")
    result.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (filters.sort === "price-high")
    result.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
  if (filters.sort === "newest") result.reverse();
  return result;
}
