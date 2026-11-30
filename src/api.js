export const createOrder = (payload) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!payload || Object.keys(payload).length === 0) {
        reject(new Error('Пустой заказ'));
      } else {
        resolve({ ok: true });
      }
    }, 700);
  });
};