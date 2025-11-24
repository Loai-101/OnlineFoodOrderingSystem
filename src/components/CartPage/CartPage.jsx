import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartPage.css';

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice } = useCart();

  const handleQuantityChange = (itemId, restaurantId, change) => {
    const item = cartItems.find(
      (item) => item.id === itemId && item.restaurantId === restaurantId
    );
    if (item) {
      updateQuantity(itemId, restaurantId, item.quantity + change);
    }
  };

  const handleRemove = (itemId, restaurantId) => {
    removeFromCart(itemId, restaurantId);
  };

  const totalPrice = getTotalPrice();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page-container">
        <div className="cart-page-empty">
          <h2 className="cart-page-empty-title">Your cart is empty</h2>
          <button
            onClick={() => navigate('/')}
            className="cart-page-empty-button"
          >
            Browse Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page-container">
      <h1 className="cart-page-title">Your Cart</h1>

      <div className="cart-page-items">
        {cartItems.map((item) => (
          <div
            key={`${item.id}-${item.restaurantId}`}
            className="cart-page-item"
          >
            <div className="cart-page-item-content">
              <img
                src={item.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                alt={item.name}
                className="cart-page-item-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                }}
              />
              <div className="cart-page-item-details">
                <h3 className="cart-page-item-name">
                  {item.name}
                </h3>
                <p className="cart-page-item-description">{item.description}</p>
                <p className="cart-page-item-restaurant">
                  From: {item.restaurantName}
                </p>
                <div className="cart-page-item-controls">
                  <div className="cart-page-quantity-controls">
                    <button
                      onClick={() =>
                        handleQuantityChange(item.id, item.restaurantId, -1)
                      }
                      className="cart-page-quantity-button"
                    >
                      -
                    </button>
                    <span className="cart-page-quantity">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        handleQuantityChange(item.id, item.restaurantId, 1)
                      }
                      className="cart-page-quantity-button"
                    >
                      +
                    </button>
                  </div>
                  <div className="cart-page-item-price-section">
                    <span className="cart-page-item-price">
                      BD{(item.price * item.quantity).toFixed(3)}
                    </span>
                    <button
                      onClick={() => handleRemove(item.id, item.restaurantId)}
                      className="cart-page-remove-button"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-page-summary">
        <div className="cart-page-total">
          <span className="cart-page-total-label">Total:</span>
          <span className="cart-page-total-amount">
            BD{totalPrice.toFixed(3)}
          </span>
        </div>
        <button
          onClick={() => navigate('/checkout')}
          className="cart-page-checkout-button"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;


