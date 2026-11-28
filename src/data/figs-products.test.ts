import { describe, expect, it } from "vitest";

import { calculateCartSubtotal, PRODUCTS, WHATSAPP_NUMBER } from "@/data/figs-products";

describe("FIGS sample catalog pricing", () => {
  it("keeps the published historical demonstration prices exact", () => {
    expect(PRODUCTS.map((product) => product.price)).toEqual([
      3200,
      3500,
      3650,
      3200,
      null,
      null,
    ]);
  });

  it("does not assign a checkout price to enquiry-only samples", () => {
    const enquiryProducts = PRODUCTS.filter((product) => product.price === null);
    expect(enquiryProducts.map((product) => product.name)).toEqual([
      "Chiffon Makri Tanka",
      "Marina Kalamkari Embroidered Shawl",
    ]);
  });

  it("calculates totals from the supplied demonstration prices", () => {
    expect(
      calculateCartSubtotal([
        { productSlug: "linen-guddi-tanka-3pc", quantity: 2 },
        { productSlug: "soft-khaddar-cross-stitch-3pc", quantity: 1 },
      ]),
    ).toBe(9900);
  });

  it("uses the supplied FIGS WhatsApp contact number", () => {
    expect(WHATSAPP_NUMBER).toBe("923119600784");
  });
});