import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaArrowLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './ProductDetailPage.css';

const ProductDetailPage = ({ user, addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch('/products.json')
      .then(response => response.json())
      .then(data => {
        const foundProduct = data.find(p => p.id === parseInt(id));
        if (foundProduct) {
          setProduct(foundProduct);
        }
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading product:', error);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!user) {
      alert('Пожалуйста, войдите в аккаунт для добавления товаров в корзину');
      navigate('/login');
      return;
    }

    const productToAdd = { ...product };
    for (let i = 0; i < quantity; i++) {
      addToCart(productToAdd);
    }
    
    alert(`${quantity} шт. "${product.name}" добавлено в корзину!`);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Загрузка товара...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Товар не найден</h2>
        <button onClick={() => navigate('/products')} className="btn btn-primary">
          <FaArrowLeft /> Вернуться в каталог
        </button>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <button onClick={() => navigate(-1)} className="back-btn">
        <FaArrowLeft /> Назад
      </button>

      <div className="product-detail-container">
        <div className="product-images">
          <div className="main-image-container">
            <img 
              src={product.images[currentImageIndex]} 
              alt={product.name}
              className="main-image"
            />
            <button onClick={prevImage} className="nav-btn prev-btn">
              <FaChevronLeft />
            </button>
            <button onClick={nextImage} className="nav-btn next-btn">
              <FaChevronRight />
            </button>
          </div>
          
          <div className="thumbnail-list">
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.name} ${index + 1}`}
                className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
        </div>

        <div className="product-info-detail">
          <div className="product-header">
            <span className="product-category-badge">{product.category}</span>
            <h1 className="product-title">{product.name}</h1>
            
            <div className="product-rating-detail">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar 
                    key={i} 
                    className={i < Math.floor(product.rating) ? 'star-filled' : 'star-empty'}
                  />
                ))}
              </div>
              <span className="rating-value">{product.rating}/5</span>
              <span className="reviews">(42 отзыва)</span>
            </div>
          </div>

          <div className="product-price-detail">
            <span className="price-main">{product.price} ₽</span>
            {product.stock > 0 ? (
              <span className="stock-status in-stock">В наличии: {product.stock} шт.</span>
            ) : (
              <span className="stock-status out-of-stock">Нет в наличии</span>
            )}
          </div>

          <div className="product-description-detail">
            <h3>Описание</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-specs">
            <h3>Характеристики</h3>
            <ul>
              <li><strong>Категория:</strong> {product.category}</li>
              <li><strong>Рейтинг:</strong> {product.rating}/5</li>
              <li><strong>В наличии:</strong> {product.stock} шт.</li>
              <li><strong>Код товара:</strong> UP{product.id.toString().padStart(3, '0')}</li>
            </ul>
          </div>

          <div className="purchase-section">
            <div className="quantity-selector">
              <label>Количество:</label>
              <div className="quantity-controls">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="quantity-value">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
              <span className="max-quantity">Максимум: {product.stock} шт.</span>
            </div>

            <div className="action-buttons">
              <button 
                className="btn btn-primary add-to-cart-btn"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <FaShoppingCart /> Добавить в корзину
              </button>
              
              <button 
                className="btn btn-outline buy-now-btn"
                disabled={product.stock === 0}
                onClick={() => {
                  handleAddToCart();
                  navigate('/cart');
                }}
              >
                Купить сейчас
              </button>
            </div>
          </div>

          {!user && (
            <div className="login-required">
              <p>Для покупки товара необходимо войти в аккаунт</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;