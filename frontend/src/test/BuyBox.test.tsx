import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import BuyBox from '../components/BuyBox'
import type { Item } from '../types/item'

const mockItem: Item = {
  id: 'item-001',
  title: 'Samsung Galaxy S25',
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
  stock: 3,
  condition: 'new',
  badge: null,
  badge_rank: null,
  seller: { name: 'Samsung Official Store', rating: 'good', sales: 12000, is_official: true },
  images: ['https://example.com/img1.jpg'],
  colors: [{ name: 'Black', hex: '#000000', images: [] }],
  highlights: [],
  specs: {
    screen_size: '6.2"', ram: '8 GB', storage: '256 GB',
    main_camera: '50 Mpx', front_camera: '12 Mpx', nfc: true, unlock: 'Fingerprint',
  },
  description: 'Great phone.',
  payment_methods: { credit_cards: ['visa'], debit_cards: ['visa_debit'], cash: ['abitab'] },
  warranty: '1-year warranty',
  return_policy: 'Free returns within 30 days.',
}

describe('BuyBox', () => {
  it('renders free shipping text', () => {
    render(<BuyBox item={mockItem} />)
    expect(screen.getByText('Free shipping nationwide')).toBeInTheDocument()
  })

  it('renders available stock count', () => {
    render(<BuyBox item={mockItem} />)
    expect(screen.getByText('(3 available)')).toBeInTheDocument()
  })

  it('renders quantity selector with correct options', () => {
    render(<BuyBox item={mockItem} />)
    const select = screen.getByRole('combobox')
    expect(select).toBeInTheDocument()
    expect(screen.getByText('1 unit')).toBeInTheDocument()
    expect(screen.getByText('2 units')).toBeInTheDocument()
    expect(screen.getByText('3 units')).toBeInTheDocument()
  })

  it('updates quantity when selection changes', () => {
    render(<BuyBox item={mockItem} />)
    const select = screen.getByRole('combobox')
    fireEvent.change(select, { target: { value: '2' } })
    expect((select as HTMLSelectElement).value).toBe('2')
  })

  it('renders Buy now and Add to cart buttons', () => {
    render(<BuyBox item={mockItem} />)
    expect(screen.getByText('Buy now')).toBeInTheDocument()
    expect(screen.getByText('Add to cart')).toBeInTheDocument()
  })

  it('renders seller name', () => {
    render(<BuyBox item={mockItem} />)
    expect(screen.getByText('Samsung')).toBeInTheDocument()
  })

  it('renders warranty text', () => {
    render(<BuyBox item={mockItem} />)
    expect(screen.getByText('1-year warranty')).toBeInTheDocument()
  })

  it('renders free returns text', () => {
    render(<BuyBox item={mockItem} />)
    expect(screen.getByText('Free returns.')).toBeInTheDocument()
  })

  it('shows large sales count formatted with k', () => {
    render(<BuyBox item={mockItem} />)
    expect(screen.getByText('+12k sales')).toBeInTheDocument()
  })

  it('shows small sales count without k', () => {
    render(<BuyBox item={{ ...mockItem, seller: { ...mockItem.seller, sales: 500 } }} />)
    expect(screen.getByText('+500 sales')).toBeInTheDocument()
  })
})
