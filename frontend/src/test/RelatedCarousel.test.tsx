import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import RelatedCarousel from '../components/RelatedCarousel'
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
  makeItem('MLA5', 'Phone E'),
]

function renderCarousel(itemList = items) {
  return render(
    <MemoryRouter>
      <RelatedCarousel items={itemList} title="You may also like" />
    </MemoryRouter>
  )
}

describe('RelatedCarousel', () => {
  it('renders the title', () => {
    renderCarousel()
    expect(screen.getByText('You may also like')).toBeInTheDocument()
  })

  it('renders only 3 items initially', () => {
    renderCarousel()
    expect(screen.getByText('Phone A')).toBeInTheDocument()
    expect(screen.getByText('Phone B')).toBeInTheDocument()
    expect(screen.getByText('Phone C')).toBeInTheDocument()
    expect(screen.queryByText('Phone D')).not.toBeInTheDocument()
  })

  it('does not show prev arrow on first page', () => {
    renderCarousel()
    // only next arrow should be present (canPrev=false)
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(1)
  })

  it('shows next arrow when there are more items', () => {
    renderCarousel()
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })

  it('clicking next shows next item', () => {
    renderCarousel()
    const nextBtn = screen.getByRole('button')
    fireEvent.click(nextBtn)
    expect(screen.getByText('Phone D')).toBeInTheDocument()
    expect(screen.queryByText('Phone A')).not.toBeInTheDocument()
  })

  it('shows prev arrow after advancing', () => {
    renderCarousel()
    const nextBtn = screen.getByRole('button')
    fireEvent.click(nextBtn)
    // now both prev and next should be visible
    expect(screen.getAllByRole('button')).toHaveLength(2)
  })

  it('clicking prev goes back', () => {
    renderCarousel()
    const nextBtn = screen.getByRole('button')
    fireEvent.click(nextBtn)
    const [prevBtn] = screen.getAllByRole('button')
    fireEvent.click(prevBtn)
    expect(screen.getByText('Phone A')).toBeInTheDocument()
  })

  it('renders free shipping label', () => {
    renderCarousel()
    expect(screen.getAllByText('Free shipping').length).toBeGreaterThan(0)
  })

  it('renders discount percentage', () => {
    renderCarousel()
    expect(screen.getAllByText('16% OFF').length).toBeGreaterThan(0)
  })

  it('renders original price with strikethrough when discounted', () => {
    renderCarousel()
    expect(screen.getAllByText(/600/).length).toBeGreaterThan(0)
  })

  it('does not show next arrow when 3 or fewer items', () => {
    renderCarousel([items[0], items[1], items[2]])
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
