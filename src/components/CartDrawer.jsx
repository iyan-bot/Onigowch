import { useCart } from '../context/useCart'
import { useState, useEffect } from 'react'
import "../assets/styles/cart.css";

function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    totalPrice
  } = useCart()

  const [isVisible, setIsVisible] = useState(isCartOpen)

  useEffect(() => {
    if (isCartOpen) {
      setIsVisible(true)
    } else {
      const timer = setTimeout(() => {
        setIsVisible(false)
      }, 300)

      return () => clearTimeout(timer)
    }
  }, [isCartOpen])

  if (!isVisible) return null

  return (
    <div
      className={`cart-overlay ${!isCartOpen ? 'closing' : ''}`}
      onClick={closeCart}
    >

      <aside
        className={`cart-drawer ${!isCartOpen ? 'closing' : ''}`}
        onClick={e => e.stopPropagation()}
      >

        {/* HEADER */}

        <div className="cart-header">

          <div className="cart-header-title">
            <span className="cart-icon">🛍️</span>

            <div>
              <h2>Your Onigowch Bag</h2>
              <p>Freshly wrapped upon checkout</p>
            </div>
          </div>

          <button
            className="cart-close"
            onClick={closeCart}
          >
            ×
          </button>

        </div>

        {/* CART ITEMS */}

        <div className="cart-body">

          {cart.length === 0 ? (

            <div className="cart-empty">
              <span>🍙</span>
              <h3>Your bag is empty!</h3>
              <p>Let's get you something delicious.</p>

              <button onClick={closeCart}>
                Continue Shopping
              </button>
            </div>

          ) : (

            cart.map(item => (

              <div className="drawer-item" key={item.cartId}>

                <div className="drawer-item-info">

                  <h3>{item.name}</h3>

                  {item.type === 'custom' ? (
                    <p>
                      {item.rice}, {item.filling},
                      {item.sauce}, {item.nori}
                    </p>
                  ) : (
                    <p>{item.description}</p>
                  )}

                  <strong>
                    ₱{item.price.toFixed(2)}
                  </strong>

                </div>

                <div className="drawer-item-controls">

                  <button
                    onClick={() =>
                      updateQuantity(item.cartId, -1)
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(item.cartId, 1)
                    }
                  >
                    +
                  </button>

                </div>

                <button
                  className="drawer-remove"
                  onClick={() => removeItem(item.cartId)}
                >
                  Remove
                </button>

              </div>

            ))

          )}

        </div>

        {/* FOOTER */}

        {cart.length > 0 && (

          <div className="cart-footer">

            <div className="cart-summary-row">
              <span>Subtotal</span>
              <strong>₱{totalPrice.toFixed(2)}</strong>
            </div>

            <div className="cart-summary-row">
              <span>Crisp-Wrap Packaging</span>
              <strong className="free-label">FREE</strong>
            </div>

            <div className="cart-total">
              <span>Total</span>
              <strong>₱{totalPrice.toFixed(2)}</strong>
            </div>

            <button
              className="place-order-button"
              onClick={() => {
                alert('Checkout will be available soon!')
              }}
            >
              Place Grab-and-Go Order 🍙
            </button>

          </div>

        )}

      </aside>

    </div>
  )
}

export default CartDrawer
