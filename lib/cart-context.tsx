// "use client"

// import type React from "react"
// import { createContext, useContext, useState, useEffect } from "react"
// import type { CartItem, Product } from "./types"

// interface CartContextType {
//   cart: CartItem[]
  
//   addToCart: (product: Product,price:any, quantity?: number) => void
//   removeFromCart: (productId: string) => void
//   updateQuantity: (productId: string, quantity: number) => void
//   clearCart: () => void
//   getCartTotal: () => number
//   getCartCount: () => number
// }

// const CartContext = createContext<CartContextType | undefined>(undefined)

// export function CartProvider({ children }: { children: React.ReactNode }) {
//   const [cart, setCart] = useState<CartItem[]>([])
//   const [isLoaded, setIsLoaded] = useState(false)

//   // Load cart from localStorage on mount
//   useEffect(() => {
//     const savedCart = localStorage.getItem("mission-good-food-cart")
//     if (savedCart) {
//       setCart(JSON.parse(savedCart))
//     }
//     setIsLoaded(true)
//   }, [])

//   // Save cart to localStorage whenever it changes
//   useEffect(() => {
//     if (isLoaded) {
//       localStorage.setItem("mission-good-food-cart", JSON.stringify(cart))
//     }
//   }, [cart, isLoaded])

//  const addToCart = (product: Product, price: any, quantity = 1) => {
//   setCart((prevCart) => {
//     const existingItem = prevCart.find((item) => item.product.id === product.id)

//     if (existingItem) {
//       return prevCart.map((item) =>
//         item.product.id === product.id
//           ? { ...item, quantity: item.quantity + quantity, price } // update price if needed
//           : item
//       )
//     }

//     return [...prevCart, { product, quantity, price }]
//   })
// }


//   const removeFromCart = (productId: string) => {
//     setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId))
//   }

//   const updateQuantity = (productId: string, quantity: number) => {
//     if (quantity <= 0) {
//       removeFromCart(productId)
//       return
//     }

//     setCart((prevCart) => prevCart.map((item) => (item.product.id === productId ? { ...item, quantity } : item)))
//   }

//   const clearCart = () => {
 
//     setCart([])
//   }

//   const getCartTotal = () => {
//     return cart.reduce((total, item) => total + item.product.sale_price  * item.quantity, 0)
//   }

//   const getCartCount = () => {
//     return cart.reduce((count, item) => count + item.quantity, 0)
//   }

//   return (
//     <CartContext.Provider
//       value={{
//         cart,
//         addToCart,
//         removeFromCart,
//         updateQuantity,
//         clearCart,
//         getCartTotal,
//         getCartCount,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   )
// }

// export function useCart() {
//   const context = useContext(CartContext)
//   if (context === undefined) {
//     throw new Error("useCart must be used within a CartProvider")
//   }
//   return context
// }



"use client";

import type React from "react";
import { createContext, useContext, useState, useEffect } from "react";
import type { Product, CartItem, Addon } from "./types";

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, price: number, quantity?: number, addon?: Addon) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("mission-good-food-cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    setIsLoaded(true);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("mission-good-food-cart", JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  const addToCart = (product: Product, price: number, quantity = 1, addon?: Addon) => {
    setCart((prevCart) => {
      // Check for existing item by product ID and addon ID (or no addon)
      const existingItem = prevCart.find(
        (item) =>
          item.product.id === product.id &&
          item.addon?.mProductAddOnId === addon?.mProductAddOnId
      );

      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id && item.addon?.mProductAddOnId === addon?.mProductAddOnId
            ? { ...item, quantity: item.quantity + quantity, price }
            : item
        );
      }

      return [...prevCart, { product, quantity, price, addon }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
  
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}