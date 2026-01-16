import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AuthPages.css';

const RegisterPage = ({ register }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }

    if (formData.password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов');
      return;
    }

    // В реальном приложении здесь был бы запрос к серверу
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    const existingUser = users.find(u => 
      u.username === formData.username || u.email === formData.email
    );

    if (existingUser) {
      setError('Пользователь с таким именем или email уже существует');
      return;
    }

    const newUser = {
      username: formData.username,
      email: formData.email,
      password: formData.password,
      isAdmin: false // По умолчанию пользователь не админ
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    register({ username: formData.username, email: formData.email });
    navigate('/');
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
        <h2 className="auth-title">Регистрация</h2>
        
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
              placeholder="Придумайте имя пользователя"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              required
              placeholder="Введите ваш email"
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
              placeholder="Придумайте пароль (мин. 6 символов)"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">Подтверждение пароля</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="form-control"
              required
              placeholder="Повторите пароль"
            />
          </div>
          
          <button type="submit" className="btn btn-primary auth-btn">
            Зарегистрироваться
          </button>
        </form>
        
        <div className="auth-links">
          <p>
            Уже есть аккаунт? <Link to="/login">Войдите</Link>
          </p>
          <p>
            <Link to="/">Вернуться на главную</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;