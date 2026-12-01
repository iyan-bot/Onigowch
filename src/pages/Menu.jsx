import { useState } from 'react'
import { useCart } from '../context/useCart'

const products = [
  {
    id: 1,
    name: 'Salmon Teriyaki Classic',
    price: 4.25,
    calories: 240,
    category: 'Classic Savory',
    tag: 'Bestseller',
    description: 'Flaked wild Pacific salmon glazed in sweet-savory house tare, tucked inside warm seasoned rice.',
    ingredients: 'Salmon, Japanese rice, teriyaki sauce, roasted nori, sesame seeds.',
    emoji: '🍙'
  },
  {
    id: 2,
    name: 'Spicy Tuna Lava Melt',
    price: 4.50,
    calories: 275,
    category: 'Spicy Kick',
    tag: 'Spicy Hit 🌶️',
    description: 'Creamy sriracha mayo meets yellowfin tuna with crunchy scallions and a fiery chili oil center.',
    ingredients: 'Yellowfin tuna, sriracha mayo, scallions, chili oil, Japanese rice, nori.',
    emoji: '🍙'
  },
  {
    id: 3,
    name: 'Spam, Tamago & Furikake',
    price: 4.50,
    calories: 310,
    category: 'Classic Savory',
    tag: 'Commuter Fav',
    description: 'Seared caramelized luncheon meat layered with fluffy Japanese sweet omelet and nori-egg furikake rice.',
    ingredients: 'Spam, Japanese omelet, furikake, seasoned rice, roasted nori.',
    emoji: '🍙'
  },
  {
    id: 4,
    name: 'Garlic Butter Beef Bulgogi',
    price: 4.95,
    calories: 320,
    category: 'Bold & Fusion',
    tag: 'Hearty',
    description: 'Roasted garlic butter rice packed with tender marinated beef strips, caramelized onions, and sesame.',
    ingredients: 'Beef bulgogi, garlic butter rice, caramelized onions, sesame seeds, nori.',
    emoji: '🍙'
  },
  {
    id: 5,
    name: 'Volcano Kani & Tempura Crunch',
    price: 4.35,
    calories: 285,
    category: 'Spicy Kick',
    tag: 'Extra Crunch',
    description: 'Shredded crabstick tossed in spicy yuzu-mayo with golden tenkasu tempura flakes for double crunch.',
    ingredients: 'Kani, spicy yuzu mayo, tempura flakes, Japanese rice, nori.',
    emoji: '🍙'
  },
  {
    id: 6,
    name: 'Iced Uji Matcha + Any Onigiri',
    price: 6.75,
    calories: 340,
    category: 'Combos & Matcha',
    tag: 'Combo Deal',
    description: 'Ceremonial-grade Kyoto Uji matcha whisked with oat or whole milk, paired with our Classic Salmon Onigiri.',
    ingredients: 'Uji matcha, milk, ice, and one Classic Salmon Onigiri.',
    emoji: '🍵'
  }
]

const categories = [
  'All Items',
  'Classic Savory',
  'Spicy Kick',
  'Bold & Fusion',
  'Combos & Matcha'
]

function Menu() {
  const [activeCategory, setActiveCategory] = useState('All Items')
  const [selectedIngredients, setSelectedIngredients] = useState(null)
  const [bagCount, setBagCount] = useState(0)
  const [addedItems, setAddedItems] = useState([])
  const { addItem } = useCart()

  const filteredProducts = activeCategory === 'All Items'
    ? products
    : products.filter(product => product.category === activeCategory)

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

          <div className="menu-filters">
            {categories.map(category => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? 'filter-button active'
                    : 'filter-button'
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

        </div>

        <div className="menu-results">
          Showing {filteredProducts.length} items
          {bagCount > 0 && (
            <span className="menu-bag-status">
              🛍️ {bagCount} item(s) added
            </span>
          )}
        </div>

        <div className="product-grid">

          {filteredProducts.map(product => (
            <article className="product-card" key={product.id}>

              <div className="product-card-top">
                <span className="product-tag">
                  {product.tag}
                </span>

                <span className="product-calories">
                  {product.calories} kcal
                </span>
              </div>

              <div className="product-image">
                <span>{product.emoji}</span>
              </div>

              <div className="product-info">

                <div className="product-title-row">
                  <h3>{product.name}</h3>
                  <strong>${product.price.toFixed(2)}</strong>
                </div>

                <p>{product.description}</p>

                {selectedIngredients === product.id && (
                  <div className="ingredients-details">
                    <strong>Ingredients:</strong>
                    <p>{product.ingredients}</p>
                  </div>
                )}

              </div>

              <div className="product-actions">

                <button
                  className="ingredients-button"
                  onClick={() =>
                    setSelectedIngredients(
                      selectedIngredients === product.id
                        ? null
                        : product.id
                    )
                  }
                >
                  {selectedIngredients === product.id
                    ? 'Hide Ingredients'
                    : 'Ingredients'}
                </button>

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
