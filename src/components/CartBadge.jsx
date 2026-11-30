import React, { useEffect, useState } from 'react';
import { useCartStore } from '../store/cart';

export const CartBadge = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const unsubscribe = useCartStore.subscribe(
      (state) => state.items,
      (items) => {
        const total = items.reduce((sum, item) => sum + item.qty, 0);
        setCount(total);
      },
      { fireImmediately: true }
    );
    return unsubscribe;
  }, []);

  if (count === 0) return null;

  return (
    <span
      style={{
        position: 'absolute',
        top: -6,
        right: -6,
        background: 'red',
        color: 'white',
        borderRadius: '50%',
        padding: '2px 6px',
        fontSize: 12,
      }}
    >
      {count}
    </span>
  );
};
