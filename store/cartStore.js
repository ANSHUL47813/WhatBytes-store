'use client';
import { create } from 'zustand';

function persist(name, initial) {
  const saved = typeof window !== 'undefined' ? window.localStorage.getItem(name) : null;
  const state = saved ? JSON.parse(saved) : initial;
  const listeners = new Set();
  function set(partial) {
    Object.assign(state, typeof partial === 'function' ? partial(state) : partial);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(name, JSON.stringify(state));
    }
    listeners.forEach((l) => l(state));
  }
  function get() { return state; }
  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }
  return { set, get, subscribe };
}

const storage = persist('wb-cart', { items: [] });

export const useCartStore = create((set, get) => ({
  items: storage.get().items,

  add: (product, qty = 1) => {
    const items = [...get().items];
    const idx = items.findIndex(it => it.product.id === product.id);
    if (idx >= 0) items[idx] = { ...items[idx], qty: items[idx].qty + qty };
    else items.push({ product, qty });
    set({ items });
    storage.set({ items });
  },

  remove: (id) => {
    const items = get().items.filter(it => it.product.id !== id);
    set({ items }); storage.set({ items });
  },

  updateQty: (id, qty) => {
    const items = get().items.map(it => it.product.id === id ? { ...it, qty } : it);
    set({ items }); storage.set({ items });
  },

  clear: () => {
    set({ items: [] }); storage.set({ items: [] });
  }
}));
