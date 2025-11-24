import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { restaurants } from '../../data/restaurants';
import { useCart } from '../../context/CartContext';
import './MenuPage.css';

const MenuPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const restaurant = restaurants.find((r) => r.id === parseInt(id));

  if (!restaurant) {
    return (
      <div className="menu-page-container">
        <div className="menu-page-error">
          <h2 className="menu-page-error-title">Restaurant not found</h2>
          <button
            onClick={() => navigate('/')}
            className="menu-page-error-button"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  // Create categories from menu items
  const categories = ['all', ...new Set(restaurant.menu.map(item => item.category || 'main'))];
  
  // Filter menu items by selected category
  const filteredMenu = selectedCategory === 'all' 
    ? restaurant.menu 
    : restaurant.menu.filter(item => (item.category || 'main') === selectedCategory);

  const handleAddToCart = (item) => {
    addToCart(item, restaurant.id, restaurant.name);
  };

  return (
    <div className="menu-page-container">
      <div className="menu-page-layout">
        {/* Category Sidebar */}
        <aside className="menu-page-sidebar">
          <h2 className="menu-page-sidebar-title">Menu</h2>
          <ul className="menu-page-category-list">
            {categories.map((category) => (
              <li key={category}>
                <button
                  onClick={() => setSelectedCategory(category)}
                  className={`menu-page-category-button ${selectedCategory === category ? 'menu-page-category-active' : ''}`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="menu-page-main">
          <div className="menu-page-header">
            <h1 className="menu-page-restaurant-name">{restaurant.name}</h1>
            <p className="menu-page-restaurant-description">{restaurant.description}</p>
          </div>

          <div className="menu-page-grid">
            {filteredMenu.map((item) => (
              <div key={item.id} className="menu-page-item-card">
                <img
                  src={item.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                  alt={item.name}
                  className="menu-page-item-image"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                  }}
                />
                <div className="menu-page-item-content">
                  <h3 className="menu-page-item-name">{item.name}</h3>
                  <p className="menu-page-item-description">{item.description}</p>
                  <div className="menu-page-item-footer">
                    <span className="menu-page-item-price">
                      From BD{item.price.toFixed(3)}
                    </span>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="menu-page-order-button"
                    >
                      Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MenuPage;


