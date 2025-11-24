import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    paymentMethod: 'Cash',
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.address) {
      alert('Please fill in all required fields');
      return;
    }
    setOrderPlaced(true);
    clearCart();
  };

  const totalPrice = getTotalPrice();

  if (orderPlaced) {
    return (
      <div className="checkout-page-container">
        <div className="checkout-page-success">
          <div className="checkout-page-success-icon">✓</div>
          <h2 className="checkout-page-success-title">
            Order Placed Successfully!
          </h2>
          <p className="checkout-page-success-text">
            Thank you, <strong>{formData.name}</strong>!
          </p>
          <p className="checkout-page-success-text">
            Your order will be delivered to <strong>{formData.address}</strong>
          </p>
          <p className="checkout-page-success-text">
            Payment method: <strong>{formData.paymentMethod}</strong>
          </p>
          <p className="checkout-page-success-total">
            Total: <span className="checkout-page-success-total-amount">BD{totalPrice.toFixed(3)}</span>
          </p>
          <button
            onClick={() => {
              navigate('/');
              setOrderPlaced(false);
            }}
            className="checkout-page-continue-button"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page-container">
        <div className="checkout-page-empty">
          <h2 className="checkout-page-empty-title">Your cart is empty</h2>
          <button
            onClick={() => navigate('/')}
            className="checkout-page-empty-button"
          >
            Browse Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page-container">
      <h1 className="checkout-page-title">Checkout</h1>

      <div className="checkout-page-layout">
        <div className="checkout-page-form-section">
          <div className="checkout-page-form-card">
            <h2 className="checkout-page-form-title">
              Delivery Information
            </h2>
            <form onSubmit={handleSubmit} className="checkout-page-form">
              <div className="checkout-page-form-group">
                <label htmlFor="name" className="checkout-page-label">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="checkout-page-input"
                  placeholder="Enter your name"
                />
              </div>

              <div className="checkout-page-form-group">
                <label htmlFor="address" className="checkout-page-label">
                  Address *
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  className="checkout-page-textarea"
                  placeholder="Enter your delivery address"
                />
              </div>

              <div className="checkout-page-form-group">
                <label htmlFor="paymentMethod" className="checkout-page-label">
                  Payment Method *
                </label>
                <select
                  id="paymentMethod"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleInputChange}
                  className="checkout-page-select"
                >
                  <option value="Cash">Cash on Delivery</option>
                  <option value="Card">Credit/Debit Card</option>
                </select>
              </div>

              <button type="submit" className="checkout-page-submit-button">
                Place Order
              </button>
            </form>
          </div>
        </div>

        <div className="checkout-page-summary-section">
          <div className="checkout-page-summary-card">
            <h2 className="checkout-page-summary-title">Order Summary</h2>
            <div className="checkout-page-summary-items">
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.restaurantId}`}
                  className="checkout-page-summary-item"
                >
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span className="checkout-page-summary-item-price">
                    BD{(item.price * item.quantity).toFixed(3)}
                  </span>
                </div>
              ))}
            </div>
            <div className="checkout-page-summary-total">
              <span className="checkout-page-summary-total-label">Total:</span>
              <span className="checkout-page-summary-total-amount">
                BD{totalPrice.toFixed(3)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;


