import { useEffect, useState } from "react";
import api from "../services/api";

const initialForm = {
  name: "",
  description: "",
  category: "Indian",
  price: "",
  image: ""
};

export default function Admin() {
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");

  const loadData = async () => {
    try {
      const [foodResponse, orderResponse] = await Promise.all([
        api.get("/foods"),
        api.get("/orders")
      ]);

      setFoods(foodResponse.data);
      setOrders(orderResponse.data);
    } catch {
      setMessage("Unable to load admin information");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addFood = async (event) => {
    event.preventDefault();

    try {
      await api.post("/foods", {
        ...form,
        price: Number(form.price)
      });

      setForm(initialForm);
      setMessage("Food item added successfully");
      await loadData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to add food");
    }
  };

  const deleteFood = async (id) => {
    if (!window.confirm("Delete this food item?")) return;

    try {
      await api.delete(`/foods/${id}`);
      setMessage("Food item deleted");
      await loadData();
    } catch {
      setMessage("Unable to delete food item");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/orders/${id}/status`, { status });
      await loadData();
    } catch {
      setMessage("Unable to update order status");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {message && <p className="mt-4 text-orange-700">{message}</p>}

      <section className="bg-white p-6 rounded-2xl shadow mt-8">
        <h2 className="text-xl font-bold mb-5">Add New Food</h2>

        <form onSubmit={addFood} className="grid md:grid-cols-2 gap-4">
          <input
            className="border p-3 rounded-xl"
            placeholder="Food name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            className="border p-3 rounded-xl"
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
          />

          <input
            className="border p-3 rounded-xl"
            type="number"
            min="1"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
          />

          <input
            className="border p-3 rounded-xl"
            placeholder="Image URL"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />

          <textarea
            className="border p-3 rounded-xl md:col-span-2"
            placeholder="Food description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />

          <button className="bg-orange-600 text-white p-3 rounded-xl font-bold md:col-span-2">
            Add Food
          </button>
        </form>
      </section>

      <section className="bg-white p-6 rounded-2xl shadow mt-8">
        <h2 className="text-xl font-bold mb-5">Manage Food</h2>

        {foods.map((food) => (
          <div key={food._id} className="flex justify-between items-center border-b py-3 gap-3">
            <span>{food.name} — ₹{food.price}</span>

            <button
              onClick={() => deleteFood(food._id)}
              className="text-red-600"
            >
              Delete
            </button>
          </div>
        ))}
      </section>

      <section className="bg-white p-6 rounded-2xl shadow mt-8">
        <h2 className="text-xl font-bold mb-5">Manage Orders</h2>

        {orders.map((order) => (
          <div key={order._id} className="border-b py-4">
            <p className="font-bold">
              {order.customer?.name || "Customer"} — ₹{order.totalAmount}
            </p>

            <p className="text-sm text-stone-500">
              {order.deliveryAddress}
            </p>

            <div className="flex flex-wrap gap-3 items-center mt-3">
              <span>{order.status}</span>

              <select
                className="border rounded-lg p-2"
                value={order.status}
                onChange={(e) => updateStatus(order._id, e.target.value)}
              >
                {[
                  "Placed",
                  "Preparing",
                  "Out for delivery",
                  "Delivered",
                  "Cancelled"
                ].map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
