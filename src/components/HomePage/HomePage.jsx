import { Link } from 'react-router-dom';
import { restaurants } from '../../data/restaurants';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page-container">
      <div className="home-page-hero">
        <h1 className="home-page-title">Welcome to FoodOrder</h1>
        <p className="home-page-subtitle">
          Discover amazing restaurants and order your favorite meals
        </p>
      </div>

      <div className="home-page-restaurants">
        {restaurants.map((restaurant) => (
          <div key={restaurant.id} className="home-page-restaurant-card">
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="home-page-restaurant-image"
            />
            <div className="home-page-restaurant-content">
              <h2 className="home-page-restaurant-name">
                {restaurant.name}
              </h2>
              <p className="home-page-restaurant-description">{restaurant.description}</p>
              <Link
                to={`/restaurant/${restaurant.id}`}
                className="home-page-view-menu-button"
              >
                View Menu
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;


