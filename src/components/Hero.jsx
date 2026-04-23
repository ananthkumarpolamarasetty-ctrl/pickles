import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import '../styles/components/Hero.css';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section id="home" className="hero">
      <div className="hero__bg">
        <img
          src="https://images.unsplash.com/photo-1596797038558-905039914b43?auto=format&fit=crop&q=80&w=1920"
          alt="Traditional Pickles"
          className="hero__bg-img"
        />
        <div className="hero__overlay"></div>
      </div>

      <div className="container">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="hero__badge">🌶 100% Traditional &amp; Homemade</span>
          <h1 className="hero__title">{t('hero.title')}</h1>
          <p className="hero__subtitle">{t('hero.subtitle')}</p>
          <div className="hero__actions">
            <a href="#products" className="btn btn--primary btn--lg">
              {t('hero.cta')} <ArrowRight size={20} />
            </a>
            <a href="#about" className="btn btn--glass btn--lg">
              Learn More
            </a>
          </div>
        </motion.div>
      </div>

      <div className="hero__glow"></div>
      <div className="hero__scroll-hint">
        <div className="hero__scroll-dot"></div>
      </div>
    </section>
  );
};

export default Hero;
