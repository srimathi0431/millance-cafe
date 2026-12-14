import { useState, useEffect } from 'react';
import './Home.css';
import Menu from '../../components/Menu';
import Franchise from '../Franchise/Franchise';
import Delivery from '../Delivery/Delivery';
import CoffeeAnimation from '../../components/CoffeeAnimation';

const Home = () => {
  const [typedTagline, setTypedTagline] = useState('');
  const [isTaglineStarted, setIsTaglineStarted] = useState(false);
  const [showFranchiseModal, setShowFranchiseModal] = useState(false);
  const [typedAmount, setTypedAmount] = useState('');
  const taglineText = "Where Taste Meets Happiness ✨";
  const amountText = "₹5,84,000/-";

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Start tagline typing when about section is visible
            if (entry.target.id === 'about-text' && !isTaglineStarted) {
              setIsTaglineStarted(true);
            }
          } else {
            // Remove visible class when leaving viewport - for repeat animation
            entry.target.classList.remove('visible');
          }
        });
      },
      { threshold: 0.15, rootMargin: '-50px' }
    );

    // Observe all animation classes
    const animationClasses = [
      '.animate-on-scroll',
      '.animate-slide-left',
      '.animate-slide-right',
      '.animate-fade-in-scroll',
      '.animate-zoom-in',
      '.animate-slide-up'
    ];
    
    const elements = [];
    animationClasses.forEach(className => {
      const found = document.querySelectorAll(className);
      found.forEach(el => elements.push(el));
    });
    
    elements.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [isTaglineStarted]);

  // Tagline typewriter effect
  useEffect(() => {
    if (!isTaglineStarted) return;

    let index = 0;
    let isDeleting = false;
    
    const taglineLoop = setInterval(() => {
      if (!isDeleting) {
        if (index <= taglineText.length) {
          setTypedTagline(taglineText.slice(0, index));
          index++;
        } else {
          setTimeout(() => {
            isDeleting = true;
          }, 3000); // Pause 3 seconds at end
        }
      } else {
        if (index > 0) {
          index--;
          setTypedTagline(taglineText.slice(0, index));
        } else {
          isDeleting = false;
          setTimeout(() => {}, 1500); // Pause 1.5 seconds before retyping
        }
      }
    }, isDeleting ? 30 : 80);

    return () => clearInterval(taglineLoop);
  }, [isTaglineStarted]);

  // Amount typing loop effect
  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    
    const amountLoop = setInterval(() => {
      if (!isDeleting) {
        if (index <= amountText.length) {
          setTypedAmount(amountText.slice(0, index));
          index++;
        } else {
          setTimeout(() => {
            isDeleting = true;
          }, 2000); // Pause 2 seconds at end
        }
      } else {
        if (index > 0) {
          index--;
          setTypedAmount(amountText.slice(0, index));
        } else {
          isDeleting = false;
          setTimeout(() => {}, 1000); // Pause 1 second before retyping
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearInterval(amountLoop);
  }, []);

  const whyChooseUs = [
    { title: 'Delicious Food & Beverages', desc: 'Fresh and tasty meals crafted with love' },
    { title: 'Exciting Offers', desc: 'Special discounts and combo deals' },
    { title: 'Premium Ambience', desc: 'Comfortable and elegant atmosphere' },
    { title: 'Quality & Hygiene', desc: 'Maintaining highest standards' },
    { title: 'Business Opportunity', desc: 'Great franchise investment' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-text animate-fade-in">
            <span className="hero-welcome">Welcome to</span>
            <h1 className="hero-title">
              MILLANCE <span className="hero-accent">CAFÉ</span>
            </h1>
            <p className="hero-tagline">Where Taste Meets Happiness</p>
            <p className="hero-description">
              Discover delicious food, refreshing beverages and unforgettable moments at Millance Café.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>
                Explore Our Menu
              </button>
              <button className="btn btn-secondary" onClick={() => document.getElementById('franchise').scrollIntoView({ behavior: 'smooth' })}>
                Explore Franchise
              </button>
            </div>
          </div>

          {/* Hero Animation - Replaces Image */}
          <div className="hero-animation">
            <CoffeeAnimation />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="container">
          <div className="about-content">
            <div className="about-image animate-slide-left">
              <img src="/cafe.png" alt="Millance Cafe Interior" />
            </div>
            <div className="about-text animate-slide-right" id="about-text">
              <h2 className="section-title about-title-animate">About Millance Cafe</h2>
              <p className="about-description">
                Millance Café was born in 2026 with a simple yet powerful idea – to create a place where every bite brings happiness, comfort and a feeling of home.
              </p>
              <h3 className="about-subtitle">We Are Millance Cafe, Restaurant Crafters.</h3>
              <p className="about-subdesc">
                We craft delicious food, refreshing beverages and memorable moments for every guest.
              </p>
              <div className="about-tagline-typing">
                <span className="tagline-typed">{typedTagline}</span>
                <span className="tagline-cursor">|</span>
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="why-choose animate-zoom-in">
            <h2 className="section-title center">Why Choose Millance Cafe</h2>
            <div className="why-grid">
              {whyChooseUs.map((item, index) => (
                <div key={index} className="why-card animate-on-scroll" style={{ animationDelay: `${index * 0.15}s` }}>
                  <div className="why-number">{String(index + 1).padStart(2, '0')}</div>
                  <div className="why-content">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <div className="animate-fade-in-scroll">
        <Menu />
      </div>

      {/* Franchise Section - Simple */}
      <section className="franchise-simple-section animate-slide-up" id="franchise">
        <div className="container">
          <h2 className="section-title center">Franchise Opportunity</h2>
          <p className="franchise-tagline">Where Taste Meets Happiness</p>
          
          <div className="franchise-simple-content">
            {/* Simple Content */}
            <div className="franchise-simple-info">
              <div className="info-item" style={{ animationDelay: '0.1s' }}>
                <span className="info-icon">✓</span>
                <span>Own a Millance Café Franchise</span>
              </div>
              <div className="info-item" style={{ animationDelay: '0.2s' }}>
                <span className="info-icon">✓</span>
                <span>Proven Business Model</span>
              </div>
              <div className="info-item" style={{ animationDelay: '0.3s' }}>
                <span className="info-icon">✓</span>
                <span>High Profit Potential</span>
              </div>
              <div className="info-item" style={{ animationDelay: '0.4s' }}>
                <span className="info-icon">✓</span>
                <span>Complete Setup Support</span>
              </div>
              <div className="info-item" style={{ animationDelay: '0.5s' }}>
                <span className="info-icon">✓</span>
                <span>180+ Products</span>
              </div>
              <div className="info-item" style={{ animationDelay: '0.6s' }}>
                <span className="info-icon">✓</span>
                <span>₹2.5 Lakhs+ Monthly Profit</span>
              </div>
            </div>

            <div className="franchise-investment-simple">
              <h3>Total Investment</h3>
              <p className="investment-amount">
                {typedAmount}
                <span className="amount-cursor">|</span>
              </p>
            </div>

            <button className="btn btn-primary franchise-btn-animated" onClick={() => setShowFranchiseModal(true)}>
              Know More Details →
            </button>
          </div>
        </div>
      </section>

      {/* Franchise Modal */}
      {showFranchiseModal && (
        <Franchise isModal={true} onClose={() => setShowFranchiseModal(false)} />
      )}

      {/* Delivery Section */}
      <div id="delivery">
        <Delivery />
      </div>

      {/* Contact Us Section */}
      <section className="contact-us-section animate-slide-right" id="contact">
        <div className="container">
          <h2 className="section-title center">Get In Touch</h2>
          <p className="contact-subtitle">We'd love to hear from you! Send us a message and we'll respond as soon as possible.</p>
          
          <div className="contact-wrapper">
            <form className="contact-form-box">
              <div className="form-row">
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <input type="tel" placeholder="Phone Number" required />
                </div>
                <div className="form-group">
                  <input type="text" placeholder="Subject" required />
                </div>
              </div>
              
              <div className="form-group">
                <textarea placeholder="Your Message" rows="5" required></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary contact-submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section animate-fade-in-scroll">
        <div className="footer-top">
          <div className="footer-contact-bar">
            <a href="https://wa.me/916383308994" target="_blank" rel="noopener noreferrer" className="footer-contact-item">
              <span className="footer-icon">📞</span>
              <span>+91 63833 08994</span>
            </a>
            <span className="footer-divider">|</span>
            <a href="https://wa.me/917397308994" target="_blank" rel="noopener noreferrer" className="footer-contact-item">
              <span>7397 308 994</span>
            </a>
            <span className="footer-divider">|</span>
            <a href="https://www.millancecafe.com" target="_blank" rel="noopener noreferrer" className="footer-contact-item">
              <span className="footer-icon">🌐</span>
              <span>www.millancecafe.com</span>
            </a>
            <span className="footer-divider">|</span>
            <a href="https://wa.me/916383308994" target="_blank" rel="noopener noreferrer" className="footer-contact-item">
              <span className="footer-icon">🎧</span>
              <span>Online Support</span>
            </a>
          </div>
        </div>
        
        <div className="footer-address">
          <div className="office-badge">Office Address</div>
          <p className="address-line1">NO. 6-338/64-8, GROUND FLOOR,</p>
          <p className="address-line2">KONGU SELVAM COMPLEX,</p>
          <p className="address-line3">THALAKKASAL, THALAIVASAL (PO) & TALUK,</p>
          <p className="address-line4">SALEM (DT), TAMILNADU - 636112</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/916383308994?text=Hello%20Millance%20Café!%20I%20would%20like%20to%20know%20more." 
        target="_blank" 
        rel="noopener noreferrer" 
        className="whatsapp-float"
        aria-label="Contact us on WhatsApp"
      >
        <svg className="whatsapp-icon" viewBox="0 0 32 32" fill="white">
          <path d="M16 0C7.164 0 0 7.163 0 16c0 2.816.736 5.464 2.014 7.76L0 32l8.358-2.19A15.936 15.936 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm9.304 22.947c-.391 1.103-2.311 2.023-3.182 2.147-.872.124-1.814.202-2.945-.184-.686-.232-1.564-.542-2.692-1.065-4.728-2.183-7.814-6.976-8.05-7.298-.238-.322-1.937-2.577-1.937-4.916 0-2.339 1.228-3.489 1.661-3.962.434-.473 1.065-.591 1.422-.591.357 0 .714.006 1.023.019.329.016.77-.125 1.204.919.434 1.044 1.489 3.624 1.619 3.887.13.263.217.567.044.889-.173.322-.26.521-.521.803-.26.283-.548.632-.783.848-.26.238-.533.496-.229.973.303.477 1.349 2.225 2.896 3.604 1.989 1.775 3.667 2.327 4.191 2.588.521.26.827.217 1.13-.131.303-.348 1.303-1.521 1.651-2.045.348-.521.695-.434 1.172-.26.477.173 3.028 1.428 3.549 1.689.521.26.869.391 1 .608.13.217.13 1.26-.26 2.364z"/>
        </svg>
      </a>
    </div>
  );
};

export default Home;
