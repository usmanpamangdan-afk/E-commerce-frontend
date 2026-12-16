import { createContext, useContext, useEffect, useState } from "react";
import api from "../api";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartCount, setCartCount] = useState(0);

  const loadCartCount = async () => {
    const accessToken = sessionStorage.getItem("access");

    if (!accessToken) {
      setCartCount(0);
      return;
    }

    try {
      const cartResponse = await api.get("/carts/");

      const carts =
        cartResponse.data.results ??
        cartResponse.data;

      if (!Array.isArray(carts) || carts.length === 0) {
        setCartCount(0);
        return;
      }

      const cart = carts[0];

      const cartItemsResponse =
        await api.get("/cart-items/");

      const cartItems =
        cartItemsResponse.data.results ??
        cartItemsResponse.data;

      const userCartItems = cartItems.filter(
        (item) => item.cart === cart.id
      );

      const totalQuantity = userCartItems.reduce(
        (total, item) =>
          total + Number(item.quantity),
        0
      );

      setCartCount(totalQuantity);

    } catch (error) {
      console.log(
        "Cart count error:",
        error.response?.data
      );

      setCartCount(0);
    }
  };

  useEffect(() => {
    loadCartCount();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartCount,
        setCartCount,
        loadCartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}