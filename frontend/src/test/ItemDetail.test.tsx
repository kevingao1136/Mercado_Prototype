import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import ItemDetail from '../pages/ItemDetail'
import * as api from '../api/items'
import type { Item, ItemSummary } from '../types/item'

// fetchItems is also called by ItemDetail — must be mocked to prevent real fetch in jsdom

const mockItem: Item = {
  id: 'item-001',
  title: 'Samsung Galaxy S24',
  brand: 'Samsung',
  price: 899,
  original_price: 1099,
  discount_pct: 18,
  currency: 'USD',
  installments: { count: 12, amount: 74.99, interest_free: true },
  rating: 4.7,
  review_count: 1243,
  thumbnail: 'https://example.com/thumb.jpg',
  shipping: { free: true, label: 'Free shipping nationwide' },
  sold_count: 5200,
  stock: 30,
  condition: 'new',
  badge: 'BEST SELLER',
  badge_rank: '1st in Cell Phones & Smartphones',
  seller: { name: 'Samsung Official Store', rating: 'good', sales: 12000, is_official: true },
  images: ['https://example.com/img1.jpg', 'https://example.com/img2.jpg'],
  colors: [{ name: 'Black', hex: '#000000' }],
  highlights: ['AMOLED display', '45W fast charging'],
  specs: {
    screen_size: '6.2"',
    ram: '8 GB',
    storage: '256 GB',
    main_camera: '50 Mpx',
    front_camera: '12 Mpx',
    nfc: true,
    unlock: 'In-display fingerprint',
  },
  description: 'The best smartphone of the year.',
  payment_methods: {
    credit_cards: ['visa', 'mastercard'],
    debit_cards: ['visa_debit'],
    cash: ['abitab'],
  },
  warranty: '1-year manufacturer warranty',
  return_policy: 'Free returns. You have 30 days from when you receive it.',
}

const mockRelated: ItemSummary[] = [
  {
    id: 'item-002',
    title: 'Samsung Galaxy S23',
    brand: 'Samsung',
    price: 699,
    original_price: 799,
    discount_pct: 12,
    currency: 'USD',
    installments: { count: 12, amount: 58.33, interest_free: true },
    rating: 4.5,
    review_count: 800,
    thumbnail: 'https://example.com/thumb2.jpg',
    shipping: { free: true, label: 'Free shipping nationwide' },
  },
]

function renderWithRoute(id: string) {
  return render(
    <MemoryRouter initialEntries={[`/items/${id}`]}>
      <Routes>
        <Route path="/items/:id" element={<ItemDetail />} />
      </Routes>
    </MemoryRouter>
  )
}

describe('ItemDetail', () => {
  beforeEach(() => {
    vi.spyOn(api, 'fetchItem').mockResolvedValue(mockItem)
    vi.spyOn(api, 'fetchRelated').mockResolvedValue(mockRelated)
    vi.spyOn(api, 'fetchItems').mockResolvedValue(mockRelated)
  })

  it('shows loading state initially', () => {
    renderWithRoute('item-001')
    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('renders item details after loading', async () => {
    renderWithRoute('item-001')
    await waitFor(() => screen.getByRole('heading', { name: 'Samsung Galaxy S24' }))
    expect(screen.getByRole('heading', { name: 'Samsung Galaxy S24' })).toBeInTheDocument()
    expect(screen.getByText('18% OFF')).toBeInTheDocument()
  })

  it('renders specs section', async () => {
    renderWithRoute('item-001')
    await waitFor(() => screen.getByText(/Product specifications/))
    expect(screen.getByText(/256 GB/)).toBeInTheDocument()
  })

  it('renders highlights', async () => {
    renderWithRoute('item-001')
    await waitFor(() => screen.getByText('AMOLED display'))
    expect(screen.getByText('45W fast charging')).toBeInTheDocument()
  })

  it('shows error when fetch fails', async () => {
    vi.spyOn(api, 'fetchItem').mockRejectedValue(new Error('Item not found'))
    renderWithRoute('item-999')
    await waitFor(() => screen.getByText('Item not found'))
    expect(screen.getByText('Item not found')).toBeInTheDocument()
  })
})
