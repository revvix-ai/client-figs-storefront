import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Sparkles, Truck, MessageCircle, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/figs/product-card";
import {
  PRODUCTS,
  HERO_IMAGE,
  CRAFT_IMAGE,
  CATEGORY_OPTIONS,
  WHATSAPP_URL,
} from "@/data/figs-products";
import { figsHead } from "@/lib/figs-head";
export const Route = createFileRoute("/")({
  head: () =>
    figsHead(
      "Tradition, Beautifully Worn",
      "Discover traditional hand-embroidered ensembles in this FIGS.pk fashion concept, from linen and winter suits to chiffon and shawls.",
      HERO_IMAGE,
    ),
  component: Home,
});
function Home() {
  return (
    <>
      <section className="figs-campaign figs-home-hero">
        <img
          src={HERO_IMAGE}
          alt="Concept fashion editorial featuring an embroidered ensemble"
          className="figs-hero-image"
        />
        <div className="figs-hero-shade" />
        <div className="figs-campaign-content figs-motion-in">
          <p className="text-xs">FIGS.pk · THE HAND EMBROIDERY EDIT</p>
          <h1 className="figs-display mt-5 text-6xl md:text-8xl">FIGS.pk</h1>
          <h2 className="font-display mt-3 text-4xl md:text-6xl">
            Tradition,
            <br />
            <span className="figs-brush">beautifully worn.</span>
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-7">
            Timeless hand-embroidered ensembles, thoughtfully curated for everyday elegance and
            special occasions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="figs-cta">
              <Link to="/collections">
                Explore collections <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="figs-light-link">
              <Link to="/collections" search={{ sort: "newest" }}>
                Discover new arrivals <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <span className="figs-concept-label absolute bottom-5 right-5">
          Concept campaign imagery
        </span>
        <span className="absolute bottom-6 left-6 hidden text-[10px] text-ivory md:block">
          01 / THE FIGS EDIT
        </span>
      </section>
      <section className="figs-section">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="figs-eyebrow">A wardrobe, thoughtfully curated</p>
            <h2 className="figs-display mt-3 text-4xl md:text-6xl">The collection edits</h2>
          </div>
          <Link to="/collections" className="hidden items-center gap-2 text-xs md:flex">
            Explore all <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="figs-collection-grid">
          {CATEGORY_OPTIONS.slice(1).map((cat, i) => {
            const image = PRODUCTS.find((p) => p.category === cat.value)?.image;
            return (
              <Link
                to="/collections"
                search={{ category: cat.value }}
                key={cat.value}
                className={`figs-collection-tile figs-edit-${i}`}
              >
                <img
                  loading="lazy"
                  src={image}
                  alt={`${cat.label} concept imagery`}
                  className="figs-collection-image"
                />
                <div className="figs-tile-caption">
                  <span className="text-[10px]">0{i + 1} / CONCEPT EDIT</span>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <h3 className="font-display text-3xl md:text-4xl">{cat.label}</h3>
                    <ArrowUpRight size={22} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="figs-section figs-section-tight figs-section-divider">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="figs-eyebrow">New expressions of timeless craftsmanship</p>
            <h2 className="figs-display mt-3 text-4xl md:text-6xl">Freshly curated</h2>
          </div>
          <Link
            to="/collections"
            search={{ sort: "newest" }}
            className="flex items-center gap-2 text-xs"
          >
            View all <ArrowUpRight size={16} />
          </Link>
        </div>
        <p className="mb-6 text-xs text-muted-foreground">
          Historical sample prices · Concept product photography
        </p>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {PRODUCTS.slice(0, 4).map((p) => (
            <ProductCard product={p} key={p.slug} />
          ))}
        </div>
      </section>
      <section className="figs-editorial-wash">
        <div className="figs-section grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
          <div className="relative">
            <img
              loading="lazy"
              src={CRAFT_IMAGE}
              alt="Concept close-up of hand embroidery"
              className="aspect-[5/4] w-full object-cover"
            />
            <span className="figs-concept-label absolute bottom-4 left-4">
              Concept craftsmanship image
            </span>
          </div>
          <div className="md:pl-14">
            <p className="figs-eyebrow">The beauty is in the detail</p>
            <h2 className="figs-display mt-5 text-5xl md:text-6xl">
              Every stitch
              <br />
              tells a story.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">
              Guddi Tanka, Pakka Tanka, Makri Tanka. Traditional embroidery brings a distinctive
              texture and character to the FIGS collection — a quiet celebration of textile
              artistry.
            </p>
            <Button asChild variant="outline" className="figs-cta mt-8">
              <Link to="/our-story">
                Discover our story <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <div className="figs-section figs-section-tight grid grid-cols-2 gap-8 md:grid-cols-4">
        {[
          { Icon: Scissors, title: "Traditional embroidery", copy: "Details with character" },
          { Icon: Truck, title: "Across Pakistan", copy: "Delivery concept · to be confirmed" },
          {
            Icon: Sparkles,
            title: "Thoughtfully curated",
            copy: "Linen, chiffon & winter fabrics",
          },
          {
            Icon: MessageCircle,
            title: "A personal connection",
            copy: "Enquire with FIGS on WhatsApp",
          },
        ].map(({ Icon, title, copy }) => (
          <div key={title} className="flex flex-col items-center gap-3 text-center">
            <Icon strokeWidth={1} size={24} />
            <h3 className="font-display text-xl">{title}</h3>
            <p className="text-[10px] text-muted-foreground">{copy}</p>
          </div>
        ))}
      </div>
      <section className="figs-campaign figs-winter-campaign">
        <img
          loading="lazy"
          src={PRODUCTS[1]?.image}
          className="figs-hero-image"
          alt="Winter embroidered suit concept"
        />
        <div className="figs-hero-shade" />
        <div className="figs-campaign-content">
          <p className="text-xs">TEXTURE. WARMTH. TRADITION.</p>
          <h2 className="figs-display mt-4 text-6xl md:text-7xl">The Winter Edit</h2>
          <p className="mt-5 max-w-sm text-sm leading-7">
            Soft Khaddar. Intricate cross stitch.
            <br />A new season, woven with character.
          </p>
          <Button asChild className="figs-cta mt-7">
            <Link to="/collections" search={{ category: "winter" }}>
              Shop winter collection <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <span className="figs-concept-label absolute bottom-4 right-4">Concept imagery</span>
      </section>
      <section className="figs-section">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="figs-eyebrow">Beyond the wardrobe</p>
            <h2 className="figs-display mt-3 text-4xl md:text-6xl">The FIGS journal</h2>
          </div>
          <Button asChild variant="outline" className="figs-cta">
            <Link to="/journal">
              Follow the thread <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-3 md:gap-6">
          {[PRODUCTS[0], PRODUCTS[4], PRODUCTS[5]].map(
            (p) =>
              p && (
                <Link key={p.slug} to="/journal" className="relative">
                  <img
                    loading="lazy"
                    src={p.image}
                    alt={p.imageAlt}
                    className="aspect-square w-full object-cover"
                  />
                  <span className="figs-concept-label absolute bottom-2 left-2">Concept</span>
                </Link>
              ),
          )}
        </div>
        <p className="mt-5 text-xs text-muted-foreground">
          Discover FIGS on Instagram and YouTube. This gallery is concept imagery, not published
          social posts.
        </p>
      </section>
    </>
  );
}
