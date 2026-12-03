import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/format.js';

export default function MenuCard({ menu, onAdd }) {
  return (
    <div className={`menu-card${menu.soldOut ? ' is-soldout' : ''}`}>
      <Link to={`/menu/${menu.id}`} className="menu-card__body">
        <div className="menu-card__thumb">{menu.imageEmoji}</div>
        <div className="menu-card__info">
          <div className="menu-card__name">{menu.name}</div>
          <div className="menu-card__desc">{menu.description}</div>
          <div className="menu-card__price">{formatPrice(menu.price)}</div>
        </div>
      </Link>
      {menu.soldOut ? (
        <span className="menu-card__soldout">품절</span>
      ) : (
        <button className="btn btn--small" onClick={() => onAdd(menu)} aria-label={`${menu.name} 담기`}>
          담기
        </button>
      )}
    </div>
  );
}
