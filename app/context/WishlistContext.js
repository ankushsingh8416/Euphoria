"use client";
import { createContext, useState, useEffect } from "react";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  // Same pattern as CartContext: load after mount so server and client HTML match.
  const [wishList, setWishList] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      setWishList(JSON.parse(localStorage.getItem("wishList")) || []);
    } catch {
      // corrupt entry: start with an empty wishlist
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("wishList", JSON.stringify(wishList));
  }, [wishList, loaded]);

  const addToWishlist = (product) => {
    setWishList((prevList) => {
      if (prevList.some((item) => item._id === product._id)) return prevList;
      return [...prevList, { ...product }];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishList((prevList) =>
      prevList.filter((item) => item._id !== productId)
    );
  };

  return (
    <WishlistContext.Provider
      value={{ wishList, addToWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
