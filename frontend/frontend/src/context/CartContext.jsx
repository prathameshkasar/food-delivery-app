import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    return JSON.parse(localStorage.getItem("foodexpress_cart") || "[]");
  });

  useEffect(() => {
    localStorage.setItem("foodexpress_cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (food) => {
    setItems((current) => {
      const existing = current.find((item) => item._id === food._id);

      if (existing) {
        return current.map((item) =>
          item._id === food._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...food, quantity: 1 }];
    });
  };

  const updateQuantity = (foodId, quantity) => {
    setItems((current) =>
      current
        .map((item) =>
          item._id === foodId ? { ...item, quantity } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (foodId) => {
    setItems((current) =>
      current.filter((item) => item._id !== foodId)
    );
  };

  const clearCart = () => setItems([]);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        total,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
