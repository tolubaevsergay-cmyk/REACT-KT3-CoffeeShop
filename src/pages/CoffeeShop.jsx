import React from 'react';
import { drinks } from '../data/drinks';
import { DrinkItem } from '../components/DrinkItem';
import { useCartStore } from '../store/cart';

export const CoffeeShop = () => {
  const getFinalTotal = useCartStore((state) => state.getFinalTotal);

  return (
    <div style={{ padding: 16 }}>
      <h1>Кофейня</h1>
      <p>
        Итог: <b>{getFinalTotal().toFixed(2)} ₽</b>
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {drinks.map((drink) => (
          <DrinkItem key={drink.id} product={drink} />
        ))}
      </div>
    </div>
  );
};