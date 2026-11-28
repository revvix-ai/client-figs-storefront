import { describe, it, expect } from "vitest";
import { discoverProducts, type DiscoveryFilters } from "./figs-discovery";
const filters: DiscoveryFilters = {
  category: "all",
  query: "",
  fabric: "",
  embroidery: "",
  pieces: "",
  price: "",
  sort: "featured",
};
describe("Collection discovery", () => {
  it("finds winter suits by category", () =>
    expect(discoverProducts({ ...filters, category: "winter" }).map((p) => p.slug)).toEqual([
      "soft-khaddar-cross-stitch-3pc",
    ]));
  it("searches embroidery names", () =>
    expect(discoverProducts({ ...filters, query: "guddi" }).map((p) => p.price)).toEqual([3200]));
  it("filters fabric", () =>
    expect(discoverProducts({ ...filters, fabric: "Linen" }).map((p) => p.price)).toEqual([
      3200, 3200,
    ]));
  it("filters embroidery", () =>
    expect(discoverProducts({ ...filters, embroidery: "Pakka Tanka" }).map((p) => p.price)).toEqual(
      [3650, 3200],
    ));
  it("filters two-piece designs", () =>
    expect(discoverProducts({ ...filters, pieces: "2" }).map((p) => p.name)).toEqual([
      "Chiffon Makri Tanka",
    ]));
  it("excludes enquiry items from known-price filters", () =>
    expect(discoverProducts({ ...filters, price: "3200" }).map((p) => p.price)).toEqual([
      3200, 3200,
    ]));
  it("sorts known prices first and enquiry prices last", () =>
    expect(discoverProducts({ ...filters, sort: "price-low" }).map((p) => p.price)).toEqual([
      3200,
      3200,
      3500,
      3650,
      null,
      null,
    ]));
  it("returns no results for an unmatched search", () =>
    expect(discoverProducts({ ...filters, query: "no-such-design" })).toEqual([]));
});
