import { describe, expect, it } from 'vitest';
import { cartReducer, MAX_QUANTITY } from '../context/CartContext.jsx';

const americano = { id: 1, name: '아메리카노', price: 4000 };
const latte = { id: 2, name: '카페라떼', price: 4500 };

describe('cartReducer', () => {
  it('adds new items and merges duplicates', () => {
    let state = cartReducer([], { type: 'add', menu: americano, quantity: 1 });
    state = cartReducer(state, { type: 'add', menu: latte, quantity: 2 });
    state = cartReducer(state, { type: 'add', menu: americano, quantity: 3 });
    expect(state).toHaveLength(2);
    expect(state.find((i) => i.menu.id === 1).quantity).toBe(4);
  });

  it('clamps quantity between 1 and MAX_QUANTITY', () => {
    let state = cartReducer([], { type: 'add', menu: americano, quantity: 1 });
    state = cartReducer(state, { type: 'setQuantity', menuId: 1, quantity: 0 });
    expect(state[0].quantity).toBe(1);
    state = cartReducer(state, { type: 'setQuantity', menuId: 1, quantity: 999 });
    expect(state[0].quantity).toBe(MAX_QUANTITY);
  });

  it('removes and clears items', () => {
    let state = cartReducer([], { type: 'add', menu: americano, quantity: 1 });
    state = cartReducer(state, { type: 'add', menu: latte, quantity: 1 });
    state = cartReducer(state, { type: 'remove', menuId: 1 });
    expect(state.map((i) => i.menu.id)).toEqual([2]);
    expect(cartReducer(state, { type: 'clear' })).toEqual([]);
  });
});
