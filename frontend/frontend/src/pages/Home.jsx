import { useEffect, useState } from "react";
import { Search, ShoppingBag, Star } from "lucide-react";
import api from "../services/api";
import { useCart } from "../context/CartContext";

export default function Home() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  const categories = [
    "All",
    "Burgers",
    "Pizza",
    "Indian",
    "Snacks",
    "Desserts",
    "Drinks"
  ];

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const params = {};

        if (search) params.search = search;
        if (category) params.category = category;

        const { data } = await api.get("/foods", { params });

        setFoods(data);
        setError("");
      } catch {
        setError("Unable to load food menu. Please try again.");
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [search, category]);

  return (
    <div>
      <section className="bg-gradient-to-r from-orange-600 to-amber-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-widest text-orange-100 font-semibold">
              Fresh · Fast · Delicious
            </p>

            <h1 className="text-5xl font-extrabold leading-tight mt-4">
              Delicious food,
              <br />
              delivered to you.
            </h1>

            <p className="mt-5 text-orange-50 text-lg">
              Discover your favourite meals and order them in a few clicks.
            </p>

            <a
              href="#menu"
              className="inline-block mt-8 bg-white text-orange-700 font-bold px-6 py-3 rounded-xl"
            >
              Explore Menu
            </a>
          </div>

          <div className="bg-white/15 rounded-3xl p-5">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000"
              alt="Delicious food"
              className="rounded-2xl w-full h-64 object-cover"
            />
          </div>
        </div>
      </section>

      <section id="menu" className="max-w-7xl mx-auto px-5 py-14">
        <div className="flex flex-col md:flex-row justify-between gap-5">
          <div>
            <p className="text-orange-600 font-bold">OUR MENU</p>
            <h2 className="text-3xl font-extrabold mt-2">
              Explore popular dishes
            </h2>
          </div>

          <div className="flex items-center border rounded-xl px-4 py-2 bg-white">
            <Search size={19} />
            <input
              className="outline-none px-2 w-52"
              placeholder="Search food..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto py-7">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() =>
                setCategory(item === "All" ? "" : item)
              }
              className={`whitespace-nowrap px-5 py-2 rounded-full font-semibold ${
                category === (item === "All" ? "" : item)
                  ? "bg-orange-600 text-white"
                  : "bg-white border text-stone-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {error && (
          <p className="text-red-600 mb-5">{error}</p>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {foods.map((food) => (
            <div
              key={food._id}
              className="bg-white rounded-2xl shadow-sm overflow-hidden border border-stone-100 hover:shadow-lg transition"
            >
              <img
                src={food.image}
                alt={food.name}
                className="w-full h-52 object-cover"
              />

              <div className="p-5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-orange-600 uppercase">
                    {food.category}
                  </span>

                  <span className="flex items-center gap-1 text-sm text-amber-500">
                    <Star size={15} fill="currentColor" />
                    Popular
                  </span>
                </div>

                <h3 className="text-xl font-bold mt-2">
                  {food.name}
                </h3>

                <p className="text-stone-500 text-sm mt-2 min-h-10">
                  {food.description}
                </p>

                <div className="flex justify-between items-center mt-5">
                  <span className="font-extrabold text-xl">
                    ₹{food.price}
                  </span>

                  <button
                    onClick={() => addToCart(food)}
                    className="bg-orange-600 text-white px-4 py-2 rounded-xl flex items-center gap-2"
                  >
                    <ShoppingBag size={17} />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {!error && foods.length === 0 && (
          <p className="text-center text-stone-500 py-10">
            No food items found.
          </p>
        )}
      </section>
    </div>
  );
}
