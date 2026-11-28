import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { formatPrice, buildWhatsappEnquiryLink, type FigsProduct } from "@/data/figs-products";
import { useFigsStore } from "@/lib/figs-store";
export function ProductCard({ product }: { product: FigsProduct }) {
  const [open, setOpen] = useState(false);
  const store = useFigsStore();
  return (
    <article className="figs-product-card min-w-0">
      <div className="figs-product-media">
        <Link to="/product/$slug" params={{ slug: product.slug }}>
          <img
            loading="lazy"
            className="figs-product-image"
            src={product.image}
            alt={product.imageAlt}
          />
        </Link>
        <span className="figs-concept-label absolute left-2 top-2">Concept image</span>
        <Button
          variant="secondary"
          size="icon"
          className="absolute bottom-3 right-3"
          aria-label={`Quick view ${product.name}`}
          title="Quick view"
          onClick={() => setOpen(true)}
        >
          <Eye />
        </Button>
      </div>
      <div className="pt-4">
        <p className="text-[10px] text-muted-foreground">
          {product.fabric} · {product.embroidery}
          {product.pieces ? ` · ${product.pieces}PC` : ""}
        </p>
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="mt-1 block font-display text-xl leading-tight"
        >
          {product.name}
        </Link>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-xs">
            {product.price === null ? "Price on enquiry" : formatPrice(product.price)}
          </span>
          {product.price !== null ? (
            <Button
              variant="ghost"
              size="icon"
              title="Add to bag"
              aria-label={`Add ${product.name} to bag`}
              onClick={() => {
                store.addToBag(product.slug);
                store.setCartOpen(true);
              }}
            >
              <Plus />
            </Button>
          ) : (
            <Button variant="ghost" size="icon" asChild>
              <a
                href={buildWhatsappEnquiryLink(product.name)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Enquire about ${product.name}`}
              >
                <ArrowUpRight />
              </a>
            </Button>
          )}
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto">
          <DialogTitle className="font-display text-3xl">{product.name}</DialogTitle>
          <DialogDescription>
            {product.fabric} · {product.embroidery} · Sample product
          </DialogDescription>
          <img
            src={product.image}
            alt={product.imageAlt}
            className="max-h-72 w-full object-contain"
          />
          <p>
            {product.price === null
              ? "Price on enquiry"
              : `${formatPrice(product.price)} · Historical sample price`}
          </p>
          <Button asChild className="figs-cta">
            <Link
              to="/product/$slug"
              params={{ slug: product.slug }}
              onClick={() => setOpen(false)}
            >
              View full details <ArrowUpRight />
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
    </article>
  );
}
