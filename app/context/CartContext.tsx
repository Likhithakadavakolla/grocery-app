"use client";

import { createContext, useContext, useState } from "react";
import { useAuth } from "./AuthContext";

type CartItem = {
  id: number;
  name: string;
  price: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (index: number) => void;
  saveCartToDB: () => Promise<void>;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { isLoggedIn, userEmail } = useAuth();

  function addToCart(item: CartItem) {
    if (!isLoggedIn) {
      alert("Login first 🔒");
      return;
    }
    setCart((prev) => [...prev, item]);
  }

  function removeFromCart(index: number) {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }

  async function saveCartToDB() {
    if (!isLoggedIn || !userEmail) {
      alert("Login first 🔒");
      return;
    }

    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: userEmail,
        items: cart,
      }),
    });

    if (!res.ok) {
      alert("Error saving cart ❌");
      return;
    }

    setCart([]);
    alert("Order placed successfully ✅");
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, saveCartToDB }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
