"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("mednow_cart");
    if (stored) setItems(JSON.parse(stored));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("mednow_cart", JSON.stringify(items));
  }, [items, loaded]);

  function addItem(medicine) {
    setItems((prev) => {
      const existing = prev.find((i) => i.medicineId === medicine.medicineId);
      if (existing) {
        return prev.map((i) =>
          i.medicineId === medicine.medicineId ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...medicine, qty: 1 }];
    });
  }

  function updateQty(medicineId, qty) {
    setItems((prev) => {
      if (qty <= 0) return prev.filter((i) => i.medicineId !== medicineId);
      return prev.map((i) => (i.medicineId === medicineId ? { ...i, qty } : i));
    });
  }

  function clearCart() {
    setItems([]);
  }

  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, updateQty, clearCart, totalQty, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
