import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ProductSpecs from '../components/ProductSpecs'
import type { Specs } from '../types/item'

const mockSpecs: Specs = {
  screen_size: '6.2"',
  ram: '8 GB',
  storage: '256 GB',
  main_camera: '50 Mpx',
  front_camera: '12 Mpx',
  nfc: true,
  unlock: 'In-display fingerprint',
}

describe('ProductSpecs', () => {
  it('renders section heading', () => {
    render(<ProductSpecs specs={mockSpecs} />)
    expect(screen.getByText('Product specifications')).toBeInTheDocument()
  })

  it('renders screen size', () => {
    render(<ProductSpecs specs={mockSpecs} />)
    expect(screen.getByText('6.2"')).toBeInTheDocument()
  })

  it('renders storage', () => {
    render(<ProductSpecs specs={mockSpecs} />)
    expect(screen.getByText('256 GB')).toBeInTheDocument()
  })

  it('renders main camera', () => {
    render(<ProductSpecs specs={mockSpecs} />)
    expect(screen.getByText('50 Mpx')).toBeInTheDocument()
  })

  it('renders front camera', () => {
    render(<ProductSpecs specs={mockSpecs} />)
    expect(screen.getByText('12 Mpx')).toBeInTheDocument()
  })

  it('renders unlock method', () => {
    render(<ProductSpecs specs={mockSpecs} />)
    expect(screen.getByText('In-display fingerprint')).toBeInTheDocument()
  })

  it('renders NFC as Yes when true', () => {
    render(<ProductSpecs specs={mockSpecs} />)
    expect(screen.getByText('Yes')).toBeInTheDocument()
  })

  it('renders NFC as No when false', () => {
    render(<ProductSpecs specs={{ ...mockSpecs, nfc: false }} />)
    expect(screen.getByText('No')).toBeInTheDocument()
  })

  it('renders view all specs link', () => {
    render(<ProductSpecs specs={mockSpecs} />)
    expect(screen.getByText(/View all specifications/)).toBeInTheDocument()
  })

  it('renders SMALL and LARGE labels for screen size bar', () => {
    render(<ProductSpecs specs={mockSpecs} />)
    expect(screen.getByText('SMALL')).toBeInTheDocument()
    expect(screen.getByText('LARGE')).toBeInTheDocument()
  })

  it('handles small screen size (< 6.0)', () => {
    render(<ProductSpecs specs={{ ...mockSpecs, screen_size: '5.5"' }} />)
    expect(screen.getByText('5.5"')).toBeInTheDocument()
  })

  it('handles large screen size (>= 6.7)', () => {
    render(<ProductSpecs specs={{ ...mockSpecs, screen_size: '6.8"' }} />)
    expect(screen.getByText('6.8"')).toBeInTheDocument()
  })
})
