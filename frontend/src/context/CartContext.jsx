import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'cafe-cart';
export const MAX_QUANTITY = 20;

export function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { menu, quantity } = action;
      const existing = state.find((i) => i.menu.id === menu.id);
      if (existing) {
        return state.map((i) =>
          i.menu.id === menu.id ? { ...i, quantity: Math.min(MAX_QUANTITY, i.quantity + quantity) } : i,
        );
      }
      return [...state, { menu, quantity: Math.min(MAX_QUANTITY, quantity) }];
    }
    case 'setQuantity':
      return state.map((i) =>
        i.menu.id === action.menuId ? { ...i, quantity: Math.max(1, Math.min(MAX_QUANTITY, action.quantity)) } : i,
      );
    case 'remove':
      return state.filter((i) => i.menu.id !== action.menuId);
    case 'clear':
      return [];
    default:
      return state;
  }
}

function loadInitial() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadInitial);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((s, i) => s + i.quantity, 0),
      total: items.reduce((s, i) => s + i.menu.price * i.quantity, 0),
      add: (menu, quantity = 1) => dispatch({ type: 'add', menu, quantity }),
      setQuantity: (menuId, quantity) => dispatch({ type: 'setQuantity', menuId, quantity }),
      remove: (menuId) => dispatch({ type: 'remove', menuId }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
