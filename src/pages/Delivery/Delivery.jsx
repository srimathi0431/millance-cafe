import { useState, useEffect } from 'react';
import './Delivery.css';

const Delivery = () => {
  const [email, setEmail] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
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
    
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you! We'll notify you at ${email} when we launch!`);
    setEmail('');
  };

  return (
    <section className="delivery-section">
      <div className="container">
        {/* Hero Section */}
        <div className="delivery-hero animate-zoom-in">
          <span className="launch-badge">Coming Soon 🚀</span>
          <h1 className="delivery-title">Shop Anything, Delivered Instantly</h1>
          <p className="delivery-subtitle">
            Your All-in-One Hyperlocal Shopping Platform – Order from Nearby Stores & Get It Delivered Fast!
          </p>
        </div>

        {/* Categories Grid */}
        <div className="categories-section animate-slide-left">
          <h2 className="section-heading">Shop Everything You Need</h2>
          <div className="categories-grid">
            <div className="category-card">
              <div className="category-icon">🛒</div>
              <h3>Groceries & Essentials</h3>
              <p>Daily needs from local stores</p>
            </div>
            <div className="category-card">
              <div className="category-icon">👗</div>
              <h3>Fashion & Clothing</h3>
              <p>Latest trends from boutiques</p>
            </div>
            <div className="category-card">
              <div className="category-icon">📱</div>
              <h3>Mobiles & Electronics</h3>
              <p>Gadgets from nearby shops</p>
            </div>
            <div className="category-card">
              <div className="category-icon">💄</div>
              <h3>Beauty & Cosmetics</h3>
              <p>Beauty products delivered</p>
            </div>
            <div className="category-card">
              <div className="category-icon">💊</div>
              <h3>Pharmacy & Healthcare</h3>
              <p>Medicines & health items</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🍕</div>
              <h3>Food & Restaurants</h3>
              <p>Your favorite meals</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🎂</div>
              <h3>Cakes & Bakery</h3>
              <p>Fresh bakes & desserts</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🏠</div>
              <h3>Home & Kitchen</h3>
              <p>Everything for your home</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🍎</div>
              <h3>Fruits & Vegetables</h3>
              <p>Fresh produce daily</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🧸</div>
              <h3>Toys & Kids Products</h3>
              <p>Fun & learning items</p>
            </div>
            <div className="category-card">
              <div className="category-icon">📚</div>
              <h3>Books & Stationery</h3>
              <p>Study & office supplies</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🛍️</div>
              <h3>Local Store Products</h3>
              <p>Discover more nearby</p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="features-section animate-slide-right">
          <h2 className="section-heading">Why Choose Our Platform?</h2>
          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-icon">📍</div>
              <h3>Hyperlocal Discovery</h3>
              <p>Find and order from nearby stores based on your current location</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast Delivery</h3>
              <p>Most orders delivered within 30-45 minutes from local shops</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">💰</div>
              <h3>Best Local Deals</h3>
              <p>Exclusive discounts and cashback from neighborhood stores</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">🏪</div>
              <h3>Support Local Business</h3>
              <p>Help your community thrive by shopping from local stores</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">🔒</div>
              <h3>Safe & Secure</h3>
              <p>Multiple payment options with contactless delivery available</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon">📱</div>
              <h3>Easy to Use</h3>
              <p>Simple interface - browse, order & track in real-time</p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="how-works-section animate-fade-in-scroll">
          <h2 className="section-heading">How It Works</h2>
          <div className="steps-container">
            <div className="step-box">
              <div className="step-number">1</div>
              <h3>Enable Location</h3>
              <p>Share your location to discover nearby stores</p>
            </div>
            <div className="step-box">
              <div className="step-number">2</div>
              <h3>Browse & Select</h3>
              <p>Explore products from local shops near you</p>
            </div>
            <div className="step-box">
              <div className="step-number">3</div>
              <h3>Place Order</h3>
              <p>Add to cart and checkout with secure payment</p>
            </div>
            <div className="step-box">
              <div className="step-number">4</div>
              <h3>Track & Receive</h3>
              <p>Real-time tracking until delivery at your doorstep</p>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="newsletter-section animate-on-scroll">
          <div className="newsletter-box">
            <h2>Get Notified on Launch!</h2>
            <p>Be the first to experience hyperlocal shopping. Sign up for exclusive early bird offers!</p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">Notify Me</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Delivery;
