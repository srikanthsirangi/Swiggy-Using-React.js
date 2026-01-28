import { createContext, useContext, useState } from 'react'

// Step 1: Create the magic box
const CartContext = createContext()

// Step 2: Create the box provider
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({})

  const addToCart = (itemName, change) => {
    setCart(prev => ({
      ...prev,
      [itemName]: Math.max(0, (prev[itemName] || 0) + change)
    }))
  }

  const getCartCount = () => {
    return Object.values(cart).reduce((total, count) => total + count, 0)
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, getCartCount }}>
      {children}
    </CartContext.Provider>
  )
}

// Step 3: Easy way to use the cart
export const useCart = () => {
  return useContext(CartContext)
}