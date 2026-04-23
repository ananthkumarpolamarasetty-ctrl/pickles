import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './i18n/config';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CartModal from './components/CartModal';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';

const Home = ({ setIsCartOpen }) => (
  <>
    <Navbar onOpenCart={() => setIsCartOpen(true)} />
    <main>
      <Hero />
      <About />
      <Products />
      <Contact />
    </main>
    <Footer />
  </>
);

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <Router>
        <div className="app-root">
          <Routes>
            <Route path="/" element={<Home setIsCartOpen={setIsCartOpen} />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />
          </Routes>
          <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
