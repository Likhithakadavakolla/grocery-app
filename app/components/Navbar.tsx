"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import { useAuth } from "@/app/context/AuthContext";

export default function Navbar() {
  const { cart } = useCart();
  const { isLoggedIn, logout } = useAuth();

  return (
    <nav
      style={{
        backgroundColor: "#0a9f38",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
      }}
    >
      <h2>🛒 Grocery App</h2>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link href="/" style={{ color: "white" }}>
          Home
        </Link>

        <Link href="/products" style={{ color: "white" }}>
          Products
        </Link>

        {/* ✅ SHOW ORDERS ONLY WHEN LOGGED IN */}
        {isLoggedIn && (
          <Link href="/orders" style={{ color: "white" }}>
            Orders
          </Link>
        )}

        <Link href="/cart" style={{ color: "white" }}>
          Cart ({cart.length})
        </Link>

        {isLoggedIn ? (
          <button
            onClick={logout}
            style={{
              background: "white",
              color: "#0a9f38",
              border: "none",
              padding: "6px 12px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        ) : (
          <Link href="/login" style={{ color: "white" }}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
