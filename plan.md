# MercadoLibre Item Detail Page — Implementation Plan

## Project Structure

```
prototype/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # FastAPI app, CORS, router registration
│   │   ├── routes/
│   │   │   └── items.py     # GET /items, GET /items/{id}
│   │   ├── models.py        # Pydantic models
│   │   └── data/
│   │       └── items.json   # 7 mock products
│   ├── tests/
│   │   ├── __init__.py
│   │   └── test_items.py    # pytest + httpx, targets 80%+ coverage
│   ├── requirements.txt
│   └── pytest.ini
│
└── frontend/
    ├── src/
    │   ├── main.tsx
    │   ├── App.tsx           # React Router setup
    │   ├── api/
    │   │   └── items.ts      # fetch wrappers for backend
    │   ├── pages/
    │   │   ├── ItemDetail.tsx # main page
    │   │   └── NotFound.tsx
    │   ├── components/
    │   │   ├── ImageGallery.tsx        # thumbnail strip + main image
    │   │   ├── PriceBlock.tsx          # price, discount, installments
    │   │   ├── SellerInfo.tsx          # seller card
    │   │   ├── PaymentMethods.tsx      # credit/debit/cash icons
    │   │   ├── ProductSpecs.tsx        # specs table
    │   │   ├── RelatedCarousel.tsx     # horizontal carousel (mid-page)
    │   │   ├── BrandProducts.tsx       # same-brand section
    │   │   └── RelatedSidebar.tsx      # right-rail vertical list
    │   └── types/
    │       └── item.ts        # TypeScript interfaces
    ├── tests/
    │   └── *.test.tsx         # Vitest + React Testing Library
    ├── index.html
    ├── vite.config.ts         # proxy /api → localhost:8000
    ├── tailwind.config.ts
    └── package.json
```

---

## Backend

### Stack
- **FastAPI** + **Uvicorn**
- **Pydantic v2** for request/response models
- **pytest** + **httpx** + **pytest-cov** for testing

### Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/items` | Returns all 7 products (id, title, price, thumbnail) |
| GET | `/items/{id}` | Returns full product detail |

### Data Model (items.json)

Each product has:
```json
{
  "id": "MLA1",
  "title": "Samsung Galaxy A55 5G Dual SIM 256GB Azul Oscuro 8GB RAM",
  "brand": "Samsung",
  "price": 439,
  "original_price": 499,
  "discount_pct": 12,
  "currency": "USD",
  "installments": { "count": 10, "amount": 43.9, "interest_free": true },
  "rating": 4.8,
  "review_count": 799,
  "sold_count": 500,
  "stock": 50,
  "condition": "new",
  "badge": "MÁS VENDIDO",
  "badge_rank": "8° en Celulares y Smartphones",
  "seller": {
    "name": "Tienda Oficial Samsung",
    "is_official": true,
    "sales": 5000,
    "rating": "good"
  },
  "images": ["url1", "url2", "..."],
  "thumbnail": "url",
  "colors": [{ "name": "Azul oscuro", "hex": "#1a1a2e" }],
  "highlights": ["Memoria RAM: 8 GB", "Dispositivo desbloqueado", "Memoria interna: 256 GB"],
  "specs": {
    "screen_size": "6.6\"",
    "ram": "8 GB",
    "storage": "256 GB",
    "main_camera": "50 Mpx",
    "front_camera": "32 Mpx",
    "nfc": true,
    "unlock": "Huella dactilar y reconocimiento facial"
  },
  "description": "...",
  "payment_methods": {
    "credit_cards": ["visa", "mastercard", "amex", "oca"],
    "debit_cards": ["visa_debit", "mastercard_debit"],
    "cash": ["abitab", "redpagos"]
  },
  "shipping": { "free": true, "label": "Envío gratis a todo el país" },
  "warranty": "1 año de garantía de fábrica",
  "return_policy": "Devolución gratis. Tienes 30 días desde que lo recibes."
}
```

### 7 Mock Products
1. Samsung Galaxy A55 5G 256GB (main product in screenshot)
2. Samsung Galaxy M55 5G 8/256GB
3. Motorola Edge 50 Fusion 5G 256GB
4. Samsung Galaxy A16 5G 8GB 256GB
5. Samsung Galaxy S25 256GB
6. Samsung Galaxy S25 Plus 512GB
7. Motorola G85 5G 256GB

### Error Handling
- 404 with `{"detail": "Item not found"}` for unknown IDs
- 422 auto-handled by FastAPI for bad input

---

## Frontend

### Stack
- **React 18** + **Vite**
- **TypeScript**
- **Tailwind CSS v3**
- **React Router v6** (client-side routing)
- **Vitest** + **React Testing Library** + **jsdom**

### Routing
```
/items/:id   → ItemDetail page
/            → redirects to /items/MLA1
*            → NotFound
```

### Page Layout (matches screenshot)

```
┌─────────────────────────────────────────────────────────┐
│ Breadcrumb nav                                          │
├──────────────────────────────┬──────────────────────────┤
│ ImageGallery (thumbnails +   │ PriceBlock               │
│ main image)                  │ SellerInfo               │
│                              │ PaymentMethods           │
│ Highlights / Color picker    │ ShippingInfo             │
│ Purchase options             │                          │
├──────────────────────────────┴──────────────────────────┤
│ RelatedCarousel (horizontal, 3 visible + arrow)         │
├─────────────────────────────────────────────────────────┤
│ BrandProducts (2-column grid, same brand)               │
├──────────────────────────────┬──────────────────────────┤
│ ProductSpecs table           │ RelatedSidebar (4 items) │
├──────────────────────────────┤                          │
│ Description                  │                          │
└──────────────────────────────┴──────────────────────────┘
```

### Recommendation Modules (all items are clickable links)
- **RelatedCarousel**: all other products except current, shown as horizontal scroll, 3 visible
- **BrandProducts**: products sharing same `brand` as current item
- **RelatedSidebar**: all other products except current, shown as vertical list (4 items), right rail

### Responsiveness
- Desktop: 3-column layout (gallery | info | sidebar)
- Mobile: single column stack, sidebar moves below content

---

## Testing

### Backend (pytest)
- `test_get_all_items` — status 200, returns list of 7
- `test_get_item_by_id` — status 200, correct fields
- `test_get_item_not_found` — status 404
- `test_item_model_fields` — Pydantic model validation
- Coverage target: **≥80%** via `pytest-cov`

### Frontend (Vitest + RTL)
- `ItemDetail` renders title, price, rating
- `PriceBlock` shows discount correctly
- `RelatedCarousel` renders correct number of items
- `BrandProducts` filters by brand
- `RelatedSidebar` renders links
- `api/items.ts` fetch functions (mocked)
- Coverage target: **≥80%** via `@vitest/coverage-v8`

---

## Running the App

```bash
# Backend
cd backend && pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Frontend
cd frontend && npm install
npm run dev   # runs on :5173, proxies /api → :8000

# Tests
cd backend && pytest --cov=app --cov-report=term-missing
cd frontend && npx vitest run --coverage
```
