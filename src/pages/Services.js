import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import './Services.css';

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      key: 'manufacturing',
      icon: '🏭',
      title: t('services.manufacturing.title'),
      description: t('services.manufacturing.desc')
    },
    {
      key: 'repair',
      icon: '🔧',
      title: t('services.repair.title'),
      description: t('services.repair.desc')
    },
    {
      key: 'fabrication',
      icon: '⚙️',
      title: t('services.fabrication.title'),
      description: t('services.fabrication.desc')
    },
    {
      key: 'support',
      icon: '🤝',
      title: t('services.support.title'),
      description: t('services.support.desc')
    }
  ];

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container">
          <h1 className="page-title fade-in-up">{t('services.title')}</h1>
          <p className="page-subtitle fade-in-up delay-1">{t('services.subtitle')}</p>
        </div>
      </section>

      <section className="services-content">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <div
                key={service.key}
                className="service-card slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="service-icon">{service.icon}</div>
                <h2 className="service-title">{service.title}</h2>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;



