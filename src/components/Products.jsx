import React from 'react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import '../styles/components/Products.css';

const Products = () => {
  const { t } = useTranslation();
  const { addToCart } = useCart();

  const products = [
    { id: 'mango',  image: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&q=80&w=800', price: 250, name: t('products.items.mango.name'),  desc: t('products.items.mango.desc')  },
    { id: 'lemon',  image: 'https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&q=80&w=800', price: 200, name: t('products.items.lemon.name'),  desc: t('products.items.lemon.desc')  },
    { id: 'gongura',image: 'https://images.unsplash.com/photo-1515471209610-dae1c92d8777?auto=format&fit=crop&q=80&w=800', price: 220, name: t('products.items.gongura.name'),desc: t('products.items.gongura.desc')},
    { id: 'garlic', image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&q=80&w=800', price: 280, name: t('products.items.garlic.name'), desc: t('products.items.garlic.desc') },
  ];

  return (
    <section id="products" className="products">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Fresh from the Kitchen</span>
          <h2 className="section-title">{t('products.title')}</h2>
          <div className="section-divider"></div>
        </div>

        <div className="products__grid">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="product-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div className="product-card__image-wrap">
                <img src={product.image} alt={product.name} className="product-card__image" />
                <div className="product-card__price">₹{product.price}</div>
                <div className="product-card__overlay"></div>
              </div>
              <div className="product-card__body">
                <h3 className="product-card__name">{product.name}</h3>
                <p className="product-card__desc">{product.desc}</p>
                <button className="product-card__btn" onClick={() => addToCart(product)}>
                  <Plus size={18} /> {t('products.add_to_cart')}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
