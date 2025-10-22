import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link';
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span>📦</span>
        Gestión Comprobantes
      </div>
      
      <div className="nav-links">
        <Link to="/" className={isActive('/')}>
          📊 Dashboard
        </Link>
        <Link to="/comprobantes" className={isActive('/comprobantes')}>
          📋 Comprobantes
        </Link>
        <Link to="/direccion" className={isActive('/direccion')}>
          🏠 Dirección
        </Link>
      </div>

      <div className="user-info">
        <span>👋</span>
        {user?.nombre}
      </div>
    </nav>
  );
};

export default Navbar;