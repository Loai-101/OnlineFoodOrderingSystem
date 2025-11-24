import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-wrapper">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-section-title">Menu</h3>
            <ul className="footer-link-list">
              <li><a href="#" className="footer-link">New Items and Offers</a></li>
              <li><a href="#" className="footer-link">Chicken</a></li>
              <li><a href="#" className="footer-link">Beef</a></li>
              <li><a href="#" className="footer-link">Drinks</a></li>
              <li><a href="#" className="footer-link">Sides & Sauces</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-section-title">Support</h3>
            <ul className="footer-link-list">
              <li><Link to="/support" className="footer-link">Contact us</Link></li>
              <li><Link to="/support" className="footer-link">Terms & Conditions</Link></li>
              <li><Link to="/support" className="footer-link">FAQ</Link></li>
              <li><Link to="/support" className="footer-link">Nutritional Information</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-copyright">
          <p className="footer-copyright-text">
            &copy; 2025 All Rights Reserved By FoodOrder
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


