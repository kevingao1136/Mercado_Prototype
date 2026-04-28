import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import SellerInfo from '../components/SellerInfo'
import type { Seller } from '../types/item'

const mockSeller: Seller = {
  name: 'Samsung Official Store',
  rating: 'excellent',
  sales: 15000,
  is_official: true,
}

describe('SellerInfo', () => {
  it('renders seller name', () => {
    render(<SellerInfo seller={mockSeller} />)
    expect(screen.getByText('Samsung')).toBeInTheDocument()
  })

  it('renders official store badge when is_official', () => {
    render(<SellerInfo seller={mockSeller} />)
    expect(screen.getByText('Official MercadoLibre store')).toBeInTheDocument()
  })

  it('does not render official badge when not official', () => {
    render(<SellerInfo seller={{ ...mockSeller, is_official: false }} />)
    expect(screen.queryByText('Official MercadoLibre store')).not.toBeInTheDocument()
  })

  it('renders go to store button', () => {
    render(<SellerInfo seller={mockSeller} />)
    expect(screen.getByText('Go to official store')).toBeInTheDocument()
  })

  it('renders seller reputation section', () => {
    render(<SellerInfo seller={mockSeller} />)
    expect(screen.getByText('Seller reputation')).toBeInTheDocument()
  })

  it('renders completed sales metric', () => {
    render(<SellerInfo seller={mockSeller} />)
    expect(screen.getByText('Completed sales')).toBeInTheDocument()
  })

  it('renders sales count formatted with k', () => {
    render(<SellerInfo seller={mockSeller} />)
    expect(screen.getByText('+15k')).toBeInTheDocument()
  })

  it('renders sales count without k for small numbers', () => {
    render(<SellerInfo seller={{ ...mockSeller, sales: 500 }} />)
    expect(screen.getByText('+500')).toBeInTheDocument()
  })

  it('maps unknown rating to neutral (3 stars)', () => {
    render(<SellerInfo seller={{ ...mockSeller, rating: 'unknown_rating' }} />)
    expect(screen.getByText('3.0')).toBeInTheDocument()
  })

  it('maps poor rating to 1 star', () => {
    render(<SellerInfo seller={{ ...mockSeller, rating: 'poor' }} />)
    expect(screen.getByText('1.0')).toBeInTheDocument()
  })
})
