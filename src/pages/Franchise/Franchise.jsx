import { useState } from 'react';
import './Franchise.css';

const Franchise = ({ isModal = false, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    contact: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you soon.');
    setFormData({ name: '', location: '', contact: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const investmentBreakdown = [
    { category: 'Franchise Fee', amount: '₹2,49,000 + 18% GST' },
    { category: 'Branding', amount: '₹1,00,000' },
    { category: 'Carpentry, Painting & Electrical', amount: '₹85,000' },
    { category: 'SS Counters & Tables', amount: '₹1,25,000' },
    { category: 'Total Investment', amount: '₹5,84,000', highlight: true }
  ];

  const weProvide = [
    'Brand Name & Franchise Rights',
    'Location Selection Support',
    'Store Setup & Interior Design',
    'Staff Training',
    'Menu Design & Branding',
    'Marketing & Sales Support',
    'Initial Raw Materials (₹40,000 worth)',
    'Kitchen Equipment & Utensils',
    'Supplier Connections',
    'Grand Opening Assistance'
  ];

  const equipment = [
    'Pizza Oven',
    'Sandwich Toaster',
    'Juice Blender',
    'Fryer Machine',
    'Freezer',
    'Advertisement Stickers',
    'Standing Board',
    'Sign Board'
  ];

  const requirements = [
    { label: 'Location', value: 'Any Location' },
    { label: 'Minimum Space', value: '100 sq. ft.' },
    { label: 'Staff', value: 'Minimum 2 Persons' },
    { label: 'Required Licences', value: 'FSSAI, Trade Licence, GST' },
    { label: 'Shop Timings', value: 'Based on location' }
  ];

  const benefits = [
    'More than 180+ Products',
    'Fried Items',
    'Mojito & Milkshakes',
    'Sauces',
    'Bulk Ice Cream',
    'Complete Business Support'
  ];

  if (isModal) {
    return (
      <div className="franchise-modal-overlay" onClick={onClose}>
        <div className="franchise-modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
          <div className="franchise-modal-scroll">
            <FranchiseFullContent 
              investmentBreakdown={investmentBreakdown}
              weProvide={weProvide}
              equipment={equipment}
              requirements={requirements}
              benefits={benefits}
              formData={formData}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="franchise-section" id="franchise">
      <div className="container">
        <FranchiseFullContent 
          investmentBreakdown={investmentBreakdown}
          weProvide={weProvide}
          equipment={equipment}
          requirements={requirements}
          benefits={benefits}
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />
      </div>
    </section>
  );
};

const FranchiseFullContent = ({ 
  investmentBreakdown, 
  weProvide, 
  equipment, 
  requirements, 
  benefits,
  formData,
  handleChange,
  handleSubmit
}) => (
  <>
    {/* Hero Header */}
    <div className="franchise-hero">
      <h1 className="franchise-main-title">Franchise Opportunity</h1>
      <p className="franchise-tagline">Millance Café – Every Bite Has a Heart Beat</p>
      <div className="franchise-highlights-top">
        <div className="highlight-item">✓ Own a Millance Café Franchise</div>
        <div className="highlight-item">✓ Proven Business Model</div>
        <div className="highlight-item">✓ Strong Customer Demand</div>
        <div className="highlight-item">✓ High Profit Potential</div>
        <div className="highlight-item">✓ Complete Setup Support</div>
      </div>
      <div className="franchise-investment-box">
        <h2>Franchise Investment: ₹5,84,000/-</h2>
      </div>
    </div>

    {/* Investment Breakdown */}
    <div className="franchise-block">
      <h2 className="block-title">Investment & Cost Details</h2>
      <div className="investment-table">
        {investmentBreakdown.map((item, index) => (
          <div key={index} className={`investment-row ${item.highlight ? 'highlight' : ''}`}>
            <span className="category">{item.category}</span>
            <span className="amount">{item.amount}</span>
          </div>
        ))}
      </div>
    </div>

    {/* What We Provide */}
    <div className="franchise-block">
      <h2 className="block-title">What We Provide</h2>
      <div className="provide-grid">
        {weProvide.map((item, index) => (
          <div key={index} className="provide-item">
            <span className="check-icon">✓</span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Equipment Included */}
    <div className="franchise-block">
      <h2 className="block-title">Equipment Included</h2>
      <div className="equipment-grid">
        {equipment.map((item, index) => (
          <div key={index} className="equipment-item">
            <span className="equip-icon">🔧</span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Two Column Layout: Requirements + Benefits */}
    <div className="two-column-layout">
      {/* Franchise Requirements */}
      <div className="franchise-block">
        <h2 className="block-title">Franchise Requirements</h2>
        <div className="requirements-list">
          {requirements.map((item, index) => (
            <div key={index} className="req-item">
              <strong>{item.label}:</strong>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Business Benefits */}
      <div className="franchise-block">
        <h2 className="block-title">Business Benefits</h2>
        <div className="benefits-list">
          {benefits.map((item, index) => (
            <div key={index} className="benefit-item">
              <span className="star-icon">⭐</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Profit Potential */}
    <div className="profit-banner">
      <h2>Profit Potential</h2>
      <p className="profit-amount">₹2.5 Lakhs+ Monthly Profit</p>
      <p className="profit-note">
        Successfully proven in running outlets. Actual profit depends on location, sales and operating expenses.
      </p>
    </div>

    {/* Contact & Enquiry */}
    <div className="contact-enquiry-section">
      <div className="contact-info">
        <h2 className="block-title">Contact Us</h2>
        <div className="contact-details">
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <span>98765 43210</span>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <span>98765 43211</span>
          </div>
          <div className="contact-item">
            <span className="contact-icon">🌐</span>
            <span>www.millancecafe.in</span>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📱</span>
            <span>@millancecafe.in</span>
          </div>
        </div>
      </div>

      <div className="enquiry-form">
        <h2 className="block-title">Franchise Enquiry Form</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Your Location"
            value={formData.location}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="contact"
            placeholder="Contact Number"
            value={formData.contact}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn btn-primary">Submit Enquiry</button>
        </form>
      </div>
    </div>
  </>
);

export default Franchise;
