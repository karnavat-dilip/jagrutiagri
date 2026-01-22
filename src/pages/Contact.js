import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import './Contact.css';

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const phoneNumber = '7046443023';
  const whatsappNumber = '7046443023';
  const phoneNumber2 = '9408831502';

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Frontend only - just show alert
    alert('Thank you for your message! We will contact you soon.');
    setFormData({ name: '', phone: '', message: '' });
  };

  const handleCall = (number) => {
    window.location.href = `tel:${number}`;
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hello, I would like to know more about your agricultural machinery services.');
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <h1 className="page-title fade-in-up">{t('contact.title')}</h1>
          <p className="page-subtitle fade-in-up delay-1">{t('contact.subtitle')}</p>
        </div>
      </section>

      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info fade-in-up">
              <h2 className="info-title">{t('contact.getInTouch')}</h2>
              
              <div className="info-item">
                <div className="info-label">{t('contact.phone')}</div>
                <div className="info-value">
                  <a href={`tel:${phoneNumber}`} className="phone-link">
                    {phoneNumber}
                  </a>
                </div>
                <div className="info-value">
                  <a href={`tel:${phoneNumber2}`} className="phone-link">
                    {phoneNumber2}
                  </a>
                </div>
                <button className="btn btn-primary" onClick={() => handleCall(phoneNumber)}>
                  {t('home.callNow')}
                </button>
              </div>

              <div className="info-item">
                <div className="info-label">{t('contact.whatsapp')}</div>
                <div className="info-value">
                  <a href={`https://wa.me/${whatsappNumber}`} className="phone-link">
                    {whatsappNumber}
                  </a>
                </div>
                <button className="btn btn-whatsapp" onClick={handleWhatsApp}>
                  {t('home.whatsappNow')}
                </button>
              </div>

              <div className="info-item">
                <div className="info-label">Address</div>
                <div className="info-value address-text">{t('contact.address')}</div>
              </div>

              <div className="map-placeholder">
                <div className="map-icon">📍</div>
                <p>Dhanpura, Vadgam, Banaskantha, Gujarat, India</p>
              </div>
            </div>

            <div className="contact-form-container fade-in-up delay-1">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">{t('contact.form.name')}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">{t('contact.form.phone')}</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">{t('contact.form.message')}</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="5"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-submit">
                  {t('contact.form.send')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

