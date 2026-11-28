import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SlidersHorizontal, Search, RotateCcw } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { ProductCard } from "@/components/figs/product-card";
import { PRODUCTS, CATEGORY_OPTIONS } from "@/data/figs-products";
import { discoverProducts } from "@/lib/figs-discovery";
import { figsHead } from "@/lib/figs-head";
const searchSchema = z.object({
  category: z.enum(["all", "winter", "chiffon", "heritage", "shawls"]).optional(),
  sort: z.enum(["featured", "newest", "price-low", "price-high"]).optional(),
  search: z.boolean().optional(),
});
export const Route = createFileRoute("/collections")({
  validateSearch: searchSchema,
  head: () =>
    figsHead(
      "Collections",
      "Browse FIGS.pk sample linen, chiffon, winter suits and shawls by fabric, embroidery, pieces and price.",
    ),
  component: Collections,
});
function Collections() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState("");
  const [fabric, setFabric] = useState("");
  const [embroidery, setEmbroidery] = useState("");
  const [pieces, setPieces] = useState("");
  const [price, setPrice] = useState("");
  const [drawer, setDrawer] = useState(false);
  const category = search.category ?? "all";
  const sort = search.sort ?? "featured";
  const products = discoverProducts({ category, sort, query, fabric, embroidery, pieces, price });
  const reset = () => {
    setQuery("");
    setFabric("");
    setEmbroidery("");
    setPieces("");
    setPrice("");
    void navigate({ search: {} });
  };
  const filters = (
    <div className="space-y-6">
      {[
        {
          label: "Fabric",
          value: fabric,
          set: setFabric,
          options: [...new Set(PRODUCTS.map((p) => p.fabric))].map((v) => ({ value: v, label: v })),
        },
        {
          label: "Embroidery",
          value: embroidery,
          set: setEmbroidery,
          options: [...new Set(PRODUCTS.map((p) => p.embroidery))].map((v) => ({
            value: v,
            label: v,
          })),
        },
        {
          label: "Pieces",
          value: pieces,
          set: setPieces,
          options: [
            { value: "2", label: "2-piece" },
            { value: "3", label: "3-piece" },
          ],
        },
        {
          label: "Sample price",
          value: price,
          set: setPrice,
          options: [
            { value: "3200", label: "Up to PKR 3,200" },
            { value: "3500", label: "Up to PKR 3,500" },
            { value: "enquiry", label: "Price on enquiry" },
          ],
        },
      ].map((f) => (
        <label key={f.label} className="block text-xs">
          {f.label}
          <select
            aria-label={f.label}
            className="figs-select mt-2"
            value={f.value}
            onChange={(e) => f.set(e.target.value)}
          >
            <option value="">All</option>
            {f.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      ))}
      <Button variant="ghost" className="px-0 text-xs" onClick={reset}>
        <RotateCcw /> Reset filters
      </Button>
    </div>
  );
  return (
    <section className="figs-section figs-section-tight">
      <p className="figs-eyebrow">The FIGS wardrobe</p>
      <h1 className="figs-display mt-4 text-5xl md:text-7xl">
        {CATEGORY_OPTIONS.find((c) => c.value === category)?.label ?? "All collections"}
      </h1>
      <p className="mt-5 text-sm text-muted-foreground">
        Traditional detail. A personal expression.
      </p>
      <div className="mt-8 flex flex-wrap gap-2 border-b pb-6">
        {CATEGORY_OPTIONS.map((c) => (
          <Button
            key={c.value}
            variant={category === c.value ? "default" : "ghost"}
            className="rounded-none text-xs"
            onClick={() => void navigate({ search: (prev) => ({ ...prev, category: c.value }) })}
          >
            {c.label}
          </Button>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="relative min-w-0 flex-1 md:max-w-sm">
          <Search className="absolute left-3 top-3.5" size={17} />
          <input
            autoFocus={search.search === true}
            aria-label="Search products"
            className="figs-input !pl-10"
            placeholder="Search fabric, embroidery, design…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="lg:hidden" onClick={() => setDrawer(true)}>
          <SlidersHorizontal /> Filters
        </Button>
        <label className="text-xs">
          Sort by{" "}
          <select
            aria-label="Sort products"
            className="figs-select mt-1"
            value={sort}
            onChange={(e) => {
              const value = searchSchema.shape.sort.parse(e.target.value);
              void navigate({ search: (prev) => ({ ...prev, ...(value ? { sort: value } : {}) }) });
            }}
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest samples</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
          </select>
        </label>
      </div>
      <p className="mt-5 text-xs text-muted-foreground">
        {products.length} designs · Historical sample prices · Concept imagery
      </p>
      <div className="mt-8 grid gap-10 lg:grid-cols-[200px_1fr]">
        <aside className="hidden lg:block">{filters}</aside>
        {products.length ? (
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 xl:grid-cols-3">
            {products.map((p) => (
              <ProductCard product={p} key={p.slug} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <h2 className="font-display text-4xl">No designs in this edit.</h2>
            <p className="my-5 text-sm text-muted-foreground">
              Try a different fabric or embroidery.
            </p>
            <Button onClick={reset} className="figs-cta">
              Reset filters
            </Button>
          </div>
        )}
      </div>
      <Sheet open={drawer} onOpenChange={setDrawer}>
        <SheetContent className="w-[90%] overflow-y-auto">
          <SheetTitle className="font-display text-3xl">Refine your edit</SheetTitle>
          <SheetDescription>{products.length} matching designs</SheetDescription>
          <div className="mt-8">{filters}</div>
          <Button className="figs-cta mt-8 w-full" onClick={() => setDrawer(false)}>
            Show {products.length} designs
          </Button>
        </SheetContent>
      </Sheet>
    </section>
  );
}
