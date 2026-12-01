import { Link } from "react-router-dom";
import { ShoppingCart, UtensilsCrossed } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();

  const count = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-orange-600">
          <UtensilsCrossed />
          FoodExpress
        </Link>

        <div className="flex items-center gap-5 text-sm font-semibold">
          <Link to="/">Home</Link>

          <Link to="/cart" className="flex items-center gap-1">
            <ShoppingCart size={19} />
            Cart ({count})
          </Link>

          {user ? (
            <>
              <Link to="/orders">My Orders</Link>

              {user.role === "admin" && (
                <Link to="/admin">Admin</Link>
              )}

              <span className="hidden md:inline">
                Hi, {user.name}
              </span>

              <button
                onClick={logout}
                className="bg-stone-100 px-3 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link
                to="/register"
                className="bg-orange-600 text-white px-4 py-2 rounded-lg"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
