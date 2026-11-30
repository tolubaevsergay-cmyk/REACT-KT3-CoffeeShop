import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/auth';

export const Login = () => {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate('/');
  };

  return (
    <div style={{ padding: 16 }}>
      <h1>Вход</h1>
      <button onClick={handleLogin}>Войти как гость</button>
    </div>
  );
};