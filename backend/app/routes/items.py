import json
from pathlib import Path
from fastapi import APIRouter, HTTPException
from app.models import Item, ItemSummary

router = APIRouter()

DATA_PATH = Path(__file__).parent.parent / "data" / "items.json"


def load_items() -> list[dict]:
    with open(DATA_PATH) as f:
        return json.load(f)


@router.get("", response_model=list[ItemSummary])
def get_items():
    return load_items()


@router.get("/{item_id}", response_model=Item)
def get_item(item_id: str):
    items = load_items()
    for item in items:
        if item["id"] == item_id:
            return item
    raise HTTPException(status_code=404, detail="Item not found")


@router.get("/{item_id}/related", response_model=list[ItemSummary])
def get_related(item_id: str):
    items = load_items()
    ids = [i["id"] for i in items]
    if item_id not in ids:
        raise HTTPException(status_code=404, detail="Item not found")
    return [i for i in items if i["id"] != item_id]
