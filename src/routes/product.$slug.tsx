import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, ShoppingBag, MessageCircle, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { QuantityControl } from "@/components/figs/storefront";
import { ProductCard } from "@/components/figs/product-card";
import {
  getProductBySlug,
  PRODUCTS,
  formatPrice,
  buildWhatsappEnquiryLink,
} from "@/data/figs-products";
import { useFigsStore } from "@/lib/figs-store";
import { figsHead } from "@/lib/figs-head";
export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) =>
    figsHead(
      loaderData?.name ?? "Design unavailable",
      loaderData
        ? `Explore ${loaderData.name}, ${loaderData.fabric} with ${loaderData.embroidery}. FIGS.pk sample product and concept imagery.`
        : "This sample design is unavailable.",
      loaderData?.image,
    ),
  component: Product,
});
function Product() {
  const product = Route.useLoaderData();
  const store = useFigsStore();
  const [quantity, setQuantity] = useState(1);
  const [zoom, setZoom] = useState(false);
  return (
    <>
      <section className="figs-section figs-section-tight">
        <Link to="/collections" className="mb-8 inline-flex items-center gap-2 text-xs">
          <ArrowLeft size={14} /> Back to collections
        </Link>
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
          <div className="relative">
            <img
              src={product.image}
              alt={product.imageAlt}
              className="aspect-[4/5] w-full object-cover"
            />
            <span className="figs-concept-label absolute left-4 top-4">
              Concept product imagery
            </span>
            <Button
              variant="secondary"
              size="icon"
              className="absolute bottom-4 right-4"
              aria-label="Enlarge product image"
              onClick={() => setZoom(true)}
            >
              <ZoomIn />
            </Button>
          </div>
          <div className="md:sticky md:top-28">
            <p className="figs-eyebrow">{product.categoryLabel}</p>
            <h1 className="figs-display mt-4 text-4xl md:text-5xl">{product.name}</h1>
            <p className="mt-6 text-xl">
              {product.price === null ? "Price on enquiry" : formatPrice(product.price)}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {product.price === null
                ? "Please confirm price and availability with FIGS."
                : "Historical sample price · Current price and stock unconfirmed"}
            </p>
            <p className="my-7 text-sm leading-7 text-muted-foreground">
              {product.embroidery} embroidery meets {product.fabric.toLowerCase()} in this sample
              from the FIGS wardrobe. A celebration of traditional textile detail.
            </p>
            <dl className="grid grid-cols-2 gap-5 border-y py-6 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">Fabric</dt>
                <dd className="mt-2">{product.fabric}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Embroidery</dt>
                <dd className="mt-2">{product.embroidery}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Pieces</dt>
                <dd className="mt-2">{product.pieces ? `${product.pieces}-piece` : "Shawl"}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Availability</dt>
                <dd className="mt-2">To be confirmed</dd>
              </div>
            </dl>
            {product.price !== null && (
              <div className="mt-7">
                <p className="mb-3 text-xs">Quantity</p>
                <QuantityControl
                  quantity={quantity}
                  onChange={(q) => setQuantity(Math.max(1, q))}
                />
                <Button
                  className="figs-cta mt-5 w-full"
                  onClick={() => {
                    for (let i = 0; i < quantity; i++) store.addToBag(product.slug);
                    store.setCartOpen(true);
                  }}
                >
                  <ShoppingBag /> Add to bag · {formatPrice(product.price * quantity)}
                </Button>
              </div>
            )}
            <Button
              asChild
              variant={product.price === null ? "default" : "outline"}
              className="figs-cta mt-3 w-full"
            >
              <a href={buildWhatsappEnquiryLink(product.name)} target="_blank" rel="noreferrer">
                <MessageCircle /> Enquire on WhatsApp <ArrowUpRight />
              </a>
            </Button>
            <p className="mt-3 text-[10px] leading-5 text-muted-foreground">
              Opens FIGS WhatsApp with the product name only. Checkout here is a demonstration.
            </p>
            <div className="mt-7 space-y-4 border-t pt-5">
              {[
                {
                  title: "What’s included",
                  text: product.pieces
                    ? `${product.pieces}-piece sample. Exact fabric lengths, stitching, measurements and contents require owner confirmation.`
                    : "Sample shawl. Dimensions and detailed specifications require owner confirmation.",
                },
                {
                  title: "Delivery & parcel inspection",
                  text: "Complimentary nationwide delivery and parcel inspection are promotional concepts only, subject to confirmation by FIGS. No delivery promise is made in this demo.",
                },
                {
                  title: "Care & exchanges",
                  text: "Care instructions and exchange terms have not been confirmed. Please contact FIGS for current information.",
                },
              ].map((info) => (
                <details key={info.title} className="border-b pb-4">
                  <summary className="cursor-pointer text-sm">{info.title}</summary>
                  <p className="mt-3 text-xs leading-6 text-muted-foreground">{info.text}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="figs-section figs-section-tight border-t">
        <h2 className="figs-display mb-8 text-4xl">You may also love</h2>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {PRODUCTS.filter((p) => p.slug !== product.slug)
            .slice(0, 4)
            .map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
        </div>
      </section>
      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent className="max-h-[95dvh] max-w-3xl overflow-y-auto">
          <DialogTitle>{product.name}</DialogTitle>
          <DialogDescription>Concept imagery, not current inventory photography.</DialogDescription>
          <img
            src={product.image}
            alt={product.imageAlt}
            className="max-h-[75dvh] w-full object-contain"
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
