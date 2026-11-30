import React, { useMemo } from 'react';
import { drinks } from '../data/drinks';
import { useFavoritesStore } from '../store/favorites';
import { DrinkItem } from '../components/DrinkItem';

export const Favorites = () => {
  const ids = useFavoritesStore((state) => state.ids);

  const favoriteDrinks = useMemo(() => {
    return drinks
      .filter((drink) => ids.includes(drink.id))
      .sort((a, b) => {
        if (a.category !== b.category) {
          return a.category.localeCompare(b.category);
        }
        return a.title.localeCompare(b.title);
      });
  }, [ids]);

  if (favoriteDrinks.length === 0) {
    return <p style={{ padding: 16 }}>В избранном пока ничего нет</p>;
  }

  return (
    <div style={{ padding: 16 }}>
      <h1>Избранное</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {favoriteDrinks.map((drink) => (
          <DrinkItem key={drink.id} product={drink} />
        ))}
      </div>
    </div>
  );
};