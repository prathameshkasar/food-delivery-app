import { useEffect, useState } from "react";
import api from "../services/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/orders/my-orders")
      .then(({ data }) => setOrders(data))
      .catch(() => setError("Unable to retrieve your orders"));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {error && <p className="text-red-600">{error}</p>}

      {orders.length === 0 && !error && (
        <p className="text-stone-500">You have not placed any orders yet.</p>
      )}

      <div className="space-y-5">
        {orders.map((order) => (
          <div key={order._id} className="bg-white rounded-2xl shadow p-6">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <p className="font-bold">Order #{order._id.slice(-8)}</p>
                <p className="text-sm text-stone-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>

              <span className="bg-orange-100 text-orange-700 px-3 py-2 rounded-full text-sm font-bold">
                {order.status}
              </span>
            </div>

            <div className="mt-5 space-y-2">
              {order.items.map((item, index) => (
                <p key={index}>
                  {item.name} × {item.quantity} — ₹{item.price * item.quantity}
                </p>
              ))}
            </div>

            <p className="font-bold mt-5">
              Total: ₹{order.totalAmount}
            </p>

            <p className="text-sm text-stone-500 mt-2">
              Delivery: {order.deliveryAddress}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
