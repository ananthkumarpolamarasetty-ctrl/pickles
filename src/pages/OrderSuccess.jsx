import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ShoppingBag } from 'lucide-react';
import '../styles/pages/OrderSuccess.css';

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="order-success">
      <motion.div
        className="order-success__card"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 180, damping: 20 }}
      >
        <div className="order-success__confetti">🎉</div>
        <div className="order-success__icon-wrap">
          <CheckCircle size={56} className="order-success__icon" />
        </div>
        <h1 className="order-success__title">Order Placed!</h1>
        <p className="order-success__msg">
          Thank you for choosing <strong>PicklePalace</strong>! Your order has been sent to our kitchen. 
          Please check your <span className="order-success__wa">WhatsApp</span> for confirmation and payment details.
        </p>
        <div className="order-success__steps">
          <div className="order-success__step">
            <span className="order-success__step-num">1</span>
            <span>Order Received</span>
          </div>
          <div className="order-success__step-line"></div>
          <div className="order-success__step">
            <span className="order-success__step-num">2</span>
            <span>Kitchen Prep</span>
          </div>
          <div className="order-success__step-line"></div>
          <div className="order-success__step">
            <span className="order-success__step-num">3</span>
            <span>Delivered 🚚</span>
          </div>
        </div>
        <button onClick={() => navigate('/')} className="order-success__btn">
          <ShoppingBag size={20} /> Continue Shopping
        </button>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
