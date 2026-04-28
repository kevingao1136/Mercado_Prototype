export interface Installments {
  count: number
  amount: number
  interest_free: boolean
}

export interface Seller {
  name: string
  rating: string
  sales: number
  is_official: boolean
}

export interface ColorVariant {
  name: string
  hex: string
  images: string[]
}

export interface Specs {
  screen_size: string
  ram: string
  storage: string
  main_camera: string
  front_camera: string
  nfc: boolean
  unlock: string
  [key: string]: string | boolean
}

export interface PaymentMethods {
  credit_cards: string[]
  debit_cards: string[]
  cash: string[]
}

export interface Shipping {
  free: boolean
  label: string
}

export interface ItemSummary {
  id: string
  title: string
  brand: string
  price: number
  original_price: number
  discount_pct: number
  currency: string
  installments: Installments
  rating: number
  review_count: number
  thumbnail: string
  shipping: Shipping
}

export interface Item extends ItemSummary {
  sold_count: number
  stock: number
  condition: string
  badge: string | null
  badge_rank: string | null
  seller: Seller
  images: string[]
  colors: ColorVariant[]
  highlights: string[]
  specs: Specs
  description: string
  payment_methods: PaymentMethods
  warranty: string
  return_policy: string
}
