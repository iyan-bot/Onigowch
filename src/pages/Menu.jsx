import { useState } from 'react'
import { useCart } from '../context/useCart'
import "../assets/styles/menu.css";

const products = [
  {
    id: 1,
    name: 'Pastil Onigiri',
    price: 69,
    tag: 'Bestseller',
    description: 'Shredded chicken slow-braised in soy sauce, garlic, and Mindanaoan spices, stuffed inside warm seasoned rice.',
    emoji: '🍙'
  }
]

function Menu() {
  const [addedItems, setAddedItems] = useState([])
  const { addItem } = useCart()

  function addToBag(product) {
    addItem({
      cartId: `menu-${product.id}`,
      name: product.name,
      price: product.price,
      description: product.description,
      type: 'menu'
    })

    setAddedItems(prev => [...prev, product.id])

    setTimeout(() => {
      setAddedItems(prev => prev.filter(item => item !== product.id))
    }, 1200)
  }

    return (
  <main className="menu-page">
    <div className="menu-container">
      <div className="menu-top">
        <div className="menu-heading">
          <span className="section-tag">SIGNATURE LINEUP</span>
          <h1>
            Grab-and-Go
            <br />
            Favorites
          </h1>
        </div>

        <div className="menu-category-divider" />

        <div className="menu-filters">
          <button className="filter-button active">
            All Items
          </button>
        </div>
      </div>

      <div className="product-grid">
        {products.map(product => (
          <article className="product-card" key={product.id}>
            <div className="product-card-top">
              <span className="product-tag">{product.tag}</span>
            </div>

            <div className="product-image">
              <span className="onigiri-wrap">
                <span className="onigiri-emoji">{product.emoji}</span>
                <span className="onigiri-filling"></span>
              </span>
            </div>

            <div className="product-info">
              <div className="product-title-row">
                <h3>{product.name}</h3>
                <strong>₱{product.price}</strong>
              </div>

              <p>{product.description}</p>
            </div>

            <div className="product-actions">
              <button
                className="add-button"
                onClick={() => addToBag(product)}
              >
                {addedItems.includes(product.id)
                  ? '✓ Added!'
                  : '+ Add to Bag'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </main>
)
}
export default Menu