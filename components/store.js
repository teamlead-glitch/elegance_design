'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { freeBoxes, getProductBySku } from '@/lib/data';

const StoreCtx = createContext(null);
const DEMO_CART = { 'CP-0142': 20, 'SQ-0044': 8, 'FJ-0207': 12 };

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(DEMO_CART);
  const [auth, setAuth] = useState('guest'); // visitors start logged out
  const [lastOrder, setLastOrder] = useState(null);
  const [toast, setToast] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem('ef-store-v2') || 'null');
      if (s) {
        if (s.cart) setCart(s.cart);
        if (s.auth) setAuth(s.auth);
        if (s.lastOrder) setLastOrder(s.lastOrder);
      }
    } catch (e) {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem('ef-store-v2', JSON.stringify({ cart, auth, lastOrder }));
  }, [cart, auth, lastOrder, ready]);

  const notify = useCallback((message, tone = 'success') => {
    setToast({ message, tone });
    clearTimeout(window.__efToast);
    window.__efToast = setTimeout(() => setToast(null), 2800);
  }, []);

  const setQty = useCallback((sku, qty) => {
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[sku];
      else next[sku] = qty;
      return next;
    });
  }, []);

  const add = useCallback((sku, qty) => setCart((c) => ({ ...c, [sku]: (c[sku] || 0) + qty })), []);
  const clear = useCallback(() => setCart({}), []);

  const lines = useMemo(
    () =>
      Object.entries(cart)
        .map(([sku, qty]) => {
          const product = getProductBySku(sku);
          if (!product) return null;
          const free = freeBoxes(product, qty);
          return { product, qty, free, total: qty + free };
        })
        .filter(Boolean),
    [cart]
  );

  const totals = useMemo(
    () => lines.reduce((t, l) => ({ paid: t.paid + l.qty, free: t.free + l.free, boxes: t.boxes + l.total }), { paid: 0, free: 0, boxes: 0 }),
    [lines]
  );

  const value = { cart, lines, totals, setQty, add, clear, ready, auth, setAuth, isApproved: auth === 'approved', lastOrder, setLastOrder, toast, notify };
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export const useStore = () => useContext(StoreCtx);
