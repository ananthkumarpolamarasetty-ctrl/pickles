import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, MessageCircle, MapPin, Phone, User, CreditCard, Package } from 'lucide-react';
import '../styles/pages/Checkout.css';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', city: '', pincode: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg =
      `*New Order from PicklePalace*%0A%0A` +
      `*Customer:*%0A- Name: ${formData.name}%0A- Phone: ${formData.phone}%0A- Address: ${formData.address}, ${formData.city} - ${formData.pincode}%0A%0A` +
      `*Items:*%0A` + cart.map(i => `- ${i.name} x${i.quantity} = ₹${i.price * i.quantity}`).join('%0A') +
      `%0A%0A*Total: ₹${cartTotal}*%0A%0APlease confirm my order.`;
    window.open(`https://wa.me/919391884755?text=${msg}`, '_blank');
    clearCart();
    navigate('/order-success');
  };

  if (cart.length === 0) return (
    <div className="checkout-empty">
      <Package size={60} />
      <h2>Your cart is empty</h2>
      <button onClick={() => navigate('/')} className="btn btn--primary">Go Shopping</button>
    </div>
  );

  return (
    <div className="checkout">
      <div className="container">
        <button onClick={() => navigate(-1)} className="checkout__back">
          <ChevronLeft size={18} /> Back to Shopping
        </button>

        <div className="checkout__layout">
          {/* Form */}
          <motion.div className="checkout__form-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="checkout__form-title">Shipping Details</h2>
            <form onSubmit={handleSubmit} className="checkout__form">
              <div className="checkout__form-row">
                <div className="form-group">
                  <label className="form-label"><User size={14} /> Full Name</label>
                  <input required name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label"><Phone size={14} /> Phone Number</label>
                  <input required name="phone" value={formData.phone} onChange={handleChange} placeholder="10-digit number" className="form-input" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label"><MapPin size={14} /> Full Address</label>
                <textarea required name="address" value={formData.address} onChange={handleChange} rows={3} placeholder="House/Flat No, Street, Area" className="form-input form-textarea" />
              </div>
              <div className="checkout__form-row">
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input required name="city" value={formData.city} onChange={handleChange} placeholder="City" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label">Pincode</label>
                  <input required name="pincode" value={formData.pincode} onChange={handleChange} placeholder="6-digit pincode" className="form-input" />
                </div>
              </div>
              <div className="checkout__payment-notice">
                <CreditCard size={18} />
                <span>Payment will be discussed via WhatsApp after order confirmation</span>
              </div>
              <button type="submit" className="checkout__submit">
                <MessageCircle size={20} /> Confirm Order via WhatsApp
              </button>
            </form>
          </motion.div>

          {/* Summary */}
          <motion.div className="checkout__summary" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <h3 className="checkout__summary-title">Order Summary</h3>
            <div className="checkout__items">
              {cart.map((item) => (
                <div key={item.id} className="checkout__item">
                  <img src={item.image} alt={item.name} className="checkout__item-img" />
                  <div className="checkout__item-info">
                    <p className="checkout__item-name">{item.name}</p>
                    <p className="checkout__item-qty">Qty: {item.quantity}</p>
                  </div>
                  <p className="checkout__item-total">₹{item.price * item.quantity}</p>
                </div>
              ))}
            </div>
            <div className="checkout__summary-footer">
              <div className="checkout__summary-row">
                <span>Subtotal</span><span>₹{cartTotal}</span>
              </div>
              <div className="checkout__summary-row">
                <span>Delivery</span><span className="checkout__free">FREE</span>
              </div>
              <div className="checkout__summary-row checkout__summary-row--total">
                <span>Total</span><span>₹{cartTotal}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
