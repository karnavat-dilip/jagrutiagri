import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';
import logo from '../assets/logo.png'
const Footer = () => {
  const { t } = useLanguage();
  const phoneNumber = '7046443023';
  const whatsappNumber = '7046443023';
  const phoneNumber2 = '9408831502';
  const dilipPhoneNumber = '919913448958';

  const handleCall = (number) => {
    window.location.href = `tel:${number}`;
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hello, I would like to know more about your agricultural machinery services.');
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
          <img src={logo} alt='logo' style={{width: '100px', height: '100px'}}/>
            
            <p className="footer-description">
              {t('about.intro')}
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">{t('nav.products')}</h4>
            <ul className="footer-links">
              <li><Link to="/products">{t('products.cultivator')}</Link></li>
              <li><Link to="/products">{t('products.rotavator')}</Link></li>
              <li><Link to="/products">{t('products.pavdo')}</Link></li>
              <li><Link to="/products">{t('products.mbPlough')}</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">{t('nav.services')}</h4>
            <ul className="footer-links">
              <li><Link to="/services">{t('services.manufacturing.title')}</Link></li>
              <li><Link to="/services">{t('services.repair.title')}</Link></li>
              <li><Link to="/services">{t('services.fabrication.title')}</Link></li>
              <li><Link to="/services">{t('services.support.title')}</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">{t('contact.title')}</h4>
            <div className="footer-contact">
              <p className="contact-item">
                <span className="contact-label">{t('contact.phone')}:</span>
                <a href={`tel:${phoneNumber}`} className="contact-link">{phoneNumber}</a>
              </p>
              <p className="contact-item">
                <a href={`tel:${phoneNumber2}`} className="contact-link">{phoneNumber2}</a>
              </p>
              <p className="contact-item">
                <span className="contact-label">{t('contact.whatsapp')}:</span>
                <a href={`https://wa.me/${whatsappNumber}`} className="contact-link">{whatsappNumber}</a>
              </p>
              <p className="contact-item address">
                <span className="contact-label">Address:</span>
                <span>{t('contact.address')}</span>
              </p>
              <div className="footer-buttons">
                <button className="footer-btn call-btn" onClick={() => handleCall(phoneNumber)}>
                  {t('home.callNow')}
                </button>
                <button className="footer-btn whatsapp-btn" onClick={handleWhatsApp}>
                  {t('home.whatsappNow')}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; {new Date().getFullYear()} Jagruti Agriculture & Engineering Works. All rights reserved.</p>
            <div className="footer-badges">
              <span className="badge-text">✓ {t('home.trustBadges.gst')}</span>
              <span className="badge-text">✓ {t('home.trustBadges.msme')}</span>
              <span className="badge-text">✓ {t('home.trustBadges.since')}</span>
            </div>
          </div>
          <div className="footer-developer">
            <p className="developer-text">Developed by Er.Dilip</p>
            <button className="footer-btn call-btn developer-call-btn" onClick={() => handleCall(dilipPhoneNumber)}>
              📞 Call Now
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

