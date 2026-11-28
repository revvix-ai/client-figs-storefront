import { PRODUCTS } from "@/data/figs-products";
export const DEMO_ORDERS = [
  { id: "DEMO-1001", customer: "Sample Customer A", city: "Multan", amount: 6400, status: "New" },
  {
    id: "DEMO-1002",
    customer: "Sample Customer B",
    city: "Lahore",
    amount: 3500,
    status: "Preparing",
  },
  {
    id: "DEMO-1003",
    customer: "Sample Customer C",
    city: "Karachi",
    amount: 3650,
    status: "Dispatched",
  },
];
export const DEMO_STATUS_OPTIONS = ["New", "Preparing", "Dispatched", "Delivered", "Cancelled"];
export function createDemoInventory() {
  return PRODUCTS.map((p, i) => ({ ...p, stock: [8, 2, 5, 1, 4, 3][i] ?? 0, available: true }));
}
