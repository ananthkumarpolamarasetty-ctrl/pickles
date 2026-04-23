import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Leaf, Award, Heart } from 'lucide-react';
import '../styles/components/About.css';

const About = () => {
  const { t } = useTranslation();

  const features = [
    { icon: <Award size={28} />, title: t('about.quality'), desc: 'Authentic family recipes preserved for over 50 years.' },
    { icon: <Leaf size={28} />, title: t('about.natural'), desc: 'No artificial preservatives, colors, or additives.' },
    { icon: <Heart size={28} />, title: t('about.homemade'), desc: 'Handcrafted in small batches with love and care.' },
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          className="about__image-col"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about__image-frame">
            <img
              src="https://images.unsplash.com/photo-1596797038558-905039914b43?auto=format&fit=crop&q=80&w=900"
              alt="Our Heritage"
              className="about__image"
            />
          </div>
          <div className="about__deco about__deco--1"></div>
          <div className="about__deco about__deco--2"></div>
          <div className="about__badge-float">
            <span>50+</span> Years of Tradition
          </div>
        </motion.div>

        <motion.div
          className="about__text-col"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="about__eyebrow">Who We Are</span>
          <h2 className="about__title">{t('about.title')}</h2>
          <p className="about__desc">{t('about.description')}</p>

          <div className="about__features">
            {features.map((f, i) => (
              <motion.div
                key={i}
                className="about__feature"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="about__feature-icon">{f.icon}</div>
                <div>
                  <h4 className="about__feature-title">{f.title}</h4>
                  <p className="about__feature-desc">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
