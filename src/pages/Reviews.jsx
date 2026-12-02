import { useState } from 'react'
import "../assets/styles/reviews.css";

const initialReviews = [
  {
    id: 1,
    name: 'Alex Morgan',
    rating: 5,
    date: 'November 28, 2026',
    favorite: 'Spicy Tuna Lava Melt',
    tag: 'Crispy Nori!',
    comment: 'The onigiri was fresh and delicious! I love how I can customize my own.',
    helpful: 18
  },
  {
    id: 2,
    name: 'Jamie Lee',
    rating: 5,
    date: 'November 25, 2026',
    favorite: 'Custom Garlic Beef',
    tag: 'Best Commuter Snack',
    comment: 'Great flavors and friendly service. Definitely ordering again!',
    helpful: 24
  },
  {
    id: 3,
    name: 'Sam Rivera',
    rating: 4,
    date: 'November 22, 2026',
    favorite: 'Spam, Tamago & Furikake',
    tag: 'Generous Filling',
    comment: 'Really good food. The spicy filling is my favorite!',
    helpful: 14
  }
]

function Reviews() {
  const [customerReviews, setCustomerReviews] = useState(initialReviews)
  const [name, setName] = useState('')
  const [rating, setRating] = useState(5)
  const [tag, setTag] = useState('Crispy Nori!')
  const [favorite, setFavorite] = useState('')
  const [comment, setComment] = useState('')

  const averageRating = (
    customerReviews.reduce((total, review) => total + review.rating, 0) /
    customerReviews.length
  ).toFixed(1)

  function submitReview(e) {
    e.preventDefault()

    if (!name.trim() || !favorite.trim() || !comment.trim()) {
      alert('Please complete all fields.')
      return
    }

    const newReview = {
      id: Date.now(),
      name: name.trim(),
      rating,
      date: new Date().toLocaleDateString(),
      favorite: favorite.trim(),
      tag,
      comment: comment.trim(),
      helpful: 0
    }

    setCustomerReviews([newReview, ...customerReviews])
    setName('')
    setRating(5)
    setTag('Crispy Nori!')
    setFavorite('')
    setComment('')
  }

  return (
    <main className="reviews-page">
      <div className="reviews-layout">
        <header className="reviews-heading">
          <div>
            <p className="section-label">COMMUNITY LOVE & FEEDBACK</p>
            <h1>What Snackers Are Saying</h1>
          </div>

          <div className="reviews-rating-summary">
            <strong>{averageRating}</strong>
            <div>
              <span className="summary-stars">★★★★★</span>
              <small>Based on {customerReviews.length} reviews</small>
            </div>
          </div>
        </header>

        <section className="reviews-content">
          <form className="review-form" onSubmit={submitReview}>
            <h2>Share Your Bite & Feedback 🍢</h2>
            <p>
              Tried an Onigowch or got a wild flavor idea? Post directly to
              our live wall!
            </p>

            <label>Your Rating</label>
            <div className="rating-picker" aria-label="Choose your rating">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  className={value <= rating ? 'selected' : ''}
                  onClick={() => setRating(value)}
                  aria-label={`${value} star${value === 1 ? '' : 's'}`}
                >
                  ★
                </button>
              ))}
              <span>
                {rating}/5 — {rating === 5 ? 'Owch, amazing!' : 'Thanks for rating!'}
              </span>
            </div>

            <div className="review-form-row">
              <div>
                <label htmlFor="review-name">Your Name</label>
                <input
                  id="review-name"
                  type="text"
                  placeholder="e.g., Mika T."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="review-tag">Highlight Tag</label>
                <select
                  id="review-tag"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                >
                  <option>Crispy Nori!</option>
                  <option>Best Commuter Snack</option>
                  <option>Generous Filling</option>
                </select>
              </div>
            </div>

            <label htmlFor="review-favorite">Favorite / Custom Onigiri</label>
            <input
              id="review-favorite"
              type="text"
              placeholder="e.g., Spicy Salmon Lava or Custom Garlic Beef"
              value={favorite}
              onChange={(e) => setFavorite(e.target.value)}
              required
            />

            <label htmlFor="review-comment">Your Review or Suggestion</label>
            <textarea
              id="review-comment"
              placeholder="Tell us about the crunch, warmth, or a new filling we should add..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              required
            />

            <button className="review-submit" type="submit">
              Post to Review Wall 🚀
            </button>
          </form>

          <div className="reviews-list">
            {customerReviews.map((review) => (
              <article className="review-card" key={review.id}>
                <div className="review-card-top">
                  <div className="review-author">
                    <div className="review-avatar">
                      {review.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3>{review.name}</h3>
                      <p className="review-date">{review.date}</p>
                    </div>
                  </div>

                  <div className="review-card-meta">
                    <span className="review-tag">{review.tag}</span>
                    <span className="review-stars">
                      {'★'.repeat(review.rating)}
                      {'☆'.repeat(5 - review.rating)}
                    </span>
                  </div>
                </div>

                <p className="review-favorite">
                  Ordered: {review.favorite}
                </p>
                <p className="review-comment">“{review.comment}”</p>

                <div className="review-card-footer">
                  <span>Verified Onigowch Foodie</span>
                  <span className="helpful-count">
                    👍 Helpful ({review.helpful})
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Reviews