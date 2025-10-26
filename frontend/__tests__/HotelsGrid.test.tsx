import { render, screen } from '@testing-library/react'
import HotelsGrid from '../app/hotels/HotelsGrid'
import type { Hotel } from '../app/hotels/types'

const sampleHotels: Hotel[] = [
  {
    id: '1',
    name: 'Riverfront Suites',
    city: 'Nairobi',
    address: '123 Riverside Drive',
    description: 'Boutique stay with skyline views.',
  },
  {
    id: '2',
    name: 'Coastal Retreat',
    city: 'Mombasa',
    description: null,
  },
]

describe('HotelsGrid', () => {
  it('renders hotel cards with location and description', () => {
    render(<HotelsGrid hotels={sampleHotels} />)

    expect(screen.getByText('Riverfront Suites')).toBeInTheDocument()
    expect(screen.getByText('Nairobi - 123 Riverside Drive')).toBeInTheDocument()
    expect(screen.getByTestId('hotel-description')).toHaveTextContent('Boutique stay with skyline views.')
  })

  it('renders call-to-action arrow for each hotel', () => {
    render(<HotelsGrid hotels={sampleHotels} />)

    expect(screen.getAllByText('View details')).toHaveLength(sampleHotels.length)
  })

  it('returns null when the hotel list is empty', () => {
    const { container } = render(<HotelsGrid hotels={[]} />)
    expect(container.firstChild).toBeNull()
  })
})
