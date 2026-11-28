import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Menu,
  Search,
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  Instagram,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useFigsStore } from "@/lib/figs-store";
import {
  CATEGORY_OPTIONS,
  getProductBySlug,
  formatPrice,
  WHATSAPP_URL,
} from "@/data/figs-products";
import logo from "@/assets/figs-logo.jpg";
export function QuantityControl({
  quantity,
  onChange,
}: {
  quantity: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="inline-flex items-center border">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Decrease quantity"
        onClick={() => onChange(quantity - 1)}
      >
        <Minus />
      </Button>
      <span className="w-8 text-center text-sm">{quantity}</span>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Increase quantity"
        onClick={() => onChange(quantity + 1)}
      >
        <Plus />
      </Button>
    </div>
  );
}
export function BagLines() {
  const store = useFigsStore();
  return (
    <div className="divide-y">
      {store.cartItems.map((line) => {
        const product = getProductBySlug(line.productSlug);
        if (!product || product.price === null) return null;
        return (
          <div key={line.productSlug} className="flex gap-4 py-5">
            <img
              src={product.image}
              alt={product.imageAlt}
              className="h-28 w-20 shrink-0 object-cover"
            />
            <div className="min-w-0 flex-1">
              <Link
                to="/product/$slug"
                params={{ slug: product.slug }}
                onClick={() => store.setCartOpen(false)}
                className="font-display text-xl leading-tight"
              >
                {product.name}
              </Link>
              <p className="my-2 text-xs">{formatPrice(product.price * line.quantity)}</p>
              <div className="flex justify-between">
                <QuantityControl
                  quantity={line.quantity}
                  onChange={(value) => store.setQuantity(product.slug, value)}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Remove ${product.name}`}
                  onClick={() => store.removeFromBag(product.slug)}
                >
                  <Trash2 />
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export function Storefront({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const store = useFigsStore();
  return (
    <div className="figs-page">
      <div className="figs-makers-mark">
        <span className="figs-makers-flower" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </span>
        <span className="figs-makers-text">From Multan, Pakistan</span>
      </div>
      <header className="figs-header">
        <div className="figs-header-inner">
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              className="lg:hidden"
              aria-label="Open menu"
              onClick={() => setMenu(true)}
            >
              <Menu />
            </Button>
            <Link to="/" aria-label="FIGS.pk home">
              <img src={logo} alt="FIGS" className="figs-brand-logo" />
            </Link>
          </div>
          <nav className="hidden items-center gap-7 lg:flex">
            <Link to="/collections" search={{ sort: "newest" }} className="figs-nav-link">
              New Arrivals
            </Link>
            <Link to="/collections" className="figs-nav-link">
              Collections
            </Link>
            <Link to="/collections" search={{ category: "winter" }} className="figs-nav-link">
              Winter Edit
            </Link>
            <Link to="/collections" search={{ category: "shawls" }} className="figs-nav-link">
              Shawls
            </Link>
            <Link to="/our-story" className="figs-nav-link">
              Our Story
            </Link>
          </nav>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" asChild title="Search collections">
              <Link to="/collections" search={{ search: true }} aria-label="Search collections">
                <Search />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="figs-header-icon"
              aria-label="Open shopping bag"
              onClick={() => store.setCartOpen(true)}
            >
              <ShoppingBag />
              {store.cartCount > 0 && <span className="figs-bag-count">{store.cartCount}</span>}
            </Button>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="figs-footer">
        <div className="figs-section figs-section-tight grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="font-display text-5xl">
              FIGS<span className="text-sm">.pk</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm opacity-70">
              Traditional threads. Contemporary elegance.
            </p>
            <p className="mt-3 text-xs opacity-60">Multan, Pakistan</p>
          </div>
          <div>
            <h2 className="mb-5 text-xs">THE COLLECTIONS</h2>
            <div className="space-y-3 text-xs">
              {CATEGORY_OPTIONS.slice(1).map((cat) => (
                <Link
                  className="block"
                  key={cat.value}
                  to="/collections"
                  search={{ category: cat.value }}
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="mb-5 text-xs">FIGS WORLD</h2>
            <div className="space-y-3 text-xs">
              <Link className="block" to="/our-story">
                Our Story
              </Link>
              <Link className="block" to="/journal">
                Fashion Journal
              </Link>
              <Link className="block" to="/customer-care">
                Customer Care
              </Link>
              <Link className="block" to="/owner-preview">
                Owner Preview
              </Link>
            </div>
          </div>
          <div>
            <h2 className="mb-5 text-xs">LET’S CONNECT</h2>
            <div className="space-y-3 text-xs">
              <a
                className="block"
                href="https://www.instagram.com/figs.pk/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram ↗
              </a>
              <a
                className="block"
                href="https://www.youtube.com/@Figsclothing"
                target="_blank"
                rel="noreferrer"
              >
                YouTube ↗
              </a>
              <a className="block" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                WhatsApp · +92 311 9600784 ↗
              </a>
            </div>
          </div>
        </div>
        <div className="figs-section !py-6 border-t figs-footer-rule flex flex-wrap justify-between gap-3 text-[10px] opacity-60">
          <span>© FIGS.pk · Unofficial concept by Revvix AI</span>
          <span>
            Design demonstration only. No real orders or payments. Historical sample prices.
          </span>
        </div>
      </footer>
      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="left" className="w-[85%] overflow-y-auto">
          <SheetTitle className="font-display text-4xl">FIGS.pk</SheetTitle>
          <SheetDescription>Collections & craftsmanship</SheetDescription>
          <nav className="mt-10 flex flex-col gap-7 font-display text-3xl">
            <Link to="/" onClick={() => setMenu(false)}>
              Home
            </Link>
            <Link to="/collections" onClick={() => setMenu(false)}>
              Collections
            </Link>
            {CATEGORY_OPTIONS.slice(1).map((cat) => (
              <Link
                key={cat.value}
                to="/collections"
                search={{ category: cat.value }}
                onClick={() => setMenu(false)}
              >
                {cat.label}
              </Link>
            ))}
            <Link to="/our-story" onClick={() => setMenu(false)}>
              Our Story
            </Link>
            <Link to="/journal" onClick={() => setMenu(false)}>
              Journal
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
      <Sheet open={store.cartOpen} onOpenChange={store.setCartOpen}>
        <SheetContent className="flex w-full flex-col sm:max-w-md">
          <SheetTitle className="font-display text-3xl">
            Your shopping bag ({store.cartCount})
          </SheetTitle>
          <SheetDescription>Historical sample prices · Demonstration only</SheetDescription>
          {store.cartCount === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-5">
              <ShoppingBag size={40} strokeWidth={1} />
              <p className="font-display text-3xl">A little room for beauty.</p>
              <Button className="figs-cta" asChild>
                <Link to="/collections" onClick={() => store.setCartOpen(false)}>
                  Explore collections
                </Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto">
                <BagLines />
              </div>
              <div className="border-t pt-5">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(store.cartSubtotal)}</span>
                </div>
                <p className="my-4 text-xs text-muted-foreground">
                  Delivery terms require owner confirmation.
                </p>
                <Button asChild className="figs-cta w-full">
                  <Link to="/checkout" onClick={() => store.setCartOpen(false)}>
                    Demo checkout <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="ghost" className="mt-2 w-full">
                  <Link to="/bag" onClick={() => store.setCartOpen(false)}>
                    View shopping bag
                  </Link>
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
