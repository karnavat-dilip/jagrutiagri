import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Home.css';

const Home = () => {
  const { t } = useLanguage();
  const phoneNumber = '7046443023';
  const whatsappNumber = '7046443023';

  // Product images for home page
  const products = [
    { 
      key: 'cultivator', 
      name: t('products.cultivator'),
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-Vd-nchgkQJO_swl1xeKd0BooNoSWRmlM1A&s'
    },
    { 
      key: 'pavdo', 
      name: t('products.pavdo'),
      image: 'https://5.imimg.com/data5/SELLER/Default/2021/5/XQ/SK/FI/22811141/land-leveler-500x500.jpg'
    },
    { 
      key: 'rotavator', 
      name: t('products.rotavator'),
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuL818AdZXu-g-sRZ09p8B3myA-YxChHWaOQ&s'
    },
    { 
      key: 'oVavni', 
      name: t('products.oVavni'),
      image: 'https://i.ytimg.com/vi/No5_G5oBhsI/sddefault.jpg'
    },
    { 
      key: 'ripper', 
      name: t('products.ripper'),
      image: 'data:image/jpeg;base64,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'
    },
    { 
      key: 'gaman', 
      name: t('products.gaman'),
      image: 'https://i.ytimg.com/vi/bwl93YaFF4k/maxresdefault.jpg'
    },
    { 
      key: 'rePlough', 
      name: t('products.rePlough'),
      image: 'https://3.imimg.com/data3/FH/GA/MY-2/bottom-plough-500x500-500x500.jpg'
    },
    { 
      key: 'mbPlough', 
      name: t('products.mbPlough'),
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfU_T_npmFg2UoJ1qoBrHEZAKoLy-CAMTIsA&s'
    }
  ];

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hello, I would like to know more about your agricultural machinery services.');
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="home-page">
      <section className="hero-section">
        <div 
          className="hero-banner"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&h=1080&fit=crop')`
          }}
        >
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title fade-in-up">{t('home.heroTitle')}</h1>
          <p className="hero-subtitle fade-in-up delay-1">{t('home.heroSubtitle')}</p>
          <div className="hero-buttons fade-in-up delay-2">
            <button className="btn btn-primary" onClick={handleCall}>
              {t('home.callNow')}
            </button>
            <button className="btn btn-secondary" onClick={handleWhatsApp}>
              {t('home.whatsappNow')}
            </button>
          </div>
        </div>
      </section>

      <section className="trust-badges-section">
        <div className="container">
          <div className="trust-badges">
            <div className="badge fade-in">
              <div className="badge-icon">✓</div>
              <div className="badge-text">{t('home.trustBadges.gst')}</div>
            </div>
            <div className="badge fade-in delay-1">
              <div className="badge-icon">✓</div>
              <div className="badge-text">{t('home.trustBadges.msme')}</div>
            </div>
            <div className="badge fade-in delay-2">
              <div className="badge-icon">✓</div>
              <div className="badge-text">{t('home.trustBadges.since')}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="products-highlight-section">
        <div className="container">
          <h2 className="section-title fade-in-up">{t('home.productHighlights')}</h2>
          <div className="products-grid">
            {products.map((product, index) => (
              <div
                key={product.key}
                className="product-card slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="product-image-wrapper">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="product-thumbnail"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x200/2d5016/ffffff?text=' + encodeURIComponent(product.name);
                    }}
                  />
                </div>
                <h3 className="product-name">{product.name}</h3>
              </div>
            ))}
          </div>
          <div className="view-all-container fade-in-up">
            <Link to="/products" className="btn btn-outline">
              {t('home.viewAllProducts')} →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

