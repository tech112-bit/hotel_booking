import type { Hotel, HotelSummary, Room } from './types'

export const mockHotels: Hotel[] = [
  {
    id: 1,
    name: 'Grand Plaza',
    city: 'Lagos',
    rating: 4.6,
    address: '123 City Road, Victoria Island',
    description: 'A contemporary business hotel with skyline views, coworking lounges, and a rooftop pool.',
  },
  {
    id: 2,
    name: 'Sea Breeze Resort',
    city: 'Accra',
    rating: 4.3,
    address: '45 Beach Avenue, Labadi',
    description: 'Beachfront resort featuring private cabanas, spa treatments, and locally inspired dining.',
  },
  {
    id: 3,
    name: 'Savannah Suites',
    city: 'Nairobi',
    rating: 4.1,
    address: '28 Riverside Drive, Westlands',
    description: 'Boutique suites with curated art, sustainable amenities, and flexible meeting spaces.',
  },
]

const mockRooms: Record<string, Room[]> = {
  '1': [
    {
      id: '1-101',
      room_type: 'Deluxe City View',
      description: 'Floor-to-ceiling windows, dedicated workspace, and complimentary breakfast.',
      price: 185,
      capacity: 2,
      status: 'available',
    },
    {
      id: '1-201',
      room_type: 'Executive Suite',
      description: 'Separate living area, espresso bar, and late checkout perks.',
      price: 285,
      capacity: 3,
      status: 'available',
    },
  ],
  '2': [
    {
      id: '2-102',
      room_type: 'Oceanfront Standard',
      description: 'Private balcony overlooking the Atlantic, rainfall shower, and beach kit.',
      price: 160,
      capacity: 2,
      status: 'available',
    },
    {
      id: '2-204',
      room_type: 'Family Villa',
      description: 'Two-bedroom villa with kitchenette, media lounge, and direct beach access.',
      price: 340,
      capacity: 4,
      status: 'available',
    },
  ],
  '3': [
    {
      id: '3-103',
      room_type: 'Garden Studio',
      description: 'Open-plan studio with terrace, kitchenette, and locally sourced amenities.',
      price: 140,
      capacity: 2,
      status: 'available',
    },
    {
      id: '3-305',
      room_type: 'Presidential Loft',
      description: 'Two-level loft with private concierge, boardroom, and airport transfers.',
      price: 420,
      capacity: 4,
      status: 'limited',
    },
  ],
}

export function getMockRooms(hotelId: string): { hotel?: HotelSummary; rooms: Room[] } {
  const hotel = mockHotels.find((item) => String(item.id) === hotelId)
  return {
    hotel,
    rooms: mockRooms[hotelId] ?? [],
  }
}
