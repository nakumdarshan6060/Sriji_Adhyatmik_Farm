import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CategoryCard } from '../components/CategoryCard';
import { productService } from '../services/productService';

const testimonials = [
  { name: 'Amit Patel', role: 'Customer', text: 'Sriji Adhyatmik Farm delivers premium quality products. Our harvest is better than ever!' },
  { name: 'Navin Nakum', role: 'Restaurant Owner', text: 'Fresh, organic, and reliable. Sriji Adhyatmik Farm is our trusted supplier.' },
  { name: 'Navin Nakum', role: 'Retailer', text: 'Great prices and consistent quality. Highly recommended for all farmers.' },
];

const trusts = ['100% Organic Certified', 'Quality Assured', 'Fair Pricing', 'Secure Payments', 'Fast Delivery'];

export function HomePage() {
  const categories = productService.getCategories();
  const [email, setEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState('');

  const handleNewsletterSignup = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setNewsletterMsg('Thank you for subscribing!');
      setEmail('');
      setTimeout(() => setNewsletterMsg(''), 3000);
    }
  };

  return (
    <div className="stack">
      <section className="hero-card">
        <div>
          <h1>Your Trusted Agricultural Marketplace</h1>
          <p>
            Connect with quality farming products directly from trusted suppliers. Browse organic
            foods, grains, fruits, oils, and spices with fair pricing and fast delivery.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/products">
              Explore Products
            </Link>
            <Link className="ghost-button" to="/register">
              Create Account
            </Link>
          </div>
        </div>

        <div className="hero-panel">
          <div>
            <strong>100% Organic</strong>
            <span>Quality assured products</span>
          </div>
          <div>
            <strong>Fair Pricing</strong>
            <span>Direct from producers</span>
          </div>
          <div>
            <strong>Fast Delivery</strong>
            <span>Straight to your door</span>
          </div>
        </div>
      </section>

      <section>
        <div className="section-heading">
          <h2>Why Trust Sriji Adhyatmik Farm</h2>
          <p>Supporting agriculture with integrity and reliability.</p>
        </div>
        <div className="trust-badges">
          {trusts.map((trust, idx) => (
            <div key={idx} className="trust-badge">
              ✓ {trust}
            </div>
          ))}
        </div>
      </section>

      <section className="category-showcase">
        <div className="section-heading category-showcase-header">
          <div>
            <span className="eyebrow">Category</span>
            <h2>Featured Product Categories</h2>
            <p>Explore the essentials farmers and buyers need most, all in one place.</p>
          </div>
        </div>
        <div className="category-grid category-grid-highlight">
          {categories.map((category) => (
            <CategoryCard key={category.key} category={category} />
          ))}
        </div>
      </section>

      <section>
        <div className="section-heading">
          <h2>What Farmers Say</h2>
          <p>Real feedback from our community of buyers and sellers.</p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((item, idx) => (
            <div key={idx} className="testimonial-card">
              <p>"{item.text}"</p>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="newsletter-section">
        <div className="section-heading">
          <h2>Stay Updated on Market Trends</h2>
          <p>Get the latest farming news, product updates, and exclusive offers.</p>
        </div>
        <form onSubmit={handleNewsletterSignup} className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="primary-button">
            Subscribe
          </button>
        </form>
        {newsletterMsg && <p className="form-success">{newsletterMsg}</p>}
      </section>
    </div>
  );
}
