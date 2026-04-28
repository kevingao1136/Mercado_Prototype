from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.items import router as items_router

app = FastAPI(title="MercadoLibre Prototype API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["GET"],
    allow_headers=["*"],
)

app.include_router(items_router, prefix="/items", tags=["items"])


@app.get("/health")
def health():
    return {"status": "ok"}
