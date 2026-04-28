import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import PaymentMethods from '../components/PaymentMethods'
import type { PaymentMethods as PaymentMethodsType } from '../types/item'

const mockMethods: PaymentMethodsType = {
  credit_cards: ['visa', 'mastercard', 'amex', 'oca'],
  debit_cards: ['visa_debit', 'mastercard_debit'],
  cash: ['abitab', 'redpagos'],
}

describe('PaymentMethods', () => {
  it('renders section heading', () => {
    render(<PaymentMethods methods={mockMethods} />)
    expect(screen.getByText('Payment methods')).toBeInTheDocument()
  })

  it('renders installment promo banner', () => {
    render(<PaymentMethods methods={mockMethods} />)
    expect(screen.getByText(/12 interest-free installments/)).toBeInTheDocument()
  })

  it('renders credit cards section', () => {
    render(<PaymentMethods methods={mockMethods} />)
    expect(screen.getByText('Credit cards')).toBeInTheDocument()
    expect(screen.getByTitle('Visa')).toBeInTheDocument()
    expect(screen.getByTitle('Mastercard')).toBeInTheDocument()
    expect(screen.getByTitle('American Express')).toBeInTheDocument()
    expect(screen.getByTitle('OCA')).toBeInTheDocument()
  })

  it('renders debit cards section', () => {
    render(<PaymentMethods methods={mockMethods} />)
    expect(screen.getByText('Debit cards')).toBeInTheDocument()
    expect(screen.getByTitle('Visa Debit')).toBeInTheDocument()
    expect(screen.getByTitle('Mastercard Debit')).toBeInTheDocument()
  })

  it('renders cash section', () => {
    render(<PaymentMethods methods={mockMethods} />)
    expect(screen.getByText('Cash')).toBeInTheDocument()
    expect(screen.getByTitle('Abitab')).toBeInTheDocument()
    expect(screen.getByTitle('RedPagos')).toBeInTheDocument()
  })

  it('renders see other payment methods link', () => {
    render(<PaymentMethods methods={mockMethods} />)
    expect(screen.getByText('See other payment methods')).toBeInTheDocument()
  })

  it('renders fallback card logo for unknown card name', () => {
    render(<PaymentMethods methods={{ ...mockMethods, credit_cards: ['unknown_card'] }} />)
    expect(screen.getByText('unknown_card')).toBeInTheDocument()
  })
})
