"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

type Order = {
  _id: string;
  items: { name: string; price: number }[];
  createdAt: string;
};

export default function OrdersPage() {
  const { isLoggedIn, userEmail } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }

    fetch(`/api/cart?email=${userEmail}`)
      .then((res) => res.json())
      .then(setOrders);
  }, [isLoggedIn, userEmail]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Orders</h2>

      {orders.length === 0 && <p>No orders yet</p>}

      {orders.map((order) => (
        <div key={order._id} style={{ border: "1px solid #ccc", margin: 10 }}>
          <p>
            <b>Date:</b> {new Date(order.createdAt).toLocaleString()}
          </p>
          {order.items.map((item, i) => (
            <p key={i}>
              {item.name} – ₹{item.price}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
