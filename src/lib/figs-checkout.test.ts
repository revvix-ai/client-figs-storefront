import { describe, it, expect } from "vitest";
import { validateCheckout, type CheckoutDetails } from "./figs-checkout";
const sample: CheckoutDetails = {
  name: "Sample Visitor",
  phone: "03001234567",
  city: "Multan",
  address: "Sample Street",
  landmark: "",
  instructions: "",
};
describe("Simulated checkout requirements", () => {
  it("requires a full name", () =>
    expect(validateCheckout({ ...sample, name: "" }, 0).name).toBeDefined());
  it("requires a valid Pakistani mobile number", () => {
    expect(validateCheckout({ ...sample, phone: "123" }, 0).phone).toBeDefined();
    expect(validateCheckout({ ...sample, phone: "+92 311 9600784" }, 0)).toEqual({});
  });
  it("requires a city", () =>
    expect(validateCheckout({ ...sample, city: "" }, 1).city).toBeDefined());
  it("requires an address", () =>
    expect(validateCheckout({ ...sample, address: "" }, 1).address).toBeDefined());
  it("allows optional landmark and delivery instructions to be empty", () =>
    expect(validateCheckout(sample, 1)).toEqual({}));
});
