# 라이언 카페 (cafe-order-app)

ryanpp.com **AI 피드백 플랫폼** 테스트용 카페 주문 앱입니다.
사용자가 이 앱 화면을 보고 수정 요청을 남기면, AI가 별도 브랜치에서 코드를 수정·테스트하여 PR을 만듭니다.

## 구성

| 폴더 | 기술 | 설명 |
|---|---|---|
| `frontend/` | React 19 + Vite | 메뉴 목록 / 상세 / 장바구니 / 주문내역 (모바일 화면) |
| `backend/` | Spring Boot 3.5 (Java 21) + H2 | 메뉴·주문 REST API, 테스트 데이터 주입 API |

## 실행

```bash
# 백엔드 (http://localhost:8080)
cd backend && mvn spring-boot:run

# 프론트엔드 (http://localhost:5173, /api 는 8080으로 프록시)
cd frontend && npm install && npm run dev
```

백엔드 없이 화면만 보려면 `VITE_USE_MOCK=true npm run dev` (백엔드 연결 실패 시에도 자동으로 가짜 데이터 사용).

## API

| 메서드 | 경로 | 설명 |
|---|---|---|
| GET | `/api/menus?category=COFFEE` | 메뉴 목록 (COFFEE, NON_COFFEE, TEA, DESSERT) |
| GET | `/api/menus/{id}` | 메뉴 상세 |
| POST | `/api/orders` | 주문 `{customerName, items:[{menuId, quantity}]}` |
| GET | `/api/orders?customerName=` | 주문 내역 |
| PATCH | `/api/orders/{id}/status?status=READY` | 주문 상태 변경 |
| POST | `/api/admin/data/menus` | 메뉴 CSV 업로드 (헤더 `X-Admin-Token` 필요) |
| POST | `/api/admin/data/reset-orders` | 주문 초기화 (헤더 `X-Admin-Token` 필요) |

테스트 데이터 CSV 형식:

```csv
name,category,price,description,emoji,soldOut
아메리카노,COFFEE,4000,기본 커피,☕,false
```

## 테스트

```bash
cd frontend && npm test
cd backend && mvn verify
```

`main` 및 작업자 브랜치(`front_*`, `back_*`)는 보호됩니다. AI 수정안은 항상 `ai/*` 브랜치 + PR로만 올라옵니다.
