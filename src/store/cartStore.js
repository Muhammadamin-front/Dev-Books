import { create } from 'zustand';

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem('db_cart') || '[]');
  } catch {
    return [];
  }
};

const saveCart = (items) => localStorage.setItem('db_cart', JSON.stringify(items));

export const useCartStore = create((set, get) => ({
  items: loadCart(),
  purchases: JSON.parse(localStorage.getItem('db_purchases') || '[]'),

  addToCart: (book) => {
    const items = get().items;
    if (items.find(i => i.id === book.id)) return false;
    const updated = [...items, { ...book, addedAt: new Date().toISOString() }];
    saveCart(updated);
    set({ items: updated });
    return true;
  },

  removeFromCart: (id) => {
    const updated = get().items.filter(i => i.id !== id);
    saveCart(updated);
    set({ items: updated });
  },

  isInCart: (id) => get().items.some(i => i.id === id),

  isPurchased: (id) => get().purchases.some(p => p.id === id),

  checkout: () => {
    const items = get().items;
    const purchases = [...get().purchases, ...items];
    localStorage.setItem('db_purchases', JSON.stringify(purchases));
    saveCart([]);
    set({ items: [], purchases });
    return { success: true, count: items.length };
  },

  getTotal: () => get().items.reduce((sum, i) => sum + (i.price || 0), 0),

  count: () => get().items.length,
}));
