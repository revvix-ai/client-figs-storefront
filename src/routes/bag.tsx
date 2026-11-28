import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { BagLines } from "@/components/figs/storefront";
import { Button } from "@/components/ui/button";
import { useFigsStore } from "@/lib/figs-store";
import { formatPrice } from "@/data/figs-products";
import { figsHead } from "@/lib/figs-head";
export const Route = createFileRoute("/bag")({
  head: () =>
    figsHead(
      "Your shopping bag",
      "Review your FIGS.pk demonstration bag and historical sample-price subtotal.",
    ),
  component: Bag,
});
function Bag() {
  const store = useFigsStore();
  return (
    <section className="figs-section figs-section-tight min-h-[55vh]">
      <p className="figs-eyebrow">Your personal edit</p>
      <h1 className="figs-display mt-4 text-5xl">Shopping bag</h1>
      {store.cartCount === 0 ? (
        <div className="py-16 text-center">
          <ShoppingBag className="mx-auto mb-5" size={40} strokeWidth={1} />
          <h2 className="font-display text-3xl">Your bag is waiting for something beautiful.</h2>
          <Button className="figs-cta mt-7" asChild>
            <Link to="/collections">Explore collections</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid items-start gap-12 md:grid-cols-[1.5fr_1fr]">
          <BagLines />
          <div className="border-t py-6">
            <h2 className="font-display text-3xl">Your summary</h2>
            <div className="mt-6 flex justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(store.cartSubtotal)}</span>
            </div>
            <p className="my-5 text-xs leading-6 text-muted-foreground">
              Historical sample prices. Delivery is unconfirmed. No actual order or payment will be
              processed.
            </p>
            <Button asChild className="figs-cta w-full">
              <Link to="/checkout">
                Demo checkout <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="mt-2 w-full">
              <Link to="/collections">Continue shopping</Link>
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
