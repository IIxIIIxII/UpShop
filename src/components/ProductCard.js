import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaShoppingCart } from 'react-icons/fa';
import './ProductCard.css';

const ProductCard = ({ product, user, addToCart }) => {
  const handleAddToCart = () => {
    const success = addToCart(product);
    if (success) {
      alert(`${product.name} добавлен в корзину!`);
    }
  };

  return (
    <div className="product-card fade-in">
      <div className="product-image">
        <img src={product.images[0]} alt={product.name} />
        <div className="product-category">{product.category}</div>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        
        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <FaStar 
              key={i} 
              className={i < Math.floor(product.rating) ? 'star-filled' : 'star-empty'}
            />
          ))}
          <span>({product.rating})</span>
        </div>
        
        <p className="product-description">{product.description.substring(0, 100)}...</p>
        
        <div className="product-footer">
          <div className="product-price">
            <span className="price">{product.price} ₽</span>
            <span className="stock">{product.stock} в наличии</span>
          </div>
          
          <div className="product-actions">
            <Link to={`/products/${product.id}`} className="btn btn-outline">
              Подробнее
            </Link>
            <button 
              className="btn btn-primary" 
              onClick={handleAddToCart}
              disabled={!user}
              title={!user ? "Войдите для покупки" : ""}
            >
              <FaShoppingCart /> В корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;