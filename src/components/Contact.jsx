import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import '../styles/components/Contact.css';

const Contact = () => {
  const { t } = useTranslation();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (data) => {
    console.log(data);
    setIsSubmitted(true);
    setTimeout(() => { setIsSubmitted(false); reset(); }, 5000);
  };

  const info = [
    { icon: <Phone size={22} />, label: 'Call Us',    value: '+91 93918 84755' },
    { icon: <Mail size={22} />,  label: 'Email Us',   value: 'hello@picklepalace.com' },
    { icon: <MapPin size={22} />,label: 'Our Kitchen', value: 'Guntur, Andhra Pradesh' },
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Say Hello</span>
          <h2 className="section-title">{t('contact.title')}</h2>
          <div className="section-divider"></div>
        </div>

        <div className="contact__inner">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="contact__info-card">
              {info.map((item, i) => (
                <div key={i} className="contact__info-item">
                  <div className="contact__info-icon">{item.icon}</div>
                  <div>
                    <p className="contact__info-label">{item.label}</p>
                    <p className="contact__info-value">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="contact__map-placeholder">
              <MapPin size={40} />
              <p>Find us in Guntur, AP</p>
            </div>
          </motion.div>

          <motion.div
            className="contact__form-wrap"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {isSubmitted ? (
              <div className="contact__success">
                <CheckCircle size={64} className="contact__success-icon" />
                <h3 className="contact__success-title">Message Sent!</h3>
                <p className="contact__success-msg">{t('contact.success')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="contact__form">
                <div className="contact__form-row">
                  <div className="form-group">
                    <label className="form-label">{t('contact.name')}</label>
                    <input
                      {...register('name', { required: true })}
                      placeholder="Your Full Name"
                      className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t('contact.phone')}</label>
                    <input
                      {...register('phone', { required: true })}
                      placeholder="+91 XXXXX XXXXX"
                      className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">{t('contact.message')}</label>
                  <textarea
                    {...register('message', { required: true })}
                    placeholder="Tell us what you need..."
                    rows={5}
                    className={`form-input form-textarea ${errors.message ? 'form-input--error' : ''}`}
                  ></textarea>
                </div>
                <button type="submit" className="contact__submit">
                  <Send size={18} /> {t('contact.submit')}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
