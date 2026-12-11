import { useEffect, useState } from 'react';
import './Home.css';
import Menu from '../../components/Menu';
import Franchise from '../Franchise/Franchise';

const Home = () => {
  const [typedTagline, setTypedTagline] = useState('');
  const [isTaglineStarted, setIsTaglineStarted] = useState(false);
  const [showFranchiseModal, setShowFranchiseModal] = useState(false);
  const [typedAmount, setTypedAmount] = useState('');
  const taglineText = "Every Bite Has a Heart Beat ❤️";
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
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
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
            <p className="hero-tagline">Every Bite Has a Heart Beat ❤️</p>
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

          {/* Hero Image */}
          <div className="hero-image">
            <div className="steam-container">
              <span className="steam steam-1"></span>
              <span className="steam steam-2"></span>
              <span className="steam steam-3"></span>
              <span className="steam steam-4"></span>
              <span className="steam steam-5"></span>
              <span className="steam steam-6"></span>
              <span className="steam steam-7"></span>
              <span className="steam steam-8"></span>
            </div>
            <img src="/cofe.png" alt="Millance Café" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="container">
          <div className="about-content">
            <div className="about-image">
              <img src="/cafe.png" alt="Millance Cafe Interior" />
            </div>
            <div className="about-text animate-on-scroll" id="about-text">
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
          <div className="why-choose">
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
      <Menu />

      {/* Franchise Section - Simple */}
      <section className="franchise-simple-section" id="franchise">
        <div className="container">
          <h2 className="section-title center">Franchise Opportunity</h2>
          <p className="franchise-tagline">Millance Café – Every Bite Has a Heart Beat</p>
          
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
    </div>
  );
};

export default Home;
