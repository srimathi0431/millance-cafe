import { useState, useEffect, useRef } from 'react';
import './Franchise.css';

const Franchise = ({ isModal = false, onClose }) => {
  const [formData, setFormData] = useState({
    ownershipType: 'individual',
    name: '',
    partnerName: '',
    phone: '',
    email: '',
    area: '',
    address: '',
    shopLocation: '',
    squareFeet: '',
    experience: '',
    investment: ''
  });

  useEffect(() => {
    if (!isModal) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [isModal]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you soon.');
    setFormData({ 
      ownershipType: 'individual',
      name: '', 
      partnerName: '',
      phone: '', 
      email: '',
      area: '', 
      address: '', 
      shopLocation: '', 
      squareFeet: '',
      experience: '',
      investment: ''
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const investmentBreakdown = [
    { category: 'Franchise Fee', amount: '' },
    { category: 'Branding', amount: '' },
    { category: 'Carpentry, Painting & Electrical', amount: '' },
    { category: 'SS Counters & Tables', amount: '' },
    { category: 'Total Investment', amount: '₹5,84,000', highlight: true }
  ];

  const weProvide = [
    'Brand Name & Franchise Rights',
    'Location Selection Support',
    'Store Setup & Interior Design',
    'Staff Training',
    'Menu Design & Branding',
    'Marketing & Sales Support',
    'Initial Raw Materials',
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
      <div className="franchise-modal-overlay">
        <div className="franchise-modal-content">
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
    {/* Investment Breakdown */}
    <div className="franchise-block animate-on-scroll">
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
    <div className="franchise-block animate-on-scroll">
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
    <div className="franchise-block animate-on-scroll">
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
    <div className="two-column-layout animate-on-scroll">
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
    <div className="profit-banner animate-on-scroll">
      <h2>Profit Potential</h2>
      <p className="profit-amount">₹2.5 Lakhs+ Monthly Profit</p>
      <p className="profit-note">
        Successfully proven in running outlets. Actual profit depends on location, sales and operating expenses.
      </p>
    </div>

    {/* Contact & Enquiry */}
    <div className="contact-enquiry-section animate-on-scroll">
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
          <select
            name="ownershipType"
            value={formData.ownershipType}
            onChange={handleChange}
            required
          >
            <option value="individual">Individual</option>
            <option value="partnership">Partnership</option>
          </select>

          <input
            type="text"
            name="name"
            placeholder={formData.ownershipType === 'partnership' ? 'Partner 1 Name' : 'Full Name'}
            value={formData.name}
            onChange={handleChange}
            required
          />

          {formData.ownershipType === 'partnership' && (
            <input
              type="text"
              name="partnerName"
              placeholder="Partner 2 Name"
              value={formData.partnerName}
              onChange={handleChange}
              required
            />
          )}

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="area"
            placeholder="Area / City"
            value={formData.area}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="address"
            placeholder="Full Address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="shopLocation"
            placeholder="Preferred Shop Location"
            value={formData.shopLocation}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="squareFeet"
            placeholder="Available Space (sq. ft.)"
            value={formData.squareFeet}
            onChange={handleChange}
            required
          />

          <select
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            required
          >
            <option value="">Business Experience</option>
            <option value="no-experience">No Experience</option>
            <option value="1-3-years">1-3 Years</option>
            <option value="3-5-years">3-5 Years</option>
            <option value="5plus-years">5+ Years</option>
          </select>

          <select
            name="investment"
            value={formData.investment}
            onChange={handleChange}
            required
          >
            <option value="">Investment Capacity</option>
            <option value="5-10-lakhs">₹5-10 Lakhs</option>
            <option value="10-15-lakhs">₹10-15 Lakhs</option>
            <option value="15plus-lakhs">₹15+ Lakhs</option>
          </select>

          <button type="submit" className="btn btn-primary">Submit Enquiry</button>
        </form>
      </div>
    </div>
  </>
);

export default Franchise;
