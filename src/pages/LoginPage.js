import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AuthPages.css';

const LoginPage = ({ login }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // В реальном приложении здесь был бы запрос к серверу
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => 
      u.username === formData.username && u.password === formData.password
    );

    if (user) {
      login({ username: user.username, email: user.email });
      navigate('/');
    } else {
      setError('Неверное имя пользователя или пароль');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Вход в аккаунт</h2>
        
        {error && <div className="alert alert-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Имя пользователя</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="form-control"
              required
              placeholder="Введите имя пользователя"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Пароль</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control"
              required
              placeholder="Введите пароль"
            />
          </div>
          
          <button type="submit" className="btn btn-primary auth-btn">
            Войти
          </button>
        </form>
        
        <div className="auth-links">
          <p>
            Нет аккаунта? <Link to="/register">Зарегистрируйтесь</Link>
          </p>
          <p>
            <Link to="/">Вернуться на главную</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;