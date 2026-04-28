# How to Run the Project

## Prerequisites

- Python 3.10+
- Node.js 18+
- npm

---

## 1. Backend (FastAPI)

### Install dependencies

```bash
cd backend
pip install -r requirements.txt
```

### Start the server

```bash
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.

### Available endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/items` | List all products |
| GET | `/items/{id}` | Get product detail (e.g. `/items/MLA1`) |
| GET | `/items/{id}/related` | Get related products |

### Run backend tests

```bash
cd backend
pytest --cov=app --cov-report=term-missing
```

Expected: 17 tests, coverage ≥ 80%.

---

## 2. Frontend (React + Vite)

### Install dependencies

```bash
cd frontend
npm install
```

### Start the dev server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

> The backend must be running on port 8000 for the frontend to load product data. Start both servers before opening the app.

### Run frontend tests

```bash
cd frontend
npm run test
```

### Run frontend tests with coverage report

```bash
cd frontend
npx vitest --run --coverage
```

Expected: 94 tests, coverage ≥ 80% across statements, branches, functions, and lines.

---

## 3. Running everything together

Open two terminal windows:

**Terminal 1 — Backend:**
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser. The app redirects to `/items/MLA1` by default.

---

## Project structure

```
prototype/
├── backend/
│   ├── app/
│   │   ├── main.py        # FastAPI app entry point
│   │   ├── models.py      # Pydantic data models
│   │   ├── routes/
│   │   │   └── items.py   # API route handlers
│   │   └── data/
│   │       └── items.json # Mock product data (7 smartphones)
│   ├── tests/
│   │   └── test_items.py  # 17 pytest tests
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── pages/         # ItemDetail, Home, NotFound
    │   ├── components/    # ImageGallery, PriceBlock, BuyBox, etc.
    │   ├── api/           # Fetch wrappers
    │   ├── types/         # TypeScript interfaces
    │   └── test/          # Vitest + React Testing Library tests
    ├── vite.config.ts     # Dev proxy: /items → localhost:8000
    └── package.json
```
