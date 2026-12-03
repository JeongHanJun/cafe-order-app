import { MAX_QUANTITY } from '../context/CartContext.jsx';

export default function QuantityStepper({ value, onChange }) {
  return (
    <div className="stepper">
      <button className="stepper__btn" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="수량 감소">
        −
      </button>
      <span className="stepper__value" aria-label="수량">
        {value}
      </span>
      <button
        className="stepper__btn"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QUANTITY}
        aria-label="수량 증가"
      >
        +
      </button>
    </div>
  );
}
