import { useState } from 'react'
import { Link } from 'react-router-dom'
import "../assets/styles/mascot.css";
import "../assets/styles/hero.css";
const reactions = [
  {
    message: '"Tap me for a crispy crunch! 🍙✨"',
    mood: 'Ready to Roll!',
    face: 'happy',
  },
  {
    message: '"Owch! That spicy tuna filling is fire! 🔥"',
    mood: 'Feeling Spicy!',
    face: 'ouch',
  },
  {
    message: '"100% warm rice, 0% soggy seaweed! 🌿"',
    mood: 'So Fluffy!',
    face: 'love',
  },
  {
    message: '"Best fuel for trains, classes & late nights! 🚆"',
    mood: 'Hyped & Hungry!',
    face: 'pleading',
  },
]

function Hero() {
  const [reactionIndex, setReactionIndex] = useState(0)
  const reaction = reactions[reactionIndex]

  function handleHeadpat() {
    setReactionIndex((current) => (current + 1) % reactions.length)
  }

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
        <div className="mascot-message" aria-live="polite">
          {reaction.message}
        </div>

        <div className={`mascot ${reaction.face}`} key={reactionIndex}>
          <div className="mascot-sparkle">✦</div>

          <div className="mascot-face">
            <div className="mascot-body">
              <div className="mascot-blush left" />
              <div className="mascot-blush right" />
              <div className="mascot-eye left" />
              <div className="mascot-eye right" />
              <div className="mascot-mouth" />
              <div className="mascot-nori" />
            </div>
            <div className="mascot-arm left" />
            <div className="mascot-arm right" />
            <div className="mascot-foot left" />
            <div className="mascot-foot right" />
          </div>

          <div className="mascot-sparkle right">✦</div>
        </div>

        <div className="mascot-footer">
          <span>
            Mascot Mood: <strong>{reaction.mood}</strong>
          </span>
          <button type="button" onClick={handleHeadpat}>
            Give Headpat 👋
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero