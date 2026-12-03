import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Header() {
  const { count } = useCart();
  return (
    <header className="header">
      <Link to="/" className="header__logo">
        🦁 라이언 카페
      </Link>
      <Link to="/cart" className="header__cart" aria-label="장바구니">
        🛒
        {count > 0 && <span className="badge">{count}</span>}
      </Link>
    </header>
  );
}
