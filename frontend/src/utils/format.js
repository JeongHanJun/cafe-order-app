export function formatPrice(won) {
  return `${won.toLocaleString('ko-KR')}원`;
}

const STATUS_LABELS = {
  RECEIVED: '주문접수',
  PREPARING: '준비중',
  READY: '픽업대기',
  COMPLETED: '완료',
  CANCELED: '취소',
};

export function statusLabel(status) {
  return STATUS_LABELS[status] ?? status;
}

export function formatDateTime(iso) {
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
