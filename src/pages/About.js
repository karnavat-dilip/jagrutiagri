import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import './About.css';

const About = () => {
  const { t } = useLanguage();

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1 className="page-title fade-in-up">{t('about.title')}</h1>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="about-intro fade-in-up">
            <p className="intro-text">{t('about.intro')}</p>
            <p className="experience-text">{t('about.experience')}</p>
          </div>

          <div className="mission-vision">
            <div className="mission-card fade-in-up">
              <div className="card-icon">🎯</div>
              <h2 className="card-title">{t('about.missionTitle')}</h2>
              <p className="card-text">{t('about.mission')}</p>
            </div>

            <div className="vision-card fade-in-up delay-1">
              <div className="card-icon">👁️</div>
              <h2 className="card-title">{t('about.visionTitle')}</h2>
              <p className="card-text">{t('about.vision')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;



