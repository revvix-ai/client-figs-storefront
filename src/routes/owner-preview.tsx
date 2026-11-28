import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Package,
  ShoppingBag,
  CircleDollarSign,
  AlertCircle,
  RotateCcw,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { formatPrice } from "@/data/figs-products";
import { createDemoInventory, DEMO_ORDERS, DEMO_STATUS_OPTIONS } from "@/data/figs-owner-demo";
import { figsHead } from "@/lib/figs-head";
export const Route = createFileRoute("/owner-preview")({
  head: () =>
    figsHead(
      "Owner preview",
      "Explore fictional FIGS.pk product management and sample orders. Client-side demonstration only; no live inventory or customer data.",
    ),
  component: OwnerPreview,
});
function OwnerPreview() {
  const [products, setProducts] = useState(createDemoInventory);
  const [orders, setOrders] = useState(DEMO_ORDERS);
  const [tab, setTab] = useState("products");
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const lowStock = products.filter((p) => p.stock <= 2);
  return (
    <section className="figs-section figs-section-tight">
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="figs-eyebrow">FIGS.pk · Owner preview</p>
          <h1 className="figs-display mt-3 text-5xl">Your boutique, at a glance.</h1>
          <p className="mt-5 text-xs leading-6 text-muted-foreground">
            All figures, customers, stock and orders are fictional demonstration data.
            <br />
            Changes affect this preview only and reset when you leave. No sign-in or live business
            data.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            setProducts(createDemoInventory());
            setOrders(DEMO_ORDERS);
            setEditing(null);
            setNotice("Demonstration reset.");
          }}
        >
          <RotateCcw /> Reset demo
        </Button>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-6 border-y py-7 lg:grid-cols-4">
        {[
          { label: "Sample products", value: products.length, Icon: Package },
          { label: "Fictional orders", value: orders.length, Icon: ShoppingBag },
          {
            label: "Sample order value",
            value: formatPrice(orders.reduce((s, o) => s + o.amount, 0)),
            Icon: CircleDollarSign,
          },
          { label: "Fictional low stock", value: lowStock.length, Icon: AlertCircle },
        ].map(({ label, value, Icon }) => (
          <div key={label}>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Icon size={17} />
              {label}
            </div>
            <p className="font-display mt-3 text-3xl">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex gap-2 border-b pb-4">
        <Button
          variant={tab === "products" ? "default" : "ghost"}
          onClick={() => setTab("products")}
        >
          <Package /> Products
        </Button>
        <Button variant={tab === "orders" ? "default" : "ghost"} onClick={() => setTab("orders")}>
          <ShoppingBag /> Sample orders
        </Button>
      </div>
      {notice && (
        <p role="status" className="mt-5 text-sm">
          {notice}
        </p>
      )}
      {tab === "products" ? (
        <>
          <div className="mt-6 border-l-2 border-primary pl-4 text-xs leading-6">
            <strong>Fictional low-stock examples:</strong>{" "}
            {lowStock.map((p) => `${p.name} (${p.stock} sample units)`).join(" · ")}
          </div>
          <div className="mt-6 divide-y">
            {products.map((p) => (
              <div
                key={p.slug}
                className="grid items-center gap-4 py-6 sm:grid-cols-[72px_1fr_170px_100px]"
              >
                <img src={p.image} alt={p.imageAlt} className="h-24 w-[72px] object-cover" />
                <div>
                  <h2 className="font-display text-2xl">{p.name}</h2>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {p.fabric} · {p.stock} fictional units
                  </p>
                </div>
                <div>
                  {editing === p.slug ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const value = Number(draft);
                        if (!draft.trim() || !Number.isFinite(value) || value < 0) {
                          setError("Enter a valid non-negative sample price.");
                          return;
                        }
                        setProducts((prev) =>
                          prev.map((item) =>
                            item.slug === p.slug ? { ...item, price: value } : item,
                          ),
                        );
                        setEditing(null);
                        setNotice(
                          "Sample price updated in owner preview only. Storefront prices are unchanged.",
                        );
                      }}
                    >
                      <label className="text-xs">
                        Demo price (PKR)
                        <input
                          aria-label={`Demo price for ${p.name}`}
                          className="figs-input mt-2"
                          type="number"
                          min="0"
                          value={draft}
                          onChange={(e) => setDraft(e.target.value)}
                        />
                      </label>
                      <div className="mt-2 flex gap-2">
                        <Button type="submit" size="icon" aria-label="Save sample price">
                          <Check />
                        </Button>
                        <Button type="button" variant="ghost" onClick={() => setEditing(null)}>
                          Cancel
                        </Button>
                      </div>
                      {error && (
                        <p role="alert" className="text-xs text-destructive">
                          {error}
                        </p>
                      )}
                    </form>
                  ) : (
                    <>
                      <p className="text-sm">
                        {p.price === null ? "Price on enquiry" : formatPrice(p.price)}
                      </p>
                      <Button
                        variant="ghost"
                        className="mt-1 px-0 text-xs"
                        onClick={() => {
                          setEditing(p.slug);
                          setDraft(p.price === null ? "" : String(p.price));
                          setError("");
                        }}
                      >
                        Edit demo price
                      </Button>
                    </>
                  )}
                </div>
                <label className="flex items-center gap-2 text-xs">
                  <Switch
                    aria-label={`Sample availability for ${p.name}`}
                    checked={p.available}
                    onCheckedChange={(value) => {
                      setProducts((prev) =>
                        prev.map((item) =>
                          item.slug === p.slug ? { ...item, available: value } : item,
                        ),
                      );
                      setNotice("Sample availability updated in owner preview only.");
                    }}
                  />
                  {p.available ? "Available" : "Hidden"}
                </label>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-5 divide-y">
          {orders.map((o) => (
            <div key={o.id} className="grid gap-4 py-6 sm:grid-cols-[1fr_1fr_1fr_170px]">
              <div>
                <h2 className="font-display text-2xl">{o.id}</h2>
                <p className="text-xs text-muted-foreground">Fictional order</p>
              </div>
              <div className="text-sm">
                {o.customer}
                <p className="mt-1 text-xs text-muted-foreground">{o.city}</p>
              </div>
              <p className="text-sm">{formatPrice(o.amount)}</p>
              <label className="text-xs">
                Demo status
                <select
                  aria-label={`Status for ${o.id}`}
                  className="figs-select mt-2"
                  value={o.status}
                  onChange={(e) => {
                    setOrders((prev) =>
                      prev.map((order) =>
                        order.id === o.id ? { ...order, status: e.target.value } : order,
                      ),
                    );
                    setNotice(`${o.id} sample status updated.`);
                  }}
                >
                  {DEMO_STATUS_OPTIONS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
