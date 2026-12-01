import { useState } from 'react'
import { CartContext } from './cart-context'

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('onigowchBag') || '[]'
      )
    } catch {
      return []
    }
  })

  const [isCartOpen, setIsCartOpen] = useState(false)

  function saveCart(updatedCart) {
    setCart(updatedCart)
    localStorage.setItem(
      'onigowchBag',
      JSON.stringify(updatedCart)
    )
  }

  function addItem(item) {
    const existing = cart.find(
      product => product.cartId === item.cartId
    )

    if (existing) {
      saveCart(
        cart.map(product =>
          product.cartId === item.cartId
            ? { ...product, quantity: product.quantity + 1 }
            : product
        )
      )
    } else {
      saveCart([
        ...cart,
        { ...item, quantity: 1 }
      ])
    }

    setIsCartOpen(true)
  }

  function updateQuantity(cartId, amount) {
    const updatedCart = cart
      .map(item =>
        item.cartId === cartId
          ? { ...item, quantity: item.quantity + amount }
          : item
      )
      .filter(item => item.quantity > 0)

    saveCart(updatedCart)
  }

  function removeItem(cartId) {
    saveCart(
      cart.filter(item => item.cartId !== cartId)
    )
  }

  function clearCart() {
    saveCart([])
  }

  function openCart() {
    setIsCartOpen(true)
  }

  function closeCart() {
    setIsCartOpen(false)
  }

  const itemCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        itemCount,
        totalPrice,
        isCartOpen,
        openCart,
        closeCart
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
