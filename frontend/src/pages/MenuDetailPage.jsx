import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import QuantityStepper from '../components/QuantityStepper.jsx';
import { fetchMenu } from '../api/client.js';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/format.js';

export default function MenuDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [menu, setMenu] = useState(null);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchMenu(id).then(setMenu).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!menu) return <p className="muted">불러오는 중...</p>;

  const handleAdd = () => {
    add(menu, quantity);
    navigate('/cart');
  };

  return (
    <section className="detail">
      <button className="link-btn" onClick={() => navigate(-1)}>
        ← 뒤로
      </button>
      <div className="detail__hero">{menu.imageEmoji}</div>
      <h1 className="detail__name">{menu.name}</h1>
      <p className="detail__desc">{menu.description}</p>
      <div className="detail__price">{formatPrice(menu.price)}</div>

      {menu.soldOut ? (
        <div className="detail__soldout">오늘은 품절된 메뉴예요</div>
      ) : (
        <div className="detail__actions">
          <QuantityStepper value={quantity} onChange={setQuantity} />
          <button className="btn btn--primary btn--block" onClick={handleAdd}>
            {formatPrice(menu.price * quantity)} 담기
          </button>
        </div>
      )}
    </section>
  );
}
