import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/data/figs-products";
import { figsHead } from "@/lib/figs-head";
export const Route = createFileRoute("/customer-care")({
  head: () =>
    figsHead(
      "Customer care",
      "Contact FIGS.pk through WhatsApp for confirmed product details, current prices, availability and delivery terms.",
    ),
  component: Care,
});
function Care() {
  return (
    <section className="figs-section figs-section-tight max-w-3xl">
      <p className="figs-eyebrow">A personal connection</p>
      <h1 className="figs-display mt-4 text-5xl md:text-6xl">Customer care.</h1>
      <p className="mt-6 text-sm leading-7 text-muted-foreground">
        For current collections, prices and availability, speak directly with FIGS.
      </p>
      <Button asChild className="figs-cta mt-6">
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          <MessageCircle /> +92 311 9600784 <ArrowUpRight />
        </a>
      </Button>
      <div className="mt-12 divide-y">
        {[
          {
            title: "Delivery across Pakistan",
            copy: "Nationwide complimentary delivery is a promotional concept, subject to confirmation by FIGS. Delivery fees and timelines are not verified in this prototype.",
          },
          {
            title: "Parcel inspection",
            copy: "Parcel inspection before payment has appeared in certain promotions. Eligibility and current terms must be confirmed with FIGS.",
          },
          {
            title: "Exchanges & product care",
            copy: "No exchange policy or care instructions have been verified. Please request current information from the boutique before purchasing.",
          },
          {
            title: "About this demonstration",
            copy: "This is an unofficial design demonstration prepared by Revvix AI. Prices are historical samples and photos are labeled concepts. Checkout does not place an actual order, take payment, or send customer details.",
          },
        ].map((info) => (
          <div className="py-6" key={info.title}>
            <h2 className="font-display text-2xl">{info.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{info.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
