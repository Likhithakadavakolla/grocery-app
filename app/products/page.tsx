"use client";

import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductsPage() {
  const { addToCart } = useCart();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        🛍️ Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border p-4 rounded shadow hover:shadow-lg transition"
          >
            <h2 className="font-semibold text-lg">
              {product.name}
            </h2>
            <p className="text-gray-600">
              {product.price}
            </p>
            <button
              onClick={() => addToCart(product)}
              className="mt-3 w-full bg-green-600 text-white py-1 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}