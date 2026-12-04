import { useState, useCallback, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { CartContext } from './cart-context.js'
import { useAuth } from '../hooks/useAuth.js'

export function CartProvider({ children }) {
  const { user } = useAuth()

  const cartKey = user ? `ce-cart-${user.uid}` : 'ce-cart-guest'
  const [savedCart, setSavedCart] = useLocalStorage(cartKey, [])
  const [guestCart, setGuestCart] = useState([])

  const cart = user ? savedCart : guestCart
  const setCart = user ? setSavedCart : setGuestCart

  const addToCart = useCallback(
    (item) => {
      setCart((prev) => {
        const existing = prev.find((line) => line.item.id === item.id)
        if (existing) {
          return prev.map((line) =>
            line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
          )
        }
        return [...prev, { item, qty: 1, note: '' }]
      })
    },
    [setCart]
  )

  const changeQty = useCallback(
    (itemId, delta) => {
      setCart((prev) =>
        prev
          .map((line) =>
            line.item.id === itemId ? { ...line, qty: line.qty + delta } : line
          )
          .filter((line) => line.qty > 0)
      )
    },
    [setCart]
  )

  const removeFromCart = useCallback(
    (itemId) => {
      setCart((prev) => prev.filter((line) => line.item.id !== itemId))
    },
    [setCart]
  )

  const updateNote = useCallback(
    (itemId, note) => {
      if (!user) return
      setCart((prev) =>
        prev.map((line) =>
          line.item.id === itemId ? { ...line, note } : line
        )
      )
    },
    [user, setCart]
  )

  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0)
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      updateNote,
      clearCart,
    }
  }, [cart, addToCart, changeQty, removeFromCart, updateNote, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}