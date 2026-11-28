import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CRAFT_IMAGE } from "@/data/figs-products";
import { figsHead } from "@/lib/figs-head";
import logo from "@/assets/figs-logo.jpg.asset.json";
export const Route = createFileRoute("/our-story")({
  head: () =>
    figsHead(
      "Our story",
      "FIGS.pk is a Multan fashion boutique celebrating traditional hand-embroidered clothing and textile detail.",
      CRAFT_IMAGE,
    ),
  component: Story,
});
function Story() {
  return (
    <>
      <section className="figs-section figs-section-tight">
        <p className="figs-eyebrow">FIGS.pk · Multan, Pakistan</p>
        <h1 className="figs-display mt-5 max-w-3xl text-5xl md:text-7xl">
          Every stitch tells a story.
        </h1>
        <p className="mt-7 max-w-xl text-sm leading-7 text-muted-foreground">
          Traditional hand-embroidered clothing is at the heart of FIGS. The collection brings
          together linen, chiffon, winter fabrics and shawls, with details drawn from familiar
          embroidery techniques.
        </p>
      </section>
      <div className="relative">
        <img
          src={CRAFT_IMAGE}
          alt="Concept close-up of embroidery"
          className="max-h-[600px] w-full object-cover"
        />
        <span className="figs-concept-label absolute bottom-5 right-5">
          Concept craftsmanship imagery
        </span>
      </div>
      <section className="figs-section grid gap-10 md:grid-cols-[1fr_2fr]">
        <img src={logo.url} alt="Original FIGS boutique logo" className="w-full max-w-xs" />
        <div>
          <p className="figs-eyebrow">Traditional threads, contemporary expression</p>
          <h2 className="figs-display mt-4 text-4xl">The language of embroidery.</h2>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground">
            Pakka Tanka, Makri Tanka, Guddi Tanka and cross stitch appear across FIGS’ sample
            collections. Each design offers its own combination of fabric and embellishment — a
            personal choice for everyday moments and special occasions.
          </p>
          <p className="mt-5 text-xs leading-6 text-muted-foreground">
            This concept does not make claims about the boutique’s founding history, makers or
            production process. Product details and current offerings should be confirmed with FIGS.
          </p>
          <Button className="figs-cta mt-8" asChild>
            <Link to="/collections">
              Explore the embroidery edit <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
