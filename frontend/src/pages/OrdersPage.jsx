import { useEffect, useState } from 'react';
import { fetchOrders } from '../api/client.js';
import { formatDateTime, formatPrice, statusLabel } from '../utils/format.js';

export default function OrdersPage() {
  const customerName = localStorage.getItem('cafe-customer-name') ?? '';
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders(customerName)
      .then(setOrders)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [customerName]);

  return (
    <section>
      <h2 className="page-title">주문내역</h2>
      {loading && <p className="muted">불러오는 중...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && orders.length === 0 && <p className="muted">아직 주문 내역이 없어요.</p>}
      <ul className="order-list">
        {orders.map((o) => (
          <li key={o.id} className="order-card">
            <div className="order-card__head">
              <span className="order-card__no">주문 #{o.id}</span>
              <span className={`status status--${o.status.toLowerCase()}`}>{statusLabel(o.status)}</span>
            </div>
            <div className="order-card__items">
              {o.items.map((it) => `${it.menuName} × ${it.quantity}`).join(', ')}
            </div>
            <div className="order-card__foot">
              <span className="muted">{formatDateTime(o.createdAt)}</span>
              <strong>{formatPrice(o.totalPrice)}</strong>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
