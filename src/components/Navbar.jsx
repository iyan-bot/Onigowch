import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart'
import "../assets/styles/navbar.css";

function Navbar() {
  const { itemCount, openCart } = useCart()

  return (
      <header className="navbar">
      <Link to="/" className="brand">
        <img
          className="brand-logo"
          src="/Onigowch-logo.png"
          alt="Onigowch logo"
        />
        <div className="brand-text">
          <h2>Onigowch</h2>
          <span>ONE BITE, ONE GOWCH!</span>
        </div>
      </Link>
      <nav className="nav-links">
        <Link to="/story">Our Story</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/reviews">Reviews</Link>
        <Link to="/builder" className="active">
          <span className="nav-dot"></span>
          Build Your Own Gowchi
        </Link>
      </nav>

      <button
        className="bag-button"
        onClick={openCart}
      >
        <span>♧</span>
        My Bag
        <span className="bag-count">{itemCount}</span>
      </button>

    </header>
  )
}

export default Navbar
