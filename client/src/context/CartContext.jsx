import { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  // Initialize cart from localStorage if it exists, otherwise empty array
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('bookstore_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Sync cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('bookstore_cart', JSON.stringify(cart));
  }, [cart]);

  // Add item to cart
  const addToCart = (book) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item._id === book._id);
      if (existingItem) {
        // If book already in cart, increment quantity
        return prevCart.map((item) =>
          item._id === book._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // If new book, add with quantity 1
      return [...prevCart, { ...book, quantity: 1 }];
    });
  };

  // Remove item from cart
  const removeFromCart = (bookId) => {
    setCart((prevCart) => prevCart.filter((item) => item._id !== bookId));
  };

  // Update specific item quantity
  const updateQuantity = (bookId, amount) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item._id === bookId) {
          const newQty = item.quantity + amount;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      })
    );
  };

  // Clear cart entirely
  const clearCart = () => setCart([]);

  // Calculate global badge count
  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Calculate checkout total price
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ 
      cart, addToCart, removeFromCart, updateQuantity, clearCart, getCartCount, getCartTotal 
    }}>
      {children}
    </CartContext.Provider>
  );
}