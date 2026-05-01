import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Sriji Adhyatmik Farm</h3>
          <p>India's trusted agricultural marketplace for quality farming products.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Categories</h4>
          <ul className="footer-links">
            <li><Link to="/category/Food">Food</Link></li>
            <li><Link to="/category/Grains">Grains</Link></li>
            <li><Link to="/category/Fruits">Fruits</Link></li>
            <li><Link to="/category/Oils">Oils</Link></li>
            <li><Link to="/category/Spice-powders">Spices</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Legal</h4>
          <ul className="footer-links">
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
            <li><a href="#shipping">Shipping Info</a></li>
            <li><a href="#refund">Refund Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()}   . All rights reserved. | Supporting India's farming community with integrity.</p>
      </div>
    </footer>
  );
}
