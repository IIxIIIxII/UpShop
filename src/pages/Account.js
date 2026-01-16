import React from 'react';
import { useAuth } from '../context/AuthContext';
import './Account.css';

const Account = () => {
  const { currentUser } = useAuth();

  return (
    <div className="account">
      <h1>Личный кабинет</h1>
      <div className="account-info">
        <p>Имя пользователя: {currentUser.username}</p>
        {/* Здесь можно добавить больше информации о пользователе */}
      </div>
    </div>
  );
};

export default Account;