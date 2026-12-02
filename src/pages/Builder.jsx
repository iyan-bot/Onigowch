import { useState } from 'react'
import { useCart } from '../context/useCart'
import "../assets/styles/builder.css"

const options = {
  rice: [
    { name: 'Classic Short-Grain', description: 'Lightly salted & fluffy', price: 0 },
    { name: 'Furikake Seasoned', description: 'Seaweed, sesame & bonito', price: 15 },
    { name: 'Garlic Butter Rice', description: 'Savory roasted garlic', price: 20 },
    { name: 'Multigrain Purple', description: 'Nutty & high-fiber', price: 25 }
  ],

  filling: [
    { name: 'Spicy Tuna Mayo', description: 'Creamy sriracha kick', price: 15 },
    { name: 'Salmon Flakes', description: 'Salted & flame-kissed', price: 20 },
    { name: 'Teriyaki Chicken', description: 'Glazed thigh & scallion', price: 25 },
    { name: 'Spam & Tamago', description: 'Sweet egg & seared spam', price: 30 },
    { name: 'Cheesy Beef Bulgogi', description: 'Melty mozzarella & beef', price: 35 },
    { name: 'Mushroom Truffle', description: 'Vegetarian umami bomb', price: 40 }
  ],

  sauce: [
    { name: 'Sriracha Mayo Drizzle', description: 'Creamy heat', price: 10 },
    { name: 'Sweet Soy Tare', description: 'Rich umami glaze', price: 15 },
    { name: 'Wasabi Cream', description: 'Zesty nose-tingle', price: 30 },
    { name: 'No Drizzle (Pure)', description: 'Clean classic taste', price: 0 }
  ],

  nori: [
    { name: 'Classic Crispy Nori', description: 'Signature snap', price: 0 },
    { name: 'Tempura Bits Crunch', description: 'Golden tenkasu flakes', price: 45 },
    { name: 'Roasted Sesame Coat', description: 'Black & gold sesame', price: 35 },
    { name: 'Matcha Soy Paper', description: 'Delicate & colorful', price: 50 }
  ]
}

const fillingEmojis = {
  'Spicy Tuna Mayo': '🐟',
  'Salmon Flakes': '🍣',
  'Teriyaki Chicken': '🍗',
  'Spam & Tamago': '🍳',
  'Cheesy Beef Bulgogi': '🥩',
  'Mushroom Truffle': '🍄'
}

