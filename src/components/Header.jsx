import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/auth';
import { CartBadge } from './CartBadge';

export const Header = () => {
  const isAuth = useAuthStore((state) => state.isAuth);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header
      style={{
        display: 'flex',
        gap: 16,
        padding: 12,
        borderBottom: '1px solid #ccc',
        alignItems: 'center',
      }}
    >
      <Link to="/">Кофейня</Link>
      <Link to="/favorites">Избранное</Link>
      <Link to="/checkout" style={{ position: 'relative' }}>
        Корзина
        <CartBadge />
      </Link>
      {isAuth ? (
        <button onClick={handleLogout}>Выйти</button>
      ) : (
        <Link to="/login">Войти</Link>
      )}
    </header>
  );
};