import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from '../pages/Home'
import * as api from '../api/items'
import type { ItemSummary } from '../types/item'

const mockItems: ItemSummary[] = [
  {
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
  },
]

describe('Home', () => {
  beforeEach(() => {
    vi.spyOn(api, 'fetchItems').mockResolvedValue(mockItems)
  })

  it('renders product cards after loading', async () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )
    expect(screen.getByText('Loading...')).toBeInTheDocument()
    await waitFor(() => screen.getByText('Samsung Galaxy S24'))
    expect(screen.getByText('Samsung Galaxy S24')).toBeInTheDocument()
    expect(screen.getByText('18% OFF')).toBeInTheDocument()
    expect(screen.getByText('Free shipping')).toBeInTheDocument()
  })

  it('shows error when fetch fails', async () => {
    vi.spyOn(api, 'fetchItems').mockRejectedValue(new Error('Network error'))
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )
    await waitFor(() => screen.getByText('Network error'))
    expect(screen.getByText('Network error')).toBeInTheDocument()
  })
})
