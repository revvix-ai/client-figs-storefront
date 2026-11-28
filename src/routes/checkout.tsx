import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFigsStore } from "@/lib/figs-store";
import { getProductBySlug, formatPrice } from "@/data/figs-products";
import { validateCheckout, type CheckoutDetails } from "@/lib/figs-checkout";
import { figsHead } from "@/lib/figs-head";
export const Route = createFileRoute("/checkout")({
  head: () =>
    figsHead(
      "Demo checkout",
      "Try the FIGS.pk simulated checkout. No customer details are sent, and no real order or payment is processed.",
    ),
  component: Checkout,
});
function Checkout() {
  const store = useFigsStore();
  const [step, setStep] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const [total, setTotal] = useState(0);
  const [details, setDetails] = useState<CheckoutDetails>({
    name: "",
    phone: "",
    city: "",
    address: "",
    landmark: "",
    instructions: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutDetails, string>>>({});
  const steps = ["Customer", "Delivery", "Payment", "Review"];
  const field = (key: keyof CheckoutDetails, label: string, optional = false) => (
    <label className="block text-sm" key={key}>
      {label}
      {optional ? " (optional)" : ""}
      <input
        aria-label={label}
        className="figs-input mt-2"
        value={details[key]}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        onChange={(e) => setDetails((prev) => ({ ...prev, [key]: e.target.value }))}
        type={key === "phone" ? "tel" : "text"}
        autoComplete="off"
      />
      {errors[key] && (
        <span id={`${key}-error`} role="alert" className="mt-2 block text-xs text-destructive">
          {errors[key]}
        </span>
      )}
    </label>
  );
  if (confirmed)
    return (
      <section className="figs-section max-w-2xl py-20 text-center">
        <span className="inline-grid size-16 place-items-center rounded-full bg-primary">
          <Check size={30} />
        </span>
        <p className="figs-eyebrow mt-7">Demo complete</p>
        <h1 className="figs-display mt-4 text-5xl">A beautiful choice.</h1>
        <p className="mt-6 text-sm leading-7">
          Your simulated checkout is complete.
          <br />
          <strong>No actual order has been placed.</strong>
          <br />
          No payment was taken or customer information sent to FIGS.
        </p>
        <p className="my-6 text-sm">Demo subtotal: {formatPrice(total)}</p>
        <Button asChild className="figs-cta">
          <Link to="/collections">
            Continue exploring <ArrowRight />
          </Link>
        </Button>
      </section>
    );
  return (
    <section className="figs-section figs-section-tight">
      <p className="figs-eyebrow">Demo Checkout</p>
      <h1 className="figs-display mt-4 text-5xl">Your next beautiful chapter.</h1>
      <p className="mt-5 text-xs leading-6 text-muted-foreground">
        Demonstration only. Use sample details; nothing is sent or saved. No real order or payment.
      </p>
      {store.cartCount === 0 ? (
        <div className="py-16">
          <p>Your shopping bag is empty.</p>
          <Button className="figs-cta mt-6" asChild>
            <Link to="/collections">Explore collections</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <ol className="mb-10 grid grid-cols-4 border-b">
              {steps.map((s, i) => (
                <li
                  key={s}
                  className={`border-b-2 pb-4 text-xs ${step === i ? "border-foreground text-foreground" : "border-transparent text-muted-foreground"}`}
                >
                  {i + 1}. {s}
                </li>
              ))}
            </ol>
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                const nextErrors = validateCheckout(details, step);
                setErrors(nextErrors);
                if (Object.keys(nextErrors).length) return;
                if (step < 3) setStep(step + 1);
                else {
                  setTotal(store.cartSubtotal);
                  store.clearBag();
                  setDetails({
                    name: "",
                    phone: "",
                    city: "",
                    address: "",
                    landmark: "",
                    instructions: "",
                  });
                  setConfirmed(true);
                }
              }}
            >
              <h2 className="font-display mb-7 text-3xl">
                {
                  [
                    "Customer details",
                    "Delivery address",
                    "Payment selection",
                    "Review your demo order",
                  ][step]
                }
              </h2>
              <div className="space-y-5">
                {step === 0 && (
                  <>
                    {field("name", "Full name")}
                    {field("phone", "Phone number")}
                  </>
                )}
                {step === 1 && (
                  <>
                    {field("city", "City")}
                    {field("address", "Address")}
                    {field("landmark", "Landmark", true)}
                    {field("instructions", "Delivery instructions", true)}
                  </>
                )}
                {step === 2 && (
                  <>
                    <label className="flex items-center gap-3 border p-5">
                      <input type="radio" name="payment" checked readOnly />
                      Cash on Delivery · Sample option
                    </label>
                    <p className="text-xs leading-6 text-muted-foreground">
                      No cash will be collected. Card and bank payments are not enabled in this
                      demonstration.
                    </p>
                  </>
                )}
                {step === 3 && (
                  <>
                    <dl className="space-y-4 text-sm">
                      <div>
                        <dt className="text-muted-foreground">Customer</dt>
                        <dd>
                          {details.name} · {details.phone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">Delivery</dt>
                        <dd>
                          {details.address}, {details.city}
                          {details.landmark && ` · ${details.landmark}`}
                        </dd>
                      </div>
                      {details.instructions && (
                        <div>
                          <dt>Instructions</dt>
                          <dd>{details.instructions}</dd>
                        </div>
                      )}
                      <div>
                        <dt className="text-muted-foreground">Payment</dt>
                        <dd>Cash on Delivery · Demonstration only</dd>
                      </div>
                    </dl>
                    <p className="border-t pt-5 text-xs leading-6">
                      Completing this step simulates checkout only. No information is transmitted to
                      FIGS, and no order is placed.
                    </p>
                  </>
                )}
              </div>
              <div className="mt-8 flex justify-between gap-3">
                {step > 0 ? (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      setErrors({});
                      setStep(step - 1);
                    }}
                  >
                    <ArrowLeft /> Back
                  </Button>
                ) : (
                  <Button asChild variant="ghost">
                    <Link to="/bag">
                      <ArrowLeft /> Bag
                    </Link>
                  </Button>
                )}
                <Button type="submit" className="figs-cta">
                  {step === 3 ? "Complete demo" : "Continue"} <ArrowRight />
                </Button>
              </div>
            </form>
          </div>
          <aside className="border-t pt-6">
            <h2 className="font-display text-3xl">Your edit · {store.cartCount} items</h2>
            <div className="mt-4 divide-y">
              {store.cartItems.map((line) => {
                const p = getProductBySlug(line.productSlug);
                return p && p.price !== null ? (
                  <div className="flex gap-4 py-4" key={line.productSlug}>
                    <img src={p.image} alt={p.imageAlt} className="h-20 w-16 object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-xl">{p.name}</p>
                      <p className="mt-2 text-xs">
                        Qty {line.quantity} · {formatPrice(p.price * line.quantity)}
                      </p>
                    </div>
                  </div>
                ) : null;
              })}
            </div>
            <div className="mt-4 border-t pt-5">
              <div className="flex justify-between">
                <span>Sample subtotal</span>
                <span>{formatPrice(store.cartSubtotal)}</span>
              </div>
              <div className="mt-3 flex justify-between text-xs text-muted-foreground">
                <span>Delivery</span>
                <span>To be confirmed</span>
              </div>
            </div>
            <p className="mt-6 flex gap-2 text-xs text-muted-foreground">
              <ShieldCheck size={18} /> Your details stay in this page only.
            </p>
          </aside>
        </div>
      )}
    </section>
  );
}
