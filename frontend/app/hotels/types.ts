export type Hotel = {
  id: string | number
  name: string
  address?: string | null
  city?: string | null
  rating?: number | null
  description?: string | null
}

export type HotelSummary = {
  id?: string | number
  name?: string | null
  description?: string | null
  city?: string | null
}

export type Room = {
  id: string | number
  room_type?: string | null
  description?: string | null
  price?: number | null
  capacity?: number | null
  status?: string | null
}
