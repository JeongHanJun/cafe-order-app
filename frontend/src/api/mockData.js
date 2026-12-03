// 백엔드에 연결할 수 없을 때(프론트 단독 미리보기) 사용하는 가짜 데이터
export const MOCK_MENUS = [
  { id: 1, name: '아메리카노', category: 'COFFEE', price: 4000, description: '깔끔하고 진한 에스프레소에 물을 더한 기본 커피', imageEmoji: '☕', soldOut: false },
  { id: 2, name: '카페라떼', category: 'COFFEE', price: 4500, description: '에스프레소와 부드러운 우유의 조화', imageEmoji: '🥛', soldOut: false },
  { id: 3, name: '바닐라라떼', category: 'COFFEE', price: 5000, description: '달콤한 바닐라 시럽을 더한 라떼', imageEmoji: '🍦', soldOut: false },
  { id: 4, name: '콜드브루', category: 'COFFEE', price: 4800, description: '12시간 저온 추출한 깊은 풍미', imageEmoji: '🧊', soldOut: true },
  { id: 5, name: '초코라떼', category: 'NON_COFFEE', price: 4800, description: '진한 초콜릿과 우유', imageEmoji: '🍫', soldOut: false },
  { id: 6, name: '딸기스무디', category: 'NON_COFFEE', price: 5500, description: '생딸기를 갈아 만든 스무디', imageEmoji: '🍓', soldOut: false },
  { id: 7, name: '얼그레이', category: 'TEA', price: 4300, description: '베르가못 향이 은은한 홍차', imageEmoji: '🫖', soldOut: false },
  { id: 8, name: '유자차', category: 'TEA', price: 4500, description: '국내산 유자청으로 만든 따뜻한 차', imageEmoji: '🍋', soldOut: false },
  { id: 9, name: '치즈케이크', category: 'DESSERT', price: 5800, description: '꾸덕한 뉴욕 치즈케이크', imageEmoji: '🍰', soldOut: false },
  { id: 10, name: '크로플', category: 'DESSERT', price: 4500, description: '겉바속촉 크루아상 와플', imageEmoji: '🧇', soldOut: false },
];
