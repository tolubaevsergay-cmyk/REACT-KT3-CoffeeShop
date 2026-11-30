import React, { useState } from 'react';
import { useCartStore } from '../store/cart';
import { useUIStore } from '../store/ui';
import { createOrder } from '../api';

export const Checkout = () => {
  const items = useCartStore((state) => state.items);
  const getFinalTotal = useCartStore((state) => state.getFinalTotal);
  const clear = useCartStore((state) => state.clear);
  const submitStatus = useUIStore((state) => state.submitStatus);
  const setStatus = useUIStore((state) => state.setStatus);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async () => {
    setErrorMsg('');
    setStatus('loading');
    try {
      await createOrder({ items, total: getFinalTotal() });
      setStatus('success');
      clear();
    } catch (e) {
      setStatus('error');
      setErrorMsg(e.message || 'Ошибка заказа');
    }
  };

  const disabled = submitStatus === 'loading' || items.length === 0;

  return (
    <div style={{ padding: 16 }}>
      <h1>Оформление заказа</h1>

      {items.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                {item.title} ({item.size}) × {item.qty} ={' '}
                {item.price * item.qty} ₽
              </li>
            ))}
          </ul>
          <p>
            Итого: <b>{getFinalTotal().toFixed(2)} ₽</b>
          </p>
        </>
      )}

      <button onClick={handleSubmit} disabled={disabled}>
        {submitStatus === 'loading' ? 'Отправка...' : 'Оформить'}
      </button>

      {submitStatus === 'success' && <p style={{ color: 'green' }}>Заказ оформлен!</p>}
      {submitStatus === 'error' && (
        <p style={{ color: 'red' }}>Ошибка: {errorMsg}</p>
      )}
    </div>
  );
};
