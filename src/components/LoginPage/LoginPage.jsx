import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    const success = login(formData.email, formData.password);
    
    if (success) {
      navigate('/');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-page-card">
        <h1 className="login-page-title">Sign In</h1>
        <p className="login-page-subtitle">
          Sign in to your account to continue
        </p>

        {error && <div className="login-page-error">{error}</div>}

        <form onSubmit={handleSubmit} className="login-page-form">
          <div className="login-page-form-group">
            <label htmlFor="email" className="login-page-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="login-page-input"
              placeholder="Enter your email"
            />
          </div>

          <div className="login-page-form-group">
            <label htmlFor="password" className="login-page-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              className="login-page-input"
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="login-page-submit-button">
            Sign In
          </button>
        </form>

        <p className="login-page-footer">
          Don't have an account?{' '}
          <Link to="/" className="login-page-link">
            Continue as guest
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;

