import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Menu, X, Globe, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/components/Navbar.css';

const Navbar = ({ onOpenCart }) => {
  const { t, i18n } = useTranslation();
  const { cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'hi', name: 'हिन्दी' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    setIsLangOpen(false);
  };

  const navLinks = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.products'), href: '#products' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : 'navbar--transparent'}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand">
          <div className="navbar__logo">P</div>
          <span className="navbar__title">PicklePalace</span>
        </a>

        <div className="navbar__desktop">
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="navbar__link">{link.name}</a>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <div className="lang-selector">
              <button onClick={() => setIsLangOpen(!isLangOpen)} className="lang-selector__btn">
                <Globe size={16} />
                <span>{languages.find(l => l.code === i18n.language)?.name || 'Language'}</span>
                <ChevronDown size={14} className={isLangOpen ? 'rotated' : ''} />
              </button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="lang-dropdown"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={`lang-dropdown__item ${i18n.language === lang.code ? 'lang-dropdown__item--active' : ''}`}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={onOpenCart} className="cart-btn">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="cart-btn__badge">{cartCount}</span>
              )}
            </button>
          </div>
        </div>

        <div className="navbar__mobile-actions">
          <button onClick={onOpenCart} className="cart-btn">
            <ShoppingCart size={22} />
            {cartCount > 0 && <span className="cart-btn__badge">{cartCount}</span>}
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="hamburger-btn">
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-menu"
          >
            <ul className="mobile-menu__links">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="mobile-menu__link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-menu__lang">
              <p className="mobile-menu__lang-label">Select Language</p>
              <div className="mobile-menu__lang-options">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => { changeLanguage(lang.code); setIsMobileMenuOpen(false); }}
                    className={`mobile-menu__lang-btn ${i18n.language === lang.code ? 'mobile-menu__lang-btn--active' : ''}`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
