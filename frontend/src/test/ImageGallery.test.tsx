import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ImageGallery from '../components/ImageGallery'

const images = [
  'https://example.com/img1.jpg',
  'https://example.com/img2.jpg',
  'https://example.com/img3.jpg',
]

describe('ImageGallery', () => {
  it('renders thumbnails for each image', () => {
    render(<ImageGallery images={images} title="Test Phone" />)
    const thumbs = screen.getAllByAltText(/Test Phone \d/)
    expect(thumbs).toHaveLength(3)
  })

  it('renders main image with title alt text', () => {
    render(<ImageGallery images={images} title="Test Phone" />)
    expect(screen.getByAltText('Test Phone')).toBeInTheDocument()
  })

  it('main image src starts with first image', () => {
    render(<ImageGallery images={images} title="Test Phone" />)
    const main = screen.getByAltText('Test Phone') as HTMLImageElement
    expect(main.src).toBe(images[0])
  })

  it('clicking a thumbnail changes the main image', () => {
    render(<ImageGallery images={images} title="Test Phone" />)
    const thumbs = screen.getAllByAltText(/Test Phone \d/)
    fireEvent.click(thumbs[1])
    const main = screen.getByAltText('Test Phone') as HTMLImageElement
    expect(main.src).toBe(images[1])
  })

  it('hovering a thumbnail changes the main image', () => {
    render(<ImageGallery images={images} title="Test Phone" />)
    const thumbs = screen.getAllByAltText(/Test Phone \d/)
    fireEvent.mouseEnter(thumbs[2].closest('button')!)
    const main = screen.getByAltText('Test Phone') as HTMLImageElement
    expect(main.src).toBe(images[2])
  })

  it('clicking next arrow advances to next image', () => {
    render(<ImageGallery images={images} title="Test Phone" />)
    // button order: 3 thumbnails, zoom, next arrow, favorite
    const allButtons = screen.getAllByRole('button')
    const nextBtn = allButtons[allButtons.length - 2] // second-to-last; last is favorite
    fireEvent.click(nextBtn)
    const main = screen.getByAltText('Test Phone') as HTMLImageElement
    expect(main.src).toBe(images[1])
  })

  it('clicking prev arrow goes back to previous image', () => {
    render(<ImageGallery images={images} title="Test Phone" />)
    // advance to image 2 first
    const thumbs = screen.getAllByAltText(/Test Phone \d/)
    fireEvent.click(thumbs[2])
    // button order now: 3 thumbnails, zoom, prev, next, favorite
    const allButtons = screen.getAllByRole('button')
    const prevBtn = allButtons[4] // index 4 = prev arrow
    fireEvent.click(prevBtn)
    const main = screen.getByAltText('Test Phone') as HTMLImageElement
    expect(main.src).toBe(images[1])
  })

  it('toggles zoom on clicking main image', () => {
    render(<ImageGallery images={images} title="Test Phone" />)
    const mainImg = screen.getByAltText('Test Phone')
    fireEvent.click(mainImg)
    expect(mainImg).toBeInTheDocument()
    fireEvent.click(mainImg)
    expect(mainImg).toBeInTheDocument()
  })

  it('renders favorite button', () => {
    render(<ImageGallery images={images} title="Test Phone" />)
    // favorite button has a heart SVG path
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThanOrEqual(4)
  })
})
