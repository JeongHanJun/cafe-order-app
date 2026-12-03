import { NavLink } from 'react-router-dom';

const TABS = [
  { to: '/', label: '메뉴', icon: '📋' },
  { to: '/cart', label: '장바구니', icon: '🛒' },
  { to: '/orders', label: '주문내역', icon: '🧾' },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.to === '/'}
          className={({ isActive }) => `bottom-nav__item${isActive ? ' is-active' : ''}`}
        >
          <span className="bottom-nav__icon">{tab.icon}</span>
          <span>{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
