import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import PriceBlock from '../components/PriceBlock'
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
  stock: 30,
  condition: 'new',
  badge: 'BEST SELLER',
  badge_rank: '1st in Smartphones',
  seller: { name: 'Samsung Official Store', rating: 'good', sales: 12000, is_official: true },
  images: ['https://example.com/img1.jpg'],
  colors: [
    { name: 'Black', hex: '#000000', images: [] },
    { name: 'White', hex: '#ffffff', images: [] },
  ],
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
  description: 'Great phone.',
  payment_methods: { credit_cards: ['visa'], debit_cards: ['visa_debit'], cash: ['abitab'] },
  warranty: '1-year warranty',
  return_policy: 'Free returns within 30 days.',
}

describe('PriceBlock', () => {
  it('renders product title', () => {
    render(<PriceBlock item={mockItem} />)
    expect(screen.getByText('Samsung Galaxy S25')).toBeInTheDocument()
  })

  it('renders condition and sold count', () => {
    render(<PriceBlock item={mockItem} />)
    expect(screen.getByText(/New \| \+5200 sold/)).toBeInTheDocument()
  })

  it('renders badge', () => {
    render(<PriceBlock item={mockItem} />)
    expect(screen.getByText('BEST SELLER')).toBeInTheDocument()
    expect(screen.getByText('1st in Smartphones')).toBeInTheDocument()
  })

  it('renders price and discount', () => {
    render(<PriceBlock item={mockItem} />)
    expect(screen.getByText(/18% OFF/)).toBeInTheDocument()
    expect(screen.getByText(/1,099/)).toBeInTheDocument()
  })

  it('renders installments when interest_free', () => {
    render(<PriceBlock item={mockItem} />)
    expect(screen.getByText(/12 installments/)).toBeInTheDocument()
  })

  it('renders highlights', () => {
    render(<PriceBlock item={mockItem} />)
    expect(screen.getByText('AMOLED display')).toBeInTheDocument()
    expect(screen.getByText('45W fast charging')).toBeInTheDocument()
  })

  it('renders color picker with color names', () => {
    render(<PriceBlock item={mockItem} />)
    expect(screen.getByText(/Black/)).toBeInTheDocument()
  })

  it('calls onColorChange when a color is selected', () => {
    const onColorChange = vi.fn()
    render(<PriceBlock item={mockItem} onColorChange={onColorChange} />)
    const whiteBtn = screen.getByTitle('White')
    fireEvent.click(whiteBtn)
    expect(onColorChange).toHaveBeenCalledWith({ name: 'White', hex: '#ffffff', images: [] })
  })

  it('renders used condition correctly', () => {
    render(<PriceBlock item={{ ...mockItem, condition: 'used' }} />)
    expect(screen.getByText(/Used \|/)).toBeInTheDocument()
  })

  it('does not render badge section when badge is null', () => {
    render(<PriceBlock item={{ ...mockItem, badge: null, badge_rank: null }} />)
    expect(screen.queryByText('BEST SELLER')).not.toBeInTheDocument()
  })
})
