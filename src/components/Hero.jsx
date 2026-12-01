import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-label">
          FRESHLY PRESSED DAILY&nbsp; • &nbsp;CRISPY NORI GUARANTEED
        </div>

        <h1>
          The One Snack
          <br />
          That Got Away.
          <br />
          <span>Onigowch!</span>
        </h1>

        <p className="hero-description">
          A unique Filipino-Japanese fusion snack that brings the
          rich, savory goodness of Filipino Chicken Pastil together
          with the beloved convenience of authentic Japanese Onigiri.
          Crafted to deliver familiar Filipino flavors in a fresh
          Japanese-inspired way, each bite offers a delicious,
          filling, and satisfying experience that's perfect for any
          time of the day. <strong>Stay-crisp nori.</strong> Built for
          busy commuters, late-night students, and hungry adventurers.
        </p>

        <div className="hero-buttons">
          <Link to="/builder" className="primary-button">
            Build Your Onigiri&nbsp; →
          </Link>

          <Link to="/menu" className="secondary-button">
            Our Product
          </Link>
        </div>

        <div className="hero-highlights">
          <span>🟢 Affordable</span>
          <span>⭐ 4.9/5 Commuter Rating</span>
          <span>🔴 100% Real Ingredients</span>
        </div>
      </div>

      <div className="mascot-card">
        <div className="mascot-message">
          "Tap me for a crispy crunch! 🍙✨"
        </div>

        <div className="mascot">
          <div className="mascot-sparkle">✦</div>
          <div className="mascot-face">🍙</div>
          <div className="mascot-sparkle right">✦</div>
        </div>

        <div className="mascot-footer">
          <span>
            Mascot Mood: <strong>Ready to Roll!</strong>
          </span>
          <button>Give Headpat 👋</button>
        </div>
      </div>
    </section>
  )
}

export default Hero
