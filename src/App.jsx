import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './pages/Menu'
import Builder from './pages/Builder'
import { CartProvider } from './context/CartContext'
import CartDrawer from './components/CartDrawer'
import Reviews from './pages/Reviews'
import OurStory from './pages/OurStory'

import './App.css'

function App() {
  return (
    <CartProvider>
      <BrowserRouter>

        <Navbar />

        <Routes>
          <Route path="/" element={
              <>
                <Hero />
              </>
            } />
          <Route path="/menu" element={<Menu />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/reviews" element={<Reviews />} />
           <Route path="/story" element={<OurStory />} />
        </Routes>

        <CartDrawer />

      </BrowserRouter>
    </CartProvider>
  )
}

export default App
