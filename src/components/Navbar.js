import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaHome, FaBoxOpen, FaSignOutAlt } from 'react-icons/fa';
import './Navbar.css';

const Navbar = ({ user, logout, cartCount }) => {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-gradient">UpShop</span>
          <span className="brand-subtitle">Подарки и игрушки</span>
        </Link>
        
        <div className="navbar-links">
          <Link to="/" className="nav-link">
            <FaHome /> Главная
          </Link>
          <Link to="/products" className="nav-link">
            <FaBoxOpen /> Товары
          </Link>
          
          <Link to="/cart" className="nav-link cart-link">
            <FaShoppingCart /> Корзина
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
          
          {user ? (
            <>
              <div className="user-info">
                <FaUser />
                <span className="username">{user.username}</span>
              </div>
              {user.isAdmin && (
                <Link to="/admin" className="nav-link admin-link">
                  Панель управления
                </Link>
              )}
              <button onClick={logout} className="nav-link logout-btn">
                <FaSignOutAlt /> Выйти
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                <FaUser /> Вход
              </Link>
              <Link to="/register" className="nav-link register-link">
                Регистрация
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;