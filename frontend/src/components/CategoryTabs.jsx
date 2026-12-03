import { CATEGORIES } from '../api/client.js';

export default function CategoryTabs({ value, onChange }) {
  return (
    <div className="category-tabs" role="tablist">
      {CATEGORIES.map((c) => (
        <button
          key={c.key}
          role="tab"
          aria-selected={value === c.key}
          className={`category-tabs__item${value === c.key ? ' is-active' : ''}`}
          onClick={() => onChange(c.key)}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}
