import React from 'react';
import { Link } from 'react-router-dom';
import { FaGift, FaRocket, FaShippingFast, FaStar } from 'react-icons/fa';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-gradient">UpShop</span>
            <br />
            Подарки и игрушки премиум-класса
          </h1>
          <p className="hero-subtitle">
            Эксклюзивные игрушки из США, мерч OSD и коллекционные наборы LEGO
          </p>
          <Link to="/products" className="btn btn-primary hero-cta">
            Смотреть каталог
          </Link>
        </div>
      </section>

      <h2 className="section-title">Почему выбирают нас</h2>
      
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">
            <FaGift />
          </div>
          <h3>Эксклюзивные товары</h3>
          <p>Товары, которые вы не найдете в обычных магазинах</p>
        </div>
        
        <div className="feature-card">
          <div className="feature-icon">
            <FaRocket />
          </div>
          <h3>Быстрая доставка</h3>
          <p>Доставка по Бишкеку за 24 часа</p>
        </div>
        
        <div className="feature-card">
          <div className="feature-icon">
            <FaShippingFast />
          </div>
          <h3>Самовывоз</h3>
          <p>Заберите заказ в нашем шоуруме</p>
        </div>
        
        <div className="feature-card">
          <div className="feature-icon">
            <FaStar />
          </div>
          <h3>Гарантия качества</h3>
          <p>Все товары проходят проверку</p>
        </div>
      </div>

      <h2 className="section-title">Популярные категории</h2>
      
      <div className="categories-grid">
        <Link to="/products?category=Динозавры" className="category-card dino">
          <h3>Динозавры</h3>
          <p>Реалистичные фигурки</p>
        </Link>
        
        <Link to="/products?category=Мерч по ОСД" className="category-card osd">
          <h3>Мерч OSD</h3>
          <p>Официальная продукция</p>
        </Link>
        
        <Link to="/products?category=Лего" className="category-card lego">
          <h3>LEGO</h3>
          <p>Коллекционные наборы</p>
        </Link>
      </div>

      <div className="cta-section">
        <h2>Готовы сделать заказ?</h2>
        <p>Зарегистрируйтесь для получения скидки 10% на первую покупку</p>
        <div className="cta-buttons">
          <Link to="/register" className="btn btn-primary">
            Зарегистрироваться
          </Link>
          <Link to="/products" className="btn btn-outline">
            Каталог товаров
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;