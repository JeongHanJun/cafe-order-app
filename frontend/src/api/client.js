import { MOCK_MENUS } from './mockData.js';

// VITE_API_BASE: 백엔드 주소 (예: https://api-main.cafe.ryanpp.com). 비우면 같은 도메인의 /api 사용.
// VITE_USE_MOCK=true 이면 백엔드 없이 가짜 데이터만 사용.
const API_BASE = import.meta.env.VITE_API_BASE ?? '';
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

const mockOrders = [];

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    let message = `요청 실패 (${res.status})`;
    try {
      const body = await res.json();
      message = body.message || body.detail || message;
    } catch {
      /* 본문 없음 */
    }
    throw new Error(message);
  }
  return res.json();
}

async function withMockFallback(real, mock) {
  if (USE_MOCK) return mock();
  try {
    return await real();
  } catch (e) {
    if (e instanceof TypeError) {
      // 네트워크 오류(백엔드 미기동) → 가짜 데이터로 대체
      console.warn('[cafe] 백엔드 연결 실패, 가짜 데이터를 사용합니다.');
      return mock();
    }
    throw e;
  }
}

export const CATEGORIES = [
  { key: 'ALL', label: '전체' },
  { key: 'COFFEE', label: '커피' },
  { key: 'NON_COFFEE', label: '논커피' },
  { key: 'TEA', label: '티' },
  { key: 'DESSERT', label: '디저트' },
];

export function fetchMenus(category) {
  const query = category && category !== 'ALL' ? `?category=${category}` : '';
  return withMockFallback(
    () => request(`/api/menus${query}`),
    async () => (category && category !== 'ALL' ? MOCK_MENUS.filter((m) => m.category === category) : MOCK_MENUS),
  );
}

export function fetchMenu(id) {
  return withMockFallback(
    () => request(`/api/menus/${id}`),
    async () => {
      const menu = MOCK_MENUS.find((m) => String(m.id) === String(id));
      if (!menu) throw new Error('메뉴를 찾을 수 없습니다.');
      return menu;
    },
  );
}

export function placeOrder(customerName, items) {
  return withMockFallback(
    () => request('/api/orders', { method: 'POST', body: JSON.stringify({ customerName, items }) }),
    async () => {
      const lines = items.map((i) => {
        const menu = MOCK_MENUS.find((m) => m.id === i.menuId);
        return { menuId: menu.id, menuName: menu.name, unitPrice: menu.price, quantity: i.quantity };
      });
      const order = {
        id: mockOrders.length + 1,
        customerName,
        status: 'RECEIVED',
        totalPrice: lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0),
        createdAt: new Date().toISOString(),
        items: lines,
      };
      mockOrders.unshift(order);
      return order;
    },
  );
}

export function fetchOrders(customerName) {
  const query = customerName ? `?customerName=${encodeURIComponent(customerName)}` : '';
  return withMockFallback(
    () => request(`/api/orders${query}`),
    async () => mockOrders.filter((o) => !customerName || o.customerName === customerName),
  );
}
