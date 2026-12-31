import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartItem, Product, ProductVariant } from '@/types/catalog';
import { BRAND } from '@/config/brand';

const STORAGE_KEY = 'driptee_studio_cart_v1';

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  totalItems: number;
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  amountToFreeShippingInr: number;
  lastAddedAt: number | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadPersistedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() =>
    typeof window === 'undefined' ? [] : loadPersistedCart()
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedAt, setLastAddedAt] = useState<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [items]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((product: Product, variant: ProductVariant, quantity = 1) => {
    if (variant.priceInr === null || !variant.available) return;
    const key = `${product.id}::${variant.id}`;
    const thumb = product.images[0]?.src ?? '';

    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: Math.min(i.quantity + quantity, 99) } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          handle: product.handle,
          title: product.title,
          variantId: variant.id,
          variantTitle: variant.title,
          priceInr: variant.priceInr!,
          quantity: Math.max(1, quantity),
          image: thumb,
          shopifyVariantId: product.shopifyVariantId,
        },
      ];
    });
    setLastAddedAt(Date.now());
    setIsDrawerOpen(true);
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, quantity: Math.min(quantity, 99) } : i))
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotalInr = items.reduce((sum, i) => sum + i.priceInr * i.quantity, 0);
    const qualifiesFree = subtotalInr === 0 || subtotalInr > BRAND.shipping.freeThresholdInr;
    const shippingInr = qualifiesFree ? 0 : BRAND.shipping.flatFeeInr;
    const totalInr = subtotalInr + shippingInr;
    const amountToFreeShippingInr = Math.max(0, BRAND.shipping.freeThresholdInr + 1 - subtotalInr);

    return {
      items,
      isDrawerOpen,
      totalItems,
      subtotalInr,
      shippingInr,
      totalInr,
      amountToFreeShippingInr: subtotalInr > 0 ? amountToFreeShippingInr : BRAND.shipping.freeThresholdInr + 1,
      lastAddedAt,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [items, isDrawerOpen, lastAddedAt, openDrawer, closeDrawer, addItem, updateQuantity, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
