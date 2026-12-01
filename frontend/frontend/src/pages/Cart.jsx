import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Cart() {
  const {
    items,
    total,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const checkout = async (event) => {
    event.preventDefault();

    if (!user) {
      navigate("/login");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await api.post("/orders", {
        items: items.map((item) => ({
          foodId: item._id,
          quantity: item.quantity
        })),
        deliveryAddress: address,
        phone
      });

      clearCart();
      navigate("/orders");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to place order"
      );
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-24">
        <h1 className="text-3xl font-bold">Your cart is empty</h1>
        <Link to="/" className="inline-block mt-5 bg-orange-600 text-white px-6 py-3 rounded-xl">
          Explore Food
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-bold mb-7">Your Shopping Cart</h1>

      <div className="bg-white rounded-2xl shadow p-6">
        {items.map((item) => (
          <div key={item._id} className="flex justify-between items-center border-b py-5 gap-4">
            <div>
              <h3 className="font-bold">{item.name}</h3>
              <p className="text-stone-500">₹{item.price} each</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                className="border px-3 py-1 rounded"
              >
                -
              </button>

              {item.quantity}

              <button
                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                className="border px-3 py-1 rounded"
              >
                +
              </button>

              <button
                onClick={() => removeFromCart(item._id)}
                className="text-red-600"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="text-right text-2xl font-bold mt-6">
          Total: ₹{total}
        </div>

        <form onSubmit={checkout} className="mt-8 space-y-4">
          <h2 className="text-xl font-bold">Delivery Details</h2>

          <textarea
            className="w-full border p-3 rounded-xl"
            placeholder="Enter your complete delivery address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <input
            className="w-full border p-3 rounded-xl"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <p className="text-sm text-stone-500">
            Payment method: Cash on Delivery (demo)
          </p>

          {message && <p className="text-red-600">{message}</p>}

          <button
            disabled={loading}
            className="w-full bg-orange-600 text-white p-3 rounded-xl font-bold disabled:opacity-50"
          >
            {loading ? "Placing order..." : "Place Order"}
          </button>
        </form>
      </div>
    </div>
  );
}
