import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { getTotalItems } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const totalItems = getTotalItems();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar-container">
      <div className="navbar-wrapper">
        <div className="navbar-content">
          <Link to="/" className="navbar-logo">
            FoodOrder
          </Link>
          <div className="navbar-links">
            <Link to="/" className="navbar-link">
              Menu
            </Link>
            {isAuthenticated ? (
              <div className="navbar-account-menu">
                <span className="navbar-link navbar-user-name">
                  {user?.name || 'My Account'}
                </span>
                <button
                  onClick={handleLogout}
                  className="navbar-link navbar-logout-button"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="navbar-link">
                My Account
              </Link>
            )}
            <Link to="/support" className="navbar-link">
              Support
            </Link>
            <Link
              to="/cart"
              className="navbar-cart-button"
            >
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="navbar-cart-badge">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


