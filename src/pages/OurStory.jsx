import { useState } from 'react'
import pastilOnigiri from '../assets/pastil-onigiri.jpg'
import '../assets/styles/OurStory.css'

function OurStory() {
  const [activeTab, setActiveTab] = useState('concept')

  return (
    <section className="our-story" id="story">
      <div className="story-heading">
        <span className="story-label">OUR STORY &amp; MISSION</span>

        <h2>
          What is <span>Onigowch</span>
        </h2>

        <div className="story-tabs">
          <button
            type="button"
            className={activeTab === 'concept' ? 'active' : ''}
            onClick={() => setActiveTab('concept')}
          >
            01. The Concept
          </button>

          <button
            type="button"
            className={activeTab === 'why' ? 'active' : ''}
            onClick={() => setActiveTab('why')}
          >
            02. Why It Was Built
          </button>
        </div>
      </div>

      {activeTab === 'concept' ? (
        <div className="story-panel concept-panel">
          <div className="story-copy">
            <span className="story-kicker coral">
              ONIGIRI + GO + “OUCH, THAT’S GOOD!”
            </span>

            <h3>
              Japanese Onigiri, Chicken Pastil,
              <br />
              and a Whole New Way to Enjoy Both.
            </h3>

            <p>
              <strong>Onigowch</strong> reimagines the iconic Japanese rice
              ball for people who are always on the move. No utensils, no
              greasy wrappers, and no waiting 20 minutes in line.
            </p>

            <p>
              Every onigiri is hand-pressed to order using warm, lightly
              seasoned sushi-grade rice, stuffed with a generous
              <strong> 2:1 filling-to-rice ratio</strong>, and wrapped in
              crisp roasted seaweed right before it hits your hand.
            </p>

            <div className="story-stats">
              <div>
                <strong className="coral-text">180g</strong>
                <span>Hearty Weight</span>
              </div>

              <div>
                <strong className="green-text">1-Hand</strong>
                <span>Mess-Free Grip</span>
              </div>

              <div>
                <strong className="yellow-text">100%</strong>
                <span>Customizable</span>
              </div>
            </div>
          </div>

          <div className="story-formula">
            <h4>The Onigowch Formula</h4>

            <div className="formula-item">
              <span>🍙</span>
              <strong>Japanese Onigiri Style</strong>
              <em>Fresh</em>
            </div>

            <span className="formula-symbol">+</span>

            <div className="formula-item">
              <span>🔥</span>
              <strong>Chicken Pastil Fillings</strong>
              <em>Generous</em>
            </div>

            <span className="formula-symbol">=</span>

            <div className="formula-result">
              “OWCH, THAT’S SO GOOD!” 😋
            </div>
          </div>
        </div>
      ) : (
        <div className="story-panel why-panel">
          <div className="story-copy">
            <span className="story-kicker green">
              BORN FOR STUDENT CRAVINGS, MADE FOR EVERY BUDGET.
            </span>

            <h3>
              Why Choose Between Fast,
              <br />
              Affordable, and Actually Fresh?
            </h3>

            <p>
              We started Onigowch after too many rushed mornings stuck
              between overpriced cafe sandwiches and soggy, pre-packaged
              convenience snacks with barely a teaspoon of filling inside.
            </p>

            <p>
              Our founders wanted to bring the soul of Tokyo’s neighborhood
              onigiri stands and Filipino traditional stores to busy campuses
              and office hubs, giving everyone a wholesome, energizing meal
              that respects both their wallet and their taste buds.
            </p>

            <blockquote className="story-quote">
              <span>💬</span>
              <p>
                “Great street food shouldn’t slow you down. We built Onigowch
                so you can hold warm, real food in one hand.
                <strong> The Onigowch Team</strong>
              </p>
            </blockquote>
          </div>

          <div className="story-image">
            <img
              src={pastilOnigiri}
              alt="Onigowch pastil onigiri"
            />
          </div>
        </div>
      )}
    </section>
  )
}

export default OurStory