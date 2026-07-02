import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({
    items: [],
    totalPrice: 0,
  });

  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        clearCart();
        return;
      }

      setLoading(true);

      const res = await api.get("/cart/");

      setCart(res.data.cart);
    } catch (error) {
      console.log(error);
      clearCart();
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      await api.post("/cart/add", {
        productId,
        quantity,
      });

     toast.success("Product added to cart!");

      fetchCart();
    } catch (error) {
     toast.error(
      error.response?.data?.message || "Failed to add product to cart"
    );
    }
  };

  const updateCart = async (productId, quantity) => {
    try {
      await api.put(`/cart/update/${productId}`, {
        quantity,
      });

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await api.delete(`/cart/remove/${productId}`);

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const clearCart = () => {
    setCart({
      items: [],
      totalPrice: 0,
    });
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        fetchCart,
        addToCart,
        updateCart,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);