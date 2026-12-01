import { Link } from 'react-router-dom'

function OurStory() {
  return (
    <section className="our-story" id="story">
      <div className="story-content">
        <span className="story-label">THE STORY BEHIND THE GOWCH</span>

        <h2>
          Two Cultures.
          <br />
          <span>One Delicious Bite.</span>
        </h2>

        <p>
          Onigowch brings together two familiar food favorites:
          Filipino Chicken Pastil and Japanese Onigiri.
          We wanted to create something that combines the rich,
          savory taste of Filipino food with the simple,
          convenient shape of Japanese rice snacks.
        </p>

        <p>
          Every Onigowch is made to be filling, affordable,
          and easy to enjoy wherever the day takes you.
          It's a little taste of two cultures, wrapped into one.
        </p>

        <div className="story-buttons">
          <Link to="/menu" className="primary-button">
            Explore Our Menu →
          </Link>
        </div>
      </div>

      <div className="story-visual">
        <div className="story-image-card">
          <span className="story-emoji">🍙</span>
          <span className="story-sticker">MADE WITH LOVE ❤️</span>
        </div>

        <div className="story-tag">
          Filipino Flavor × Japanese Inspiration
        </div>
      </div>
    </section>
  )
}

export default OurStory
