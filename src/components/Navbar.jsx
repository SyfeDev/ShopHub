import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <a href="/">ShopHub</a>
      </div>

      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/checkout">Cart (0)</Link></li>
        
      </ul>

      <div className="navbar-actions">
        <Link to="/auth" className="btn btn-login">Log In</Link>
        <Link to="/auth" className="btn btn-signup">Sign Up</Link>
      </div>
    </nav>
  );
}