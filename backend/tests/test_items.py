import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


# ── Health ──────────────────────────────────────────────────────────────────

def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}


# ── GET /items ───────────────────────────────────────────────────────────────

def test_get_items_returns_200():
    r = client.get("/items")
    assert r.status_code == 200


def test_get_items_returns_seven():
    r = client.get("/items")
    assert len(r.json()) == 7


def test_get_items_summary_fields():
    item = client.get("/items").json()[0]
    for field in ("id", "title", "brand", "price", "original_price",
                  "discount_pct", "currency", "installments",
                  "rating", "review_count", "thumbnail", "shipping"):
        assert field in item, f"missing field: {field}"


def test_get_items_no_full_detail():
    """Summary list should NOT include heavy fields like description."""
    item = client.get("/items").json()[0]
    assert "description" not in item
    assert "specs" not in item


# ── GET /items/{id} ──────────────────────────────────────────────────────────

def test_get_item_by_id():
    r = client.get("/items/MLA1")
    assert r.status_code == 200
    data = r.json()
    assert data["id"] == "MLA1"
    assert data["title"] == "Samsung Galaxy A55 5G Dual SIM 256GB Azul Oscuro 8GB RAM"


def test_get_item_full_fields():
    data = client.get("/items/MLA1").json()
    for field in ("id", "title", "brand", "price", "original_price",
                  "discount_pct", "currency", "installments", "rating",
                  "review_count", "sold_count", "stock", "condition",
                  "seller", "images", "thumbnail", "colors", "highlights",
                  "specs", "description", "payment_methods",
                  "shipping", "warranty", "return_policy"):
        assert field in data, f"missing field: {field}"


def test_get_item_seller_fields():
    seller = client.get("/items/MLA1").json()["seller"]
    assert seller["name"] == "Tienda Oficial Samsung"
    assert seller["is_official"] is True


def test_get_item_installments():
    inst = client.get("/items/MLA1").json()["installments"]
    assert inst["count"] == 10
    assert inst["interest_free"] is True


def test_get_item_specs():
    specs = client.get("/items/MLA1").json()["specs"]
    assert specs["ram"] == "8 GB"
    assert specs["storage"] == "256 GB"


def test_get_item_payment_methods():
    pm = client.get("/items/MLA1").json()["payment_methods"]
    assert "visa" in pm["credit_cards"]
    assert "mastercard_debit" in pm["debit_cards"]
    assert "abitab" in pm["cash"]


def test_get_item_not_found():
    r = client.get("/items/INVALID")
    assert r.status_code == 404
    assert r.json()["detail"] == "Item not found"


def test_all_seven_items_accessible():
    for item_id in ("MLA1", "MLA2", "MLA3", "MLA4", "MLA5", "MLA6", "MLA7"):
        r = client.get(f"/items/{item_id}")
        assert r.status_code == 200, f"Failed for {item_id}"


# ── GET /items/{id}/related ──────────────────────────────────────────────────

def test_related_excludes_self():
    related = client.get("/items/MLA1/related").json()
    ids = [i["id"] for i in related]
    assert "MLA1" not in ids


def test_related_returns_six():
    related = client.get("/items/MLA1/related").json()
    assert len(related) == 6


def test_related_not_found():
    r = client.get("/items/INVALID/related")
    assert r.status_code == 404


def test_related_summary_shape():
    related = client.get("/items/MLA1/related").json()
    for item in related:
        assert "id" in item
        assert "thumbnail" in item
        assert "price" in item
