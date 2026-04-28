from pydantic import BaseModel
from typing import Optional


class Installments(BaseModel):
    count: int
    amount: float
    interest_free: bool


class Seller(BaseModel):
    name: str
    is_official: bool
    sales: int
    rating: str


class ColorVariant(BaseModel):
    name: str
    hex: str
    images: list[str]


class Specs(BaseModel):
    screen_size: str
    ram: str
    storage: str
    main_camera: str
    front_camera: str
    nfc: bool
    unlock: str


class PaymentMethods(BaseModel):
    credit_cards: list[str]
    debit_cards: list[str]
    cash: list[str]


class Shipping(BaseModel):
    free: bool
    label: str


class Item(BaseModel):
    id: str
    title: str
    brand: str
    price: float
    original_price: float
    discount_pct: int
    currency: str
    installments: Installments
    rating: float
    review_count: int
    sold_count: int
    stock: int
    condition: str
    badge: Optional[str] = None
    badge_rank: Optional[str] = None
    seller: Seller
    images: list[str]
    thumbnail: str
    colors: list[ColorVariant]
    highlights: list[str]
    specs: Specs
    description: str
    payment_methods: PaymentMethods
    shipping: Shipping
    warranty: str
    return_policy: str


class ItemSummary(BaseModel):
    id: str
    title: str
    brand: str
    price: float
    original_price: float
    discount_pct: int
    currency: str
    installments: Installments
    rating: float
    review_count: int
    thumbnail: str
    shipping: Shipping
