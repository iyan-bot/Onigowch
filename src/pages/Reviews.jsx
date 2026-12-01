import { useState } from 'react'
import '../App.css'

const reviews = [
  {
    id: 1,
    name: 'Alex Morgan',
    rating: 5,
    date: 'November 28, 2026',
    comment: 'The onigiri was fresh and delicious! I love how I can customize my own.'
  },
  {
    id: 2,
    name: 'Jamie Lee',
    rating: 5,
    date: 'November 25, 2026',
    comment: 'Great flavors and friendly service. Definitely ordering again!'
  },
  {
    id: 3,
    name: 'Sam Rivera',
    rating: 4,
    date: 'November 22, 2026',
    comment: 'Really good food. The spicy filling is my favorite!'
  }
]

function Reviews() {
  const [customerReviews, setCustomerReviews] = useState(reviews)
  const [name, setName] = useState('')
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')

  function submitReview(e) {
    e.preventDefault()

    if (!name.trim() || !comment.trim()) {
      alert('Please complete all fields.')
      return
    }

    const newReview = {
      id: Date.now(),
      name: name.trim(),
      rating,
      date: new Date().toLocaleDateString(),
      comment: comment.trim()
    }

    setCustomerReviews([newReview, ...customerReviews])
    setName('')
    setRating(5)
    setComment('')
  }

  return (
    <main className="reviews-page">
      <section className="reviews-heading">
        <p className="section-label">WHAT OUR CUSTOMERS SAY</p>
        <h1>Good Food, Happy People.</h1>
        <p>Here's what people think about their Onigowch experience.</p>
      </section>

      <section className="reviews-content">
        <div className="reviews-list">
          {customerReviews.map(review => (
            <article className="review-card" key={review.id}>
              <div className="review-card-top">
                <div>
                  <h3>{review.name}</h3>
                  <p className="review-date">{review.date}</p>
                </div>
                <span className="review-stars">
                  {'★'.repeat(review.rating)}
                  {'☆'.repeat(5 - review.rating)}
                </span>
              </div>
              <p className="review-comment">{review.comment}</p>
            </article>
          ))}
        </div>

        <form className="review-form" onSubmit={submitReview}>
          <h2>Leave a Review</h2>
          <p>We'd love to hear about your experience!</p>

          <label>Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <label>Your Rating</label>
          <select
            value={rating}
            onChange={e => setRating(Number(e.target.value))}
          >
            <option value={5}>★★★★★ Excellent</option>
            <option value={4}>★★★★☆ Very Good</option>
            <option value={3}>★★★☆☆ Good</option>
            <option value={2}>★★☆☆☆ Fair</option>
            <option value={1}>★☆☆☆☆ Poor</option>
          </select>

          <label>Your Review</label>
          <textarea
            placeholder="Tell us what you think..."
            value={comment}
            onChange={e => setComment(e.target.value)}
            rows={4}
            required
          />

          <button type="submit">Submit Review</button>
        </form>
      </section>
    </main>
  )
}

export default Reviews
