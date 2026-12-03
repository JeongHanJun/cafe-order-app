import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import QuantityStepper from '../components/QuantityStepper.jsx';
import { placeOrder } from '../api/client.js';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/format.js';

const NAME_KEY = 'cafe-customer-name';

export default function CartPage() {
  const { items, total, setQuantity, remove, clear } = useCart();
  const [name, setName] = useState(() => localStorage.getItem(NAME_KEY) ?? '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <section className="empty">
        <div className="empty__icon">🛒</div>
        <p>장바구니가 비어 있어요</p>
        <Link to="/" className="btn btn--primary">
          메뉴 보러가기
        </Link>
      </section>
    );
  }

  const handleOrder = async () => {
    if (!name.trim()) {
      setError('주문자 이름을 입력해주세요.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      localStorage.setItem(NAME_KEY, name.trim());
      await placeOrder(
        name.trim(),
        items.map((i) => ({ menuId: i.menu.id, quantity: i.quantity })),
      );
      clear();
      navigate('/orders');
    } catch (e) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h2 className="page-title">장바구니</h2>
      <ul className="cart-list">
        {items.map((i) => (
          <li key={i.menu.id} className="cart-item">
            <div className="cart-item__thumb">{i.menu.imageEmoji}</div>
            <div className="cart-item__info">
              <div className="cart-item__name">{i.menu.name}</div>
              <div className="cart-item__price">{formatPrice(i.menu.price * i.quantity)}</div>
            </div>
            <QuantityStepper value={i.quantity} onChange={(q) => setQuantity(i.menu.id, q)} />
            <button className="link-btn" onClick={() => remove(i.menu.id)} aria-label={`${i.menu.name} 삭제`}>
              ✕
            </button>
          </li>
        ))}
      </ul>

      <label className="field">
        <span className="field__label">주문자 이름</span>
        <input
          className="field__input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="픽업 시 불러드릴 이름"
          maxLength={30}
        />
      </label>

      <div className="cart-summary">
        <span>총 결제금액</span>
        <strong>{formatPrice(total)}</strong>
      </div>
      {error && <p className="error">{error}</p>}
      <button className="btn btn--primary btn--block" onClick={handleOrder} disabled={submitting}>
        {submitting ? '주문 중...' : '주문하기'}
      </button>
    </section>
  );
}
