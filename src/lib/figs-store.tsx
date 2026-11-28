import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { calculateCartSubtotal, getProductBySlug, type CartLine } from "@/data/figs-products";

interface FigsStoreValue {
  cartItems: CartLine[];
  cartCount: number;
  cartSubtotal: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToBag: (productSlug: string) => void;
  setQuantity: (productSlug: string, quantity: number) => void;
  removeFromBag: (productSlug: string) => void;
  clearBag: () => void;
}

const FigsStoreContext = createContext<FigsStoreValue | null>(null);
const CART_STORAGE_KEY = "figs-demo-cart-v1";

function isCartLine(value: unknown): value is CartLine {
  if (
    typeof value !== "object" ||
    value === null ||
    !("productSlug" in value) ||
    !("quantity" in value)
  ) {
    return false;
  }

  if (typeof value.productSlug !== "string" || typeof value.quantity !== "number") return false;

  const product = getProductBySlug(value.productSlug);

  return (
    Number.isInteger(value.quantity) &&
    value.quantity > 0 &&
    product !== undefined &&
    product.price !== null
  );
}

export function FigsStoreProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) setCartItems(parsed.filter(isCartLine));
      }
    } catch {
      window.localStorage.removeItem(CART_STORAGE_KEY);
    }
    setStorageReady(true);
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // The bag still works in memory when browser storage is unavailable.
    }
  }, [cartItems, storageReady]);

  const addToBag = (productSlug: string) => {
    const product = getProductBySlug(productSlug);
    if (!product || product.price === null) return;
    setCartItems((current) => {
      const existing = current.find((line) => line.productSlug === productSlug);
      return existing
        ? current.map((line) =>
            line.productSlug === productSlug ? { ...line, quantity: line.quantity + 1 } : line,
          )
        : [...current, { productSlug, quantity: 1 }];
    });
  };

  const setQuantity = (productSlug: string, quantity: number) => {
    if (quantity < 1) {
      setCartItems((current) => current.filter((line) => line.productSlug !== productSlug));
      return;
    }
    setCartItems((current) =>
      current.map((line) => (line.productSlug === productSlug ? { ...line, quantity } : line)),
    );
  };

  const removeFromBag = (productSlug: string) => {
    setCartItems((current) => current.filter((line) => line.productSlug !== productSlug));
  };

  const value = useMemo(
    () => ({
      cartItems,
      cartCount: cartItems.reduce((count, item) => count + item.quantity, 0),
      cartSubtotal: calculateCartSubtotal(cartItems),
      cartOpen,
      setCartOpen,
      addToBag,
      setQuantity,
      removeFromBag,
      clearBag: () => setCartItems([]),
    }),
    [cartItems, cartOpen],
  );

  return <FigsStoreContext.Provider value={value}>{children}</FigsStoreContext.Provider>;
}

export function useFigsStore(): FigsStoreValue {
  const context = useContext(FigsStoreContext);
  if (!context) throw new Error("useFigsStore must be used inside FigsStoreProvider.");
  return context;
}
