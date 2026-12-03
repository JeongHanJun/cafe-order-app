import { useEffect, useState } from 'react';
import CategoryTabs from '../components/CategoryTabs.jsx';
import MenuCard from '../components/MenuCard.jsx';
import { fetchMenus } from '../api/client.js';
import { useCart } from '../context/CartContext.jsx';

export default function MenuListPage() {
  const [category, setCategory] = useState('ALL');
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const { add } = useCart();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchMenus(category)
      .then((data) => !cancelled && setMenus(data))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [category]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 1500);
    return () => clearTimeout(t);
  }, [toast]);

  const handleAdd = (menu) => {
    add(menu, 1);
    setToast(`${menu.name}을(를) 담았어요`);
  };

  return (
    <section>
      <div className="banner">
        <div className="banner__title">오늘도 좋은 하루 ☀️</div>
        <div className="banner__sub">신메뉴 딸기스무디를 만나보세요</div>
      </div>
      <CategoryTabs value={category} onChange={setCategory} />
      {loading && <p className="muted">불러오는 중...</p>}
      {error && <p className="error">{error}</p>}
      <div className="menu-list">
        {menus.map((m) => (
          <MenuCard key={m.id} menu={m} onAdd={handleAdd} />
        ))}
      </div>
      {toast && <div className="toast">{toast}</div>}
    </section>
  );
}
