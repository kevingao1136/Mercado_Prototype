import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import RelatedSidebar from '../components/RelatedSidebar'
import type { ItemSummary } from '../types/item'

const makeItem = (id: string, title: string, free = true): ItemSummary => ({
  id,
  title,
  brand: 'Samsung',
  price: 500,
  original_price: 600,
  discount_pct: 16,
  currency: 'USD',
  installments: { count: 6, amount: 83.33, interest_free: true },
  rating: 4.5,
  review_count: 100,
  thumbnail: `https://example.com/${id}.jpg`,
  shipping: { free, label: free ? 'Free shipping' : 'Paid shipping' },
})

const items = [
  makeItem('MLA1', 'Phone A'),
  makeItem('MLA2', 'Phone B'),
  makeItem('MLA3', 'Phone C', false),
]

function renderSidebar(itemList = items) {
  return render(
    <MemoryRouter>
      <RelatedSidebar items={itemList} />
    </MemoryRouter>
  )
}

describe('RelatedSidebar', () => {
  it('renders heading', () => {
    renderSidebar()
    expect(screen.getByText('Related products')).toBeInTheDocument()
  })

  it('renders all items', () => {
    renderSidebar()
    expect(screen.getByText('Phone A')).toBeInTheDocument()
    expect(screen.getByText('Phone B')).toBeInTheDocument()
    expect(screen.getByText('Phone C')).toBeInTheDocument()
  })

  it('renders prices', () => {
    renderSidebar()
    expect(screen.getAllByText(/US\$ 500/).length).toBeGreaterThan(0)
  })

  it('renders discount percentage', () => {
    renderSidebar()
    expect(screen.getAllByText('16% OFF').length).toBeGreaterThan(0)
  })

  it('renders original price when discounted', () => {
    renderSidebar()
    expect(screen.getAllByText(/600/).length).toBeGreaterThan(0)
  })

  it('renders free shipping only for items with free shipping', () => {
    renderSidebar()
    // Phone A and B have free shipping, Phone C does not
    expect(screen.getAllByText('Free shipping').length).toBe(2)
  })

  it('renders installments info', () => {
    renderSidebar()
    expect(screen.getAllByText(/6 installments/).length).toBeGreaterThan(0)
  })

  it('renders item thumbnails', () => {
    renderSidebar()
    expect(screen.getByAltText('Phone A')).toBeInTheDocument()
  })

  it('renders empty list without crashing', () => {
    renderSidebar([])
    expect(screen.getByText('Related products')).toBeInTheDocument()
  })
})
