import { createFileRoute } from "@tanstack/react-router";
import { Instagram, Youtube, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/data/figs-products";
import { figsHead } from "@/lib/figs-head";
export const Route = createFileRoute("/journal")({
  head: () =>
    figsHead(
      "The FIGS journal",
      "Follow FIGS.pk on Instagram and YouTube for collections and traditional embroidery. This editorial gallery uses labeled concept imagery.",
    ),
  component: Journal,
});
function Journal() {
  return (
    <section className="figs-section figs-section-tight">
      <p className="figs-eyebrow">Beyond the wardrobe</p>
      <h1 className="figs-display mt-4 text-5xl md:text-7xl">The FIGS journal.</h1>
      <p className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground">
        Follow the boutique’s collection updates and fashion videos on its official social channels.
      </p>
      <div className="my-8 flex flex-wrap gap-4">
        <Button className="figs-cta" asChild>
          <a href="https://www.instagram.com/figs.pk/" target="_blank" rel="noreferrer">
            <Instagram /> Instagram <ArrowUpRight />
          </a>
        </Button>
        <Button className="figs-cta" variant="outline" asChild>
          <a href="https://www.youtube.com/@Figsclothing" target="_blank" rel="noreferrer">
            <Youtube /> YouTube <ArrowUpRight />
          </a>
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
        {PRODUCTS.map((p) => (
          <figure key={p.slug}>
            <div className="relative">
              <img src={p.image} alt={p.imageAlt} className="aspect-[4/5] w-full object-cover" />
              <span className="figs-concept-label absolute bottom-3 left-3">Concept imagery</span>
            </div>
            <figcaption className="font-display py-4 text-xl">
              {p.fabric} · {p.embroidery}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-5 text-xs text-muted-foreground">
        An editorial concept gallery, not a feed of actual social posts. No social engagement or
        customer claims are represented.
      </p>
    </section>
  );
}
