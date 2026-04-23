import React from 'react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, Minus, Plus, Trash2, MessageCircle, ShoppingBag } from 'lucide-react';
import '../styles/components/CartModal.css';

const CartModal = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="cart-overlay">
          <motion.div
            className="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="cart-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
          >
            <div className="cart-panel__header">
              <h2 className="cart-panel__title">{t('nav.cart')}</h2>
              <button onClick={onClose} className="cart-panel__close"><X size={22} /></button>
            </div>

            <div className="cart-panel__body">
              {cart.length === 0 ? (
                <div className="cart-empty">
                  <ShoppingBag size={56} className="cart-empty__icon" />
                  <p className="cart-empty__msg">{t('cart.empty')}</p>
                  <button onClick={onClose} className="cart-empty__cta">Browse Products</button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item__img" />
                    <div className="cart-item__info">
                      <p className="cart-item__name">{item.name}</p>
                      <p className="cart-item__price">₹{item.price}</p>
                      <div className="cart-item__qty">
                        <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={13} /></button>
                        <span className="qty-value">{item.quantity}</span>
                        <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={13} /></button>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="cart-item__remove"><Trash2 size={18} /></button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-panel__footer">
                <div className="cart-total">
                  <span className="cart-total__label">{t('cart.total')}</span>
                  <span className="cart-total__value">₹{cartTotal}</span>
                </div>
                <button onClick={handleCheckout} className="cart-checkout-btn">
                  <MessageCircle size={20} /> {t('cart.checkout')}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartModal;
