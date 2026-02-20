// src/components/Header.jsx
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Header.css'; // we'll add styles next

const Header = () => {
  const [userEmail, setUserEmail] = useState(null);
  const navigate = useNavigate();

  // Check if user is logged in (token exists)
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Optional: you could decode JWT here to get email
      // For simplicity, we'll just show "Logged in" or fetch email if you want
      // But most simple way: show "User" or fetch from backend later if needed
      setUserEmail('Logged In'); // ← placeholder, improve below if you want real email
    } else {
      setUserEmail(null);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUserEmail(null);
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="logo">
        <Link to="/">FebProject</Link>
      </div>

      <nav className="nav-links">
        <Link to="/">Products</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/history">Order History</Link>
        <Link to="/purchased">My Purchases</Link>
      </nav>

      <div className="auth-section">
        {userEmail ? (
          <>
            <span className="user-email">{userEmail}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-link">Login</Link>
            <Link to="/register" className="register-link">Register</Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;