function Builder() {
  const [rice, setRice] = useState('Classic Short-Grain')
  const [filling, setFilling] = useState('Spicy Tuna Mayo')
  const [sauce, setSauce] = useState('Sriracha Mayo Drizzle')
  const [nori, setNori] = useState('Classic Crispy Nori')
  const [customName, setCustomName] = useState('')
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  const selectedOptions = { rice, filling, sauce, nori }

  const total = Object.entries(selectedOptions).reduce(
    (sum, [category, selected]) => {
      const item = options[category].find(option => option.name === selected)
      return sum + (item?.price || 0)
    },
    0
  )

  function handleAdd() {
    addItem({
      cartId: `custom-${Date.now()}`,
      name: customName.trim() || 'Custom Onigowch',
      rice,
      filling,
      sauce,
      nori,
      price: total,
      type: 'custom'
    })

    setAdded(true)

    setTimeout(() => {
      setAdded(false)
    }, 2000)
  }

  function handleSurprise() {
  const randomChoice = category => {
    const choices = options[category]
    return choices[Math.floor(Math.random() * choices.length)].name
  }

  setRice(randomChoice('rice'))
  setFilling(randomChoice('filling'))
  setSauce(randomChoice('sauce'))
  setNori(randomChoice('nori'))
}

  function renderOptions(category, selected, setter) {
    return options[category].map(option => (
      <button
        key={option.name}
        type="button"
        className={`builder-option ${
          selected === option.name ? 'selected' : ''
        }`}
        onClick={() => setter(option.name)}
      >
        <span className="option-name">{option.name}</span>

        <span className="option-price">
          {option.price === 0
            ? 'Included'
            : `+₱${option.price.toFixed(2)}`}
        </span>

        <small>{option.description}</small>
      </button>
    ))
  }

  return (
    <main className="builder-page">
      <div className="builder-heading">
        <span className="section-tag">✨ INTERACTIVE STUDIO</span>

        <h1>
          Customize Your Own <span>Onigowch</span>
        </h1>

        <p>
          Mix & match your rice base, core filling, drizzle, and crunch wrap.
          Watch your creation come alive in real time!
        </p>
      </div>

      <div className="builder-layout">
        {/* LIVE PREVIEW */}
        <aside className="builder-preview">
          <div className="preview-top">
            <span>LIVE PREVIEW</span>

            <button type="button" onClick={handleSurprise}>
              ✨ Surprise Me!
            </button>
          </div>

          <div className="preview-image">
            <div className="preview-onigiri">
              <div
                className="preview-rice"
                data-rice={rice}
              />

              <span className="preview-filling">
                {fillingEmojis[filling]}
              </span>

              <span
                className="preview-sauce"
                data-sauce={sauce}
              />

              <span
                className="preview-nori"
                data-nori={nori}
              />
            </div>
          </div>

          <div className="preview-labels">
            <span>{rice}</span>
            <span>{filling}</span>
            <span>{sauce}</span>
            <span>{nori}</span>
          </div>

          <div className="flavor-meter">
            <h4>FLAVOR & TEXTURE METER</h4>

            <div className="meter-row">
              <span>Umami / Savory</span>
              <strong>75%</strong>
            </div>

            <div className="meter-bar green-meter">
              <span style={{ width: '75%' }} />
            </div>

            <div className="meter-row">
              <span>Spice Kick 🌶️</span>
              <strong>
                {filling === 'Spicy Tuna Mayo' ? '80%' : '30%'}
              </strong>
            </div>

            <div className="meter-bar coral-meter">
              <span
                style={{
                  width: filling === 'Spicy Tuna Mayo' ? '80%' : '30%'
                }}
              />
            </div>

            <div className="meter-row">
              <span>Crunch Factor ✨</span>
              <strong>
                {nori === 'Tempura Bits Crunch' ? '95%' : '70%'}
              </strong>
            </div>

            <div className="meter-bar yellow-meter">
              <span
                style={{
                  width: nori === 'Tempura Bits Crunch' ? '95%' : '70%'
                }}
              />
            </div>
          </div>

          <label className="creation-label">
            NAME YOUR CREATION
          </label>

          <input
            type="text"
            className="creation-input"
            placeholder="e.g., Midnight Tokyo Bomb"
            value={customName}
            onChange={e => setCustomName(e.target.value)}
          />

          <button
            type="button"
            className="builder-add-button"
            onClick={handleAdd}
          >
            {added ? '✓ Added to Bag!' : 'Add Custom Onigiri'}
            <strong>₱{total.toFixed(2)}</strong>
          </button>
        </aside>

        {/* CUSTOMIZATION OPTIONS */}
        <div className="builder-options">
          <section className="builder-section">
            <div className="builder-section-heading">
              <span>1</span>
              <h3>Choose Your Rice Base</h3>
              <small>Required</small>
            </div>

            <div className="builder-options-grid">
              {renderOptions('rice', rice, setRice)}
            </div>
          </section>

          <section className="builder-section">
            <div className="builder-section-heading">
              <span>2</span>
              <h3>Pick Your Generous Core Filling</h3>
              <small>Choose 1</small>
            </div>

            <div className="builder-options-grid">
              {renderOptions('filling', filling, setFilling)}
            </div>
          </section>

          <section className="builder-section">
            <div className="builder-section-heading">
              <span>3</span>
              <h3>Glaze & Sauce Drizzle</h3>
              <small>Flavor Boost</small>
            </div>

            <div className="builder-options-grid">
              {renderOptions('sauce', sauce, setSauce)}
            </div>
          </section>

          <section className="builder-section">
            <div className="builder-section-heading">
              <span>4</span>
              <h3>Nori & Outer Crunch Wrap</h3>
              <small>Texture</small>
            </div>

            <div className="builder-options-grid">
              {renderOptions('nori', nori, setNori)}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

export default Builder