import React from 'react';
import { useCartStore } from '../store/cart';
import { useFavoritesStore } from '../store/favorites';

export const DrinkItem = ({ product }) => {
  const qty = useCartStore(
    (state) => state.items.find((item) => item.id === product.id)?.qty || 0
  );
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);

  const isFav = useFavoritesStore((state) => state.ids.includes(product.id));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  return (
    <div style={{ border: '1px solid #ccc', padding: 12, margin: 8, borderRadius: 8 }}>
      <h3>{product.title}</h3>
      <p>Цена: {product.price} ₽</p>
      <p>Категория: {product.category}</p>
      <p>В корзине: {qty}</p>

      <button onClick={() => addItem(product)}>+ В корзину</button>
      {qty > 0 && (
        <button onClick={() => removeItem(product.id)} style={{ marginLeft: 8 }}>
          Удалить
        </button>
      )}
      <button
        onClick={() => toggleFavorite(product.id)}
        style={{ marginLeft: 8 }}
      >
        {isFav ? '★' : '☆'}
      </button>
    </div>
  );
};