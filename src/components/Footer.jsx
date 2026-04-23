import React from 'react';
import { Globe, Send, Mail } from 'lucide-react';
import '../styles/components/Footer.css';

const Footer = () => {
  const socials = [
    { icon: <Globe size={18} />, href: '#' },
    { icon: <Send size={18} />,  href: '#' },
    { icon: <Mail size={18} />,  href: '#' },
  ];

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container footer__grid">
          <div className="footer__brand-col">
            <a href="#home" className="footer__brand">
              <div className="footer__logo">P</div>
              <span className="footer__brand-name">PicklePalace</span>
            </a>
            <p className="footer__tagline">
              Bringing the authentic taste of Indian households to your dining table. Pure, natural, and traditional.
            </p>
            <div className="footer__socials">
              {socials.map((s, i) => (
                <a key={i} href={s.href} className="footer__social-link">{s.icon}</a>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__list">
              {['Home','About Us','Our Products','Contact'].map((item, i) => (
                <li key={i}><a href={`#${item.toLowerCase().replace(' ','')}`} className="footer__list-link">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Our Pickles</h4>
            <ul className="footer__list">
              {['Mango Pickle','Lemon Pickle','Gongura Pickle','Garlic Pickle'].map((p, i) => (
                <li key={i}><a href="#products" className="footer__list-link">{p}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__newsletter">
            <h4 className="footer__col-title">Newsletter</h4>
            <p className="footer__newsletter-text">Get special offers and new product alerts in your inbox.</p>
            <div className="footer__newsletter-form">
              <input type="email" placeholder="your@email.com" className="footer__newsletter-input" />
              <button className="footer__newsletter-btn">Join</button>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">© 2024 PicklePalace. All rights reserved.</p>
          <div className="footer__legal">
            <a href="#" className="footer__legal-link">Privacy Policy</a>
            <a href="#" className="footer__legal-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
