"use client";
import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [message, setMessage] = useState([]);
  // Start empty on both server and client (avoids a hydration mismatch), then load saved cart.
  const [cart, setCart] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("cart")) || []);
    } catch {
      // corrupt entry: start with an empty cart
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart, loaded]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const updatedCart = prevCart.find((item) => item._id === product._id)
        ? prevCart.map((item) =>
            item._id === product._id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...prevCart, { ...product, quantity: 1 }];

      return updatedCart;
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item._id !== productId));
  };

  return (
    <CartContext.Provider
      value={{ message, setMessage, cart, setCart, addToCart, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
