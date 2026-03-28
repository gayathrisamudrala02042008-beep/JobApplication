import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { isAuthenticated, isAdmin, currentUser, logout } = useAuth();
  const [roleQuery, setRoleQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login first');
      navigate('/login');
      return;
    }
    const params = new URLSearchParams();        //stores role and location in url and navigates to next page
    if (roleQuery) params.set('role', roleQuery);
    if (locationQuery) params.set('location', locationQuery);
    navigate(`/joblist?${params.toString()}`);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isHome = location.pathname === '/';

  return (
    <header className="navbar">
      <div className="navbar-left">
        <div className="logo" onClick={() => navigate('/')}>
          <span className="logo-mark">JP</span>
          <span className="logo-text">JobPortal</span>
        </div>
      </div>

      <div className="navbar-center">
        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Role / Technology"
            value={roleQuery}
            onChange={(e) => setRoleQuery(e.target.value)}
          />
          <input
            type="text"
            placeholder="Location"
            value={locationQuery}
            onChange={(e) => setLocationQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>

      <div className="navbar-right">
        {isAuthenticated ? (
          <>
            <span className="navbar-user">
              {isAdmin ? 'Admin' : 'User'}: {currentUser?.name}
            </span>
            {isAdmin ? (
              <>
                <Link to="/admin-dashboard" className="navbar-link">
                  Dashboard
                </Link>
                <Link to="/view-applications" className="navbar-link">
                  Applications
                </Link>
              </>
            ) : (
              <>
              <Link to="/home" className="navbar-link">Home</Link>
                <Link to="/joblist" className="navbar-link">
                  Jobs
                </Link>
                <Link to="/my-applications" className="navbar-link">
                  My Applications
                </Link>
              </>
            )}
            <button className="btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            {!isHome && (
              <Link to="/" className="navbar-link">
                Home
              </Link>
            )}
            <Link to="/login" className="btn-login">
              Login
            </Link>
            <Link to="/signup" className="btn-primary">
              Signup
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
