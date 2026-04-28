import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import BrandProducts from '../components/BrandProducts'
import type { ItemSummary } from '../types/item'

const makeItem = (id: string, title: string): ItemSummary => ({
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
  shipping: { free: true, label: 'Free shipping' },
})

const items = [
  makeItem('MLA1', 'Phone A'),
  makeItem('MLA2', 'Phone B'),
  makeItem('MLA3', 'Phone C'),
  makeItem('MLA4', 'Phone D'),
]

function renderBrand(itemList = items) {
  return render(
    <MemoryRouter>
      <BrandProducts items={itemList} brand="Samsung" />
    </MemoryRouter>
  )
}

describe('BrandProducts', () => {
  it('renders brand heading', () => {
    renderBrand()
    expect(screen.getByText('Samsung products')).toBeInTheDocument()
  })

  it('renders only 3 items initially', () => {
    renderBrand()
    expect(screen.getByText('Phone A')).toBeInTheDocument()
    expect(screen.getByText('Phone B')).toBeInTheDocument()
    expect(screen.getByText('Phone C')).toBeInTheDocument()
    expect(screen.queryByText('Phone D')).not.toBeInTheDocument()
  })

  it('shows next arrow when more than 3 items', () => {
    renderBrand()
    expect(screen.getAllByRole('button').length).toBeGreaterThanOrEqual(1)
  })

  it('clicking next reveals next item', () => {
    renderBrand()
    const buttons = screen.getAllByRole('button')
    // next button is the last one (no prev initially)
    fireEvent.click(buttons[buttons.length - 1])
    expect(screen.getByText('Phone D')).toBeInTheDocument()
  })

  it('shows prev arrow after advancing', () => {
    renderBrand()
    const buttons = screen.getAllByRole('button')
    fireEvent.click(buttons[buttons.length - 1])
    expect(screen.getAllByRole('button').length).toBeGreaterThanOrEqual(1)
  })

  it('renders see more link', () => {
    renderBrand()
    expect(screen.getByText('See more Samsung products')).toBeInTheDocument()
  })

  it('renders free shipping label', () => {
    renderBrand()
    expect(screen.getAllByText('Free shipping').length).toBeGreaterThan(0)
  })

  it('renders discount percentage', () => {
    renderBrand()
    expect(screen.getAllByText('16% OFF').length).toBeGreaterThan(0)
  })

  it('does not show arrows when 3 or fewer items', () => {
    renderBrand([items[0], items[1], items[2]])
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
