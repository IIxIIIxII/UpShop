import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus, FaShoppingBag, FaLock } from 'react-icons/fa';
import './CartPage.css';

const CartPage = ({ cart, removeFromCart, updateCartQuantity, clearCart, user }) => {
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = 0; // Можно добавить логику скидок
  const finalPrice = totalPrice - discount;

  const handleCheckout = () => {
    if (!user) {
      alert('Пожалуйста, войдите в аккаунт для оформления заказа');
      navigate('/login');
      return;
    }

    if (cart.length === 0) {
      alert('Корзина пуста');
      return;
    }

    setIsCheckingOut(true);
    // Имитация процесса оформления заказа
    setTimeout(() => {
      alert('Заказ успешно оформлен! Спасибо за покупку!');
      clearCart();
      navigate('/');
      setIsCheckingOut(false);
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <FaShoppingBag className="empty-icon" />
        <h2>Ваша корзина пуста</h2>
        <p>Добавьте товары из каталога, чтобы сделать заказ</p>
        <Link to="/products" className="btn btn-primary">
          Перейти в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 className="page-title">Корзина покупок</h1>
      
      <div className="cart-container">
        <div className="cart-items">
          <div className="cart-header">
            <h2>Товары ({totalItems} шт.)</h2>
            <button onClick={clearCart} className="btn btn-danger clear-cart-btn">
              <FaTrash /> Очистить корзину
            </button>
          </div>
          
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                <img src={item.images[0]} alt={item.name} />
              </div>
              
              <div className="cart-item-info">
                <div className="cart-item-header">
                  <h3>{item.name}</h3>
                  <span className="cart-item-category">{item.category}</span>
                </div>
                
                <p className="cart-item-description">
                  {item.description.substring(0, 100)}...
                </p>
                
                <div className="cart-item-actions">
                  <div className="quantity-control">
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      <FaMinus />
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      <FaPlus />
                    </button>
                  </div>
                  
                  <div className="cart-item-price">
                    <span className="price-total">{item.price * item.quantity} ₽</span>
                    <span className="price-unit">{item.price} ₽/шт.</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => removeFromCart(item.id)}
                className="remove-item-btn"
                title="Удалить из корзины"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>
        
        <div className="cart-summary">
          <div className="summary-card">
            <h3>Сумма заказа</h3>
            
            <div className="summary-row">
              <span>Товары ({totalItems} шт.)</span>
              <span>{totalPrice} ₽</span>
            </div>
            
            <div className="summary-row">
              <span>Скидка</span>
              <span className="discount">-{discount} ₽</span>
            </div>
            
            <div className="summary-row total">
              <span>Итого</span>
              <span className="total-price">{finalPrice} ₽</span>
            </div>
            
            <div className="delivery-info">
              <h4><FaLock /> Безопасная оплата</h4>
              <p>Доставка по Бишкеку - 300 ₽</p>
              <p>Самовывоз - бесплатно</p>
            </div>
            
            <button 
              onClick={handleCheckout} 
              className="btn btn-primary checkout-btn"
              disabled={isCheckingOut}
            >
              {isCheckingOut ? 'Оформление...' : 'Перейти к оплате'}
            </button>
            
            <p className="secure-payment">
              Ваши данные защищены SSL-шифрованием
            </p>
            
            {!user && (
              <div className="login-required-cart">
                <p>Для оформления заказа необходимо войти в аккаунт</p>
                <Link to="/login" className="btn btn-outline">
                  Войти
                </Link>
              </div>
            )}
            
            <Link to="/products" className="continue-shopping">
              ← Продолжить покупки
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;